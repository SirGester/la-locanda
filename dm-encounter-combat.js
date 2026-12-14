(function(root){'use strict';
const FORMAT='la-locanda-combattimento',VERSION=2,LIMIT=200;
function integer(n,min,max,label){if(!Number.isInteger(n)||n<min||n>max)throw Error(label+' non valido.');return n;}
function text(v,max,label){if(typeof v!=='string'||!v.trim()||v.length>max||/[\u0000-\u001f]/.test(v))throw Error(label+' non valido.');return v.trim();}
const CONDITIONS=Object.freeze({accecato:'Accecato',affascinato:'Affascinato',afferrato:'Afferrato',assordato:'Assordato',avvelenato:'Avvelenato',incapacitato:'Incapacitato',invisibile:'Invisibile',paralizzato:'Paralizzato',pietrificato:'Pietrificato',privo_di_sensi:'Privo di sensi',prono:'Prono',spaventato:'Spaventato',stordito:'Stordito',trattenuto:'Trattenuto'});
function effects(p){
 const ac=p.ac===null?null:integer(p.ac,0,100,'Classe Armatura');
 const tempHP=integer(p.tempHP,0,100000,'PF temporanei'),exhaustion=integer(p.exhaustion,0,6,'Livello di indebolimento');
 if(typeof p.concentration!=='boolean')throw Error('Concentrazione non valida.');
 if(!Array.isArray(p.conditions)||p.conditions.length>14||p.conditions.some(c=>!Object.hasOwn(CONDITIONS,c))||new Set(p.conditions).size!==p.conditions.length)throw Error('Condizioni non valide.');
 if(typeof p.effectNotes!=='string'||p.effectNotes.length>300||/[\u0000-\u001f]/.test(p.effectNotes))throw Error('Note effetti non valide (massimo 300 caratteri, una riga).');
 return {ac,tempHP,exhaustion,concentration:p.concentration,conditions:[...p.conditions].sort(),effectNotes:p.effectNotes};
}
const defaults=()=>({ac:null,tempHP:0,exhaustion:0,concentration:false,conditions:[],effectNotes:''});
function participant(p){
 if(!p||typeof p!=='object')throw Error('Partecipante non valido.');
 const id=text(p.id,60,'ID');if(!/^p[1-9]\d*$/.test(id))throw Error('ID non valido.');
 const name=text(p.name,100,'Nome');if(!['creatura','pg','alleato'].includes(p.kind))throw Error('Tipo non valido.');
 const initiative=p.initiative===null?null:integer(p.initiative,-100,100,'Iniziativa');
 const hpMax=p.hpMax===null?null:integer(p.hpMax,1,100000,'PF massimi');
 const hp=p.hp===null?null:integer(p.hp,0,100000,'PF attuali');
 if((hpMax===null)!==(hp===null)||(hp!==null&&hp>hpMax))throw Error('PF attuali e massimi incoerenti.');
 const sourceId=p.sourceId===null?null:text(p.sourceId,100,'Riferimento creatura');
 return {id,name,kind:p.kind,initiative,hpMax,hp,sourceId,...effects(p)};
}
function validate(s){
 if(!s||s.format!==FORMAT||![1,VERSION].includes(s.version))throw Error('Non è un combattimento della Locanda compatibile.');
 if(!Array.isArray(s.participants)||s.participants.length>LIMIT)throw Error('Massimo '+LIMIT+' partecipanti.');
 const participants=s.participants.map(p=>participant(s.version===1?{...defaults(),...p}:p)),ids=new Set(participants.map(p=>p.id));if(ids.size!==participants.length)throw Error('ID duplicati.');
 const nextId=integer(s.nextId,1,1000000000,'Contatore ID');if(participants.some(p=>Number(p.id.slice(1))>=nextId))throw Error('Contatore ID incoerente.');
 const round=integer(s.round,0,1000000,'Round');
 if(round===0?s.activeId!==null:!ids.has(s.activeId))throw Error('Turno corrente incoerente.');
 return {format:FORMAT,version:VERSION,round,activeId:s.activeId,nextId,participants};
}
function empty(){return {format:FORMAT,version:VERSION,round:0,activeId:null,nextId:1,participants:[]};}
function add(s,data){const n=validate(s);if(n.participants.length>=LIMIT)throw Error('Massimo '+LIMIT+' partecipanti.');
 n.participants.push(participant({id:'p'+n.nextId,name:data.name,kind:data.kind||'creatura',initiative:data.initiative??null,hpMax:data.hpMax??null,hp:data.hp??data.hpMax??null,sourceId:data.sourceId??null,...effects({...defaults(),...Object.fromEntries(Object.keys(defaults()).filter(k=>Object.hasOwn(data,k)).map(k=>[k,data[k]]))})}));n.nextId++;return validate(n);}
function reference(e){
 const c=e?.combat;if(!e?.verified||c?.verified!==true||c.source?.book!=='MM2025-EN'||c.source?.review!=='visuale')return null;
 integer(c.hpAverage,1,100000,'PF medi del catalogo');integer(c.initiativeBonus,-100,100,'Bonus iniziativa');integer(c.initiativeScore,-100,100,'Iniziativa fissa');
 // Il punteggio fisso è trascritto dalla fonte,non ricavato da10+bonus.
 return c;
}
function fromGroups(groups,catalog,options={}){
 const fixedInitiative=options.fixedInitiative??false;if(typeof fixedInitiative!=='boolean')throw Error('Modalità iniziativa non valida.');
 if(!Array.isArray(groups)||!groups.length)throw Error('Aggiungi almeno una creatura alla composizione.');
 let s=empty();const seen=new Set();
 for(const g of groups){const e=catalog.find(e=>e.id===g.id);if(!e||seen.has(g.id))throw Error('Composizione non valida.');seen.add(g.id);integer(g.count,1,LIMIT,'Quantità');
 if(s.participants.length+g.count>LIMIT)throw Error('Il tracker accetta al massimo '+LIMIT+' partecipanti: riduci la composizione.');
 const ref=reference(e);for(let i=1;i<=g.count;i++)s=add(s,{name:(e.nameIt||e.nameEn)+(g.count>1?' '+i:''),sourceId:e.id,hpMax:ref?.hpAverage??null,initiative:fixedInitiative?(ref?.initiativeScore??null):null});
 }return s;
}
function appendGroups(s,groups,catalog,options={}){
 const batch=fromGroups(groups,catalog,options);let n=validate(s);
 if(n.participants.length+batch.participants.length>LIMIT)throw Error('Massimo '+LIMIT+' partecipanti: nessuno aggiunto.');
 for(const p of batch.participants)n=add(n,p);return order(n);
}
function update(s,id,patch){const n=validate(s),i=n.participants.findIndex(p=>p.id===id);if(i<0)throw Error('Partecipante non trovato.');
 const allowed=['name','kind','initiative','hpMax','hp','ac','tempHP','exhaustion','concentration','conditions','effectNotes'];if(!patch||Object.keys(patch).some(k=>!allowed.includes(k)))throw Error('Modifica non valida.');
 n.participants[i]=participant({...n.participants[i],...patch});return validate(n);
}
function adjustHP(s,id,amount,heal){integer(amount,1,100000,'Quantità');if(typeof heal!=='boolean')throw Error('Operazione non valida.');
 const n=validate(s),p=n.participants.find(p=>p.id===id);if(!p)throw Error('Partecipante non trovato.');if(p.hp===null)throw Error('Imposta prima i PF massimi e attuali.');
 return update(n,id,{hp:Math.min(p.hpMax,Math.max(0,p.hp+(heal?amount:-amount)))});
}
function order(s){const n=validate(s);n.participants.sort((a,b)=>(b.initiative??-Infinity)-(a.initiative??-Infinity)||0);return n;}
function swapTie(s,id,delta){const n=validate(s);integer(delta,-1,1,'Direzione');if(!delta)throw Error('Direzione non valida.');const i=n.participants.findIndex(p=>p.id===id),j=i+delta;
 if(i<0||j<0||j>=n.participants.length||n.participants[i].initiative!==n.participants[j].initiative)throw Error('Puoi scambiare soltanto partecipanti adiacenti con la stessa iniziativa.');
 [n.participants[i],n.participants[j]]=[n.participants[j],n.participants[i]];return n;
}
function begin(s){const n=order(s);if(n.round)throw Error('Il combattimento è già avviato.');if(!n.participants.length)throw Error('Aggiungi almeno un partecipante.');
 if(n.participants.some(p=>p.initiative===null))throw Error('Inserisci tutte le iniziative prima del primo turno.');n.round=1;n.activeId=n.participants[0].id;return n;}
function next(s){const n=validate(s);if(!n.round)throw Error('Avvia prima il primo turno.');if(n.participants.some(p=>p.initiative===null))throw Error('Completa le iniziative dei nuovi partecipanti e riordina prima di proseguire.');
 const i=n.participants.findIndex(p=>p.id===n.activeId),j=(i+1)%n.participants.length;if(!j)integer(++n.round,1,1000000,'Round');n.activeId=n.participants[j].id;return n;}
function remove(s,id){const n=validate(s),i=n.participants.findIndex(p=>p.id===id);if(i<0)throw Error('Partecipante non trovato.');
 n.participants.splice(i,1);if(!n.participants.length){n.round=0;n.activeId=null;}else if(n.activeId===id)n.activeId=n.participants[i%n.participants.length].id;return validate(n);
}
function parse(raw){if(typeof raw!=='string'||raw.length>300000)throw Error('File troppo grande o non valido (massimo 300 KB di testo).');let s;try{s=JSON.parse(raw);}catch(e){throw Error('JSON non valido.');}return validate(s);}
const api=Object.freeze({FORMAT,VERSION,LIMIT,CONDITIONS,empty,validate,add,reference,fromGroups,appendGroups,update,adjustHP,order,swapTie,begin,next,remove,parse});if(typeof module==='object'&&module.exports)module.exports=api;else root.DMEncounterCombat=api;
})(globalThis);
