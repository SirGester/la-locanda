/* Lettura esplicita e sola lettura della raccolta corrente; mai bozza, archivi v1 o ritratti. */
(function(root){'use strict';
function integer(value,min,max){if(value===null||value===undefined||String(value).trim()==='')return null;const n=Number(value);return Number.isInteger(n)&&n>=min&&n<=max?n:null;}
function list(raw,deps){
 if(raw===null)return {entries:[],issues:[]};
 if(typeof raw!=='string'||raw.length>50*1024*1024)throw Error('Raccolta troppo grande o non leggibile. Usa Le mie schede → Sicurezza archivi.');
 let book;try{book=deps.storage.structure(JSON.parse(raw));}catch{throw Error('Raccolta corrente non leggibile o non compatibile. Nessun dato modificato. Usa Le mie schede → Sicurezza archivi.');}
 const entries=[],issues=[];
 for(const record of book.records){try{
  const s=deps.clean(structuredClone(record.state)),name=String(s.name||'Personaggio senza nome').trim()||'Personaggio senza nome';
  if(name.length>100||/[\u0000-\u001f]/.test(name))throw Error('nome troppo lungo o non valido per il tracker');
  const derived=deps.engine.derived(s),manualHP=String(s.hp??'').trim()!=='',manualInitiative=String(s.initiative??'').trim()!=='';
  const hpMax=integer(manualHP?s.hp:derived.hp,1,100000),initiativeBonus=integer(manualInitiative?s.initiative:derived.initiative,-100,100),level=deps.engine.level?deps.engine.level(s):1;
  const warnings=[];if(hpMax===null)warnings.push('PF massimi da inserire manualmente');if(initiativeBonus===null)warnings.push('bonus iniziativa da verificare');if(manualHP)warnings.push('PF manuali della scheda');if(manualInitiative)warnings.push('iniziativa annotata nella scheda: verificarne il significato');if(derived.initiativeAdvantage)warnings.push('vantaggio all’iniziativa indicato dal motore; tiro al tavolo');
  entries.push({id:record.id,name,className:String(s.class||''),level,hpMax,initiativeBonus,warnings});
 }catch{issues.push('Una scheda non è trasferibile (dati non validi o nome oltre100caratteri). Controllala in Le mie schede.');}}
 return {entries,issues};
}
function selected(entries,ids){if(!Array.isArray(ids)||!ids.length)throw Error('Seleziona almeno una scheda.');if(new Set(ids).size!==ids.length)throw Error('Selezione duplicata.');return ids.map(id=>{const e=entries.find(e=>e.id===id);if(!e)throw Error('Selezione non più disponibile: aggiorna la lista.');return {name:e.name,kind:'pg',hpMax:e.hpMax,initiative:null,sourceId:null};});}
const api=Object.freeze({list,selected});if(typeof module==='object'&&module.exports)module.exports=api;else root.DMEncounterCharacters=api;
})(globalThis);
