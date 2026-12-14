/* La Locanda di notte: solo tema visivo, nessuna decorazione o dato di gioco. */
(function(){'use strict';
const root=document.documentElement,KEY='la-locanda.appearance.v1';
let pref={theme:'light'};
try{const p=JSON.parse(localStorage.getItem(KEY));if(p&&['light','dark'].includes(p.theme))pref.theme=p.theme;}catch(e){}
root.dataset.locandaTheme=pref.theme;delete root.dataset.locandaEyes;
function mount(){
 const host=document.querySelector('.top-actions')||document.body;
 const button=document.createElement('button');button.id='night-settings';button.className='night-settings';button.type='button';button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls','night-dialog');host.append(button);
 const dialog=document.createElement('dialog');dialog.id='night-dialog';dialog.className='night-dialog';dialog.setAttribute('aria-labelledby','night-title');
 dialog.innerHTML='<form method="dialog"><div class="night-heading"><span class="eyebrow">ASPETTO DELLA LOCANDA</span><button class="night-close" aria-label="Chiudi aspetto">×</button></div><h2 id="night-title">La Locanda di notte</h2><p>Scegli il tema più comodo per il tuo tavolo.</p><button type="button" id="night-toggle" class="night-choice" aria-pressed="false"><span>Modalità scura</span><span class="night-switch" aria-hidden="true"></span></button><p class="night-footnote" id="night-note" role="status"></p><button class="night-done" value="close">Torna al tavolo</button></form>';
 document.body.append(dialog);
 const toggle=dialog.querySelector('#night-toggle'),note=dialog.querySelector('#night-note');
 function render(){root.dataset.locandaTheme=pref.theme;const dark=pref.theme==='dark';button.textContent=dark?'☾':'☀';button.setAttribute('aria-label','Aspetto: '+(dark?'scuro':'chiaro')+'. Cambia tema');button.title='Aspetto · '+(dark?'scuro':'chiaro');toggle.setAttribute('aria-pressed',String(dark));note.textContent='La preferenza viene ricordata in questo browser, se consentito.';}
 function save(){render();try{localStorage.setItem(KEY,JSON.stringify(pref));}catch(e){note.textContent='Preferenza applicata solo per questa visita: il browser non consente di memorizzarla.';}}
 button.onclick=()=>{render();dialog.showModal();};toggle.onclick=()=>{pref.theme=pref.theme==='dark'?'light':'dark';save();};dialog.addEventListener('close',()=>button.focus());
 window.addEventListener('storage',e=>{if(e.key!==KEY)return;try{const p=JSON.parse(e.newValue);if(p&&['light','dark'].includes(p.theme)){pref={theme:p.theme};render();}}catch(err){}});
 render();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
