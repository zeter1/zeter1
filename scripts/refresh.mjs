import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {aggregate} from './dashboard-render.mjs';
import {DAY, day, epoch, integer, isDate, mergeTraffic, trafficWindows, combineTrafficDays} from './dashboard-data.mjs';
export {mergeTraffic} from './dashboard-data.mjs';

const OWNER='zeter1', ROOT='https://api.github.com';
const readToken=process.env.DASHBOARD_READ_TOKEN;
const workflowToken=process.env.GH_TOKEN;
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
let requests=0;
let anonymousRateLimited=false;
const budget=850;
class CollectionLimit extends Error {}
export async function request(path,{binary=false,traffic=false}={}){
 const u=new URL(path,ROOT);
 if(u.origin!==ROOT||u.username||u.password)throw Error('Invalid API endpoint');
 const tokens=[...new Set(traffic?[readToken||workflowToken||'']:[readToken,workflowToken,...(binary?[]:[''])].filter(t=>t!==undefined))];
 let last='unavailable';
 for(const token of tokens){
  if(!token&&anonymousRateLimited){last='GitHub anonymous primary rate limit exhausted';continue;}
  for(let retry=0;retry<3;retry++){
   if(++requests>budget)throw new CollectionLimit('request budget exhausted');
   const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'zeter-dashboard'};
   if(token)headers.Authorization='Bearer '+token;
   let r;
   try{r=await fetch(u,{headers,signal:AbortSignal.timeout(25000),redirect:binary?'follow':'error'});}catch(e){last='network/timeout';if(retry<2){await delay(1000*(retry+1));continue;}break;}
   if(r.ok&&r.status!==202){
    if(binary){const len=Number(r.headers.get('content-length'));if(len>10*1024*1024)throw Error('archive too large');const reader=r.body.getReader(),chunks=[];let size=0;try{for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>10*1024*1024)throw Error('archive too large');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}return Buffer.concat(chunks);}
    const body=await r.json();return {body,link:r.headers.get('link')};
   }
   last='HTTP '+r.status;
   if([403,429].includes(r.status)&&r.headers.get('x-ratelimit-remaining')==='0'){
    if(token)throw new CollectionLimit('GitHub authenticated primary rate limit exhausted at '+u.pathname);
    anonymousRateLimited=true;
    last='GitHub anonymous primary rate limit exhausted';
    break;
   }
   const retryAfter=r.headers.get('retry-after');
   const secondary=r.status===429||r.status===403&&(retryAfter!==null||/secondary rate limit/i.test(await r.text()));
   if(secondary){
    const wait=retryAfter===null?60000*(retry+1):/^\d+$/.test(retryAfter)?Number(retryAfter)*1000:Date.parse(retryAfter)-Date.now();
    if(retry<2&&Number.isFinite(wait)&&wait<=60000){await delay(Math.max(1000,wait));continue;}
    throw new CollectionLimit('GitHub secondary rate limit exhausted');
   }
   if([202,500,502,503,504].includes(r.status)&&retry<2){await delay(1000*(retry+1));continue;}
   if(![401,403,404].includes(r.status))throw Error(last);
   break;
  }
 }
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
 catch(e){if(e instanceof CollectionLimit)throw e;row.unavailable.push(key+': '+String(e.message).slice(0,140));return null;}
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
export function updateHistory(previous,entry){
 const m=new Map(previous.map(x=>[x.date,x]));
 const prior=m.get(entry.date);
 if(prior?.scope&&!prior.scopeChanged&&JSON.stringify(prior.scope)===JSON.stringify(entry.scope)){
  const coverage=prior.coverage||entry.coverage?{coverage:{...prior.coverage,...entry.coverage}}:{};
  entry={...prior,...Object.fromEntries(Object.entries(entry).filter(([,v])=>v!==null)),...coverage};
 }
 m.set(entry.date,entry);
 return [...m.values()].filter(x=>isDate(x.date)).sort((a,b)=>a.date.localeCompare(b.date)).slice(-400);
}

export function retainPublicHistory(history, publicScope){
 const allowed=new Set(publicScope);
 return history.map(row=>{
  if(!row.scope?.some(repo=>!allowed.has(repo)))return row;
  const {scope,coverage,...observation}=row;
  return {...observation,scope:scope.filter(repo=>allowed.has(repo)),scopeChanged:true,
   coverage:Object.fromEntries(Object.entries(coverage??{}).filter(([repo])=>allowed.has(repo)))};
 });
}
async function coverage(key,headRuns,row){
 const successful=headRuns.filter(r=>r.status==='completed'&&r.conclusion==='success'
  &&['push','workflow_dispatch','schedule'].includes(r.event)&&r.head_repository?.full_name?.toLowerCase()===key.toLowerCase());
 for(const run of successful.slice(0,5)){
  const artifacts=await pages('/repos/'+key+'/actions/runs/'+run.id+'/artifacts','artifacts');
  const candidates=artifacts.filter(a=>!a.expired&&/^(?:zeter-)?coverage(?:[-_].*)?$/i.test(a.name)&&integer(a.id)&&integer(a.size_in_bytes)&&a.size_in_bytes<=10*1024*1024)
   .sort((a,b)=>Number(b.name==='zeter-coverage')-Number(a.name==='zeter-coverage')||a.name.localeCompare(b.name));
  for(const a of candidates.slice(0,3)){
   let blob;
   try{blob=await request('/repos/'+key+'/actions/artifacts/'+a.id+'/zip',{binary:true});}
   catch(e){if(e instanceof CollectionLimit)throw e;continue;}
   const python=process.platform==='win32'?'python':'python3';
   const p=spawnSync(python,['scripts/read-coverage.py'],{input:blob,maxBuffer:16384,timeout:10000,env:{PATH:process.env.PATH}});
   if(p.status!==0)continue;
   const v=JSON.parse(p.stdout.toString('utf8'));
   if(integer(v.covered)&&integer(v.total)&&v.total>0&&v.covered<=v.total)return {...v,url:'https://github.com/'+key+'/actions/runs/'+run.id,sha:row.sha,branch:row.defaultBranch,checkedAt:run.updated_at??null,artifact:a.name};
  }
 }
 throw Error('no supported exact-head coverage artifact');
}
async function collectTraffic(key, row, nextTraffic, asOf, prior){
 const repo=key.split('/')[1];
 row.traffic={};
 nextTraffic[repo]??={};
 for(const type of ['views','clones']){
  let daily=mergeTraffic(nextTraffic[repo][type],[],asOf);
  const latest=await optional(row,'traffic '+type,async()=>{
   const v=await get(`/repos/${key}/traffic/${type}?per=day`,{traffic:true});
   if(!integer(v.count)||!integer(v.uniques)||v.uniques>v.count||!Array.isArray(v[type]))throw Error('invalid traffic');
   daily=mergeTraffic(daily,v[type],asOf);
   return {count:v.count,uniques:v.uniques,asOf};
  });
  const saved=prior?.[type];
  const previousWindow=isDate(saved?.asOf)&&integer(saved.count)&&integer(saved.uniques)
   ?{count:saved.count,uniques:saved.uniques,asOf:saved.asOf}:null;
  nextTraffic[repo][type]=daily;
  row.traffic[type]={...latest??previousWindow,daily,windows:trafficWindows(daily,asOf)};
 }
}
async function collect(){
 const previous=read('data/dashboard.json'),cache=read('data/dashboard-commits.json'),trafficCache=read('data/dashboard-traffic.json');
 const inventory=await pages(`/users/${OWNER}/repos?type=owner`);
 const publicRepos=inventory.filter(r=>r.private===false&&r.owner?.login?.toLowerCase()===OWNER&&r.name.toLowerCase()!==OWNER);
 if(!publicRepos.length||publicRepos.some(r=>!/^[A-Za-z0-9._-]+$/.test(r.name)||['.','..'].includes(r.name)))throw Error('invalid public repository inventory');
 const projects=publicRepos.map(r=>({repo:r.name}));
 const projectScope=projects.map(p=>p.repo).sort();
 const asOf=day(Date.now()),base=epoch(asOf),meta={asOf,projects:Object.create(null)},dashboard={schema:1,asOf,projectScope,followers:null,commits:null,repositories:Object.create(null),history:[]},nextCache=Object.create(null),nextTraffic=Object.create(null);
 const allowedTraffic=new Set([...projectScope,OWNER]);
 for(const [repo,kinds] of Object.entries(trafficCache)){
  if(!allowedTraffic.has(repo))continue;
  const saved=Object.fromEntries(['views','clones'].map(type=>[type,mergeTraffic(kinds[type],[],asOf)]));
  if(Object.values(saved).some(daily=>Object.keys(daily).length))nextTraffic[repo]=saved;
 }
 const records=[];
 // Essential metadata is collected before optional, potentially expensive requests.
 for(const p of projects){
  const key=OWNER+'/'+p.repo,info=await get('/repos/'+key);
  if(info.private!==false||info.owner?.login?.toLowerCase()!==OWNER)throw Error('repository scope changed during refresh');
  let sha=null;
  try{
   const head=await get('/repos/'+key+'/branches/'+encodeURIComponent(info.default_branch));
   sha=head.commit?.sha;
   if(!/^[a-f0-9]{40}$/i.test(sha??''))throw Error('missing HEAD '+p.repo);
  }catch(e){
   if(e.message!=='HTTP 404'||(await pages('/repos/'+key+'/branches')).length)throw e;
  }
  const row={sha,defaultBranch:info.default_branch,primaryLanguage:info.language??null,updated:info.pushed_at?.slice(0,10)??null,stars:integer(info.stargazers_count)?info.stargazers_count:null,forks:integer(info.forks_count)?info.forks_count:null,unavailable:[]};
  const releases=await pages('/repos/'+key+'/releases');
  for(const r of releases)if(!r.draft&&(!Array.isArray(r.assets)||r.assets.length>=30))r.assets=await pages('/repos/'+key+'/releases/'+r.id+'/assets');
  row.releases=summarizeReleases(releases);
  const sorted=releases.filter(r=>!r.draft).sort((a,b)=>String(b.published_at??b.created_at).localeCompare(String(a.published_at??a.created_at)));
  const rel=r=>r?{tag:r.tag_name,url:r.html_url,prerelease:r.prerelease}:null;
  const runs=sha?await optional(row,'exact HEAD CI',()=>pages('/repos/'+key+'/actions/runs?head_sha='+sha+'&branch='+encodeURIComponent(info.default_branch),'workflow_runs')):null;
  const headRuns=(runs??[]).filter(r=>r.head_sha===sha&&r.head_branch===row.defaultBranch);
  const run=headRuns[0];
  meta.projects[p.repo]={sha,updated:row.updated,language:info.language??null,stars:row.stars,forks:row.forks,latest:rel(sorted[0]),stable:rel(sorted.find(r=>!r.prerelease)),ci:run?{status:run.status,conclusion:run.conclusion,url:run.html_url}:null};
  dashboard.repositories[p.repo]=row;
  records.push({p,key,row,headRuns});
 }
 const user=await optional({unavailable:[]},'followers',()=>get('/users/'+OWNER));dashboard.followers=integer(user?.followers)?user.followers:null;
 // Run in order so the public API budget and rate-limit behavior are deterministic.
 for(const {p,key,row,headRuns} of records){
  const commitRows=await optional(row,'commits',async()=>{
   if(!row.sha)return [];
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
  await collectTraffic(key,row,nextTraffic,asOf,previous.repositories?.[p.repo]?.traffic);
  row.coverage=await optional(row,'coverage',()=>coverage(key,headRuns,row));
  const savedCoverage=previous.repositories?.[p.repo]?.coverage;
  if(!row.coverage&&savedCoverage?.sha===row.sha
   &&(savedCoverage.branch===undefined||savedCoverage.branch===row.defaultBranch))row.coverage=savedCoverage;
  console.log(p.repo+': '+(row.commits?row.commits.total+' linked commits':'commits unavailable')+'; '+row.unavailable.length+' unavailable sources');
 }
 if(projects.every(p=>dashboard.repositories[p.repo].commits!==null))dashboard.commits=summarizeCommits(mergeCommits(projects.map(p=>nextCache[p.repo].rows)),asOf);
 const a=aggregate(dashboard,projects);
 dashboard.traffic=Object.fromEntries(['views','clones'].map(type=>{
  const daily=combineTrafficDays(a.rows.map(row=>row.traffic[type].daily));
  return [type,{daily,windows:trafficWindows(daily,asOf)}];
 }));
 const profile={unavailable:[]};
 await collectTraffic(`${OWNER}/${OWNER}`,profile,nextTraffic,asOf,previous.profileTraffic?.traffic);
 dashboard.profileTraffic=profile;
 dashboard.history=retainPublicHistory(updateHistory(previous.history??[],{
  date:asOf,scope:projectScope,projects:projects.length,stars:a.stars,forks:a.forks,commits:dashboard.commits?.total??null,
  downloads:a.downloads,releases:a.releases,followers:dashboard.followers,views:a.views,clones:a.clones,
  pulls:a.merged===null?null:{merged:a.merged,open:a.openPR,closedUnmerged:a.closedPR},
  issues:a.openIssues===null?null:{open:a.openIssues,closed:a.closedIssues},
  ci:a.success===null?null:{success:a.success,failure:a.failure,other:a.other},
  coverage:Object.fromEntries(projects.flatMap(p=>{
   const report=dashboard.repositories[p.repo].coverage;
   return report?[[p.repo,report]]:[];
  })),
 }),projectScope);
 // Publish only after every essential repository and release read succeeds.
 write('data/metadata.json',meta);write('data/dashboard.json',dashboard);write('data/dashboard-commits.json',nextCache);write('data/dashboard-traffic.json',nextTraffic);
 console.log('Dashboard refresh: '+projects.length+' projects, '+requests+' API requests, commits '+a.known.commits+'/'+a.n+', languages '+a.known.languages+'/'+a.n+', traffic views '+a.known.views+'/'+a.n);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await collect();
