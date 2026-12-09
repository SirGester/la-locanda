/* Confine degli archivi versione 2: nessuna lettura/migrazione automatica degli archivi precedenti. */
window.PGStorage=(()=>{
'use strict';
const keys=Object.freeze({book:'locanda-schede-v2',draft:'locanda-bozza-v2',favorites:'locanda-preferiti-v2',pre:'locanda-v2-pre-'});
const previous=Object.freeze({book:'locanda-schede-v1',draft:'locanda-personaggio',pre:'locanda-v1-pre-'});
const databases=Object.freeze({portraits:'locanda-ritratti-v2',previousPortraits:'locanda-ritratti-v1',vault:'locanda-sicurezza-v2'});
const RULES='mdg2024-monoclasse-1-5',MAX=100;
const empty=()=>({version:2,rules:RULES,revision:0,activeId:null,records:[]});
function structure(data,old=false){if(!data||typeof data!=='object'||Array.isArray(data)||data.version!==(old?1:2)||!old&&data.rules!==RULES||!Number.isSafeInteger(data.revision)||data.revision<0||!Array.isArray(data.records)||data.records.length>MAX||data.records.some(r=>!r||typeof r.id!=='string'||!r.id||r.id.length>160||typeof r.state!=='object'||!r.state||Array.isArray(r.state))||new Set(data.records.map(r=>r.id)).size!==data.records.length||data.activeId!==null&&!data.records.some(r=>r.id===data.activeId))throw Error('Formato archivio non supportato o non valido. Nessun dato modificato.');return data;}
function snapshot(old=false){const k=old?previous:keys,out={};out[k.book]=localStorage.getItem(k.book);out[k.draft]=localStorage.getItem(k.draft);for(let i=0;i<localStorage.length;i++){const name=localStorage.key(i);if(name?.startsWith(k.pre))out[name]=localStorage.getItem(name);}return out;}
function backupKey(kind,id){if(!/^[a-z-]+$/.test(kind)||typeof id!=='string'||!id)throw Error('Identificativo copia precedente non valido.');return keys.pre+kind+'-'+id;}
return Object.freeze({keys,previous,databases,RULES,MAX,empty,structure,snapshot,backupKey});
})();
