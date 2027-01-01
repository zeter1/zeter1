import test from 'node:test';
import assert from 'node:assert/strict';
import {parseChangelog,renderCatalog} from './cards.mjs';
const p=(repo,kind)=>({repo,name:repo,kind,category:'test',ru:'Описание',en:'Description',stack:'JS'});
const render=(p,m,lang='ru')=>renderCatalog([p],{test:['Проекты','Projects']},lang,{projects:{[p.repo]:m}});
test('date is not version; version survives docs entry',()=>{const v=parseChangelog('# Log\n## 2026-12-30 — docs\n\nDocumentation changes only\n## 2026-12-29 — v2.1.0\n- A useful change in the application today.');assert.equal(v.version,'v2.1.0');assert.equal(v.entries.length,2);});
test('desktop releases, web/game main ZIP, hybrid both',()=>{for(const kind of ['desktop','web','game','hybrid']){const h=render(p('X',kind),{main:true,branch:'main',changelog:'CHANGELOG.md'});assert.equal(h.includes('X/releases'),['desktop','hybrid'].includes(kind));assert.equal(h.includes('X/archive/refs/heads/main.zip'),kind!=='desktop');assert.match(h,/X\/blob\/main\/CHANGELOG.md/);}});
test('missing main and unknown counters',()=>{const h=render(p('X','game'),{main:false});assert.doesNotMatch(h,/main\.zip/);assert.match(h,/не подтверждён/);assert.match(h,/Звёзды\*\*: —/);});
test('escape changelog and no direct binary links',()=>{const h=render(p('X','desktop'),{entries:[{title:'<script>bad</script>',excerpt:'x'}],stable:{tag:'v1',binary:false}},'en');assert.doesNotMatch(h,/<script>/);assert.match(h,/&lt;script&gt;/);assert.match(h,/without recognized Windows build/);assert.doesNotMatch(h,/releases\/download/);});
