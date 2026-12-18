/* ===========================================================
   MY THAI — photo gallery popup
   window.mtGallery.open(photos, startIndex, title)
   photos: array of image URLs. Arrows / swipe / keys to browse,
   thumbnails to jump, Esc or the backdrop to close.
=========================================================== */
(function(){
  const big = u => /squarespace-cdn/.test(u) ? u.split('?')[0] + '?format=1500w' : u;
  const small = u => /squarespace-cdn/.test(u) ? u.split('?')[0] + '?format=300w' : u;
  let root, imgEl, countEl, titleEl, thumbsEl, list = [], cur = 0, lastFocus = null;

  function build(){
    root = document.createElement('div');
    root.className = 'gx';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-label', 'Fotos');
    root.hidden = true;
    root.innerHTML = `
      <div class="gx-backdrop" data-gx-close></div>
      <div class="gx-panel">
        <div class="gx-top">
          <p class="gx-title"></p>
          <span class="gx-count"></span>
          <button class="gx-close" type="button" aria-label="Schließen" data-gx-close>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
          </button>
        </div>
        <div class="gx-stage">
          <button class="gx-nav prev" type="button" aria-label="Vorheriges Foto" data-gx-step="-1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <img class="gx-img" alt="">
          <button class="gx-nav next" type="button" aria-label="Nächstes Foto" data-gx-step="1">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
        <div class="gx-thumbs"></div>
      </div>`;
    document.body.appendChild(root);
    imgEl = root.querySelector('.gx-img');
    countEl = root.querySelector('.gx-count');
    titleEl = root.querySelector('.gx-title');
    thumbsEl = root.querySelector('.gx-thumbs');

    root.addEventListener('click', e => {
      if (e.target.closest('[data-gx-close]')) return close();
      const step = e.target.closest('[data-gx-step]');
      if (step) return show(cur + +step.dataset.gxStep);
      const th = e.target.closest('[data-gx-i]');
      if (th) show(+th.dataset.gxI);
    });
    document.addEventListener('keydown', e => {
      if (root.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'Tab'){   // keep focus inside the popup
        const f = [...root.querySelectorAll('button:not([hidden])')].filter(b => b.offsetParent);
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]){ e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]){ e.preventDefault(); f[0].focus(); }
      }
    });
    // swipe on phones
    let x0 = null;
    const stage = root.querySelector('.gx-stage');
    stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive:true });
    stage.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
    });
  }

  function show(i){
    if (!list.length) return;
    cur = (i + list.length) % list.length;
    imgEl.classList.remove('in');
    imgEl.onload = () => imgEl.classList.add('in');
    imgEl.src = big(list[cur]);
    imgEl.alt = (titleEl.textContent ? titleEl.textContent + ' – ' : '') + 'Foto ' + (cur + 1);
    countEl.textContent = (cur + 1) + ' / ' + list.length;
    [...thumbsEl.children].forEach((t, k) => t.classList.toggle('on', k === cur));
    const on = thumbsEl.children[cur];
    if (on) on.scrollIntoView({ block:'nearest', inline:'center', behavior:'smooth' });
    // warm up the neighbours
    [cur + 1, cur - 1].forEach(k => { const u = list[(k + list.length) % list.length]; if (u) new Image().src = big(u); });
  }

  function open(photos, start, title){
    list = (photos || []).filter(Boolean);
    if (!list.length) return;
    if (!root) build();
    lastFocus = document.activeElement;
    titleEl.textContent = title || '';
    const multi = list.length > 1;
    root.classList.toggle('single', !multi);
    thumbsEl.innerHTML = multi ? list.map((u, k) =>
      `<button type="button" class="gx-thumb" data-gx-i="${k}" aria-label="Foto ${k + 1}"><img src="${small(u)}" alt="" loading="lazy"></button>`).join('') : '';
    root.hidden = false;
    document.documentElement.classList.add('gx-lock');
    requestAnimationFrame(() => root.classList.add('is-open'));
    show(start || 0);
    root.querySelector('.gx-close').focus();
  }

  function close(){
    if (!root || root.hidden) return;
    root.classList.remove('is-open');
    document.documentElement.classList.remove('gx-lock');
    setTimeout(() => { root.hidden = true; imgEl.removeAttribute('src'); }, 250);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  window.mtGallery = { open, close };
})();
