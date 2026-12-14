/* Ricerca e suggerimenti originali Locanda. Nessuna nuova regola o modifica ai dati. */
(function(root){'use strict';
const node=typeof module==='object'&&module.exports,C=node?require('./dm-encounter-catalog'):root.DMEncounterCatalog,G=node?require('./dm-encounter-generator'):root.DMEncounterGenerator;
const byId=new Map(C.entries.map(e=>[e.id,e])),name=e=>e.nameIt||e.nameEn;
const fold=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('it').replace(/[’'`ʼ–—-]/g,' ').replace(/\s+/g,' ').trim();
const indexed=[...C.entries].sort((a,b)=>name(a).localeCompare(name(b),'it')).map(e=>({e,text:fold([e.nameIt,e.nameEn,e.id].filter(Boolean).join(' '))}));
function parse(value){
 if(typeof value!=='string'||value.length>120)return {quantity:1,query:'',error:'Ricerca troppo lunga o non valida (massimo 120 caratteri).'};
 const raw=value.trim();let quantity=1,query=raw;
 if(/^[+\-]?\d/.test(raw)){
  const match=raw.match(/^(\d+)\s*(.*)$/);
  if(!match||/^[\d.,+\-]/.test(match[2]))return {quantity:1,query:'',error:'Usa una quantità intera da 1 a 1000 seguita dal nome: per esempio 4 scheletri.'};
  quantity=Number(match[1]);query=(match[2]||'').trim().replace(/^(?:×\s*|x(?:\s+|$))/i,'');
  if(!Number.isSafeInteger(quantity)||quantity<1||quantity>1000)return {quantity:1,query:'',error:'La quantità deve essere un intero da 1 a 1000.'};
  if(!query)return {quantity,query:'',error:'Dopo la quantità scrivi il nome della creatura.'};
 }
 return {quantity,query,error:null};
}
function forms(term){const out=[term];if(term.endsWith('i'))out.push(term.slice(0,-1)+'o',term.slice(0,-1)+'e');if(term.endsWith('e'))out.push(term.slice(0,-1)+'a');if(term.endsWith('chi')||term.endsWith('ghi'))out.push(term.slice(0,-2)+'o');return out;}
function search(value){const p=parse(value);if(p.error)return {...p,entries:[],pluralFallback:false};const terms=fold(p.query).split(' ').filter(Boolean);let entries=indexed.filter(x=>terms.every(t=>x.text.includes(t))).map(x=>x.e),pluralFallback=false;
 if(!entries.length&&terms.length){entries=indexed.filter(x=>terms.every(t=>forms(t).some(v=>x.text.split(' ').some(w=>w===v)))).map(x=>x.e);pluralFallback=entries.length>0;}
 return {...p,entries,pluralFallback};
}
function clean(groups){return G.resolve(groups).map(g=>({id:g.id,count:g.count,inLair:g.inLair}));}
function integer(v,min,max){if(!Number.isInteger(v)||v<min||v>max)throw Error('Quantità o limite non valido.');return v;}
function add(groups,id,quantity){integer(quantity,1,1000);if(!byId.has(id))throw Error('Creatura non disponibile.');const next=clean(groups),existing=next.find(g=>g.id===id);if(existing){integer(existing.count+quantity,1,1000);existing.count+=quantity;}else next.push({id,count:quantity,inLair:false});return clean(next);}
function options(o){if(!o||typeof o!=='object')throw Error('Configurazione non valida.');G.evaluate(o.levels,[],o.difficulty);integer(o.maxKinds,1,3);integer(o.maxCreatures,1,20);for(const k of ['avoidStronger','coherent','inLair'])if(typeof o[k]!=='boolean')throw Error('Opzione non valida.');for(const [k,key]of [['habitat','habitats'],['type','type']])if(typeof o[k]!=='string'||(o[k]&&!C.entries.some(e=>key==='habitats'?e.habitats.includes(o[k]):e.type===o[k])))throw Error('Filtro non valido.');return {levels:[...o.levels],difficulty:o.difficulty,habitat:o.habitat,type:o.type,maxKinds:o.maxKinds,maxCreatures:o.maxCreatures,coherent:o.coherent,avoidStronger:o.avoidStronger,inLair:o.inLair};}
function fingerprint(o,groups){return JSON.stringify([o,groups]);}
function suggest(input,groups){const o=options(input),gs=clean(groups),score=G.evaluate(o.levels,gs,o.difficulty),token=fingerprint(o,gs),candidates=[];
 if(!score.remaining)return {status:'al_budget',score,proposals:[]};
 const families=new Set(gs.map(g=>byId.get(g.id).family));
 function keep(op,id,count,next){const after=G.evaluate(o.levels,next,o.difficulty);if(Math.abs(after.remaining)>=Math.abs(score.remaining))return;candidates.push({key:op+':'+id+':'+count,op,id,count,inLair:gs.find(g=>g.id===id)?.inLair??(o.inLair&&byId.get(id).xpInLair!==null),beforeXP:score.xp,afterXP:after.xp,remaining:after.remaining,token,groups:next});}
 if(score.remaining>0){
  for(const e of C.entries){const old=gs.find(g=>g.id===e.id),lair=old?old.inLair:o.inLair&&e.xpInLair!==null,cost=lair?e.xpInLair:e.xp;
   if(!e.verified||cost<=0||cost>score.remaining||(o.type&&e.type!==o.type)||(o.habitat&&!e.habitats.includes(o.habitat)&&!e.habitats.includes('any'))||(o.avoidStronger&&e.cr>Math.min(...o.levels))||(o.coherent&&families.size&&(families.size>1||!families.has(e.family))))continue;
   if(gs.length>o.maxKinds||(!old&&gs.length>=o.maxKinds))continue;
   const count=Math.min(Math.floor(score.remaining/cost),o.maxCreatures-score.creatures,1000-(old?.count||0));if(count<1)continue;
   const next=gs.map(g=>({...g}));if(old)next.find(g=>g.id===e.id).count+=count;else next.push({id:e.id,count,inLair:lair});keep('add',e.id,count,next);
  }
 }else{
  for(const g of gs){const e=byId.get(g.id),cost=g.inLair?e.xpInLair:e.xp;if(cost<=0)continue;
   const ideal=-score.remaining/cost,counts=new Set([1,Math.max(1,Math.min(g.count,Math.floor(ideal))),Math.max(1,Math.min(g.count,Math.ceil(ideal)))]);
   for(const count of counts){const next=gs.map(v=>({...v}));next.find(v=>v.id===g.id).count-=count;keep('remove',g.id,count,next.filter(v=>v.count>0));}
  }
 }
 candidates.sort((a,b)=>Math.abs(a.remaining)-Math.abs(b.remaining)||a.count-b.count||name(byId.get(a.id)).localeCompare(name(byId.get(b.id)),'it')||a.key.localeCompare(b.key));
 return {status:candidates.length?'proposte':'nessuna_proposta',score,proposals:candidates.slice(0,3)};
}
function apply(o,groups,p){const current=suggest(o,groups);const found=current.proposals.find(v=>v.key===p?.key&&v.token===p?.token);if(!found)throw Error('Suggerimento non più valido: controlla le proposte aggiornate.');return clean(found.groups);}
const api=Object.freeze({parse,fold,search,add,suggest,apply});if(node)module.exports=api;else root.DMEncounterAssistant=api;
})(globalThis);
