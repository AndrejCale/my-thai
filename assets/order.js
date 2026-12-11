/* ===========================================================
   MY THAI — "Bestellen": one main button, then a guided choice
   1) Wolt (Lieferung)  or  fast n' fresh (Abholung)
   2) Wolt → only Bad Soden · fast n' fresh → only Oberursel / Königstein
   Any element with [data-order] (and the header .nav-order) opens it.
=========================================================== */
const MT_ORDER = {
  wolt: {
    title: 'Lieferung',
    note: 'Wolt liefert nur von MY THAI <b>Bad Soden</b>.',
    places: [
      // TODO: Wolt restaurant link for Bad Soden
      { name: 'Bad Soden', addr: 'Königsteinerstr. 91 · 65812 Bad Soden', url: '' },
    ],
  },
  fresh: {
    title: 'Abholung · fast n’ fresh',
    note: 'Online bestellen &amp; abholen gibt es nur in <b>Oberursel</b> und <b>Königstein</b>.',
    places: [
      { name: 'Oberursel', tag: 'Express', addr: 'Feldbergstr. 1 (am Bahnhof) · eigene Karte & Preise', url: 'https://mythai-1.online-karte.com/' },
      // TODO: online-shop link for Königstein
      { name: 'Königstein', addr: 'Falkensteinerstr. 2 · 61462 Königstein', url: '' },
    ],
  },
};

(function(){
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
  const pin = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 22s7-7.58 7-12A7 7 0 0 0 5 10c0 4.42 7 12 7 12Z"/><circle cx="12" cy="10" r="2.4"/></svg>';
  const arrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  const place = p => `<a class="mo-place" href="${p.url ? esc(p.url) : '#'}"${p.url ? ' target="_blank" rel="noopener"' : ''}>
      <span class="mo-pin">${pin}</span>
      <span class="mo-txt"><b>MY THAI ${esc(p.name)}${p.tag ? ` <em>${esc(p.tag)}</em>` : ''}</b><small>${esc(p.addr)}</small></span>
      <span class="mo-go">${arrow}</span></a>`;

  const root = document.createElement('div');
  root.className = 'mo';
  root.hidden = true;
  root.innerHTML = `
  <div class="mo-card" role="dialog" aria-modal="true" aria-labelledby="moTitle">
    <button class="mo-x" type="button" aria-label="Schließen" data-mo-close>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button>

    <div class="mo-step is-on" data-mo="pick">
      <p class="mo-eyebrow">bestellen</p>
      <h2 class="mo-title" id="moTitle">Wie möchtest du<br>bestellen?</h2>
      <div class="mo-choices">
        <button class="mo-choice is-wolt" type="button" data-mo-go="wolt">
          <span class="mo-wolt-logo" aria-hidden="true">Wolt</span>
          <span class="mo-kind">Lieferung</span>
          <span class="mo-where">${pin}nur Bad Soden</span>
        </button>
        <button class="mo-choice is-fresh" type="button" data-mo-go="fresh">
          <img class="mo-emblem" src="assets/express-logo.png?v=1" alt="">
          <span class="mo-fresh-logo" aria-hidden="true">fast n’ fresh</span>
          <span class="mo-kind">Abholung</span>
          <span class="mo-where">${pin}Oberursel &amp; Königstein</span>
        </button>
      </div>
    </div>

    ${['wolt', 'fresh'].map(k => `
    <div class="mo-step mo-list is-${k}" data-mo="${k}" hidden>
      <button class="mo-back" type="button" data-mo-go="pick">← zurück</button>
      <div class="mo-head">
        ${k === 'wolt' ? '<span class="mo-wolt-logo sm" aria-hidden="true">Wolt</span>' : '<img class="mo-emblem sm" src="assets/express-logo.png?v=1" alt="">'}
        <h2 class="mo-title">${MT_ORDER[k].title}</h2>
      </div>
      <p class="mo-note">${MT_ORDER[k].note}</p>
      <div class="mo-places">${MT_ORDER[k].places.map(place).join('')}</div>
    </div>`).join('')}
  </div>`;

  function mount(){
    document.body.appendChild(root);
    const steps = [...root.querySelectorAll('.mo-step')];
    let lastFocus = null;

    function show(name){
      steps.forEach(s => { const on = s.dataset.mo === name; s.hidden = !on; s.classList.toggle('is-on', on); });
      const f = root.querySelector('.mo-step.is-on [data-mo-go], .mo-step.is-on .mo-place');
      if (f) f.focus({ preventScroll:true });
    }
    function open(start){
      lastFocus = document.activeElement;
      root.hidden = false;
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => root.classList.add('is-open'));
      show(start && MT_ORDER[start] ? start : 'pick');
    }
    function close(){
      root.classList.remove('is-open');
      document.documentElement.style.overflow = '';
      setTimeout(() => { root.hidden = true; }, 320);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll:true });
    }

    // capture phase, so the page-curtain link handler never sees these clicks
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-order], .nav-order');
      if (!t) return;
      e.preventDefault(); e.stopPropagation();
      open(t.dataset.order);
    }, true);

    root.addEventListener('click', (e) => {
      const go = e.target.closest('[data-mo-go]');
      if (go){ show(go.dataset.moGo); return; }
      if (e.target === root || e.target.closest('[data-mo-close]')) close();
      const p = e.target.closest('.mo-place');
      if (p && p.getAttribute('href') === '#') e.preventDefault();   // link not known yet
    });
    document.addEventListener('keydown', (e) => {
      if (root.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'Tab'){
        const f = [...root.querySelectorAll('button, a')].filter(el => !el.closest('[hidden]'));
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
      }
    });
    window.mtOpenOrder = open;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
