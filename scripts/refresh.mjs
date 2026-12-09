import fs from 'node:fs';
const {projects}=JSON.parse(fs.readFileSync('data/projects.json','utf8'));
const token=process.env.GH_TOKEN;
async function api(endpoint){const headers={Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'zeter-profile'};if(token)headers.Authorization='Bearer '+token;const r=await fetch('https://api.github.com/repos/'+endpoint,{headers,signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error(endpoint+' HTTP '+r.status);return r.json();}
const meta={asOf:new Date().toISOString().slice(0,10),projects:{}};
for(const p of projects){const key='zeter1/'+p.repo;const info=await api(key);const branch=info.default_branch;const head=await api(key+'/branches/'+encodeURIComponent(branch));const sha=head.commit.sha;const rels=await api(key+'/releases?per_page=30');const runs=await api(key+'/actions/runs?branch='+encodeURIComponent(branch)+'&head_sha='+sha+'&per_page=30');const valid=rels.filter(a=>!a.draft);const latest=valid[0]??null,stable=valid.find(x=>!x.prerelease)??null;const rel=x=>x?{tag:x.tag_name,url:x.html_url,prerelease:x.prerelease}:null;const run=runs.workflow_runs.find(a=>a.head_sha===sha);meta.projects[p.repo]={sha,updated:info.pushed_at?.slice(0,10)??null,language:info.language??null,stars:info.stargazers_count??null,forks:info.forks_count??null,latest:rel(latest),stable:rel(stable),ci:run?{status:run.status,conclusion:run.conclusion,url:run.html_url}:null};}
// Do not replace the previous snapshot on a partial API failure.
fs.writeFileSync('data/metadata.json',JSON.stringify(meta,null,2)+'\n');
