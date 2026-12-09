import {DAY, TRAFFIC_WINDOWS, epoch} from './dashboard-data.mjs';

export function dashboardMarkdown(lang){const ru=lang==="ru",s=ru?"":"_EN",tr=(a,b)=>ru?a:b;let out=`## ZeTer Engineering Dashboard\n\n${tr("Автоматический срез GitHub API по открытым проектам. Личные коммиты учитываются по основным веткам, без профильного репозитория и повторяющихся SHA. Прочерк означает отсутствие полных данных.","Automatic GitHub API snapshot for public projects. Personal commits are counted on default branches, excluding the profile repository and duplicate SHAs. A dash marks incomplete or unavailable data.")}\n\n`;for(const [panel,a,b] of [["overview","Общая статистика","Overview"],["activity","Календарь и помесячная активность","Calendar and monthly activity"],["projects","Языки и активность всех проектов","Languages and all-project activity"],["growth","История роста, трафик и покрытие","Growth, traffic and coverage"]])out+=`<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="assets/dashboard/${panel}-${lang}-dark.svg">\n  <source media="(prefers-color-scheme: light)" srcset="assets/dashboard/${panel}-${lang}-light.svg">\n  <img src="assets/dashboard/${panel}-${lang}-light.svg" alt="${tr(a,b)}" width="100%">\n</picture>\n\n`;return out+`[${tr("Подробные показатели всех проектов, источники и ограничения","Full per-project metrics, sources and limitations")}](docs/DASHBOARD${s}.md) · [${tr("Публичная активность GitHub","Public GitHub activity")}](https://github.com/zeter1?tab=overview)\n\n`;}

export function xml(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}

export function aggregate(data,projects){
 const rows=projects.map(p=>data.repositories?.[p.repo]??{}),n=projects.length;
 const full=(f)=>n&&rows.every(r=>Number.isFinite(f(r)))?rows.reduce((s,r)=>s+f(r),0):null;
 const known=f=>rows.filter(r=>Number.isFinite(f(r))).length;
 const releases=full(r=>r.releases?.count),downloads=full(r=>r.releases?.downloads),stable=full(r=>r.releases?.stable),pre=full(r=>r.releases?.pre);
 const merged=full(r=>r.pulls?.merged),openPR=full(r=>r.pulls?.open),closedPR=full(r=>r.pulls?.closedUnmerged),openIssues=full(r=>r.issues?.open),closedIssues=full(r=>r.issues?.closed);
 const success=full(r=>r.ci?.success),failure=full(r=>r.ci?.failure),other=full(r=>r.ci?.other);
 const ciRate=success!==null&&failure!==null&&success+failure>0?100*success/(success+failure):null;
 const bytes={};if(rows.every(r=>r.languages!==null&&r.languages!==undefined))for(const r of rows)for(const [k,v] of Object.entries(r.languages))bytes[k]=(bytes[k]??0)+v;
 const current=(row,key)=>currentTraffic(row.traffic?.[key],data.asOf);
 const views=full(r=>current(r,'views')),clones=full(r=>current(r,'clones'));
 const cov=rows.filter(r=>r.coverage&&Number.isFinite(r.coverage.total)&&r.coverage.total>0);
 return {n,rows,releases,downloads,stable,pre,merged,openPR,closedPR,openIssues,closedIssues,success,failure,other,ciRate,bytes,views,clones,cov:cov.length,stars:full(r=>r.stars),forks:full(r=>r.forks),known:{commits:known(r=>r.commits?.total),releases:known(r=>r.releases?.count),languages:rows.filter(r=>r.languages!==null&&r.languages!==undefined).length,pulls:known(r=>r.pulls?.merged),issues:known(r=>r.issues?.open),ci:known(r=>r.ci?.success),views:known(r=>current(r,'views')),clones:known(r=>current(r,'clones'))}};
}

function currentTraffic(traffic, asOf){
 return !traffic?.asOf||traffic.asOf===asOf?traffic?.count:null;
}

export function renderDashboard(data,projects,lang,theme){
 const ru=lang==="ru",tr=(a,b)=>ru?a:b,dark=theme==="dark",bg=dark?"#0b1321":"#eef4f7",surface=dark?"#142133":"#ffffff",fg=dark?"#edf4fb":"#15283d",muted=dark?"#aebed0":"#52687a",ac=dark?"#43d6c6":"#087d72",violet=dark?"#a99bff":"#6956b3",line=dark?"#283b50":"#d4e0e7",empty=dark?"#203246":"#dce7ed";
 const a=aggregate(data,projects),c=data.commits??null,date=data.asOf??"—",format=v=>Number.isFinite(v)?Math.round(v).toLocaleString("en-US").replace(/,/g,ru?" ":" ,".trim()):"—",pct=v=>Number.isFinite(v)?v.toFixed(1)+"%":"—";
 const t=(x,y,n,col,s,w=400,anchor="start")=>`<text x="${x}" y="${y}" font-size="${n}" font-weight="${w}" fill="${col}" text-anchor="${anchor}">${xml(s)}</text>`;
 const rect=(x,y,w,h,fill,rx=4)=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" rx="${rx}" fill="${fill}"/>`;
 const svg=(h,body,title)=>`<svg xmlns="http://www.w3.org/2000/svg" width="960" height="${h}" viewBox="0 0 960 ${h}" role="img"><title>${xml(title)}</title>${rect(0,0,960,h,bg,14)}<g font-family="system-ui,Arial,sans-serif">${body}</g></svg>\n`;
 const head=(title,sub)=>t(28,38,23,fg,title,700)+t(28,62,13,muted,sub);
 const chart=(x,y,label,rows,color,{fixedRange,display=format}={})=>{
  const values=rows.filter(row=>Number.isFinite(row.value)&&Number.isFinite(epoch(row.date))).slice(-90);
  let body=rect(x,y,292,127,surface,9)+t(x+12,y+23,13,fg,label,700);
  if(!values.length)return body+t(x+12,y+69,13,muted,tr('Нет наблюдений','No observations'));
  const first=epoch(values[0].date),last=epoch(values.at(-1).date);
  const [lo,hi]=fixedRange??[Math.min(...values.map(r=>r.value)),Math.max(...values.map(r=>r.value))];
  const point=row=>[x+12+(epoch(row.date)-first)*268/Math.max(DAY,last-first),y+105-(row.value-lo)*51/Math.max(1,hi-lo)];
  let path='';
  values.forEach((v,i)=>{
   const [px,py]=point(v),prev=values[i-1];
   const join=prev&&epoch(v.date)-epoch(prev.date)===DAY&&v.scope===prev.scope;
   path+=`${join?'L':'M'}${px.toFixed(2)} ${py.toFixed(2)}`;
   body+=`<circle cx="${px}" cy="${py}" r="2" fill="${color}"><title>${xml(v.date+' · '+display(v.value))}</title></circle>`;
  });
  return body+`<path d="${path}" fill="none" stroke="${color}" stroke-width="2"/>`
   +t(x+12,y+42,11,muted,`${display(values[0].value)} → ${display(values.at(-1).value)} · ${values.length} ${tr('дн.','days')}`);
 };
 let b=head(tr("Инженерная статистика ZeTer","ZeTer engineering overview"),tr("Данные на ","Snapshot: ")+date+" · "+a.n+" "+tr("проектов","projects"));
 const metrics=[[tr("Коммиты · всё время","Commits · all time"),c?.total],[tr("Коммиты · 30 дней","Commits · 30 days"),c?.periods?.["30"]],[tr("Активных дней · год","Active days · year"),c?.activeDays],[tr("Скачивания файлов","Asset downloads"),a.downloads],[tr("Релизы / предрелизы","Releases / pre-releases"),a.stable===null||a.pre===null?null:format(a.stable)+" / "+format(a.pre)],[tr("Объединённые PR","Merged PRs"),a.merged],[tr("CI success · 30 дней","CI success · 30 days"),pct(a.ciRate)],[tr("Звёзды / форки","Stars / forks"),a.stars===null||a.forks===null?null:format(a.stars)+" / "+format(a.forks)],[tr("Подписчики","Followers"),data.followers]];
 metrics.forEach(([label,v],i)=>{const x=28+(i%3)*306,y=82+Math.floor(i/3)*86;b+=rect(x,y,292,74,surface,9)+t(x+14,y+23,13,muted,label)+t(x+14,y+54,26,ac,typeof v==="string"?v:format(v),700);});
 b+=t(28,357,12,muted,tr("Покрытие данных: коммиты / релизы / CI","Coverage: commits / releases / CI")+` ${a.known.commits}/${a.n} · ${a.known.releases}/${a.n} · ${a.known.ci}/${a.n}`)+t(28,378,12,muted,tr("Скачивания — файлы релизов, не уникальные пользователи. CI = успехи / (успехи + ошибки).","Downloads are release assets, not unique users. CI = success / (success + failure)."));
 const overview=svg(398,b,"ZeTer engineering overview");
 b=head(tr("Активность разработки","Development activity"),tr("365 дней · UTC · только коммиты аккаунта","365 days · UTC · account-linked commits only"));
 const base=Date.parse(date+"T00:00:00Z"),days=c?.daily??{},known=!!c&&Number.isFinite(base);const cell=14,startX=62,startY=94;
 if(known){const first=base-364*86400000,shift=(new Date(first).getUTCDay()+6)%7,gridStart=first-shift*86400000,max=Math.max(1,...Object.values(days));const levels=dark?[empty,"#164f4d","#167f73","#28ad98","#43d6c6"]:[empty,"#b6ded8","#77c5b9","#269b8c","#087d72"];for(let i=0;i<371;i++){const ms=gridStart+i*86400000;if(ms<first||ms>base)continue;const d=new Date(ms).toISOString().slice(0,10),v=days[d]??0,w=Math.floor(i/7),dy=i%7,lev=v===0?0:Math.min(4,Math.max(1,Math.ceil(4*Math.sqrt(v/max))));b+=`<g><title>${xml(d+" · "+v)}</title>${rect(startX+w*cell,startY+dy*cell,11,11,levels[lev],2)}</g>`;if(d.endsWith("-01"))b+=t(startX+w*cell,startY-9,10,muted,d.slice(0,7));} }
 else b+=rect(28,92,904,105,surface,9)+t(48,147,17,muted,tr("Нет полного набора истории коммитов","Complete commit history unavailable"));
 const periods=[7,30,90,365].map(n=>n+"d: "+format(c?.periods?.[n])).join("   ·   ");b+=t(28,224,14,fg,periods,600)+t(28,248,14,fg,tr("Текущая серия / рекорд (за год): ","Current / longest streak (year): ")+format(c?.currentStreak)+" / "+format(c?.longestStreak)+" "+tr("дн.","days"));
 b+=t(28,281,16,fg,tr("Коммиты по календарным месяцам","Commits per calendar month"),700);
 const months=c?.months??[];const maxM=Math.max(1,...months.map(m=>m.count));months.forEach((m,i)=>{const x=43+i*74,h=m.count/maxM*91;b+=rect(x,400-h,46,h,ac,3)+t(x+23,393-h,11,fg,format(m.count),400,"middle")+t(x+23,417,11,muted,m.month.slice(2),400,"middle");});if(!months.length)b+=t(28,330,16,muted,tr("Данные недоступны","Data unavailable"));
 b+=t(28,441,11,muted,tr("Текущий месяц неполный; календарь не равен всем contributions на GitHub.","Current month is partial; this is not all GitHub contributions."));
 const activity=svg(458,b,"Development activity");
 b=head(tr("Языки и активность проектов","Languages and project activity"),tr("GitHub Linguist · байты, не строки кода · рейтинг по коммитам за 30 дней","GitHub Linguist · bytes, not lines · ranking by 30-day commits"));
 const ls=Object.entries(a.bytes).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0])),total=ls.reduce((s,x)=>s+x[1],0),top=ls.slice(0,7);if(ls.length>7)top.push([tr("Другие","Other"),ls.slice(7).reduce((s,x)=>s+x[1],0)]);
 b+=t(28,96,16,fg,tr("Языки по объёму","Languages by volume"),700);
 if(total>0){top.forEach(([n,v],i)=>{const y=117+i*25;b+=t(28,y+12,12,fg,n)+rect(172,y,255*v/total,14,ac,3)+t(466,y+12,12,fg,pct(100*v/total),400,"end");});}else b+=t(28,135,14,muted,tr("Нет полного набора данных","Complete data unavailable"));
 b+=t(505,96,16,fg,tr("Последний push","Last push"),700);
 const bins=[0,0,0,0];let bk=0;for(const r of a.rows){const d=(base-Date.parse(r.updated??""))/86400000;if(Number.isFinite(d)&&d>=0){bins[d<=7?0:d<=30?1:d<=90?2:3]++;bk++;}}
 ["0–7","8–30","31–90","90+"].forEach((n,i)=>{const y=117+i*25;b+=t(505,y+12,12,fg,n)+rect(575,y,270*bins[i]/Math.max(1,a.n),14,violet,3)+t(925,y+12,12,fg,format(bins[i]),400,"end");});b+=t(505,236,12,muted,`${tr("Известно","Known")}: ${bk}/${a.n}`);
 const ranked=projects.map(p=>({p,r:data.repositories?.[p.repo]??{}})).sort((x,y)=>(y.r.commits?.periods?.["30"]??-1)-(x.r.commits?.periods?.["30"]??-1)||x.p.name.localeCompare(y.p.name));
 b+=t(28,340,16,fg,tr("Активность всех проектов · 30 дней","All projects · 30-day activity"),700);const maxR=Math.max(1,...ranked.map(x=>x.r.commits?.periods?.["30"]??0));
 ranked.forEach(({p,r},i)=>{const y=360+i*26,v=r.commits?.periods?.["30"];b+=t(28,y+13,13,fg,p.name)+rect(335,y,Number.isFinite(v)?470*v/maxR:0,15,ac,3)+t(925,y+13,13,fg,format(v),400,"end");});
 const ranking=svg(382+ranked.length*26,b,"Languages and project activity");
 b=head(tr("Рост и использование","Growth and usage"),tr("История наблюдений начинается с первого сбора","Observed history begins with the first collection"));
 const kpis=[[tr("Просмотры · 14 дней","Views · 14 days"),a.views,a.known.views],[tr("Клонирования · 14 дней","Clones · 14 days"),a.clones,a.known.clones],[tr("Покрытие: проекты с отчётом","Coverage: projects with report"),a.cov,a.cov]];
 kpis.forEach(([label,v,k],i)=>{const x=28+i*306;b+=rect(x,82,292,78,surface,9)+t(x+14,105,12,muted,label)+t(x+14,137,24,ac,format(v),700)+t(x+278,149,11,muted,`${k}/${a.n}`,400,"end");});
 const hist=(data.history??[]).slice(-90);
 const series=[["stars",tr("Звёзды","Stars"),ac],["downloads",tr("Скачивания файлов релизов","Release asset downloads"),violet],["commits",tr("Коммиты","Commits"),ac]];
 series.forEach(([key,label,color],i)=>{
  b+=chart(28+i*306,176,label,hist.map(h=>({date:h.date,value:h[key],scope:h.scopeChanged?`historical:${h.date}`:h.scope?.join(',')})),color);
 });
 for(const [i,key,label,color] of [[0,'views',tr('Просмотры по дням','Daily views'),ac],[1,'clones',tr('Клонирования по дням','Daily clones'),violet]]){
  const daily=Object.entries(data.traffic?.[key]?.daily??{}).filter(([d])=>d<date);
  b+=chart(28+i*306,318,label,daily.map(([date,r])=>({date,value:r.count})),color);
 }
 b+=rect(640,318,292,127,surface,9)+t(652,341,13,fg,tr('Доступные источники','Data availability'),700);
 const sources=[[tr('Просмотры / клоны','Views / clones'),`${a.known.views}/${a.n} · ${a.known.clones}/${a.n}`],[tr('CI / покрытие','CI / coverage'),`${a.known.ci}/${a.n} · ${a.cov}/${a.n}`],[tr('PR / Issues','PR / issues'),`${a.known.pulls}/${a.n} · ${a.known.issues}/${a.n}`]];
 sources.forEach(([label,value],i)=>{b+=t(652,364+i*24,12,muted,label)+t(920,364+i*24,12,fg,value,600,'end');});
 const activityRank=projects.map(p=>[p.name,currentTraffic(data.repositories?.[p.repo]?.traffic?.views,date)])
  .filter(([,v])=>Number.isFinite(v)).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,5);
 b+=rect(28,460,292,159,surface,9)+t(40,483,13,fg,tr('Топ по просмотрам · 14 дней','Most views · 14 days'),700);
 if(!activityRank.length)b+=t(40,527,13,muted,tr('Данные недоступны','Data unavailable'));
 activityRank.forEach(([name,v],i)=>{b+=t(40,507+i*21,12,fg,name)+t(308,507+i*21,12,ac,format(v),600,'end');});
 const withCoverage=projects.map(p=>({p,series:hist.map(h=>{
  const v=h.coverage?.[p.repo];return {date:h.date,value:v?.total?100*v.covered/v.total:null};
 })})).filter(({series})=>series.some(r=>r.value!==null));
 withCoverage.slice(0,2).forEach(({p,series},i)=>{b+=chart(334+i*306,460,p.name,series,violet,{fixedRange:[0,100],display:pct});});
 if(!withCoverage.length)b+=rect(334,460,598,159,surface,9)+t(346,483,13,fg,tr('Динамика покрытия строк','Line coverage history'),700)+t(346,527,13,muted,tr('Отчётов покрытия пока нет','No coverage reports yet'));
 else b+=t(334,609,12,muted,tr('Покрытие строк · история остальных проектов в отчёте','Line coverage · see the report for the other projects'));
 b+=t(28,641,12,muted,tr('Пропуски на графиках означают дни без наблюдений.','Gaps in the charts indicate days without observations.'));
 const growth=svg(659,b,"Growth, traffic and coverage");return {overview,activity,projects:ranking,growth};
}

export function dashboardReport(data,projects,lang){
 const ru=lang==="ru",s=ru?"":"_EN",tr=(a,b)=>ru?a:b,a=aggregate(data,projects),c=data.commits??null,fmt=v=>Number.isFinite(v)?String(v):"—",pct=v=>Number.isFinite(v)?v.toFixed(1)+"%":"—";
 let out=`<!-- Generated by scripts/generate.mjs -->\n[${tr("Профиль","Profile")}](../README${s}.md) · [${tr("Состояние проектов","Project status")}](STATUS${s}.md)\n\n# ZeTer Engineering Dashboard\n\n${tr("Дата среза","Snapshot date")}: **${data.asOf??"—"}** · ${tr("Каталог","Catalog")}: ${projects.length}\n\n${tr("Прочерк — данные неполны или недоступны. Общая сумма публикуется только при полном охвате нужной метрики.","A dash means incomplete or unavailable data. Aggregates are published only when the metric covers the entire catalog.")}\n\n## ${tr("Общие показатели","Overview")}\n\n| ${tr("Метрика","Metric")} | ${tr("Значение","Value")} |\n| --- | ---: |\n`;
 for(const [k,v] of [[tr("Коммиты (всё время)","Commits (all time)"),c?.total],...([7,30,90,365].map(n=>[tr("Коммиты за ","Commits over ")+n+tr(" дней"," days"),c?.periods?.[n]])),[tr("Активные дни (365)","Active days (365)"),c?.activeDays],[tr("Текущая серия (365)","Current streak (365)"),c?.currentStreak],[tr("Длиннейшая серия (365)","Longest streak (365)"),c?.longestStreak],[tr("Скачивания файлов релизов","Release asset downloads"),a.downloads],[tr("Обычные релизы","Non-prerelease releases"),a.stable],[tr("Предрелизы","Pre-releases"),a.pre],[tr("Открытые PR","Open PRs"),a.openPR],[tr("Объединённые PR","Merged PRs"),a.merged],[tr("Закрытые без merge PR","Closed unmerged PRs"),a.closedPR],[tr("Открытые Issues","Open issues"),a.openIssues],[tr("Закрытые Issues","Closed issues"),a.closedIssues],[tr("Успешные CI (30 дней)","Successful CI (30 days)"),a.success],[tr("Ошибочные CI (30 дней)","Failed CI (30 days)"),a.failure],[tr("Прочие завершённые CI (30 дней)","Other completed CI (30 days)"),a.other],[tr("Доля успешных CI","CI success rate"),pct(a.ciRate)],[tr("Просмотры (14 дней)","Views (14 days)"),a.views],[tr("Клонирования (14 дней)","Clones (14 days)"),a.clones],[tr("Подписчики","Followers"),data.followers],[tr("Звёзды","Stars"),a.stars],[tr("Форки","Forks"),a.forks]])out+=`| ${k} | ${typeof v==="string"?v:fmt(v)} |\n`;
 out+=`\n## ${tr("Все проекты","All projects")}\n\n| ${tr("Проект","Project")} | ${tr("Коммиты всего / 30д","Commits total / 30d")} | ${tr("Релизы / предрелизы","Releases / pre")} | ${tr("Скачивания","Downloads")} | PR ${tr("merged / open","merged / open")} | Issues ${tr("open / closed","open / closed")} | CI ${tr("success / failure","success / failure")} |\n| --- | ---: | ---: | ---: | ---: | ---: | ---: |\n`;
 for(const p of projects){const r=data.repositories?.[p.repo]??{};out+=`| [${p.name}](https://github.com/zeter1/${p.repo}) | ${fmt(r.commits?.total)} / ${fmt(r.commits?.periods?.["30"])} | ${fmt(r.releases?.stable)} / ${fmt(r.releases?.pre)} | ${fmt(r.releases?.downloads)} | ${fmt(r.pulls?.merged)} / ${fmt(r.pulls?.open)} | ${fmt(r.issues?.open)} / ${fmt(r.issues?.closed)} | ${fmt(r.ci?.success)} / ${fmt(r.ci?.failure)} |\n`;}
 const trafficRows=projects.map(p=>[p.name,data.repositories?.[p.repo]?.traffic]);
 const profile=data.profileTraffic;
 if(profile)trafficRows.push([tr('Профиль zeter1','zeter1 profile'),profile.traffic]);
 const totalName=tr('Все проекты','All projects');
 out+=`\n## ${tr('Трафик GitHub','GitHub traffic')}\n\n${tr('Срез API за 14 дней по каждому репозиторию. Уникальные значения относятся к одному репозиторию за это окно.', 'Live 14-day API window per repository. Unique counts describe one repository in that window.')}\n\n| ${tr('Репозиторий','Repository')} | ${tr('Просмотры / уникальные','Views / unique')} | ${tr('Клоны / уникальные','Clones / unique')} |\n| --- | ---: | ---: |\n`;
 const apiWindow=v=>`${fmt(v?.count)} / ${fmt(v?.uniques)}${v?.asOf&&v.asOf!==data.asOf?` (${v.asOf})`:''}`;
 for(const [label,traffic] of [...trafficRows,[totalName,{views:{count:a.views},clones:{count:a.clones}}]]){
  out+=`| ${label} | ${apiWindow(traffic?.views)} | ${apiWindow(traffic?.clones)} |\n`;
 }
 out+=`\n${tr('Суммы за завершённые дни UTC. Для неполного периода указана сумма только по наблюдаемым дням и их количество.', 'Totals cover completed UTC days. A partial period shows the subtotal and its number of observed days.')}\n`;
 for(const [kind,label] of [['views',tr('Просмотры по периодам','Views by period')],['clones',tr('Клоны по периодам','Clones by period')]]){
  out+=`\n### ${label}\n\n| ${tr('Репозиторий','Repository')} | ${TRAFFIC_WINDOWS.join(' | ')} |\n| --- |${' ---: |'.repeat(TRAFFIC_WINDOWS.length)}\n`;
  for(const [label,row] of [...trafficRows,[totalName,data.traffic]]){
   const cells=TRAFFIC_WINDOWS.map(n=>{
    const w=row?.[kind]?.windows?.[n];
    return w?.count!=null?fmt(w.count):w?.days?`${w.observed} (${w.days}/${n})`:'—';
   });
   out+=`| ${label} | ${cells.join(' | ')} |\n`;
  }
 }
 out+=`\n${tr('Дневные значения просмотров, клонов и их уникальных счётчиков доступны в', 'Daily views, clones and their unique counters are available in')} [data/dashboard-traffic.json](../data/dashboard-traffic.json).\n`;
 const coverageCell=v=>v?.total>0?`${pct(100*v.covered/v.total)} (${v.covered}/${v.total})`:'—';
 out+=`\n## ${tr('Покрытие тестами','Test coverage')}\n\n| ${tr('Проект','Project')} | ${tr('Строки','Lines')} | ${tr('Ветви','Branches')} | ${tr('Тесты: всего / прошли / ошибки / пропуски','Tests: total / passed / failed / skipped')} | ${tr('Проверено (UTC)','Checked (UTC)')} | SHA / CI |\n| --- | ---: | ---: | ---: | --- | --- |\n`;
 for(const p of projects){
  const v=data.repositories?.[p.repo]?.coverage;
  const counts=v?.tests ? ['total','passed','failed','skipped'].map(k=>fmt(v.tests[k])).join(' / ') : '—';
  out+=`| ${p.name} | ${coverageCell(v)} | ${coverageCell(v?.branches)} | ${counts} | ${v?.checkedAt?.slice(0,10)??'—'} | ${v?`[\`${v.sha.slice(0,12)}\`](${v.url})`:'—'} |\n`;
 }
 const coverageHistory=(data.history??[]).slice(-30).reverse().flatMap(h=>projects.flatMap(p=>{
  const v=h.coverage?.[p.repo];
  return v?[[h.date,p.name,coverageCell(v),coverageCell(v.branches),v]]:[];
 }));
 if(coverageHistory.length){
  out+=`\n### ${tr('Последние наблюдения покрытия','Recent coverage observations')}\n\n| ${tr('Дата UTC','UTC date')} | ${tr('Проект','Project')} | ${tr('Строки','Lines')} | ${tr('Ветви','Branches')} | SHA / CI |\n| --- | --- | ---: | ---: | --- |\n`;
  for(const [date,label,lines,branches,v] of coverageHistory)out+=`| ${date} | ${label} | ${lines} | ${branches} | [\`${v.sha.slice(0,12)}\`](${v.url}) |\n`;
 }
 out+=`\n## ${tr("Языки по объёму кода","Languages by code size")}\n\n| ${tr("Язык","Language")} | ${tr("Байты","Bytes")} |\n| --- | ---: |\n`;
 for(const [k,v] of Object.entries(a.bytes).sort((x,y)=>y[1]-x[1]))out+=`| ${k.replace(/\|/g,"\\|")} | ${v} |\n`;if(!Object.keys(a.bytes).length)out+=`| ${tr("Нет полного среза","No complete snapshot")} | — |\n`;
 out+=`\n## ${tr("История наблюдений","Observed history")}\n\n| ${tr('Дата UTC','UTC date')} | ${tr('Проекты','Projects')} | ${tr('Звёзды','Stars')} | ${tr('Форки','Forks')} | ${tr('Подписчики','Followers')} | ${tr('Коммиты','Commits')} | ${tr('Скачивания','Downloads')} | ${tr('Релизы','Releases')} | ${tr('Просмотры 14д','Views 14d')} | ${tr('Клоны 14д','Clones 14d')} | ${tr('PR объединены','Merged PRs')} | ${tr('Issues открыты','Open issues')} | CI ✓ / ✗ |\n| --- |${' ---: |'.repeat(12)}\n`;
 for(const h of (data.history??[]).slice(-90).reverse())out+=`| ${h.date} | ${[h.projects,h.stars,h.forks,h.followers,h.commits,h.downloads,h.releases,h.views,h.clones,h.pulls?.merged,h.issues?.open].map(fmt).join(' | ')} | ${fmt(h.ci?.success)} / ${fmt(h.ci?.failure)} |\n`;
 out+=`\n## ${tr("Методика и ограничения","Methodology and limitations")}\n\n${tr("Коммиты: REST commits с author=zeter1, только история основных веток на зафиксированных SHA, уникальные SHA по каталогу; исключён сам профиль. Календарь и серии основаны на UTC-днях с коммитами за 365 дней; месяцы — календарные, текущий неполный. Это не все contributions GitHub и не число строк кода.","Commits: REST commits with author=zeter1, default-branch history at captured SHAs, unique SHAs across the catalog; profile repository excluded. Calendar/streaks use UTC commit days over 365 days; calendar months, current partial. This is not all GitHub contributions or lines of code.")}\n\n${tr("Релизы: все опубликованные записи, не черновики; счётчики файлов Assets, включая служебные файлы, не уникальные пользователи. PR/Issues — по репозиториям, не только автора. CI — завершённые запуски всех workflow за 30 дней; процент = success/(success+failure), остальные отдельно. Не доказательство качества приложения.","Releases: all published non-draft entries; Asset download counters including auxiliary files, not unique users. PR/issues are repository-wide, not author-only. CI: completed runs of all workflows over 30 days; rate = success/(success+failure), others separate. Not proof of application quality.")}\n\n${tr("Языки: байты GitHub Linguist, не уровень навыка. Трафик: API за 14 дней; уникальные посетители не суммируются. Доступ к трафику может требовать отдельного токена. Покрытие — только машиночитаемые отчёты артефактов успешного запуска для текущего SHA; общая доля покрытия не вычисляется.","Languages: GitHub Linguist bytes, not skill level. Traffic: API 14-day window; unique visitors are not summed. Traffic may require a separate token. Coverage: only machine-readable artifacts from a successful run at current SHA; no global coverage percentage.")}\n\n${tr("История — только реальные ежедневные наблюдения, удалённые релизы и переписанная история могут снижать счётчики. Подробные данные:","History is real daily observations only; removed releases and rewritten history may reduce counts. Raw data:")} [data/dashboard.json](../data/dashboard.json).\n`;
 const issues=projects.flatMap(p=>(data.repositories?.[p.repo]?.unavailable??[]).map(x=>p.name+": "+x));
 issues.push(...(profile?.unavailable??[]).map(issue=>`zeter1: ${issue}`));
 if(issues.length)out+=`\n## ${tr("Недоступные источники","Unavailable sources")}\n\n`+issues.map(x=>"- "+x).join("\n")+"\n";
 return out;
}
