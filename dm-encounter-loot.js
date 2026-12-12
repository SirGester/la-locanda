/* Tesori: regole DMG2024 pp.120–121,218,326–331; preferenze MM2025 p.6.
 * Solo calcolo puro: niente storage, rete, schede o tracker. Nessun nome oggetto inventato.
 */
(function(root){'use strict';
const node=typeof module==='object'&&module.exports;
const C=node?require('./dm-encounter-catalog'):root.DMEncounterCatalog;
const B=node?require('./dm-encounter-budget'):root.DMEncounterBudget;
const T=node?require('./dm-encounter-treasure-data'):root.DMTreasureData;
const M=node?require('./dm-encounter-treasure-items'):root.DMTreasureItems;
const themes=['arcana','armaments','implements','relics'];
const rarities=['common','uncommon','rare','veryRare','legendary'];
const labels={arcana:'Arcana',armaments:'Armamenti',implements:'Strumenti',relics:'Reliquie',common:'Comune',uncommon:'Non comune',rare:'Raro',veryRare:'Molto raro',legendary:'Leggendario',individual:'Individuale',any:'Qualsiasi tema',none:'Nessun interesse per il tesoro'};
const individual=[{n:3,d:6,m:1,unit:'MO',avg:10},{n:2,d:8,m:10,unit:'MO',avg:90},{n:2,d:10,m:10,unit:'MP',avg:110},{n:2,d:8,m:100,unit:'MP',avg:900}];
const hoards=[{n:2,d:4,m:100,unit:'MO',avg:500,items:[1,4,-1]},{n:8,d:10,m:100,unit:'MO',avg:4400,items:[1,3,0]},{n:8,d:8,m:10000,unit:'MO',avg:360000,items:[1,4,0]},{n:6,d:10,m:10000,unit:'MO',avg:330000,items:[1,6,0]}];
const rarityLimits=[[54,91,100,100,100],[30,81,98,100,100],[11,34,70,93,100],[0,0,20,64,100]];

function integer(n,min,max,label){if(!Number.isSafeInteger(n)||n<min||n>max)throw Error(label+' non valido.');return n;}
const tier=n=>n<5?0:n<11?1:n<17?2:3;
function rarity(level,d100){integer(level,1,20,'Livello per rarità');integer(d100,1,100,'d100');return rarities[rarityLimits[tier(level)].findIndex(x=>d100<=x)];}
function context(input){
 if(!input||!Array.isArray(input.groups)||!input.groups.length||input.groups.length>100)throw Error('Componi uno scontro con almeno una creatura.');
 const budgets=B.budgets(input.levels),seen=new Set();
 const groups=input.groups.map(g=>{const e=C.entries.find(e=>e.id===g?.id);if(!e||seen.has(e.id))throw Error('Creatura sconosciuta o duplicata.');seen.add(e.id);integer(g.count,1,1000,'Quantità');if(g.inLair!==undefined&&typeof g.inLair!=='boolean')throw Error('Indicazione tana non valida.');const p=T.entries[e.id];return {id:e.id,name:e.nameIt||e.nameEn,count:g.count,cr:e.cr,xp:g.inLair&&e.xpInLair!==null?e.xpInLair:e.xp,inLair:g.inLair===true,preferences:[...p.values],source:{pdfPage:p.pdfPage,printedPage:p.printedPage,method:p.method},defaultIndividual:p.values.includes('individual')};});
 let xp=groups.reduce((s,g)=>s+g.count*g.xp,0);
 // Classificazione monetaria Locanda sul totale reale, non sul target del generatore.
 const difficulty=xp===0?'nessuna':xp<budgets.bassa?'sotto_bassa':xp<budgets.moderata?'bassa':xp<budgets.alta?'moderata':xp===budgets.alta?'alta':'oltre_alta';
 return {levels:[...input.levels],groups,xp,budgets,difficulty,sourceSignature:JSON.stringify({levels:input.levels,groups:groups.map(({id,count,inLair})=>({id,count,inLair}))})};
}
function prng(seed){let a=seed;return()=>{a=(a+0x6d2b79f5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t^=t+Math.imul(t^(t>>>7),61|t);return((t^(t>>>14))>>>0)/4294967296;};}
function randomSeed(){if(root.crypto?.getRandomValues){const a=new Uint32Array(1);root.crypto.getRandomValues(a);return a[0];}return Math.floor(Math.random()*4294967296);}
function generate(input,options={}){
 const c=context(input),o=options;
 if(!['official','locanda'].includes(o.mode))throw Error('Scegli modalità da manuale o Locanda.');
 if(!['individual','hoard'].includes(o.kind))throw Error('Scegli tesoro individuale o accumulato.');
 if(o.rich!==undefined&&typeof o.rich!=='boolean')throw Error('Indicazione accumulatore non valida.');
 if(o.kind!=='hoard'&&o.rich)throw Error('Il raddoppio è disponibile soltanto per un tesoro accumulato.');
 const seed=o.seed===undefined?randomSeed():integer(o.seed,0,4294967295,'Seme'),rng=prng(seed),die=d=>Math.floor(rng()*d)+1;
 const dice=(n,d)=>Array.from({length:n},()=>die(d));
 let rows=[],magic=[],warnings=[],level=null,owner=null;
 if(o.kind==='individual'){
  const selected=o.selectedIds===undefined?c.groups.filter(g=>g.defaultIndividual).map(g=>g.id):o.selectedIds;
  if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||selected.some(id=>!c.groups.some(g=>g.id===id)))throw Error('Seleziona almeno un gruppo di creature per il tesoro individuale.');
  rows=c.groups.filter(g=>selected.includes(g.id)).map(g=>{const rule=individual[tier(g.cr)],rolls=dice(rule.n,rule.d),amount=rolls.reduce((a,b)=>a+b,0)*rule.m*g.count;if(!g.defaultIndividual)warnings.push(g.name+': tesoro individuale scelto dal DM; indicazione nella fonte: '+(g.preferences.map(x=>labels[x]).join(', ')||'non specificata')+'.');return {id:g.id,name:g.name,count:g.count,cr:g.cr,formula:`${rule.n}d${rule.d} × ${rule.m} × ${g.count}`,rolls,unit:rule.unit,baseAmount:amount};});
  warnings.push('Un tiro per gruppo simile, moltiplicato per il numero di creature. Nessun oggetto magico automatico nel tesoro individuale.');
 }else{
  if(o.hoardConfirmed!==true)throw Error('Conferma che lo scontro dà accesso a un tesoro accumulato: non è automatico.');
  owner=c.groups.find(g=>g.id===o.ownerId);if(!owner)throw Error('Scegli il proprietario o leader del tesoro fra le creature dello scontro.');
  const unique=[...new Set(c.levels)];level=o.rarityLevel===undefined&&unique.length===1?unique[0]:integer(o.rarityLevel,1,20,'Livello per rarità (scelta DM nei gruppi misti)');
  if(unique.length>1)warnings.push('Gruppo di livelli diversi: livello '+level+' per la rarità scelto dal DM, non media ufficiale.');
  const rule=hoards[tier(owner.cr)],rolls=dice(rule.n,rule.d),copies=o.rich?2:1;
  rows=[{id:owner.id,name:owner.name,count:1,cr:owner.cr,formula:`${rule.n}d${rule.d} × ${rule.m}`+(copies===2?' × 2 (accumulatore)':''),rolls,unit:'MO',baseAmount:rolls.reduce((a,b)=>a+b,0)*rule.m*copies}];
  const itemRoll=die(rule.items[1]),itemCount=(itemRoll+rule.items[2])*copies;
  const preferred=owner.preferences.filter(x=>themes.includes(x));
  if(!preferred.length&&!owner.preferences.includes('any'))warnings.push(owner.name+': la fonte non indica un tesoro accumulato tematico. Presenza del tesoro e accessibilità sono scelte esplicite del DM.');
  if(preferred.length>1)warnings.push('Più temi in fonte: scelta casuale uniforme fra quelli indicati, convenzione dello strumento.');
  for(let i=0;i<itemCount;i++){
   const rarityRoll=die(100),r=rarity(level,rarityRoll),theme=preferred.length?preferred[die(preferred.length)-1]:themes[die(4)-1],itemRoll=die(100);
   const item=M.lookup(theme,r,itemRoll);
   magic.push({theme,rarity:r,rarityRoll,itemRoll,tablePrintedPages:[item.source.printedPage],resolution:'table_entry',name:item.nameEn,nameEn:item.nameEn,nameIt:null,nameLanguage:'en',tableEntryId:item.id,tableRange:[item.min,item.max],source:{...item.source}});
  }
  warnings.push('Quantità oggetti: '+itemRoll+' sul d'+rule.items[1]+(rule.items[2]?' − 1':'')+(copies===2?', poi × 2':'')+'. Rarità determinata dal livello dei PG, non dal GS.');
  if(o.rich)warnings.push('Tesoro raddoppiato su scelta esplicita del DM per un drago o altro accumulatore: monete e numero di oggetti × 2.');
  warnings.push('Nomi degli oggetti in inglese dalla tabella DMG2024. Alternative, varianti, tipo di arma/armatura e incantesimi, quando non univoci nella voce, restano da scegliere dal DM; nessuna traduzione italiana inventata. Consulta il manuale per proprietà e requisiti.');
 }
 const factor=o.mode==='official'?1:({nessuna:0,sotto_bassa:0.5,bassa:0.75,moderata:1,alta:1.5,oltre_alta:1.5}[c.difficulty]);
 rows=rows.map(row=>({...row,amount:Math.floor(row.baseAmount*factor)}));
 const coins={MO:0,MP:0};rows.forEach(row=>coins[row.unit]+=row.amount);
 if(o.mode==='locanda')warnings.push('Convenzione Locanda: sole monete × '+factor+' sulla fascia PE reale ('+c.difficulty+'); quantità e rarità degli oggetti non aumentano. Arrotondamento per difetto per gruppo. Oltre il budget alto non cresce ulteriormente.');
 warnings.push('Gear/equipaggiamento delle creature escluso dal valore. Il risultato non trasferisce monete o oggetti nelle schede.');
 return {schema:'la-locanda.loot',version:1,engine:'loot-v2-nomi',mode:o.mode,kind:o.kind,seed,sourceSignature:c.sourceSignature,encounter:c,ownerId:owner?.id||null,rarityLevel:level,factor,coins,goldEquivalent:coins.MO+coins.MP*10,rows,magic,warnings,sources:['DMG2024 pp.120–121: monete e quantità oggetti','DMG2024 p.218: rarità per livello','DMG2024 pp.326–331: riferimento alle tabelle tematiche','MM2025 p.6 e pagine indicate: preferenze tesoro'],replayOptions:{mode:o.mode,kind:o.kind,seed,selectedIds:o.kind==='individual'?rows.map(x=>x.id):undefined,ownerId:owner?.id,rarityLevel:level??undefined,rich:o.rich===true,hoardConfirmed:o.kind==='hoard'}};
}
function stale(result,input){try{return result.sourceSignature!==context(input).sourceSignature;}catch{return true;}}
function text(result){return [(result.mode==='official'?'DA MANUALE DMG2024':'PERSONALIZZATA LOCANDA')+' · '+(result.kind==='hoard'?'Tesoro accumulato':'Tesoro individuale'),'Seme: '+result.seed,'Monete: '+result.coins.MO+' MO, '+result.coins.MP+' MP',...result.magic.map((x,i)=>`Oggetto ${i+1}: ${x.name} (EN) · ${labels[x.theme]} · ${labels[x.rarity]} · d100 ${x.itemRoll} · DMG2024 p. ${x.tablePrintedPages.join('–')}`),...result.warnings.map(w=>'Nota: '+w),...result.sources].join('\n');}
const api={context,generate,rarity,stale,text,labels,themes,version:'loot-v2-nomi'};
if(node)module.exports=Object.freeze(api);else root.DMEncounterLoot=Object.freeze(api);
})(globalThis);
