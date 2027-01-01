// Pure rendering and changelog parsing.
export function parseChangelog(text){
 const entries=[];let active=null,fenced=false;
 for(const line of String(text||"").replace(/\r/g,"").split("\n")){
  if(/^\s*(```|~~~)/.test(line)){fenced=!fenced;continue;}if(fenced)continue;
  const h=line.match(/^##\s+(.+?)\s*$/);
  if(h){active=null;const title=h[1].replace(/[\[\]*`]/g,"").trim(),date=title.match(/\b20\d{2}-\d{2}-\d{2}\b/)?.[0]??null;
   const cleaned=title.replace(/20\d{2}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:\d{2})?)?/g,"");
   const version=cleaned.match(/(?:^|[\s—/·(])((?:v\d+(?:\.\d+)*(?:[-.][A-Za-z0-9]+)*|\d+\.\d+(?:\.\d+){0,3}(?:-[A-Za-z0-9.-]+)?|R\d+|build-[a-f0-9]+))(?=$|[\s—/·),])/i)?.[1]??null;
   if(date||version){if(entries.length===8)break;active={title:title.slice(0,200),date,version,excerpt:""};entries.push(active);}continue;
  }
  if(!active||active.excerpt||!line.trim()||/^#|^<!--|^\||^!|^<|^\*\*(?:Причина|Проверки|Подробности|Compatibility|Tests)/i.test(line))continue;
  const plain=line.replace(/^\s*[-*]\s+/,"").replace(/\[([^\]]+)\]\([^)]+\)/g,"$1").replace(/[*`]/g,"").trim();if(plain.length>35)active.excerpt=plain.slice(0,220)+(plain.length>220?"…":"");
 }return {version:entries.find(e=>e.version)?.version??null,entries:entries.slice(0,2)};
}

export function renderCatalog(projects,categories,lang,cards){
 const ru=lang==="ru",tr=(a,b)=>ru?a:b,esc=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const badge=(url,label,color,logo)=>`<a href="${esc(url)}"><img alt="${esc(label)}" src="https://img.shields.io/badge/${encodeURIComponent(label).replace(/-/g,"--")}-${color}?style=for-the-badge${logo?"&amp;logo="+logo:""}&amp;logoColor=white"></a>`;
 const link=(url,label)=>`<a href="${esc(url)}">${esc(label)}</a>`,stat=x=>Number.isInteger(x)&&x>=0?String(x):"—",rows=cards.projects??{};
 let out="\n";
 const recent=projects.filter(p=>rows[p.repo]?.updated).sort((a,b)=>rows[b.repo].updated.localeCompare(rows[a.repo].updated)||a.name.localeCompare(b.name)).slice(0,5);
 if(recent.length)out+=`**${tr("Недавно обновлены","Recently updated")}**: ${recent.map(p=>link("https://github.com/zeter1/"+p.repo,p.name)+" ("+esc(rows[p.repo].updated.slice(0,10))+")").join(" · ")}\n\n`;
 out+=`**${tr("Категории","Categories")}**: ${Object.entries(categories).filter(([cat])=>projects.some(p=>p.category===cat)).map(([cat,labels])=>link("#"+labels[ru?0:1].toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu,"").replace(/\s/g,"-"),labels[ru?0:1])).join(" · ")}\n\n`;
 for(const [cat,labels] of Object.entries(categories)){
  out+=`### ${labels[ru?0:1]}\n\n`;
  for(const p of projects.filter(p=>p.category===cat)){
   const u="https://github.com/zeter1/"+p.repo,m=rows[p.repo]??{},kind=p.kind??"source",desktop=kind==="desktop"||kind==="hybrid",web=["web","game","hybrid"].includes(kind),branch=m.branch??"main",zip=web&&m.main===true?`${u}/archive/refs/heads/main.zip`:null;
   const platform=kind==="game"?tr("Браузерная игра","Browser game"):kind==="web"?tr("Веб-приложение","Web application"):kind==="hybrid"?tr("Windows и браузер","Windows & browser"):desktop?"Windows":tr("Исходный код","Source code");
   out+=`#### <a href="${u}">${esc(p.name)}</a>\n\n${esc(p[lang])}\n\n`;
   const actions=[];
   if(p.demo)actions.push(badge(p.demo,kind==="game"?tr("Играть в браузере","Play in browser"):tr("Открыть в браузере","Open in browser"),"22863a","googlechrome"));
   if(desktop)actions.push(badge(u+"/releases",tr("Скачать","Download"),"22863a","github"));
   if(zip)actions.push(badge(zip,tr("Скачать ZIP","Download ZIP"),desktop?"59636e":"22863a"));
   if(!desktop&&!web&&m.branch)actions.push(badge(u+"/archive/refs/heads/"+encodeURIComponent(branch)+".zip",tr("Скачать исходники","Download source"),"59636e"));
   if(m.changelog)actions.push(badge(`${u}/blob/${encodeURIComponent(branch)}/${m.changelog.split("/").map(encodeURIComponent).join("/")}`,tr("Что нового","What's new"),"0969da"));
   actions.push(badge(u,tr("Репозиторий","Repository"),"59636e","github"),badge(u+"#readme",tr("Инструкция","Guide"),"59636e"));
   if(m.hasIssues!==false)actions.push(badge(u+"/issues",tr("Сообщить о проблеме","Report issue"),"59636e"));
   out+=actions.join(" ")+"\n\n";
   const release=m.stable?.tag,availability=m.stable?.binary;
   out+=`**${tr("Платформа","Platform")}:** ${platform} · **${tr("Состояние","Status")}:** ${m.archived?tr("Архив","Archived"):desktop?(release?(availability===false?tr("Стабильный релиз без распознанной Windows-сборки","Stable release without recognized Windows build"):availability===true?tr("Стабильная сборка опубликована","Stable build published"):tr("Стабильный релиз; наличие сборки уточняйте","Stable release; check build availability")):m.latest?.prerelease?tr("Только предварительный релиз в срезе","Pre-release only in snapshot"):m.releaseKnown?tr("Стабильная сборка не найдена","No stable build found"):tr("Релиз не проверен","Release not verified")):tr("Исходный код","Source code")}\n\n`;
   out+=`**${tr("Версия исходников","Source version")}:** ${esc(m.version??m.sha?.slice(0,8)??"—")} · **${tr("Обновлено","Updated")}:** ${esc(m.updated?.slice(0,10)??"—")}`;
   if(desktop)out+=` · **${tr("Стабильный релиз","Stable release")}:** ${release?link(u+"/releases",release):"—"}`;
   out+="\n\n";
   if(m.entries?.length){out+=`**${tr("Что нового","What's new")}**${!ru?" (original changelog)":""}:\n\n`;for(const e of m.entries.slice(0,2))out+=`- ${esc(e.title)}${e.excerpt?" — "+esc(e.excerpt):""}\n`;out+="\n";}
   else out+=`**${tr("Что нового","What's new")}:** ${(m.changelog?tr("Смотрите историю проекта по кнопке выше.","See the project history using the button above."):tr("Журнал изменений не подтверждён.","Changelog not verified."))}\n\n`;
   out+=`**${tr("Технологии","Technologies")}:** ${esc(p.stack)}${m.languages?.length?" · "+tr("Языки","Languages")+": "+esc(m.languages.join(", ")):""} · **${tr("Лицензия","License")}:** ${esc(m.license??"—")}\n\n`;
   const ci=m.ci?link(m.ci.url??u+"/actions",m.ci.status==="completed"?(m.ci.conclusion??"unknown"):m.ci.status):"—";
   out+=`**${tr("Звёзды","Stars")}:** ${stat(m.stars)} · **${tr("Скачивания файлов релизов","Release asset downloads")}:** ${stat(m.downloads)} · **${tr("Открытые Issues","Open issues")}:** ${stat(m.issues)} · **CI / HEAD:** ${ci}${p.evidence?" · "+link(p.evidence,tr("Технический обзор","Technical review")):""}\n\n`;
   if(web&&!zip)out+=`${tr("ZIP ветки main пока не подтверждён.","The main branch ZIP is not verified yet.")}\n\n`;
   const images=m.screenshots?.length?m.screenshots:p.screenshots??(p.screenshot?[p.screenshot]:[]);
   for(const [i,image] of images.entries())out+=`<a href="${esc(image)}"><img src="${esc(image)}" alt="${esc(p.name)} — ${tr("скриншот","screenshot")} ${i+1}" width="100%"></a>\n\n`;
   out+="---\n\n";
  }
 }return out.trimEnd()+"\n";
}
