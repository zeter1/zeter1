import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {aggregate} from './dashboard-render.mjs';

const OWNER='zeter1', DAY=86400000, ROOT='https://api.github.com';
const accountToken=process.env.DASHBOARD_READ_TOKEN || process.env.GH_TOKEN || '';
const isDate=v=>typeof v==='string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v+'T00:00:00Z'));
const epoch=d=>Date.parse(d+'T00:00:00Z');
const day=ms=>new Date(ms).toISOString().slice(0,10);
const integer=v=>Number.isSafeInteger(v)&&v>=0;
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
let requests=0;
const budget=850;
const counts=new Map();
async function request(path,{binary=false,privateRead=false}={}){
 const u=new URL(path,ROOT);
 if(u.origin!==ROOT||u.username||u.password)throw Error('Invalid API endpoint');
 const label=u.pathname.replace(/^\/repos\/zeter1\//,'');
 const tokens=privateRead?[accountToken]:accountToken?[accountToken,'']:[ ''];
 let last='unavailable';
 for(const token of tokens){
  for(let retry=0;retry<3;retry++){
   if(++requests>budget)throw Error('request budget exhausted');
   const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'zeter-dashboard'};
   if(token)headers.Authorization='Bearer '+token;
   let r;
   try{r=await fetch(u,{headers,signal:AbortSignal.timeout(25000),redirect:binary?'follow':'error'});}catch(e){last='network/timeout';if(retry<2){await delay(1000*(retry+1));continue;}break;}
   if(r.ok&&r.status!==202){
    if(binary){const len=Number(r.headers.get('content-length'));if(len>10*1024*1024)throw Error('archive too large');const reader=r.body.getReader(),chunks=[];let size=0;try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>10*1024*1024)throw Error('archive too large');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}return Buffer.concat(chunks);}
    const body=await r.json();return {body,link:r.headers.get('link')};
   }
   last='HTTP '+r.status;
   if([202,429,500,502,503,504].includes(r.status)&&retry<2){await delay(1000*(retry+1));continue;}
   if(r.status===403&&r.headers.get('x-ratelimit-remaining')==='0')throw Error('rate limit exhausted');
   if(![401,403,404].includes(r.status))throw Error(last);
   break;
  }
 }
 counts.set(label,last);
 throw Error(last);
}
async function get(path,opt){return (await request(path,opt)).body;}
async function pages(path,key=null){
 let next=new URL(path,ROOT);next.searchParams.set('per_page','100');let result=[],expected=null,visited=new Set();
 for(let i=0;i<100;i++){
  const url=next.href;if(visited.has(url))throw Error('pagination loop');visited.add(url);
  const {body,link}=await request(url);
  const values=key?body?.[key]:body;
  if(!Array.isArray(values))throw Error('unexpected list');
  if(key&&integer(body.total_count))expected=Math.max(expected??0,body.total_count);
  result.push(...values);
  const match=link?.match(/<([^>]+)>;\s*rel="next"/);
  if(!match){if(expected!==null&&result.length<expected)throw Error('truncated list');return result;}
  next=new URL(match[1]);if(next.origin!==ROOT)throw Error('unexpected pagination URL');
 }
 throw Error('pagination limit reached');
}
async function optional(row,key,fn){
 try{return await fn();}
 catch(e){row.unavailable.push(key+': '+String(e.message).slice(0,140));return null;}
}
export function normalizeCommits(items){
 const seen=new Map();
 for(const x of items){if(x.author?.login?.toLowerCase()!==OWNER)continue;
  const sha=x.sha,d=x.commit?.author?.date?.slice(0,10);if(!/^[a-f0-9]{40}$/i.test(sha??'')||!isDate(d))throw Error('invalid linked commit');
  if(seen.has(sha)&&seen.get(sha)!==d)throw Error('inconsistent commit date');
  seen.set(sha,d);
 }
 return [...seen].sort((a,b)=>a[0].localeCompare(b[0]));
}
export function mergeCommits(groups){
 const all=new Map();for(const group of groups)for(const [sha,d] of group){if(all.has(sha)&&all.get(sha)!==d)throw Error('inconsistent duplicate commit');all.set(sha,d);}
 return [...all];
}
export function summarizeCommits(rows,asOf){
 if(!isDate(asOf))throw Error('invalid snapshot date');
 const base=epoch(asOf),periods={'7':0,'30':0,'90':0,'365':0},daily={};
 const startMonth=new Date(base);startMonth.setUTCDate(1);startMonth.setUTCMonth(startMonth.getUTCMonth()-11);
 const months=Array.from({length:12},(_,i)=>{const d=new Date(startMonth);d.setUTCMonth(d.getUTCMonth()+i);return {month:d.toISOString().slice(0,7),count:0};});
 const monthMap=new Map(months.map(m=>[m.month,m]));
 let future=0;
 for(const [,d] of rows){const delta=(base-epoch(d))/DAY;if(delta<0){future++;continue;}for(const n of [7,30,90,365])if(delta<n)periods[n]++;
  if(delta<365)daily[d]=(daily[d]??0)+1;
  const m=monthMap.get(d.slice(0,7));if(m)m.count++;
 }
 let longest=0,streak=0;for(let i=364;i>=0;i--){if(daily[day(base-i*DAY)]){streak++;longest=Math.max(longest,streak);}else streak=0;}
 let current=0;for(let i=daily[asOf]?0:1;i<365&&daily[day(base-i*DAY)];i++)current++;
 return {total:rows.length,periods,daily,months,activeDays:Object.keys(daily).length,currentStreak:current,longestStreak:longest,futureDated:future};
}
export function summarizeReleases(releases){
 const valid=releases.filter(r=>!r.draft);if(valid.some(r=>!Array.isArray(r.assets)||typeof r.prerelease!=='boolean'))throw Error('invalid release');
 const asset=new Map();
 for(const r of valid)for(const a of r.assets){if(!integer(a.id)||!integer(a.download_count))throw Error('invalid asset download counter');if(asset.has(a.id)&&asset.get(a.id)!==a.download_count)throw Error('inconsistent asset counter');asset.set(a.id,a.download_count);}
 const pre=valid.filter(r=>r.prerelease).length;return {count:valid.length,stable:valid.length-pre,pre,downloads:[...asset.values()].reduce((s,n)=>s+n,0),assets:asset.size};
}
export function summarizePulls(list){
 const ids=new Map(list.map(r=>[r.id,r]));
 if(ids.has(undefined))throw Error('invalid pull request ID');
 let merged=0,open=0,closedUnmerged=0;
 for(const p of ids.values()){if(p.merged_at)merged++;else if(p.state==='open')open++;else if(p.state==='closed')closedUnmerged++;else throw Error('unknown PR state');}
 return {merged,open,closedUnmerged};
}
export function summarizeIssues(list){
 const ids=new Map(list.filter(i=>!i.pull_request).map(i=>[i.id,i]));if(ids.has(undefined))throw Error('invalid issue ID');
 let open=0,closed=0;for(const i of ids.values()){if(i.state==='open')open++;else if(i.state==='closed')closed++;else throw Error('unknown issue state');}return {open,closed};
}
export function summarizeCI(list){
 const ids=new Map(list.map(r=>[r.id,r]));if(ids.has(undefined))throw Error('invalid workflow ID');
 let success=0,failure=0,other=0;for(const r of ids.values()){if(r.status!=='completed')continue;if(r.conclusion==='success')success++;else if(r.conclusion==='failure')failure++;else other++;}return {success,failure,other};
}
export function mergeTraffic(previous,observations,asOf){
 const result={...previous};for(const x of observations){const date=x.timestamp?.slice(0,10);if(!isDate(date)||!integer(x.count))throw Error('invalid traffic observation');result[date]=x.count;}
 const first=epoch(asOf)-364*DAY;
 return Object.fromEntries(Object.entries(result).filter(([d,n])=>isDate(d)&&integer(n)&&epoch(d)>=first&&epoch(d)<=epoch(asOf)).sort((a,b)=>a[0].localeCompare(b[0])));
}
export function updateHistory(previous,entry){
 const m=new Map(previous.map(x=>[x.date,x]));m.set(entry.date,entry);
 return [...m.values()].filter(x=>isDate(x.date)).sort((a,b)=>a.date.localeCompare(b.date)).slice(-400);
}
async function coverage(key,headRuns,row){
 const successful=headRuns.filter(r=>r.status==='completed'&&r.conclusion==='success');
 for(const run of successful.slice(0,5)){
  const artifacts=await pages('/repos/'+key+'/actions/runs/'+run.id+'/artifacts','artifacts');
  const candidates=artifacts.filter(a=>!a.expired&&/^(?:zeter-)?coverage(?:[-_].*)?$/i.test(a.name)&&integer(a.size_in_bytes)&&a.size_in_bytes<=10*1024*1024);
  for(const a of candidates.slice(0,3)){
   const blob=await request('/repos/'+key+'/actions/artifacts/'+a.id+'/zip',{binary:true,privateRead:true});
   const p=spawnSync('python3',['scripts/read-coverage.py'],{input:blob,maxBuffer:16384,timeout:10000});
   if(p.status!==0)continue;
   const v=JSON.parse(p.stdout.toString('utf8'));
   if(integer(v.covered)&&integer(v.total)&&v.total>0&&v.covered<=v.total)return {...v,url:'https://github.com/'+key+'/actions/runs/'+run.id,sha:row.sha};
  }
 }
 throw Error('no supported exact-head coverage artifact');
}
async function collect(){
 const {projects}=read('data/projects.json'),previous=read('data/dashboard.json'),cache=read('data/dashboard-commits.json'),trafficCache=read('data/dashboard-traffic.json');
 const asOf=day(Date.now()),base=epoch(asOf),meta={asOf,projects:{}},dashboard={schema:1,asOf,followers:null,commits:null,repositories:{},history:[]},nextCache={},nextTraffic={...trafficCache};
 const records=[];
 // Essential metadata is collected before optional, potentially expensive requests.
 for(const p of projects){
  const key=OWNER+'/'+p.repo,info=await get('/repos/'+key),head=await get('/repos/'+key+'/branches/'+encodeURIComponent(info.default_branch)),sha=head.commit?.sha;
  if(!/^[a-f0-9]{40}$/i.test(sha??''))throw Error('missing HEAD '+p.repo);
  const row={sha,updated:info.pushed_at?.slice(0,10)??null,stars:integer(info.stargazers_count)?info.stargazers_count:null,forks:integer(info.forks_count)?info.forks_count:null,unavailable:[]};
  const releases=await pages('/repos/'+key+'/releases');
  for(const r of releases)if(!r.draft&&(!Array.isArray(r.assets)||r.assets.length>=30))r.assets=await pages('/repos/'+key+'/releases/'+r.id+'/assets');
  row.releases=summarizeReleases(releases);
  const sorted=releases.filter(r=>!r.draft).sort((a,b)=>String(b.published_at??b.created_at).localeCompare(String(a.published_at??a.created_at)));
  const rel=r=>r?{tag:r.tag_name,url:r.html_url,prerelease:r.prerelease}:null;
  const runs=await optional(row,'exact HEAD CI',()=>pages('/repos/'+key+'/actions/runs?head_sha='+sha+'&branch='+encodeURIComponent(info.default_branch),'workflow_runs'));
  const headRuns=(runs??[]).filter(r=>r.head_sha===sha);
  const run=headRuns[0];
  meta.projects[p.repo]={sha,updated:row.updated,language:info.language??null,stars:row.stars,forks:row.forks,latest:rel(sorted[0]),stable:rel(sorted.find(r=>!r.prerelease)),ci:run?{status:run.status,conclusion:run.conclusion,url:run.html_url}:null};
  dashboard.repositories[p.repo]=row;
  records.push({p,key,row,headRuns});
 }
 const user=await optional({unavailable:[]},'followers',()=>get('/users/'+OWNER));dashboard.followers=integer(user?.followers)?user.followers:null;
 // Run in order so the public API budget and rate-limit behavior are deterministic.
 for(const {p,key,row,headRuns} of records){
  const commitRows=await optional(row,'commits',async()=>{
   const saved=cache[p.repo];
   if(saved?.sha===row.sha&&Array.isArray(saved.rows)&&saved.rows.every(x=>Array.isArray(x)&&/^[a-f0-9]{40}$/i.test(x[0])&&isDate(x[1])))return mergeCommits([saved.rows]);
   return normalizeCommits(await pages('/repos/'+key+'/commits?sha='+row.sha+'&author='+OWNER));
  });
  if(commitRows!==null){nextCache[p.repo]={sha:row.sha,rows:commitRows};row.commits=summarizeCommits(commitRows,asOf);}else{row.commits=null;if(cache[p.repo])nextCache[p.repo]=cache[p.repo];}
  row.languages=await optional(row,'languages',async()=>{const v=await get('/repos/'+key+'/languages');if(!v||Array.isArray(v)||Object.values(v).some(n=>!integer(n)))throw Error('invalid language bytes');return v;});
  row.pulls=await optional(row,'PRs',async()=>summarizePulls(await pages('/repos/'+key+'/pulls?state=all')));
  row.issues=await optional(row,'issues',async()=>summarizeIssues(await pages('/repos/'+key+'/issues?state=all')));
  const range=encodeURIComponent(day(base-29*DAY)+'T00:00:00Z..'+asOf+'T23:59:59Z');
  row.ci=await optional(row,'30-day CI',async()=>summarizeCI(await pages('/repos/'+key+'/actions/runs?created='+range,'workflow_runs')));
  row.traffic={};
  for(const type of ['views','clones']){
   row.traffic[type]=await optional(row,'traffic '+type,async()=>{const v=await get('/repos/'+key+'/traffic/'+type,{privateRead:true});if(!integer(v.count)||!Array.isArray(v[type]))throw Error('invalid traffic');
    nextTraffic[p.repo]??={};nextTraffic[p.repo][type]=mergeTraffic(nextTraffic[p.repo][type]??{},v[type],asOf);return {count:v.count};});
  }
  row.coverage=await optional(row,'coverage',()=>coverage(key,headRuns,row));
  console.log(p.repo+': '+(row.commits?row.commits.total+' linked commits':'commits unavailable')+'; '+row.unavailable.length+' unavailable sources');
 }
 if(projects.every(p=>dashboard.repositories[p.repo].commits!==null))dashboard.commits=summarizeCommits(mergeCommits(projects.map(p=>nextCache[p.repo].rows)),asOf);
 const a=aggregate(dashboard,projects);
 dashboard.history=updateHistory(previous.history??[],{date:asOf,stars:a.stars,forks:a.forks,commits:dashboard.commits?.total??null,downloads:a.downloads,releases:a.releases,followers:dashboard.followers});
 // No writes occur before every essential repository/relase read has succeeded.
 write('data/metadata.json',meta);write('data/dashboard.json',dashboard);write('data/dashboard-commits.json',nextCache);write('data/dashboard-traffic.json',nextTraffic);
 console.log('Dashboard refresh: '+projects.length+' projects, '+requests+' API requests, commits '+a.known.commits+'/'+a.n+', languages '+a.known.languages+'/'+a.n+', traffic views '+a.known.views+'/'+a.n);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await collect();
