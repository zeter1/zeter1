import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeCommits,mergeCommits,summarizeCommits,summarizeReleases,summarizePulls,summarizeIssues,summarizeCI,mergeTraffic,updateHistory,retainPublicHistory} from './refresh.mjs';
import {aggregate,renderDashboard} from './dashboard-render.mjs';
const a='a'.repeat(40),b='b'.repeat(40),c='c'.repeat(40);
test('linked author, deduplication and UTC streaks',()=>{
 const rows=normalizeCommits([{sha:a,author:{login:'zeter1'},commit:{author:{date:'2026-12-08T11:00:00Z'}}},{sha:b,author:{login:'zeter1'},commit:{author:{date:'2026-12-07T01:00:00Z'}}},{sha:c,author:{login:'github-actions[bot]'},commit:{author:{date:'2026-12-09T01:00:00Z'}}}]);
 const s=summarizeCommits(mergeCommits([rows,rows]),'2026-12-09');
 assert.equal(s.total,2);assert.equal(s.periods['7'],2);assert.equal(s.currentStreak,2);assert.equal(s.longestStreak,2);assert.equal(s.activeDays,2);assert.equal(s.months.at(-1).count,2);
});
test('future dates not in current windows',()=>{const s=summarizeCommits([[a,'2026-12-10']],'2026-12-09');assert.equal(s.total,1);assert.equal(s.periods['365'],0);assert.equal(s.futureDated,1);});
test('published assets, distinct PR and issue totals, CI denominator',()=>{
 assert.deepEqual(summarizeReleases([{draft:false,prerelease:true,assets:[{id:1,download_count:7}]},{draft:true,prerelease:false,assets:[]}]),{count:1,stable:0,pre:1,downloads:7,assets:1});
 assert.deepEqual(summarizePulls([{id:1,state:'closed',merged_at:'x'},{id:2,state:'open'},{id:3,state:'closed'}]),{merged:1,open:1,closedUnmerged:1});
 assert.deepEqual(summarizeIssues([{id:1,state:'open',pull_request:{}},{id:2,state:'closed'}]),{open:0,closed:1});
 assert.deepEqual(summarizeCI([{id:1,status:'completed',conclusion:'success'},{id:2,status:'completed',conclusion:'failure'},{id:3,status:'completed',conclusion:'cancelled'},{id:4,status:'in_progress'}]),{success:1,failure:1,other:1});
});
test('traffic and history merge actual observation days without double counting',()=>{
 assert.deepEqual(mergeTraffic({'2026-12-07':1,'2026-12-08':1},[{timestamp:'2026-12-08T00:00:00Z',count:3,uniques:2}],'2026-12-09'),{'2026-12-07':{count:1,uniques:null},'2026-12-08':{count:3,uniques:2}});
 assert.deepEqual(updateHistory([{date:'2026-12-09',stars:1}],{date:'2026-12-09',stars:2}),[{date:'2026-12-09',stars:2}]);
});
test('traffic gaps and the current UTC day do not become full period totals',async()=>{
 const {trafficWindows,combineTrafficDays}=await import('./dashboard-data.mjs');
 const days={'2026-12-08':{count:3,uniques:2},'2026-12-09':{count:10,uniques:9}};
 assert.deepEqual(trafficWindows(days,'2026-12-09')['7'],{count:null,observed:3,days:1});
 assert.deepEqual(combineTrafficDays([days,{'2026-12-08':{count:5,uniques:4}}]),{'2026-12-08':{count:8}});
 const full=Object.fromEntries(Array.from({length:7},(_,i)=>[`2026-12-0${i+2}`,{count:i,uniques:0}]));
 assert.deepEqual(trafficWindows(full,'2026-12-09')['7'],{count:21,observed:21,days:7});
});
test('same-day partial refresh retains earlier measured values for the same scope',()=>{
 const a={date:'2026-12-09',scope:['A'],stars:2,views:4};
 assert.deepEqual(updateHistory([a],{...a,stars:3,views:null}),[{...a,stars:3}]);
 assert.deepEqual(updateHistory([a],{...a,scope:['B'],views:null}),[{...a,scope:['B'],views:null}]);
});
test('a repository leaving the public inventory is removed from historical detail',()=>{
 const rows=[{date:'2026-12-09',scope:['A','B'],projects:2,stars:5,coverage:{A:{covered:1},B:{covered:2}}}];
 assert.deepEqual(retainPublicHistory(rows,['A']),[
  {date:'2026-12-09',scope:['A'],scopeChanged:true,projects:2,stars:5,coverage:{A:{covered:1}}},
 ]);
 assert.equal(rows[0].scope.length,2);
});
test('exhausting anonymous API capacity leaves authenticated reads available',async t=>{
 const keys=['DASHBOARD_READ_TOKEN','GH_TOKEN'];
 const original=Object.fromEntries(keys.map(key=>[key,process.env[key]]));
 delete process.env.DASHBOARD_READ_TOKEN;
 process.env.GH_TOKEN='fixture-token';
 let request;
 try{({request}=await import('./refresh.mjs?anonymous-limit-test'));}
 finally{for(const key of keys){if(original[key]===undefined)delete process.env[key];else process.env[key]=original[key];}}
 const attempts=[];
 t.mock.method(globalThis,'fetch',async (url,{headers})=>{
  attempts.push([url.pathname,Boolean(headers.Authorization)]);
  if(url.pathname==='/accessible')return Response.json({ok:true});
  if(headers.Authorization)return new Response('forbidden',{status:403});
  return new Response('rate limited',{status:429,headers:{'x-ratelimit-remaining':'0'}});
 });
 await assert.rejects(request('/restricted'),/anonymous primary rate limit/);
 assert.deepEqual((await request('/accessible')).body,{ok:true});
 await assert.rejects(request('/restricted-again'),/anonymous primary rate limit/);
 assert.deepEqual(attempts,[['/restricted',true],['/restricted',false],['/accessible',true],['/restricted-again',true]]);
});
test('missing is not zero; complete data renders all projects',()=>{
 const p=[{repo:'A',name:'A'},{repo:'B',name:'B'}];
 const d={asOf:'2026-12-09',repositories:{A:{stars:1,releases:{count:1,downloads:2,stable:1,pre:0},ci:{success:1,failure:0,other:0}},B:{stars:2}}};
 assert.equal(aggregate(d,p).downloads,null);assert.equal(aggregate(d,p).stars,3);assert.equal(aggregate(d,p).ciRate,null);
 for(const l of ['ru','en'])for(const t of ['light','dark'])assert.equal(Object.keys(renderDashboard(d,p,l,t)).length,4);
});
