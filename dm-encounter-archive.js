/* Archivio locale: nessuna nuova regola, rete o scrittura automatica. */
(function(r){'use strict';
const node=typeof module==='object'&&module.exports;
const D=node?require('./dm-encounter-document'):r.DMEncounterDocument,M=node?require('./dm-encounter-combat'):r.DMEncounterCombat,L=node?require('./dm-encounter-loot'):r.DMEncounterLoot;
const FORMAT='la-locanda-archivio-incontri',ENTRY='la-locanda-incontro-archiviato',VERSION=1,KEY='la-locanda.dm.archive.v1',MAX_ITEMS=50,MAX_BYTES=2000000;
const bytes=s=>new TextEncoder().encode(s).byteLength,copy=x=>JSON.parse(JSON.stringify(x));
function text(v,max,label){if(typeof v!=='string'||v.length>max||!v.trim()||/[\u0000-\u001f\u007f]/.test(v))throw Error(label+' non valido.');return v.trim();}
function integer(v,min,max,label){if(!Number.isSafeInteger(v)||v<min||v>max)throw Error(label+' non valido.');return v;}
function stable(x){if(Array.isArray(x))return '['+x.map(stable).join(',')+']';if(x&&typeof x==='object')return '{'+Object.keys(x).filter(k=>x[k]!==undefined).sort().map(k=>JSON.stringify(k)+':'+stable(x[k])).join(',')+'}';return JSON.stringify(x);}
function loot(x){if(x===null)return null;if(!x||x.schema!=='la-locanda.loot'||x.version!==1||x.engine!==L.version||!x.encounter||!x.replayOptions||!Number.isInteger(x.seed)||x.replayOptions.seed!==x.seed)throw Error('Bottino non compatibile o privo dei dati di riproduzione.');const result=L.generate({groups:x.encounter.groups,levels:x.encounter.levels},x.replayOptions);if(stable(result)!==stable(x))throw Error('Bottino modificato o non riproducibile con il motore attuale: nessun risultato sostituito.');return copy(result);}
function entry(x){if(!x||typeof x!=='object')throw Error('Incontro non valido.');const id=text(x.id,80,'Identificativo');if(!/^[a-zA-Z0-9_-]+$/.test(id))throw Error('Identificativo non valido.');const name=text(x.name,120,'Nome incontro'),created=integer(x.created,0,8640000000000000,'Data creazione'),updated=integer(x.updated,created,8640000000000000,'Data aggiornamento');const preparation=x.preparation===null?null:D.normalize(x.preparation).document,combat=x.combat===null?null:M.validate(x.combat),treasure=loot(x.loot);if(!preparation&&!combat&&!treasure)throw Error('Un incontro deve contenere almeno una sezione.');return {id,name,created,updated,preparation,combat,loot:treasure};}
function empty(){return {format:FORMAT,version:VERSION,revision:0,items:[]};}
function normalize(x){if(!x||x.format!==FORMAT||x.version!==VERSION)throw Error('Archivio non compatibile.');const revision=integer(x.revision,0,Number.MAX_SAFE_INTEGER,'Revisione');if(!Array.isArray(x.items)||x.items.length>MAX_ITEMS)throw Error('Massimo '+MAX_ITEMS+' incontri nell’archivio.');const items=x.items.map(entry);if(new Set(items.map(e=>e.id)).size!==items.length)throw Error('Identificativi duplicati: archivio non caricato.');const out={format:FORMAT,version:VERSION,revision,items};if(bytes(JSON.stringify(out))>MAX_BYTES)throw Error('Archivio troppo grande (massimo 2 MB). Esporta e riduci il numero di incontri.');return out;}
function decode(raw){if(typeof raw!=='string'||bytes(raw)>MAX_BYTES)throw Error('File troppo grande o non valido (massimo 2 MB).');try{return JSON.parse(raw);}catch{throw Error('JSON non valido.');}}
function parse(raw){return normalize(decode(raw));}
function load(raw){return raw===null?empty():parse(raw);}
function create({id,name,preparation=null,combat=null,loot:treasure=null},now){return entry({id,name,preparation,combat,loot:treasure,created:now,updated:now});}
function change(input,action){const a=normalize(input),old=a.items.find(e=>e.id===action.id);if(action.op==='add'){const n=entry(action.entry);if(a.items.some(e=>e.id===n.id))throw Error('Identificativo già presente.');a.items.push(n);}else{if(!old)throw Error('Incontro non più presente: aggiorna l’elenco.');if(action.op==='delete')a.items=a.items.filter(e=>e.id!==old.id);else if(action.op==='rename'){old.name=text(action.name,120,'Nome incontro');old.updated=Math.max(old.updated,action.now);}
 else if(['preparation','combat','loot'].includes(action.op)){old[action.op]=action.value;old.updated=Math.max(old.updated,action.now);}else throw Error('Operazione non valida.');}a.revision++;return normalize(a);}
function imports(raw,{id,now}){const x=decode(raw);let items=[],warnings=[];
 if(x?.format===FORMAT){items=normalize(x).items;for(const e of x.items)if(e.preparation)warnings.push(...D.normalize(e.preparation).warnings);}
 else if(x?.format===ENTRY&&x.version===VERSION){items=[entry(x.entry)];if(x.entry.preparation)warnings.push(...D.normalize(x.entry.preparation).warnings);}
 else if(x?.format===D.FORMAT){const result=D.normalize(x);warnings=result.warnings;items=[{name:(x.title||'').replace(/\s+/g,' ').trim()||'Composizione importata',preparation:result.document,combat:null,loot:null}];}
 else if(x?.format===M.FORMAT){items=[{name:'Combattimento importato',preparation:null,combat:M.validate(x),loot:null}];if(x.version<M.VERSION)warnings.push('Combattimento v'+x.version+' letto e normalizzato in v'+M.VERSION+'; originale non modificato.');}
 else if(x?.schema==='la-locanda.loot')items=[{name:'Bottino importato',preparation:null,combat:null,loot:loot(x)}];
 else throw Error('Formato non riconosciuto: usa un archivio, un incontro, una composizione, un combattimento o un bottino della Locanda. Non le schede PG.');
 return {items:items.map(e=>create({...e,id:id()},now)),warnings};}
function merge(input,items){const a=normalize(input);for(const e of items){const n=entry(e);if(a.items.some(old=>old.id===n.id))throw Error('Identificativo già presente.');a.items.push(n);}a.revision++;return normalize(a);}
// Una sola chiave, controllo ottimistico tra schede e verifica scrittura. Mai fallback distruttivo.
function persist(storage,expected,next){const payload=JSON.stringify(normalize(next));if(storage.getItem(KEY)!==expected)throw Error('Archivio cambiato in un’altra scheda. Aggiorna l’elenco e ripeti; nessun dato sovrascritto.');storage.setItem(KEY,payload);if(storage.getItem(KEY)!==payload)throw Error('Scrittura non confermata. Aggiorna l’elenco ed esporta un backup.');return payload;}
const api=Object.freeze({FORMAT,ENTRY,VERSION,KEY,MAX_ITEMS,MAX_BYTES,empty,entry,create,normalize,parse,load,loot,change,imports,merge,persist,stable,copy});if(node)module.exports=api;else r.DMEncounterArchive=api;
})(globalThis);
