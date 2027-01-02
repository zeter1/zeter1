import fs from 'node:fs';
import {request} from './refresh.mjs';
import {parseChangelog} from './cards.mjs';
const catalog=JSON.parse(fs.readFileSync('data/projects.json','utf8'));
const dashboard=JSON.parse(fs.readFileSync('data/dashboard.json','utf8'));
const prior=JSON.parse(fs.readFileSync('data/cards.json','utf8'));
const scope=dashboard.projectScope??catalog.projects.map(p=>p.repo);
const get=async p=>(await request(p)).body;
async function pages(p){
 let next=new URL(p,'https://api.github.com'),items=[],seen=new Set();next.searchParams.set('per_page','100');
 while(next){if(seen.has(next.href)||seen.size>=100)throw Error('pagination');seen.add(next.href);
  const {body,link}=await request(next.href);if(!Array.isArray(body))throw Error('invalid list');items.push(...body);
  const match=link?.match(/<([^>]+)>;\s*rel="next"/);next=match?new URL(match[1]):null;
 }
 return items;
}
const optional=async(fn,fallback=null)=>{try{return await fn()}catch(e){if(/budget|rate limit/i.test(e.message))throw e;return fallback}};
const int=n=>Number.isInteger(n)&&n>=0?n:null;
const imagePath=p=>/^(?:[^/]+\/)*(?:screenshots?|screen-shots|screen_shots|Скриншоты)\/[^/]+(?:\/[^/]+)*\.(?:png|jpe?g|webp|gif)$/i.test(p)&&!/(?:thumb|placeholder|icon)/i.test(p);
const raw=(repo,sha,p)=>'https://raw.githubusercontent.com/zeter1/'+repo+'/'+sha+'/'+p.split('/').map(encodeURIComponent).join('/');
const rows={};
for(const name of scope){
 if(!/^[A-Za-z0-9._-]+$/.test(name))throw Error('invalid repository');
 const key='/repos/zeter1/'+name,p=catalog.projects.find(x=>x.repo===name),info=await get(key);
 if(info.private!==false||info.owner?.login?.toLowerCase()!=='zeter1')throw Error('public scope changed');
 const branch=info.default_branch,head=await get(key+'/branches/'+encodeURIComponent(branch)),sha=head.commit?.sha;
 if(!/^[a-f0-9]{40}$/i.test(sha??''))throw Error('invalid HEAD');
 const updated=head.commit?.commit?.committer?.date??head.commit?.commit?.author?.date??null;
 const main=branch==='main'||Boolean(await optional(()=>get(key+'/branches/main')));
 const releases=await pages(key+'/releases');
 const published=releases.filter(r=>!r.draft).sort((a,b)=>String(b.published_at??b.created_at).localeCompare(String(a.published_at??a.created_at)));
 let downloads=0,seen=new Set();
 for(const r of published){
  if(!Array.isArray(r.assets)||r.assets.length>=30)r.assets=await pages(key+'/releases/'+r.id+'/assets');
  for(const a of r.assets){if(!seen.has(a.id)){if(int(a.download_count)===null)throw Error('invalid download count');downloads+=a.download_count;seen.add(a.id);}}
 }
 const rel=r=>r?{tag:r.tag_name,prerelease:r.prerelease,binary:r.assets.some(a=>/\.(?:exe|msi|msix|msixbundle)$/i.test(a.name)||/(?:win(?:dows)?|portable|setup|installer)[^/]*\.(?:zip|7z)$/i.test(a.name))}:null;
 const m={sha,branch,main,updated,archived:info.archived===true,hasIssues:info.has_issues===true,releaseKnown:true,latest:rel(published[0]),stable:rel(published.find(r=>!r.prerelease)),downloads,stars:int(info.stargazers_count),issues:null,license:info.license?.spdx_id??null,languages:[],ci:null,changelog:null,entries:[],version:null};
 if(m.hasIssues){const list=await optional(()=>pages(key+'/issues?state=open'));m.issues=list?list.filter(i=>!i.pull_request).length:null;}
 const langs=await optional(()=>get(key+'/languages'));if(langs)m.languages=Object.keys(langs).sort((a,b)=>langs[b]-langs[a]).slice(0,5);
 const runs=await optional(()=>get(key+'/actions/runs?head_sha='+sha+'&branch='+encodeURIComponent(branch)+'&per_page=20'));
 const run=runs?.workflow_runs?.find(r=>r.head_sha===sha&&r.head_branch===branch);if(run)m.ci={status:run.status,conclusion:run.conclusion,url:run.html_url};
 const old=prior.projects[name];
 if(old?.sha===sha&&old.changelog&&old.entries?.length){m.changelog=old.changelog;m.entries=old.entries;m.version=old.version??null;}
 else for(const candidate of ['CHANGELOG.md','CHANGELOG.txt','docs/CHANGELOG.md','Changelog.md']){
   const file=await optional(()=>get(key+'/contents/'+candidate+'?ref='+sha));
   if(file?.encoding==='base64'&&file.content){m.changelog=candidate;Object.assign(m,parseChangelog(Buffer.from(file.content,'base64').toString('utf8')));break;}
 }
 if(old?.sha===sha&&old.screenshots?.length)m.screenshots=old.screenshots;
 else{
  const tree=await optional(()=>get(key+'/git/trees/'+sha+'?recursive=1'));
  if(tree&&!tree.truncated&&Array.isArray(tree.tree)){
   const available=tree.tree.filter(x=>x.type==='blob'&&imagePath(x.path)).map(x=>x.path).sort();
   const pinned=p?.screenshots??(p?.screenshot?[p.screenshot]:[]);
   const preferred=pinned.map(u=>{try{return decodeURIComponent(new URL(u).pathname.split('/').slice(4).join('/'))}catch{return ''}}).filter(x=>available.includes(x));
   m.screenshots=[...new Set([...preferred,...available])].slice(0,8).map(x=>raw(name,sha,x));
  }
 }
 rows[name]=m;console.log(name+': '+sha.slice(0,8));
}
fs.writeFileSync('data/cards.json',JSON.stringify({asOf:new Date().toISOString().slice(0,10),projects:rows},null,2)+'\n');
