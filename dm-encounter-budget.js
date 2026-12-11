/* Prototipo isolato: nessuna integrazione o pubblicazione.
 * Fonte: DMG2024 pp.114–116 (PDF117–119), tabella verificata visivamente.
 * I livelli1–20 sono quelli della tabella incontri, NON un'estensione delle schedePG.
 */
(function(root){
'use strict';
const rows = [
 [50,75,100],[100,150,200],[150,225,400],[250,375,500],
 [500,750,1100],[600,1000,1400],[750,1300,1700],[1000,1700,2100],
 [1300,2000,2600],[1600,2300,3100],[1900,2900,4100],[2200,3700,4700],
 [2600,4200,5400],[2900,4900,6200],[3300,5400,7800],[3800,6100,9800],
 [4500,7200,11700],[5000,8700,14200],[5500,10700,17200],[6400,13200,22000]
].map(r=>Object.freeze(r));
Object.freeze(rows);
const keys=Object.freeze(['bassa','moderata','alta']);
function integer(n,min,max,label){if(!Number.isSafeInteger(n)||n<min||n>max)throw new Error(label+' non valido.');return n;}
function levelsOf(levels){
 if(!Array.isArray(levels)||levels.length<1||levels.length>100)throw new Error('Inserisci da 1 a 100 personaggi.');
 return levels.map(n=>integer(n,1,20,'Livello'));
}
function budgets(levels){
 const ls=levelsOf(levels),out={bassa:0,moderata:0,alta:0};
 ls.forEach(n=>keys.forEach((k,i)=>out[k]+=rows[n-1][i]));
 return {...out,characters:ls.length,mixedLevels:new Set(ls).size>1,
  method:new Set(ls).size>1?'somma_per_personaggio_convenzione_progetto':'tabella_dmg2024'};
}
function evaluate(levels,groups,difficulty){
 const ls=levelsOf(levels),bs=budgets(ls);
 if(!keys.includes(difficulty))throw new Error('Difficoltà non valida.');
 if(!Array.isArray(groups)||groups.length>100)throw new Error('Elenco creature non valido.');
 let xp=0,count=0;const warnings=new Set(),blocks=new Set();
 for(const g of groups){
  if(!g||typeof g.id!=='string'||!g.id.trim())throw new Error('Identificatore creatura mancante.');
  integer(g.count,1,1000,'Quantità');integer(g.xp,0,200000,'PE');
  if(typeof g.cr!=='number'||!Number.isFinite(g.cr)||!([0,0.125,0.25,0.5].includes(g.cr)||Number.isInteger(g.cr)&&g.cr>=1&&g.cr<=30))throw new Error('GS non valido.');
  xp+=g.xp*g.count;count+=g.count;blocks.add(g.id);
  if(g.xp===0)warnings.add('creature_senza_pe');
  if(g.cr===0)warnings.add('creature_gs_zero');
  if(g.cr>Math.min(...ls))warnings.add('gs_superiore_al_livello_di_almeno_un_pg');
 }
 if(count>2*ls.length)warnings.add('molte_creature');
 if(blocks.size>3)warnings.add('molti_blocchi_statistiche');
 if(bs.mixedLevels)warnings.add('livelli_misti_convenzione_progetto');
 return {difficulty,budget:bs[difficulty],xp,remaining:bs[difficulty]-xp,
  status:xp>bs[difficulty]?'oltre_budget':xp===bs[difficulty]?'al_budget':'sotto_budget',
  creatures:count,statBlocks:blocks.size,budgets:bs,warnings:[...warnings],
  usesLegacyMultipliers:false,
  disclaimer:'Il confronto con il budget non garantisce la difficoltà reale. Terreno, capacità, tattiche e risorse richiedono la valutazione del DM.'};
}
const api=Object.freeze({version:'0.1-fonti-verificate',rows,keys,budgets,evaluate});
if(typeof module==='object'&&module.exports)module.exports=api;
else root.DMEncounterBudget=api;
})(typeof globalThis!=='undefined'?globalThis:this);
