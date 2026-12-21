/* Yo! BFF shared script: navigation, motion, forms, pricing, video. No dependencies. */
(() => {
  const C = window.YOBFF || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rs = n => '₹' + (Number.isInteger(n) ? n.toLocaleString('en-IN') : n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wa = text => `https://wa.me/${C.phoneRaw}?text=${encodeURIComponent(text)}`;
  const openWA = text => { const a = document.createElement('a'); a.href = wa(text); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); };
  const price = (t, mins) => { const h = Math.floor(mins / 60), r = mins % 60; return h * t.perHour + Math.min(r * t.perMin, t.perHour); };
  const loadedAt = Date.now();
  document.documentElement.classList.add('js');

  /* fill shared facts */
  $$('[data-c]').forEach(el => {
    const k = el.dataset.c, v = { phone: C.phone, address: C.address, hours: C.hours && C.hours.text, rating: C.rating && C.rating.score, reviews: C.rating && C.rating.count, ig: '@' + C.instagram, year: new Date().getFullYear() }[k];
    if (v != null) el.textContent = v;
  });
  $$('[data-href]').forEach(el => {
    const k = el.dataset.href;
    const v = { tel: 'tel:+' + C.phoneRaw, maps: C.mapsUrl, ig: 'https://www.instagram.com/' + C.instagram + '/', wa: wa(el.dataset.msg || 'Hi Yo! BFF') }[k];
    if (v) el.href = v;
  });

  /* nav */
  const nav = $('.nav');
  if (nav && !nav.classList.contains('always')) {
    const on = () => nav.classList.toggle('solid', scrollY > 40);
    addEventListener('scroll', on, { passive: true }); on();
  }
  const mb = $('.menu-btn'), sheet = $('.sheet');
  if (mb && sheet) {
    const set = open => { sheet.classList.toggle('open', open); mb.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; if (open) sheet.querySelector('a').focus(); };
    mb.addEventListener('click', () => set(!sheet.classList.contains('open')));
    sheet.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) { set(false); mb.focus(); } });
  }

  /* reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
  $$('.rv,.line-rv').forEach(el => io.observe(el));

  /* magnetic buttons (desktop, pointer) */
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.btn.mag').forEach(b => {
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .18) + 'px'); b.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .28) + 'px'); });
      b.addEventListener('pointerleave', () => { b.style.setProperty('--mx', '0px'); b.style.setProperty('--my', '0px'); });
    });
  }

  /* sticky mobile booking bar */
  const sticky = $('.sticky');
  if (sticky) {
    const target = $('#reserve');
    const on = () => {
      const past = scrollY > innerHeight * .7;
      let atForm = false;
      if (target) { const r = target.getBoundingClientRect(); atForm = r.top < innerHeight && r.bottom > 0; }
      sticky.classList.toggle('show', past && !atForm);
    };
    addEventListener('scroll', on, { passive: true }); on();
  }

  /* hero video: only on larger screens with motion allowed and no data saver */
  const hv = $('.hero-media video');
  if (hv) {
    const slow = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
    if (!reduce && !slow && innerWidth > 700) {
      hv.src = hv.dataset.src;
      hv.addEventListener('canplay', () => { hv.classList.add('on'); hv.play().catch(() => {}); }, { once: true });
      hv.load();
    }
  }

  /* render menu */
  const menu = $('#menu');
  if (menu && C.menu) menu.innerHTML = C.menu.map(m => `<li><b>${esc(m[0])}</b><i></i><span class="num">${rs(m[1])}</span></li>`).join('');

  /* founder quote */
  const fq = $('#fquote'); if (fq && C.founderQuote) fq.textContent = C.founderQuote;

  /* membership perks + plans */
  const mp = $('#mperks');
  if (mp && C.membership) {
    const plans = C.membership.plans || [];
    mp.innerHTML = C.membership.benefits.map(b => `<li>${esc(b)}</li>`).join('') +
      plans.map(p => `<li><span><b>${esc(p.name)}</b> · ${esc(p.price)}${p.perks ? ' · ' + p.perks.map(esc).join(', ') : ''}</span></li>`).join('') +
      (plans.length ? '' : '<li>Plans and member prices are shared on enquiry</li>');
  }

  /* events */
  const ev = $('#evlist');
  if (ev) {
    const list = (C.events || []).filter(e => new Date(e.date + 'T23:59') >= new Date());
    ev.innerHTML = list.length ? `<ul class="info">${list.map(e => `<div><dt>${esc(new Date(e.date + 'T12:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }))}</dt><dd><b>${esc(e.title)}</b><br>${esc(e.text || '')}</dd></div>`).join('')}</ul>`
      : '<p class="empty">No tournaments or leagues are announced right now. Follow us on Instagram to hear first when the next one opens.</p>';
  }

  /* tables showcase */
  const tl = $('#tlist'), tv = $('#tview');
  if (tl && tv && C.tables) {
    const base = tv.dataset.base || 'assets/';
    tl.innerHTML = C.tables.map((t, i) => `<li><button type="button" data-i="${i}" aria-pressed="${i === 0}"><span><b>${esc(t.name)}</b><small>${esc(t.detail)} · ${esc(t.game)}</small></span><span class="pm num">${rs(t.perMin)}/min</span><span class="ph num">${rs(t.perHour)}</span></button></li>`).join('');
    const show = i => {
      const t = C.tables[i];
      $$('button', tl).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      tv.innerHTML = `${t.img ? `<figure class="plate" style="margin:0"><img src="${base + esc(t.img)}" alt="${esc(t.name)} at Yo! BFF" loading="lazy" width="960" height="600"></figure>` : `<div class="typo" style="aspect-ratio:16/10"><b>${t.game === 'PS4 gaming' ? 'PS4' : esc(t.game)}</b><small>Photo coming soon</small></div>`}
        <h3>${esc(t.name)}, <em class="g">${esc(t.detail)}</em></h3>
        <dl><div><dt>Per minute</dt><dd class="num">${rs(t.perMin)}</dd></div><div><dt>Per hour</dt><dd class="num">${rs(t.perHour)}</dd></div><div><dt>90 minutes</dt><dd class="num">${rs(price(t, 90))}</dd></div></dl>`;
    };
    tl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { show(+b.dataset.i); const s = $('#b-table'); if (s) { s.value = C.tables[+b.dataset.i].id; s.dispatchEvent(new Event('change')); } } });
    show(0);
  }

  /* booking */
  const bf = $('#bookform');
  if (bf && C.tables) {
    const games = [...new Set(C.tables.map(t => t.game))];
    const segs = $('#b-game'), sel = $('#b-table'), dur = $('#b-dur'), date = $('#b-date'), time = $('#b-time');
    let game = games[0];
    segs.innerHTML = games.map(g => `<button type="button" aria-pressed="${g === game}" data-g="${esc(g)}">${esc(g)}</button>`).join('');
    const fillTables = () => {
      const keep = sel.value;
      const opts = C.tables.filter(t => t.game === game);
      sel.innerHTML = '<option value="any">Any available</option>' + opts.map(t => `<option value="${t.id}">${esc(t.name)}, ${esc(t.detail)} (${rs(t.perHour)}/hr)</option>`).join('');
      if (opts.some(t => t.id === keep)) sel.value = keep;
    };
    segs.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; game = b.dataset.g; $$('button', segs).forEach(x => x.setAttribute('aria-pressed', x === b)); fillTables(); calc(); });
    const pad = n => String(n).padStart(2, '0');
    const now = new Date(); const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    date.min = today; date.value = today;
    const times = []; for (let m = 10 * 60; m <= 22 * 60 + 30; m += 30) times.push(`${pad(Math.floor(m / 60))}:${pad(m % 60)}`);
    const fmt = t => { const [h, m] = t.split(':').map(Number); return `${(h % 12) || 12}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`; };
    time.innerHTML = times.map(t => `<option value="${t}">${fmt(t)}</option>`).join(''); time.value = '18:00';
    dur.innerHTML = [30, 60, 90, 120, 150, 180, 240].map(m => `<option value="${m}">${m < 60 ? m + ' min' : (m / 60) + (m === 60 ? ' hour' : ' hours')}</option>`).join(''); dur.value = '60';
    const calc = () => {
      const mins = +dur.value;
      const pick = sel.value === 'any' ? C.tables.filter(t => t.game === game) : C.tables.filter(t => t.id === sel.value);
      const ps = pick.map(t => price(t, mins));
      const lo = Math.min(...ps), hi = Math.max(...ps);
      $('#b-est').textContent = lo === hi ? rs(lo) : `${rs(lo)}–${rs(hi)}`;
      $('#b-s-game').textContent = game;
      $('#b-s-table').textContent = sel.value === 'any' ? 'Any available' : sel.options[sel.selectedIndex].text.split(' (')[0];
      $('#b-s-when').textContent = `${date.value ? new Date(date.value + 'T12:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : 'Pick a date'}, ${fmt(time.value)}`;
      $('#b-s-dur').textContent = dur.options[dur.selectedIndex].text;
    };
    fillTables(); calc();
    bf.addEventListener('input', calc); bf.addEventListener('change', calc);
    bf.addEventListener('submit', e => {
      e.preventDefault();
      if (!check(bf)) return;
      const v = id => $(id).value.trim();
      const text = `Booking request for Yo! BFF\nGame: ${game}\nTable: ${$('#b-s-table').textContent}\nDate and time: ${$('#b-s-when').textContent}\nDuration: ${$('#b-s-dur').textContent}\nPlayers: ${v('#b-players')}\nName: ${v('#b-name')}\nPhone: ${v('#b-phone')}\nEstimate shown on website: ${$('#b-est').textContent}` + (v('#b-note') ? `\nNote: ${v('#b-note')}` : '');
      openWA(text);
      $('.status', bf).textContent = 'WhatsApp is opening with your request. Your table is confirmed only when we reply. If nothing opened, message us on ' + C.phone + '.';
    });
  }

  /* generic validation + WhatsApp forms */
  function check(f) {
    let ok = true, first = null;
    $$('input,select,textarea', f).forEach(el => {
      if (el.closest('.hp')) return;
      const bad = !el.checkValidity() || (el.type === 'tel' && el.value && !/^[+\d][\d\s-]{7,}$/.test(el.value.trim()));
      el.setAttribute('aria-invalid', bad);
      const er = el.parentElement.querySelector('.err'); if (er) er.textContent = bad ? (el.type === 'tel' ? 'Enter a valid phone number' : 'Please fill this in') : '';
      if (bad) { ok = false; first = first || el; }
    });
    const hp = $('.hp input', f);
    if (hp && hp.value) ok = false;               // spam bot filled the hidden field
    if (Date.now() - loadedAt < 2500) ok = false;  // submitted too fast to be a person
    if (first) first.focus();
    return ok;
  }
  $$('form[data-wa]').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      if (!check(f)) return;
      const lines = [f.dataset.wa];
      $$('[data-l]', f).forEach(el => { const v = el.value.trim(); if (v) lines.push(`${el.dataset.l}: ${v}`); });
      openWA(lines.join('\n'));
      $('.status', f).textContent = 'WhatsApp is opening with your message ready to send. If nothing opened, message ' + C.phone + '.';
      f.reset();
    });
  });

  /* lounge video theatre */
  const sv = $('#sv');
  if (sv && C.clips) {
    const base = sv.dataset.base || 'videos/';
    const pl = $('#pl'), snd = $('#snd'), pp = $('#pp'), bar = $('#bar'), amb = $('#amb'), actx = amb.getContext('2d');
    const I = {
      on: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>',
      off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>',
      pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>',
      play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
    };
    pl.innerHTML = C.clips.map((c, i) => `<li><button type="button" data-i="${i}"><img src="${base}${esc(c[0])}.jpg" alt="" width="72" height="96" loading="lazy"><span><b>${esc(c[1])}</b><span>${esc(c[2])}</span></span><em>${String(i + 1).padStart(2, '0')}</em><i class="pl"></i></button></li>`).join('');
    const btns = $$('button', pl);
    let cur = 0, inView = false;
    const icons = () => { snd.innerHTML = sv.muted ? I.off : I.on; snd.setAttribute('aria-label', sv.muted ? 'Turn sound on' : 'Mute'); pp.innerHTML = sv.paused ? I.play : I.pause; pp.setAttribute('aria-label', sv.paused ? 'Play' : 'Pause'); };
    const load = (i, go) => {
      cur = (i + C.clips.length) % C.clips.length; const c = C.clips[cur];
      sv.src = `${base}${c[0]}.mp4`; sv.poster = `${base}${c[0]}.jpg`;
      $('#nowT').textContent = c[1]; $('#nowN').textContent = `Clip ${cur + 1} of ${C.clips.length}`;
      btns.forEach((b, k) => { b.setAttribute('aria-current', k === cur); $('.pl', b).style.width = '0'; });
      bar.style.width = '0'; if (go) sv.play().catch(() => {}); icons();
    };
    btns.forEach(b => b.addEventListener('click', () => load(+b.dataset.i, true)));
    sv.addEventListener('ended', () => load(cur + 1, true));
    sv.addEventListener('play', icons); sv.addEventListener('pause', icons);
    sv.addEventListener('timeupdate', () => { const w = sv.duration ? (sv.currentTime / sv.duration * 100) + '%' : '0'; bar.style.width = w; $('.pl', btns[cur]).style.width = w; });
    const toggle = () => sv.paused ? sv.play().catch(() => {}) : sv.pause();
    sv.addEventListener('click', toggle); pp.addEventListener('click', toggle);
    snd.addEventListener('click', () => { sv.muted = !sv.muted; if (sv.paused) sv.play().catch(() => {}); icons(); });
    const paint = () => { if (!sv.paused && inView && sv.readyState >= 2) { try { actx.drawImage(sv, 0, 0, amb.width, amb.height); } catch (e) {} } requestAnimationFrame(paint); };
    sv.addEventListener('loadeddata', () => { try { actx.drawImage(sv, 0, 0, amb.width, amb.height); } catch (e) {} });
    requestAnimationFrame(paint);
    new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; if (inView && !reduce) sv.play().catch(() => {}); else if (!inView) sv.pause(); }), { threshold: .4 }).observe(sv);
    load(0, false);
  }

  /* gallery + lightbox */
  const gal = $('#gallery');
  if (gal) {
    const items = $$('button', gal);
    const lb = $('#lightbox'), li = $('img', lb), lc = $('p', lb);
    let k = 0, last = null;
    const show = i => { k = (i + items.length) % items.length; const im = $('img', items[k]); li.src = im.dataset.full || im.src; li.alt = im.alt; lc.textContent = im.alt; };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; if (last) last.focus(); };
    items.forEach((b, i) => b.addEventListener('click', () => { last = b; show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; $('.x', lb).focus(); }));
    $('.x', lb).addEventListener('click', close);
    $('.pv', lb).addEventListener('click', () => show(k - 1));
    $('.nx', lb).addEventListener('click', () => show(k + 1));
    lb.addEventListener('click', e => { if (e.target === lb) close(); });
    addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(k - 1); if (e.key === 'ArrowRight') show(k + 1); });
    const step = d => gal.scrollBy({ left: d * gal.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' });
    $('#gprev').addEventListener('click', () => step(-1)); $('#gnext').addEventListener('click', () => step(1));
  }

  /* tap-to-play videos with sound (TableTally) */
  $$('.vcard').forEach(card => {
    const v = $('video', card), b = $('.bigplay', card);
    b.addEventListener('click', () => { $$('.vcard video').forEach(o => { if (o !== v) o.pause(); }); if (sv) sv.pause(); b.hidden = true; v.controls = true; v.muted = false; v.play().catch(() => { b.hidden = false; }); });
    v.addEventListener('ended', () => { b.hidden = false; v.controls = false; v.currentTime = 0; });
  });

  /* decorative loops: stop for reduced motion or data saver */
  $$('video.loop').forEach(v => { if (reduce || (navigator.connection && navigator.connection.saveData)) { v.removeAttribute('autoplay'); v.pause(); } });

  /* TableTally feature tabs */
  const ft = $('#ftabs');
  if (ft) {
    const img = $('#fimg'), tabs = $$('button', ft);
    const pick = b => { tabs.forEach(x => { x.setAttribute('aria-selected', x === b); x.tabIndex = x === b ? 0 : -1; }); img.style.opacity = 0; setTimeout(() => { img.src = b.dataset.img; img.alt = b.dataset.alt; img.style.opacity = 1; }, reduce ? 0 : 180); };
    ft.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b); });
    ft.addEventListener('keydown', e => { const i = tabs.indexOf(document.activeElement); if (i < 0) return; if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const n = tabs[(i + (e.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length]; n.focus(); pick(n); } });
  }

  /* investor metrics: shown only when approved figures exist in assets/metrics.js */
  const km = $('#kpis');
  if (km) {
    const M = window.YOBFF_METRICS || [];
    if (M.length) { km.hidden = false; $('.kgrid', km).innerHTML = M.map(m => `<div><b class="num">${esc(m.value)}</b><span>${esc(m.label)}</span>${m.note ? `<small>${esc(m.note)}</small>` : ''}</div>`).join(''); }
  }
})();
