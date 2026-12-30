{
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const icon = n => `<svg class="ic"><use href="#i-${n}"/></svg>`;

  /* ---------- language ---------- */

  let L = root.lang === 'ar' ? 1 : 0, first = true;
  const t = pair => pair[L] ?? pair[0];
  const redraw = [];
  const fixed = $$('[data-t]').map(el => ({ el, en: el.innerHTML, ar: AR[el.dataset.t] }));

  const applyLang = () => {
    root.lang = L ? 'ar' : 'en';
    root.dir = L ? 'rtl' : 'ltr';
    document.title = t(UI.title);
    fixed.forEach(f => f.el.innerHTML = L && f.ar ? f.ar : f.en);
    const b = $('#lang');
    b.textContent = L ? 'EN' : 'ع'; b.lang = L ? 'en' : 'ar';
    b.setAttribute('aria-label', L ? 'Switch to English' : 'التبديل إلى العربية');
    $$('h2').forEach(h => {
      const text = h.textContent;
      h.setAttribute('aria-label', text);
      h.innerHTML = text.split(' ').map((w, i) => `<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ');
    });
    redraw.forEach(f => f());
    first = false;
    active = null;
    onScroll();
  };

  /* ---------- helpers ---------- */

  $('#year').textContent = new Date().getFullYear();

  // write text into el as if it streams in; keeps tags
  const stream = (el, html, wait = 0) => {
    el.innerHTML = html;
    if (still) return;
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walk.nextNode()) nodes.push([walk.currentNode, walk.currentNode.data]);
    nodes.forEach(([x]) => x.data = '');
    const id = el._run = (el._run || 0) + 1;
    let i = 0, k = 0;
    const step = () => {
      if (id !== el._run) return;
      for (let left = 3; left > 0 && i < nodes.length;) {
        const [x, full] = nodes[i], take = Math.min(left, full.length - k);
        k += take; left -= take; x.data = full.slice(0, k);
        if (k >= full.length) { i++; k = 0; }
      }
      if (i < nodes.length) requestAnimationFrame(step);
    };
    setTimeout(step, wait);
  };

  // run fn(dt, time) every frame, only while el is on screen
  const whileVisible = (el, fn, margin = '80px') => {
    let id = 0, last = 0;
    const tick = t => { fn(Math.min(t - last, 50), t); last = t; id = requestAnimationFrame(tick); };
    new IntersectionObserver(([e]) => {
      cancelAnimationFrame(id);
      if (e.isIntersecting) { last = performance.now(); id = requestAnimationFrame(tick); }
    }, { rootMargin: margin }).observe(el);
  };

  const once = (els, fn, threshold = .2) => {
    const io = new IntersectionObserver(list => list.forEach(e => {
      if (e.isIntersecting) { io.unobserve(e.target); fn(e.target); }
    }), { threshold });
    els.forEach(el => io.observe(el));
  };

  const swap = (btn, change) => {
    if (!document.startViewTransition || still) return change();
    const b = btn.getBoundingClientRect(), x = b.x + b.width / 2, y = b.y + b.height / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(change).ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' }
    )).catch(() => { });
  };

  $('#lang').onclick = e => swap(e.currentTarget, () => {
    // stay on the same section after the page changes direction
    const at = [...document.querySelectorAll('main > section')].filter(x => x.getBoundingClientRect().top < innerHeight / 2).pop();
    const off = at.getBoundingClientRect().top;
    L = 1 - L;
    try { localStorage.setItem('lang', L ? 'ar' : 'en'); } catch (err) { }
    applyLang();
    scrollTo({ top: scrollY + at.getBoundingClientRect().top - off, behavior: 'instant' });
  });

  /* ---------- theme: spreads out from the button ---------- */

  $('#theme').onclick = e => swap(e.currentTarget, () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (err) { }
  });

  /* ---------- menu, active link, scroll packet ---------- */

  const links = $('#links'), menu = $('#menu'), pill = $('#pill'), wa = $('#wa');
  const setMenu = o => { links.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); };
  menu.onclick = () => setMenu(!links.classList.contains('open'));
  links.onclick = e => e.target.closest('a') && setMenu(false);
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  const nav = $$('#links a'), secs = nav.map(a => $(a.getAttribute('href')));
  let active;
  const setActive = i => {
    if (i === active) return;
    active = i;
    nav.forEach((a, n) => a.classList.toggle('on', n === i));
    const a = nav[i];
    pill.style.width = a ? a.offsetWidth + 'px' : 0;
    if (a) pill.style.transform = `translateX(${a.parentNode.offsetLeft}px)`;
  };

  const git = $('#git');
  let gitPaths = [], gitRows = [], speed = 0, lastY = scrollY;

  const onScroll = () => {
    const y = scrollY, vh = innerHeight;
    speed = clamp(speed + (y - lastY) * .06, -14, 14); lastY = y;
    root.style.setProperty('--p', clamp(y / (root.scrollHeight - vh), 0, 1));
    let cur = -1;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < vh * .45) cur = i; });
    setActive(cur);
    wa.classList.toggle('away', secs.at(-1).getBoundingClientRect().top < vh * .7);

    // the git graph is drawn down to the reading line
    const g = git.getBoundingClientRect(), line = vh * .72 - g.top;
    gitPaths.forEach(({ el, from, to, len }) => {
      el.style.strokeDashoffset = still ? 0 : len * (1 - clamp((line - from) / (to - from), 0, 1));
    });
    gitRows.forEach(({ li, dot, y: ry }) => {
      const on = still || ry < line;
      li.classList.toggle('in', on);
      dot.setAttribute('r', on ? 11 : 0);
    });
  };

  /* ---------- hero name: letters get heavier near the pointer ---------- */

  const name = $('#name');
  let glyphs = [], px = -1e4, py = 0, moved = -1e4;
  const measure = () => { const b = name.getBoundingClientRect(); glyphs.forEach(l => { const r = l.el.getBoundingClientRect(); l.x = r.x + r.width / 2; l.y = r.y - b.y + r.height / 2; }); };
  redraw.push(() => {
    // Arabic letters join, so Arabic moves word by word
    let n = 0;
    const words = (L ? AR.name : 'Salah Derbas').split(' ');
    name.setAttribute('aria-label', words.join(' '));
    name.innerHTML = `<small aria-hidden="true">${t(UI.eng)}</small>` + words.map(w => `<span class="ln" aria-hidden="true">${(L ? [w] : [...w]).map(c => `<span class="l" style="--i:${n++}">${c}</span>`).join('')}</span>`).join(' ');
    glyphs = $$('#name .l').map((el, i) => ({ el, i, w: 600, v: 0 }));
    measure(); setTimeout(measure, 1700);
  });
  if (!still) {
    addEventListener('resize', measure); document.fonts?.ready.then(measure);
    $('#home').addEventListener('pointermove', e => { px = e.clientX; py = e.clientY; moved = performance.now(); });
    whileVisible(name, (dt, now) => {
      const top = name.getBoundingClientRect().y, live = now - moved < 2500 && mouse;
      glyphs.forEach(l => {
        const target = live
          ? 250 + 650 * Math.exp(-((px - l.x) ** 2 + (py - top - l.y) ** 2) / 42000)
          : 560 + 300 * Math.sin(now / 700 - l.i * (L ? 2 : .55));
        l.v = (l.v + (target - l.w) * .035) * .8;
        l.w += l.v;
        l.el.style.setProperty('--w', clamp(l.w, 100, 900).toFixed(0));
      });
    });
  }

  /* ---------- hero typed phrase ---------- */

  const typed = $('#typed');
  let wi = 0, ci = 0, back = true;
  redraw.push(() => { wi = 0; ci = TYPED[L][0].length; back = true; typed.textContent = TYPED[L][0]; });
  if (!still) {
    const type = () => {
      const w = TYPED[L];
      ci += back ? -1 : 1;
      typed.textContent = w[wi].slice(0, ci) || '\u200b';
      let wait = back ? 32 : 70;
      if (back && ci <= 0) { back = false; ci = 0; wi = (wi + 1) % w.length; }
      else if (!back && ci >= w[wi].length) { back = true; wait = 1900; }
      setTimeout(type, wait);
    };
    setTimeout(type, 2600);
  }

  /* ---------- ask box: prepared answers ---------- */

  const askQ = $('#askQ'), askA = $('#askA'), chips = $('#chips'), askI = $('#askI');
  let lastAsk = [ASK[0], null];
  const reply = (entry, typedQ, quiet) => {
    lastAsk = [entry, typedQ];
    askQ.textContent = typedQ || t(entry.q);
    const href = entry === ASK_NONE ? 'https://wa.me/962785204657?text=' + encodeURIComponent(typedQ) : entry.go[0];
    const out = /^http/.test(href) ? ' target="_blank" rel="noopener"' : '';
    stream(askA, `<p>${t(entry.a)}</p><p><a href="${href}"${out}>${entry.go[L + 1]}</a></p>`, 350);
    if (!quiet) burst();
  };
  redraw.push(() => {
    $('#cv').href = `assets/CV/Salah-Derbas-CV${L ? '-Arabic' : ''}.pdf`;
    askI.placeholder = t(UI.ask);
    $('#askB').setAttribute('aria-label', t(UI.ask));
    chips.innerHTML = ASK.map((e, i) => e.q ? `<button type="button" data-i="${i}">${t(e.q)}</button>` : '').join('');
    reply(...lastAsk, first);
  });
  chips.onclick = e => e.target.dataset.i && reply(ASK[e.target.dataset.i]);
  $('#askF').onsubmit = e => {
    e.preventDefault();
    const q = askI.value.trim();
    if (!q) return askI.focus();
    // specific topics first, the general "who are you" last
    reply([...ASK.slice(1), ASK[0]].find(x => x.k.test(q)) || ASK_NONE, q);
    askI.value = '';
  };

  /* ---------- hero background: requests moving through services ---------- */

  const net = $('#net'), ctx = net.getContext('2d');
  let nodes = [], packs = [], W = 0, H = 0, mx = -999, my = -999;
  const build = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = net.clientWidth; H = net.clientHeight;
    net.width = W * d; net.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    const cols = clamp(Math.round(W / 210), 3, 8);
    nodes = []; packs = [];
    for (let c = 0; c <= cols; c++) {
      const rows = 3 + (c * 7 + 2) % 3;
      for (let r = 0; r < rows; r++) nodes.push({ c, x: W * c / cols + Math.sin(c * 5 + r * 3) * 34, y: H * (r + .5) / rows + Math.cos(c * 3 + r * 7) * 42, hit: 0, out: [] });
    }
    nodes.forEach(a => {
      const next = nodes.filter(b => b.c === a.c + 1).sort((p, q) => Math.abs(p.y - a.y) - Math.abs(q.y - a.y));
      a.out = next.slice(0, 2);
    });
  };
  const at = (a, b, t) => {
    const u = 1 - t, m = (a.x + b.x) / 2;
    return [u ** 3 * a.x + 3 * u * u * t * m + 3 * u * t * t * m + t ** 3 * b.x, u ** 3 * a.y + 3 * u * u * t * a.y + 3 * u * t * t * b.y + t ** 3 * b.y];
  };
  const launch = (a, hot) => { const b = a.out[Math.random() * a.out.length | 0]; if (b) packs.push({ a, b, t: 0, hot, v: .00045 + Math.random() * .0004 }); };
  function burst() { nodes.filter(q => q.c === 0).forEach(q => { launch(q, true); launch(q, true); }); }
  const draw = dt => {
    ctx.clearRect(0, 0, W, H);
    const light = root.dataset.theme === 'light', wire = light ? '#c9d3ee' : '#1f2c5c', dot = light ? '#9db0e0' : '#3a4c8c';
    ctx.lineWidth = 1.5; ctx.strokeStyle = wire; ctx.beginPath();
    nodes.forEach(a => a.out.forEach(b => { const m = (a.x + b.x) / 2; ctx.moveTo(a.x, a.y); ctx.bezierCurveTo(m, a.y, m, b.y, b.x, b.y); }));
    ctx.stroke();
    if (packs.length < W / 110 && Math.random() < .05) launch(nodes[Math.random() * nodes.length | 0]);
    packs = packs.filter(p => {
      p.t += p.v * dt * (p.hot ? 2.2 : 1);
      if (p.t >= 1) { p.b.hit = 1; if (p.b.out.length && (p.hot || Math.random() < .8)) launch(p.b, p.hot); return false; }
      ctx.strokeStyle = p.hot ? '#ff7f00' : light ? '#00796b' : '#35d6c0'; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.beginPath();
      for (let i = 0; i <= 6; i++) ctx.lineTo(...at(p.a, p.b, clamp(p.t - i * .02, 0, 1)));
      ctx.stroke(); return true;
    });
    nodes.forEach(q => {
      const near = Math.hypot(q.x - mx, q.y - my) < 110;
      if (near && q.hit < .1) { q.hit = 1; launch(q, true); }
      ctx.fillStyle = q.hit > .05 ? '#ff7f00' : dot;
      ctx.beginPath(); ctx.arc(q.x, q.y, 4 + q.hit * 7, 0, 7); ctx.fill();
      q.hit *= Math.exp(-dt / 420);
    });
  };
  build();
  new ResizeObserver(() => { if (net.clientWidth !== W || Math.abs(net.clientHeight - H) > 120) build(); if (still) draw(0); }).observe(net);
  $('#home').addEventListener('pointermove', e => { const b = net.getBoundingClientRect(); mx = e.clientX - b.x; my = e.clientY - b.y; });
  if (still) draw(0); else whileVisible(net, draw);

  /* ---------- names strip: follows scroll speed and direction ---------- */

  const row = $('#row'), set = STRIP.map(s => `<span${/[\u0600-\u06ff]/.test(s) ? ' lang="ar" dir="rtl"' : ''}>${s}</span>`).join('');
  row.innerHTML = set + set + set;
  let rx = 0;
  if (!still) whileVisible(row, dt => {
    const w = row.scrollWidth / 3;
    rx -= (1.1 + speed) * dt / 16; speed *= .93;
    rx = ((rx % w) - w) % w;
    row.style.transform = `translateX(${rx}px)`;
  });

  once($$('h2'), h => h.classList.add('in'), .4);

  /* ---------- StepsSite demo: phone orders reach the kitchen ---------- */

  const items = $('#items'), cols = $$('#demo .col > div');
  const prices = MENU.map(m => m.p);
  const money = v => `<bdi>${v.toFixed(2)}</bdi> ${t(UI.jd)}`;
  let touched = -1e5, turn = 0;
  redraw.push(() => {
    items.innerHTML = MENU.map((m, i) => `<li><i style="background:${m.c}"></i><span><b>${t(m.n)}</b><em>${money(prices[i])}</em></span><button data-i="${i}" aria-label="${t(UI.add)} ${t(m.n)}">+</button></li>`).join('');
    cols.forEach(c => c.replaceChildren());
  });
  const moveTo = (tk, s) => {
    if (!tk.isConnected) return;
    if (s > 2) {
      const bye = () => tk.remove();
      return still ? bye() : tk.animate({ opacity: 0, transform: 'scale(.7)' }, 300).onfinish = bye;
    }
    const a = tk.getBoundingClientRect();
    cols[s].append(tk);
    const z = tk.getBoundingClientRect();
    if (!still) tk.animate([{ transform: `translate(${a.x - z.x}px, ${a.y - z.y}px)` }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.8,.2,1)' });
    setTimeout(() => moveTo(tk, s + 1), 2400);
  };
  const order = i => {
    const from = items.children[i].querySelector('button'), a = from.getBoundingClientRect(), tk = document.createElement('p');
    tk.className = 'tk';
    tk.innerHTML = `<b>${t(UI.table)} ${1 + turn++ * 5 % 12}</b>${t(MENU[i].n)}`;
    if (cols[0].children.length > 1) cols[0].firstChild.remove();
    cols[0].append(tk);
    const z = tk.getBoundingClientRect();
    if (!still) {
      from.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.25)' }, { transform: 'none' }], 400);
      tk.animate([{ transform: `translate(${a.x - z.x}px, ${a.y - z.y}px) scale(.3)`, opacity: .4 }, { transform: 'none', opacity: 1 }], { duration: 750, easing: 'cubic-bezier(.3,.1,.2,1)' });
    }
    setTimeout(() => moveTo(tk, 1), 2000);
  };
  items.onclick = e => { const b = e.target.closest('button'); if (b) { touched = performance.now(); order(+b.dataset.i); } };
  let pi = 0;
  const reprice = () => {
    const i = pi++ % MENU.length, em = items.children[i].querySelector('em');
    prices[i] = prices[i] > MENU[i].p ? MENU[i].p : MENU[i].p + .5;
    em.innerHTML = money(prices[i]);
    if (!still) em.animate([{ background: '#ff7f00', color: '#0a1230', transform: 'scale(1.3)' }, { transform: 'none' }], 900);
  };
  $('#price').onclick = () => { touched = performance.now(); reprice(); };
  let demoClock = 2400, beat = 0;
  if (!still) whileVisible($('#demo'), (dt, now) => {
    if (now - touched < 9000) return;
    demoClock += dt;
    if (demoClock > 2600) { demoClock = 0; beat++ % 4 === 3 ? reprice() : order((beat * 3) % MENU.length); }
  }, '-80px');

  /* ---------- AI orbit ---------- */

  $$('.ring').forEach((r, k) => {
    const l = AI_TOOLS[k];
    r.innerHTML = l.map(([n, f], i) => `<div style="--a:${360 / l.length * i + k * 30}deg"><span><img src="assets/icons/${f}.svg" alt=""><b>${n}</b></span></div>`).join('');
  });

  /* ---------- project grid ---------- */

  const grid = $('#grid'), toast = $('#toast'), PROFILE = 'https://github.com/SalahDerbas';
  let toastId;
  const say = html => {
    toast.innerHTML = html;
    toast.classList.add('on');
    clearTimeout(toastId);
    toastId = setTimeout(() => toast.classList.remove('on'), 7000);
  };

  let jobs = [];
  const card = p => {
    const name = t(p.name), out = 'target="_blank" rel="noopener"';
    const live = p.live ? `<a class="b1" href="${p.live}" ${out} aria-label="${t(UI.live)}: ${name}">${icon('out')}${t(UI.live)}</a>`
      : `<button class="b1 dim" data-say="${p.soon ? 'soon' : 'nolive'}" aria-label="${t(UI.live)}: ${name}">${icon('out')}${t(UI.live)}</button>`;
    const code = p.code ? `<a class="b2" href="${p.code}" ${out} aria-label="GitHub: ${name}">${icon('github')}GitHub</a>`
      : `<a class="b2" href="${PROFILE}" ${out} data-private aria-label="GitHub (private): ${name}">${icon('github')}GitHub${icon('lock')}</a>`;
    const logo = p.icon ? `<svg class="ic" style="color:${p.icon[1]}"><use href="#i-${p.icon[0]}"/></svg>` : `<img src="assets/images/projects/${p.img}" alt="" loading="lazy">`;
    return `<article class="job ${first ? 'pre' : ''}"><div class="plate">${logo}</div><h3>${name}</h3><p class="by ${p.by}">${t(COMPANY[p.by])}</p><p>${t(p.text)}</p><p class="tech"><bdi>${p.tech}</bdi></p><div class="act">${live}${code}</div></article>`;
  };
  redraw.push(() => {
    grid.innerHTML = PROJECTS.map(card).join('');
    jobs = [...grid.children];
    if (first) once(jobs, j => {
      j.style.setProperty('--dl', (jobs.indexOf(j) % 4) * 90 + 'ms');
      j.classList.remove('pre');
      setTimeout(() => j.style.removeProperty('--dl'), 1300);
    }, .05);
    if (mouse && !still) jobs.forEach(tilt);
  });
  grid.onclick = e => {
    const b = e.target.closest('[data-say]'), p = e.target.closest('[data-private]');
    if (b) say(`<p>${t(UI[b.dataset.say])}</p>`);
    if (!p || e.ctrlKey || e.metaKey) return;
    // private code: explain first, then open the profile
    e.preventDefault();
    say(`${icon('lock')}<p>${t(UI.priv)}</p><a href="${PROFILE}" target="_blank" rel="noopener">${t(UI.profile)}</a>`);
    setTimeout(() => window.open(PROFILE, '_blank', 'noopener'), 900);
  };

  function tilt(j) {
    const p = j.querySelector('.plate');
    if (!p) return;
    p.onpointermove = e => {
      const r = p.getBoundingClientRect(), x = (e.clientX - r.x) / r.width - .5, y = (e.clientY - r.y) / r.height - .5;
      for (const [k, v] of Object.entries({ rx: -y * 22 + 'deg', ry: x * 26 + 'deg', mx: (x + .5) * 100 + '%', my: (y + .5) * 100 + '%', tx: x * 26 + 'px', ty: y * 22 + 'px' })) p.style.setProperty('--' + k, v);
    };
    p.onpointerleave = () => ['rx', 'ry', 'tx', 'ty'].forEach(k => p.style.removeProperty('--' + k));
  }

  if (mouse && !still) {
    $$('.mag').forEach(b => {
      b.onpointermove = e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.x - r.width / 2) * .22}px, ${(e.clientY - r.y - r.height / 2) * .35}px)`; };
      b.onpointerleave = () => b.style.transform = '';
    });
  }

  /* ---------- life of a request ---------- */

  const steps = $$('#pipe li:not(#pkt)'), pkt = $('#pkt'), says = ['tap: Order', 'POST /orders', 'suggest a side', 'INSERT order', 'charge card', '200 OK'];
  let stage = 0, held = 0;
  const go = i => {
    stage = i;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    pkt.textContent = says[i];
    pkt.style.insetInlineStart = (i + .5) / says.length * 100 + '%';
  };
  steps.forEach((s, i) => {
    s.querySelector('button').onclick = () => { held = 6000; go(i); };
  });
  go(0);
  let clock = 0;
  if (!still) whileVisible($('#pipe'), dt => {
    if (held > 0) { held -= dt; return; }
    clock += dt;
    if (clock > 1700) { clock = 0; go((stage + 1) % says.length); }
  }, '0px');

  /* ---------- git graph ---------- */

  redraw.push(() => {
    git.innerHTML = JOBS.map(j => `<li${j.branch ? ' data-b' : ''}><time>${t(j.t)}</time><div><h3>${j.senior ? `<span class="sen">${icon('star')}Senior</span> ` : ''}${t(j.h)}</h3><p>${t(j.p)}</p></div></li>`).join('');
    drawGit();
  });
  const drawGit = () => {
    git.querySelector(':scope > svg')?.remove();
    const small = innerWidth <= 760, a = small ? 14 : 24, b = small ? 42 : 68, h = git.offsetHeight;
    const lis = [...git.children].filter(x => x.tagName === 'LI'), ys = lis.map(li => li.offsetTop + 44);
    const fi = lis.findIndex(li => 'b' in li.dataset), f = ys[fi], end = ys.at(-1);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `<g fill="none" stroke-width="5" stroke-linecap="round"><path d="M${a} 0V${end}" stroke="var(--orange)"/><path d="M${b} ${f}V${end - 100}C${b} ${end - 50} ${a} ${end - 70} ${a} ${end - 26}" stroke="var(--teal)"/></g>`
      + ys.map((y, i) => `<circle cx="${i === fi ? b : a}" cy="${y}" r="0" fill="var(--bg)" stroke="var(--${i === fi ? 'teal' : 'orange'})" stroke-width="5"/>`).join('');
    git.prepend(svg);
    gitPaths = [...svg.querySelectorAll('path')].map((el, i) => { const len = el.getTotalLength(); el.style.strokeDasharray = len; return { el, len, from: i ? f : 0, to: i ? end - 26 : end }; });
    gitRows = lis.map((li, i) => ({ li, y: ys[i], dot: svg.querySelectorAll('circle')[i] }));
    onScroll();
  };
  document.fonts?.ready.then(drawGit);
  let gw = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== gw) { gw = innerWidth; drawGit(); active = null; } onScroll(); });
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- toolbox: every tool is one icon with its name ---------- */

  redraw.push(() => {
    let n = 0;
    const pic = f => f[0] === '#' ? icon(f.slice(1)) : `<img src="assets/icons/${f}${f === 'linux' ? '.webp' : '.svg'}" alt="">`;
    $('#cats').innerHTML = SKILLS.map(g => `<div class="cat ${first ? 'pre' : ''}"><h3>${t(g.name)}</h3><ul>${g.list.map(([name, f], i) => `<li style="--i:${i};--n:${n++}"><span>${pic(f)}</span><bdi>${name}</bdi></li>`).join('')}</ul></div>`).join('');
    if (first) once($$('.cat'), c => c.classList.remove('pre'), .2);
  });

  /* ---------- footer ---------- */

  redraw.push(() => {
    const w = (L ? AR.name : 'Salah Derbas').split(' ');
    $('#sign').innerHTML = (L ? w : [...w.join(' ')]).map((c, i) => c === ' ' ? ' ' : `<span style="--i:${i * (L ? 5 : 1)}">${c}</span>`).join(L ? ' ' : '');
  });
  const clockEl = $('#clock');
  const tickClock = () => clockEl.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Amman', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(new Date());
  tickClock(); setInterval(tickClock, 1000);

  /* ---------- contact ---------- */

  $('#copy').onclick = e => {
    const label = e.currentTarget.querySelector('span');
    const note = t => { label.textContent = t; setTimeout(() => label.textContent = L ? AR['c.copy'] : 'Copy email', 2200); };
    const no = () => note(t(UI.select));
    navigator.clipboard ? navigator.clipboard.writeText('salahdrbas1@gmail.com').then(() => note(t(UI.copied)), no) : no();
  };

  applyLang();
  active = null;
  onScroll();
  document.fonts?.ready.then(() => { active = null; onScroll(); });
}
