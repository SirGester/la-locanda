/* La Locanda — finestre Padronanza, aggiornamento autonomo del sito 1–11.
 * Riusa senza modificarle le otto sintesi del modulo Armi già nel sito.
 * Nessuna lettura/scrittura degli archivi, nessuna richiesta di rete aggiuntiva.
 */
(() => {
  'use strict';
  if (document.getElementById('locanda-padronanza-dialog')) return;
  const main = document.getElementById('main');
  const module = window.MODULES?.find(m => m.id === 'armi');
  const source = module?.pages.find(p => p.id === 'armi-2');
  if (!main || !source || typeof HTMLDialogElement === 'undefined' || !HTMLDialogElement.prototype.showModal) return;
  const plain = html => { const t = document.createElement('template'); t.innerHTML = html; return t.content.textContent || ''; };
  const key = value => value.replace(/[†‡]/g, '').trim().toLocaleLowerCase('it');
  const rules = new Map();
  source.blocks.filter(b => b.type === 'table').forEach(b => b.rows.forEach(row => {
    rules.set(key(plain(row[0])), {title: plain(row[0]).replace(/[†‡]/g, '').trim(), html: row[1]});
  }));
  const style = document.createElement('style');
  style.id = 'locanda-padronanza-style';
  style.textContent = `
    .rule-table .padronanza-open{font:inherit;font-weight:650;color:#742d32;text-decoration:underline;text-decoration-style:dotted;text-underline-offset:4px;border:0;background:transparent;cursor:pointer;padding:10px 3px;min-height:44px;text-align:left;line-height:1.4;border-radius:4px}
    .rule-table .padronanza-open:hover{background:#742d3210;text-decoration-style:solid}
    .rule-table .padronanza-open:focus-visible,#locanda-padronanza-dialog :focus-visible{outline:3px solid #916c2f;outline-offset:3px}
    #locanda-padronanza-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:calc(100% - 32px);max-width:520px;max-height:calc(100dvh - 40px);padding:0;border:1px solid #c8bba4;border-radius:16px;background:#fbf7ee;color:#302c27;box-shadow:0 24px 80px #0005;overflow:auto;overscroll-behavior:contain;font:16px/1.65 system-ui,sans-serif}
    #locanda-padronanza-dialog::backdrop{background:#18150f99}
    #locanda-padronanza-dialog .padronanza-panel{padding:26px}
    #locanda-padronanza-dialog .padronanza-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px}
    #locanda-padronanza-dialog .padronanza-kicker{font-size:11px;letter-spacing:.12em;font-weight:750;color:#746647;margin:0 0 8px}
    #locanda-padronanza-dialog h2{font:700 29px/1.15 Georgia,serif;margin:0;color:#742d32;overflow-wrap:anywhere}
    #locanda-padronanza-dialog .padronanza-close{flex:0 0 44px;width:44px;height:44px;min-height:44px;padding:0;border:1px solid #d5c8b4;border-radius:50%;background:#f2eadb;color:#742d32;cursor:pointer;font:26px/1 system-ui}
    #locanda-padronanza-dialog .padronanza-rule{margin:22px 0 18px}
    #locanda-padronanza-dialog .padronanza-requirement{padding:13px 15px;border-left:3px solid #ad884e;background:#eee5d5;font-size:14px;margin:0 0 16px}
    #locanda-padronanza-dialog .padronanza-source{font-size:12px;color:#655e52;margin:0 0 16px}
    #locanda-padronanza-dialog .padronanza-more{color:#742d32;font-size:14px;text-underline-offset:3px;display:inline-block;padding:8px 0}
    @media(max-width:480px){#locanda-padronanza-dialog .padronanza-panel{padding:21px}#locanda-padronanza-dialog h2{font-size:26px}}
    @media print{#locanda-padronanza-dialog{display:none!important}.rule-table .padronanza-open{color:inherit;text-decoration:none;padding:0;min-height:0}}
  `;
  document.head.append(style);
  const dialog = document.createElement('dialog');
  dialog.id = 'locanda-padronanza-dialog';
  dialog.setAttribute('aria-labelledby', 'locanda-padronanza-title');
  dialog.setAttribute('aria-describedby', 'locanda-padronanza-rule locanda-padronanza-requirement');
  dialog.innerHTML = `<div class="padronanza-panel"><div class="padronanza-top"><div><p class="padronanza-kicker">PADRONANZA D’ARMA · 2024</p><h2 id="locanda-padronanza-title"></h2></div><button type="button" class="padronanza-close" aria-label="Chiudi spiegazione Padronanza" autofocus>×</button></div><p class="padronanza-rule" id="locanda-padronanza-rule"></p><p class="padronanza-requirement" id="locanda-padronanza-requirement">Puoi usare questa Padronanza soltanto se un tuo privilegio la sblocca per l’arma. La sola competenza nell’arma non basta. BC = bonus di competenza; TS = tiro salvezza.</p><p class="padronanza-source"></p><a class="padronanza-more" href="#/modulo/armi/2">Leggi tutte le Padronanze →</a></div>`;
  document.body.append(dialog);
  const closeButton = dialog.querySelector('button');
  let trigger = null, previousOverflow = null, pointerOutside = false, openedHash = '', scrollPosition = null;
  const cleanup = () => {
    if (dialog.open) return;
    if (previousOverflow !== null) { document.body.style.overflow = previousOverflow; previousOverflow = null; }
    if (trigger?.isConnected && openedHash === location.hash && !trigger.closest('tr')?.hidden) {
      trigger.focus({preventScroll:true});
      if (scrollPosition) window.scrollTo({left:scrollPosition.x, top:scrollPosition.y, behavior:'instant'});
    }
    trigger = null; scrollPosition = null;
  };
  const close = () => { if (dialog.open) dialog.close(); cleanup(); };
  closeButton.addEventListener('click', close);
  dialog.querySelector('a').addEventListener('click', close);
  dialog.addEventListener('close', cleanup);
  // A drag that starts in the panel must not be mistaken for a backdrop tap.
  const outside = event => { const r = dialog.getBoundingClientRect(); return event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom; };
  dialog.addEventListener('pointerdown', event => { pointerOutside = event.target === dialog && outside(event); });
  dialog.addEventListener('click', event => { if (event.target === dialog && pointerOutside && outside(event)) close(); pointerOutside = false; });
  // Native dialog handles modal focus containment and Escape; close also on routing.
  window.addEventListener('hashchange', close);
  document.addEventListener('click', event => {
    const button = event.target.closest?.('button[data-locanda-padronanza]');
    if (!button || !main.contains(button)) return;
    const rule = rules.get(button.dataset.locandaPadronanza);
    if (!rule) return;
    dialog.querySelector('h2').textContent = rule.title;
    const body = dialog.querySelector('.padronanza-rule');
    // Only typographic emphasis from the bundled source is accepted.
    const t = document.createElement('template'); t.innerHTML = rule.html;
    for (const el of [...t.content.querySelectorAll('*')].reverse()) {
      if (!['B','STRONG','EM','BR'].includes(el.tagName)) el.replaceWith(document.createTextNode(el.textContent || ''));
      else for (const attr of [...el.attributes]) el.removeAttribute(attr.name);
    }
    body.replaceChildren(t.content);
    const note = rule.title === 'Spinta' ? ' Spinta: resa italiana dell’EN “up to 10 feet straight away”; massimo 3 m in linea retta, non minimo.' : '';
    dialog.querySelector('.padronanza-source').textContent = source.source + note;
    trigger = button;
    openedHash = location.hash;
    scrollPosition = {x:window.scrollX,y:window.scrollY};
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    closeButton.focus({preventScroll:true});
  });
  function decorate() {
    if (!/^#\/?modulo\/armi(?:\/|$)/.test(location.hash)) return;
    main.querySelectorAll('table.rule-table').forEach(table => {
      const headers = [...table.querySelectorAll('thead th')].map(h => key(h.textContent));
      const column = headers.indexOf('padronanza');
      if (column < 0 || !headers.includes('arma')) return;
      table.querySelectorAll('tbody tr').forEach(row => {
        const cell = row.cells[column];
        if (!cell || cell.querySelector('[data-locanda-padronanza]')) return;
        const label = cell.textContent.trim();
        const rule = rules.get(key(label));
        if (!rule) return;
        const button = document.createElement('button');
        button.type = 'button'; button.className = 'padronanza-open';
        button.textContent = label; button.dataset.locandaPadronanza = key(label);
        button.setAttribute('aria-label', 'Spiegazione Padronanza: ' + rule.title);
        button.setAttribute('aria-haspopup', 'dialog'); button.setAttribute('aria-controls', dialog.id);
        cell.replaceChildren(button);
      });
    });
  }
  new MutationObserver(decorate).observe(main, {childList:true,subtree:true});
  decorate();
})();
