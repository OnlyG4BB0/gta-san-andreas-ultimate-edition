// © 2026 OnlyG4BB0. Tutti i diritti riservati. Vietati copia e riuso senza permesso scritto.
(() => {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const tra = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, dolce = t => t * t * (3 - 2 * t);
  document.documentElement.classList.toggle('anima', !calmo);

  // --- apertura: dall'illustrazione a tutto schermo alla finestra del launcher ---
  const scena = $('.scena'), fin = $('.finestra'), inv = $('.invito'), did = $('.didascalia'), velo = $('.velo'), testa = $('.testa');
  const RAP = 1860 / 1290, A0 = 93 / 1290, A1 = 1140 / 1290;   // dove sta l'illustrazione dentro la schermata
  let G = {};
  const misura = () => {
    const vw = innerWidth, vh = $('.fissa').clientHeight, tel = matchMedia('(max-width:960px),(max-aspect-ratio:23/20)').matches, alto = did.offsetHeight + (tel ? 22 : 30);
    const w = Math.min(1120, vw - 44, (vh - alto - 34) * RAP), h = w / RAP, x1 = (vw - w) / 2, y1 = tel ? alto + (vh - alto - h) * .42 : alto;
    // l'illustrazione riempie lo schermo, ma senza mai tagliare il logo in basso a sinistra né i volti in alto
    const spazio = vh - (tel ? 176 : 0), pieno = spazio / ((A1 - A0) * h), s = tel ? Math.max(vw / w, pieno) : Math.min(Math.max(vw / w, pieno), pieno * 1.02), lar = s * w;
    const x0 = lar >= vw ? -(lar - vw) * (tel ? .1 : .25) : (vw - lar) / 2, y0 = -A0 * s * h - ((A1 - A0) * s * h - spazio) * .5;
    velo.style.setProperty('--x', Math.max(0, x0) + 'px'); velo.style.setProperty('--f', x0 > 0 ? '130px' : '0px');
    inv.style.left = tel ? '' : Math.min(x0 + lar * .372, vw - inv.offsetWidth - 22) + 'px';
    G = { w, h, x0, y0, x1, y1, s, vh }; fin.style.width = w + 'px'; fin.style.height = h + 'px';
  };
  const apri = () => {
    const p = calmo ? 0 : tra((scrollY - scena.offsetTop) / (scena.offsetHeight - G.vh) * 1.18, 0, 1), e = dolce(p);
    fin.style.transform = `translate3d(${mix(G.x0, G.x1, e)}px,${mix(G.y0, G.y1, e)}px,0) scale(${mix(G.s, 1, e)})`;
    const via = tra(1 - p * 3.4, 0, 1); inv.style.opacity = velo.style.opacity = via; inv.style.pointerEvents = via < .3 ? 'none' : ''; inv.style.visibility = via ? '' : 'hidden';
    const t = tra((p - .62) / .3, 0, 1); did.style.opacity = t; did.style.transform = `translateY(${(1 - t) * 34}px)`;
  };

  // illustrazioni che si alternano, come nei caricamenti del gioco
  const arte = $$('.finestra img'); let q = 0;
  addEventListener('load', () => arte.forEach(i => { if (i.dataset.src) i.src = i.dataset.src; }));
  if (!calmo) setInterval(() => {
    if (document.hidden || scrollY > scena.offsetHeight) return; const n = (q + 1) % arte.length; if (!arte[n].src) return;
    arte[n].decode().then(() => { arte[q].classList.remove('su'); arte[n].classList.add('su'); q = n; }).catch(() => {});
  }, 5600);

  // --- nastri: scorrono da soli e accelerano con lo scroll ---
  const nastri = $$('[data-nastro]').map(n => { const d = n.firstElementChild; d.innerHTML += d.innerHTML; [...d.children].slice(d.children.length / 2).forEach(x => x.setAttribute('aria-hidden', 'true')); return { d, v: +n.dataset.nastro, x: 0, l: 0 }; });
  let ultimo = scrollY, spinta = 0;

  // --- parole e quadro legati allo scroll ---
  const righe = $$('.riga'), quadro = $('.quadro');
  const vicino = $('.vicino'), pista = $('.pista'); let corsa = 0;
  const prepara = () => {
    const ferma = calmo || matchMedia('(max-width:960px),(max-aspect-ratio:23/20),(max-height:560px),(pointer:coarse)').matches; vicino.classList.toggle('ferma', ferma);
    pista.style.transform = ''; corsa = ferma ? 0 : Math.max(0, pista.scrollWidth - document.documentElement.clientWidth); vicino.style.height = ferma ? '' : innerHeight + corsa * 1.05 + 'px';
  };
  const scorri = () => {
    if (corsa) { const v = vicino.getBoundingClientRect(); if (v.top < innerHeight && v.bottom > 0) pista.style.transform = `translate3d(${-corsa * tra(-v.top / (v.height - innerHeight), 0, 1)}px,0,0)`; }
    const vh = innerHeight; testa.classList.toggle('piena', scrollY > scena.offsetHeight - vh * .9); if (scrollY < scena.offsetHeight) apri();
    for (const r of righe) { const b = r.getBoundingClientRect(); if (b.bottom < -50 || b.top > vh + 50) continue; const p = calmo ? 1 : tra((vh * .86 - b.top) / (vh * .46), 0, 1); r.firstElementChild.style.setProperty('--p', p.toFixed(3)); r.classList.toggle('piena', p >= 1); if (p > .3) mostraRiga(r); }
    const b = quadro.getBoundingClientRect(); quadro.style.setProperty('--q', calmo ? 0 : tra((b.top - vh * .22) / (vh * .6), 0, 1).toFixed(3));
  };

  // --- texture HD: carosello con la linea da trascinare ---
  const binario = $('.binario');
  if (binario) {
    const fig = [...binario.children], conta = $('.conta'), va = [$('.va.indietro'), $('.va.avanti')]; let qui = 0, toccato = false;
    const posto = f => f.offsetLeft - binario.offsetLeft - (binario.clientWidth - f.offsetWidth) / 2;
    const vai = n => binario.scrollTo({ left: posto(fig[tra(n, 0, fig.length - 1)]), behavior: calmo ? 'auto' : 'smooth' });
    const segna = () => {
      qui = fig.reduce((m, f, i) => Math.abs(posto(f) - binario.scrollLeft) < Math.abs(posto(fig[m]) - binario.scrollLeft) ? i : m, 0); conta.textContent = `${qui + 1} / ${fig.length}`; va[0].disabled = !qui; va[1].disabled = qui === fig.length - 1;
      for (const f of fig.slice(qui, qui + 2)) f.querySelectorAll('img').forEach(i => i.loading = 'eager');
    };
    va[0].onclick = () => vai(qui - 1); va[1].onclick = () => vai(qui + 1); binario.addEventListener('scroll', segna, { passive: true });
    binario.addEventListener('keydown', e => { if (e.target !== binario) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); vai(qui + d); } });
    const linee = $$('.cfr').map(b => {
      const l = b.querySelector('.linea'); let v = 50; const metti = n => { v = tra(n, 0, 100); b.style.setProperty('--t', v + '%'); l.setAttribute('aria-valuenow', Math.round(v)); };
      const segui = e => { const r = b.getBoundingClientRect(); metti((e.clientX - r.left) / r.width * 100); };
      // con il mouse si trascina ovunque; con il dito solo la linea, cosi' il resto scorre le scene
      b.addEventListener('pointerdown', e => { if (e.button || e.pointerType !== 'mouse' && e.target !== l) return; e.preventDefault(); toccato = true; l.focus({ preventScroll: true }); l.setPointerCapture(e.pointerId); segui(e); l.onpointermove = segui; });
      for (const x of ['pointerup', 'pointercancel']) l.addEventListener(x, () => { l.onpointermove = null; });
      l.addEventListener('keydown', e => { const d = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5, Home: -100, End: 100 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); toccato = true; metti(v + d); } });
      return metti;
    });
    // la prima volta che si vede, la linea si muove da sola per far capire che si trascina
    if (!calmo) new IntersectionObserver((v, o) => { if (!v[0].isIntersecting) return; o.disconnect(); const t0 = performance.now(), gira = t => { const p = (t - t0) / 2400; if (toccato || p > 1) { if (!toccato) linee[0](50); return; } linee[0](50 + Math.sin(p * Math.PI * 2) * 26 * (1 - p * .4)); requestAnimationFrame(gira); }; requestAnimationFrame(gira); }, { threshold: .6 }).observe(fig[0]);
    addEventListener('resize', segna); segna();
  }

  // --- grafico con i tempi reali dei fotogrammi ---
  const tela = $('.grafico canvas'), c = tela.getContext('2d'); let gr = calmo ? 2 : 0, grVia = calmo, grT = 0;
  const disegna = () => {
    const k = Math.min(2, devicePixelRatio || 1), W = tela.clientWidth, H = tela.clientHeight; if (tela.width !== Math.round(W * k)) { tela.width = Math.round(W * k); tela.height = Math.round(H * k); }
    c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, H); const M = 100, base = H - 26, y = v => base - Math.min(v, M) / M * (base - 8), tel = W < 600; c.font = `600 ${tel ? 11 : 13}px "Segoe UI",system-ui,sans-serif`;
    for (const [v, t] of [[16.7, '60 fps'], [33.3, '30 fps']]) { c.strokeStyle = '#3a3546'; c.lineWidth = 1; c.setLineDash([4, 6]); c.beginPath(); c.moveTo(0, y(v)); c.lineTo(W, y(v)); c.stroke(); c.setLineDash([]); }
    const traccia = (d, p, col, sp) => { const n = d.length, f = p * n; if (!f) return; c.strokeStyle = col; c.lineWidth = sp; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < f; i++) { const x = i / (n - 1) * W; i ? c.lineTo(x, y(d[i])) : c.moveTo(x, y(d[i])); } c.stroke(); };
    traccia(DATI.prima, tra(gr, 0, 1), gr > 1 ? `rgba(255,90,60,${1 - .5 * tra(gr - 1, 0, 1)})` : '#ff5a3c', tel ? 1.1 : 1.6); traccia(DATI.dopo, tra(gr - 1, 0, 1), '#ffb81c', tel ? 1.8 : 2.6);
    for (const [v, t] of [[16.7, '60 fps'], [33.3, '30 fps']]) { const l = c.measureText(t).width; c.fillStyle = '#000000d9'; c.fillRect(W - l - 12, y(v) - 24, l + 12, 20); c.fillStyle = '#f5f1e8'; c.fillText(t, W - l - 6, y(v) - 9); }
    c.fillStyle = '#ff5a3c'; c.fillText(tela.dataset.prima, 2, H - 6); if (gr > 1) { c.fillStyle = '#ffb81c'; c.fillText(tela.dataset.dopo, 2 + c.measureText(tela.dataset.prima).width + (tel ? 12 : 18), H - 6); }
  };
  const num = (v, d) => v.toLocaleString(document.documentElement.lang, { minimumFractionDigits: d, maximumFractionDigits: d });
  const conta = () => $$('.cifre b').forEach(b => { const a = +b.dataset.da, z = +b.dataset.a, d = +b.dataset.d; b.textContent = num(mix(a, z, dolce(tra(gr - 1, 0, 1))), d); });

  // --- comparse ---
  // una foto compare solo quando e' scaricata e pronta: altrimenti l'animazione passa sul riquadro vuoto e la foto spunta di colpo
  const pronta = i => { i.loading = 'eager'; return Promise.race([i.decode().catch(() => {}), new Promise(r => setTimeout(r, 8000))]); };
  const mostraRiga = r => { if (r.dataset.via) return; r.dataset.via = 1; pronta(r.querySelector('img')).then(() => r.classList.add('vista')); };
  const occhio = new IntersectionObserver(l => l.forEach(e => {
    const x = e.target; if (!e.isIntersecting) return; occhio.unobserve(x);
    if (x === tela) grVia = true; else if (x.classList.contains('foto')) pronta(x.querySelector('img')).then(() => requestAnimationFrame(() => x.classList.add('vista'))); else x.classList.add('vista');
  }), { threshold: .2 });
  // le immagini partono in anticipo, due schermate prima. Si osserva il riquadro: una foto nascosta dal ritaglio per il browser non e' mai visibile
  const avanti = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { avanti.unobserve(e.target); e.target.querySelector('img').loading = 'eager'; } }), { rootMargin: '200% 0px' });
  $$('.foto, .riga').forEach(i => avanti.observe(i));
  $$('.su-ora').forEach(x => { x.innerHTML = `<span>${x.innerHTML}</span>`; occhio.observe(x); }); occhio.observe(tela); $$('.foto').forEach(x => occhio.observe(x));

  // --- galleria ingrandita: clic, frecce, trascinamento ---
  const scat = $$('.foto'), dia = $('.schermo');
  if (dia) {
    let i = 0, x0 = 0; const im = dia.querySelector('img'), di = dia.querySelector('p');
    const mostra = k => { i = (k + scat.length) % scat.length; im.src = scat[i].dataset.grande; im.alt = di.textContent = scat[i].textContent; for (const d of [1, -1]) new Image().src = scat[(i + d + scat.length) % scat.length].dataset.grande; };
    scat.forEach((s, k) => s.addEventListener('click', () => { mostra(k); dia.showModal(); }));
    dia.addEventListener('click', e => { const v = e.target.dataset.v; if (v === '0' || e.target === dia) dia.close(); else if (v) mostra(i + +v); });
    dia.addEventListener('keydown', e => { if (e.key === 'ArrowRight') mostra(i + 1); if (e.key === 'ArrowLeft') mostra(i - 1); });
    dia.addEventListener('touchstart', e => x0 = e.touches[0].clientX, { passive: true }); dia.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) mostra(i + (d < 0 ? 1 : -1)); });
  }
  // --- menu del telefono: scende da sotto la testata e risale; si chiude davvero solo a fine corsa ---
  const menu = $('.menu'), voce = menu.querySelector('summary'), foglio = menu.querySelector('div'); let fineMenu = 0;
  const chiudi = () => { if (!menu.open || !menu.classList.contains('giu')) return; menu.classList.remove('giu'); clearTimeout(fineMenu); if (calmo) menu.open = false; else fineMenu = setTimeout(() => menu.open = false, 440); };
  const scendi = () => { clearTimeout(fineMenu); menu.open = true; foglio.offsetHeight; menu.classList.add('giu'); };
  voce.addEventListener('click', e => { e.preventDefault(); menu.classList.contains('giu') ? chiudi() : scendi(); });
  menu.addEventListener('click', e => { if (e.target.tagName === 'A') chiudi(); }); document.addEventListener('click', e => { if (!menu.contains(e.target)) chiudi(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.open) { chiudi(); voce.focus(); } });

  let prima = performance.now();
  const giro = t => {
    const dt = Math.min(50, t - prima) / 1000; prima = t; spinta = mix(spinta, tra((scrollY - ultimo) / 14, -9, 9), .12); ultimo = scrollY;
    for (const n of nastri) { if (!n.l) n.l = n.d.scrollWidth / 2; n.x -= n.v * dt * (1 + Math.abs(spinta)); if (n.x <= -n.l) n.x += n.l; if (n.x > 0) n.x -= n.l; n.d.style.transform = `translate3d(${n.x}px,0,0)`; }
    if (grVia && gr < 2) { grT += dt; gr = tra(grT / 2.2, 0, 1) + tra((grT - 2.5) / 2.2, 0, 1); disegna(); conta(); }
    requestAnimationFrame(giro);
  };
  const tutto = () => { prepara(); misura(); apri(); scorri(); nastri.forEach(n => n.l = 0); disegna(); };
  addEventListener('scroll', () => requestAnimationFrame(scorri), { passive: true }); addEventListener('resize', tutto);
  tutto(); conta(); document.body.classList.add('entra'); if (!calmo) requestAnimationFrame(giro);
})();
