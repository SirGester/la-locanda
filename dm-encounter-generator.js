(function(root){'use strict';
const B=typeof module==='object'&&module.exports?require('./dm-encounter-budget'):root.DMEncounterBudget;
const C=typeof module==='object'&&module.exports?require('./dm-encounter-catalog'):root.DMEncounterCatalog;
const byId=new Map(C.entries.map(e=>[e.id,e]));
function int(n,a,b,msg){if(!Number.isInteger(n)||n<a||n>b)throw Error(msg);return n;}
function resolved(groups){
 if(!Array.isArray(groups)||groups.length>100)throw Error('Composizione non valida.');
 const seen=new Set();return groups.map(g=>{const e=g&&byId.get(g.id);if(!e||!e.verified)throw Error('Creatura non presente nel catalogo verificato.');
 if(seen.has(e.id))throw Error('Riunisci le quantità della stessa creatura in una sola riga.');seen.add(e.id);
 int(g.count,1,1000,'Quantità non valida.');if(typeof g.inLair!=='boolean')throw Error('Specifica la variante tana.');
 if(g.inLair&&e.xpInLair===null)throw Error('Questa creatura non ha PE di tana distinti nel catalogo.');
 return {id:e.id,count:g.count,cr:e.cr,xp:g.inLair?e.xpInLair:e.xp,inLair:g.inLair};});
}
function evaluate(levels,groups,difficulty){const gs=resolved(groups);return {...B.evaluate(levels,gs,difficulty),groups:gs,catalogVersion:C.version,catalogComplete:C.complete};}
function signature(groups){return groups.map(g=>g.id+':'+g.count+':'+!!g.inLair).sort().join('|');}
function random(seed){let a=seed>>>0;return ()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function generate(opts){
 const {levels,difficulty,habitat='',type='',avoidStronger=true,inLair=false,maxKinds=3,maxCreatures=12,coherent=true,previous=''}=opts||{};
 const budget=B.budgets(levels)[difficulty];if(!Number.isFinite(budget))throw Error('Difficoltà non valida.');
 int(maxKinds,1,3,'Scegli da1a3tipi.');int(maxCreatures,1,20,'Scegli da1a20creature.');
 for(const b of [avoidStronger,inLair,coherent])if(typeof b!=='boolean')throw Error('Opzione non valida.');
 if(habitat&&!C.entries.some(e=>e.habitats.includes(habitat)))throw Error('Ambiente non valido.');
 if(type&&!C.entries.some(e=>e.type===type))throw Error('Tipo non valido.');
 const seed=opts.seed===undefined?Math.floor(Math.random()*4294967296):int(opts.seed,0,4294967295,'Seme non valido.');const rng=random(seed);
 const cost=e=>inLair&&e.xpInLair!==null?e.xpInLair:e.xp;
 const pool=C.entries.filter(e=>e.verified&&cost(e)>0&&cost(e)<=budget&&(!type||e.type===type)&&(!habitat||e.habitats.includes(habitat)||e.habitats.includes('any'))&&(!avoidStronger||e.cr<=Math.min(...levels)));
 if(!pool.length)return {status:'nessuna_proposta',reason:'Nessuna creatura del catalogo rispetta contemporaneamente questi filtri, i limiti di GS e il budget. Prova altri filtri o limiti.',seed,groups:[]};
 const possibilities=new Map();
 function keep(gs){const score=evaluate(levels,gs,difficulty);if(score.xp>budget)throw Error('Errore interno budget.');const sig=signature(gs);possibilities.set(sig,{...score,signature:sig,seed,coverage:score.xp/budget});}
 // Soluzioni monotipiche esaminate sempre,non solo affidate alla casualità.
 for(const e of pool)keep([{id:e.id,count:Math.min(maxCreatures,Math.floor(budget/cost(e))),inLair:inLair&&e.xpInLair!==null}]);
 for(let a=0;a<240;a++){
  const leader=pool[Math.floor(rng()*pool.length)];const subset=coherent?pool.filter(e=>e.family===leader.family):pool;
  const picked=new Map();let remaining=budget,count=0;
  while(count<maxCreatures){
   const eligible=subset.filter(e=>cost(e)<=remaining&&(picked.has(e.id)||picked.size<maxKinds));if(!eligible.length)break;
   const e=count===0?leader:eligible[Math.floor(rng()*eligible.length)];if(cost(e)>remaining)break;
   picked.set(e.id,(picked.get(e.id)||0)+1);remaining-=cost(e);count++;
  }
  if(count)keep([...picked].map(([id,count])=>({id,count,inLair:inLair&&byId.get(id).xpInLair!==null})));
 }
 let candidates=[...possibilities.values()];const max=Math.max(...candidates.map(x=>x.xp));candidates=candidates.filter(x=>x.xp>=max*.9);const others=candidates.filter(x=>x.signature!==previous);if(others.length)candidates=others;
 const chosen=candidates[Math.floor(rng()*candidates.length)];return {...chosen,status:'proposta',seed,limits:{maxKinds,maxCreatures,coherent,avoidStronger},note:chosen.coverage<.75?'Il catalogo e i vincoli scelti lasciano una parte consistente del budget inutilizzata.':null};
}
const api=Object.freeze({generate,evaluate,signature,resolve:resolved});if(typeof module==='object'&&module.exports)module.exports=api;else root.DMEncounterGenerator=api;
})(globalThis);
