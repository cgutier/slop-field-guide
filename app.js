(() => {
  'use strict';

  // ---------- data ----------
  // Groups and patterns come from data/patterns.json (via data.js, built by tools/build.py).
  const DATA = window.SLOP_DATA || { groups: [], patterns: [] };
  const GROUPS = DATA.groups;

  const MEDIA = [
    { id: 'all', label: 'Everything' },
    { id: 'Web design', label: 'Web design' },
    { id: 'UI copy', label: 'UI copy' },
    { id: 'Text', label: 'Writing' },
    { id: 'Code', label: 'Code' },
    { id: 'Slides/docs', label: 'Slides & docs' },
    { id: 'Image', label: 'Imagery' },
  ];

  const ALL = DATA.patterns.map(p => ({ ...p, author: p.source_author }));
  const SPECS = window.SPECIMENS || {};
  const byId = new Map(ALL.map(p => [p.id, p]));
  const grouped = new Set();
  const groups = GROUPS.map(g => {
    const items = g.items.filter(id => byId.has(id));
    items.forEach(id => grouped.add(id));
    return { ...g, items };
  });
  const loose = ALL.filter(p => !grouped.has(p.id)).map(p => p.id);
  if (loose.length) groups.push({ id: 'ungrouped', name: 'Not yet grouped', blurb: 'Recently added patterns.', items: loose });
  const groupOf = new Map();
  groups.forEach(g => g.items.forEach(id => groupOf.set(id, g)));
  const ORDER = groups.flatMap(g => g.items);

  // ---------- state ----------
  const KEY = 'slop-field-guide.';
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(KEY + k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch {} };
  const state = {
    q: '',
    media: 'all',
    spotted: new Set(load('spotted', []).filter(id => byId.has(id))),
    tell: load('tell', false),
    size: load('size', 'm'),
    theme: load('theme', 'auto'),
    openId: null,
    visible: [],
  };

  // ---------- helpers ----------
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const terms = () => state.q.toLowerCase().split(/\s+/).filter(Boolean);
  const highlight = text => {
    const t = terms();
    if (!t.length) return esc(text);
    const re = new RegExp('(' + t.map(x => esc(x).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return esc(text).replace(re, '<mark>$1</mark>');
  };
  const haystack = p => [p.name, p.tell, p.spot, p.why, p.instead, groupOf.get(p.id)?.name].join(' ').toLowerCase();
  const matches = p =>
    (state.media === 'all' || p.media.includes(state.media)) &&
    terms().every(t => haystack(p).includes(t));

  const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8"/></svg>';
  const PLUS = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 4.5v11M4.5 10h11"/></svg>';

  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
  }

  const native = window.webkit?.messageHandlers?.slop;
  async function copy(text, msg) {
    try {
      if (native) native.postMessage({ type: 'copy', text });
      else await navigator.clipboard.writeText(text);
    }
    catch {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); ta.remove();
    }
    toast(msg);
  }

  function brief(ids) {
    const ps = ids.map(id => byId.get(id));
    const head = ps.length === 1
      ? 'Fix this AI slop pattern in the artifact. Find every instance of it, then apply the "Instead" guidance.'
      : `Fix these ${ps.length} AI slop patterns in the artifact. For each one, find every instance, then apply its "Instead" guidance. Don't swap one listed pattern for another.`;
    const body = ps.map(p => [
      `## ${p.name}`,
      `- The tell: ${p.tell}`,
      `- How to spot it: ${p.spot}`,
      `- Instead: ${p.instead}`,
    ].join('\n')).join('\n\n');
    return `${head}\n\n${body}\n`;
  }

  // ---------- specimens ----------
  const baseSheet = new CSSStyleSheet();
  baseSheet.replaceSync(window.SPECIMEN_BASE_CSS || '');
  const sheets = new Map();
  const sheetFor = id => {
    if (!sheets.has(id)) {
      const s = new CSSStyleSheet();
      s.replaceSync(SPECS[id]?.css || '');
      sheets.set(id, s);
    }
    return sheets.get(id);
  };

  const sizer = new ResizeObserver(entries => {
    for (const e of entries) e.target.style.setProperty('--k', (e.contentRect.width / 600).toFixed(4));
  });

  // Pause animations for scenes that are off screen.
  const pauser = new IntersectionObserver(entries => {
    for (const e of entries) e.target.classList.toggle('still', !e.isIntersecting);
  }, { rootMargin: '200px 0px' });

  function mountSpecimen(host) {
    if (host.shadowRoot) return;
    const id = host.dataset.spec;
    const def = SPECS[id];
    const root = host.attachShadow({ mode: 'open' });
    if (!def) return;
    root.adoptedStyleSheets = [baseSheet, sheetFor(id)];
    root.innerHTML = `<div class="stage">${def.html}</div>`;
    try { def.init?.(root.querySelector('.stage')); } catch (err) { console.error(id, err); }
    sizer.observe(host);
    pauser.observe(host);
  }
  const mountAll = (scope = document) => scope.querySelectorAll('.spec').forEach(mountSpecimen);
  const specHTML = id => `<div class="spec" data-spec="${esc(id)}" role="img" aria-label="Illustration of ${esc(byId.get(id)?.name || id)}"></div>`;

  // ---------- sidebar ----------
  function renderMedia() {
    $('#media').innerHTML = MEDIA.map(m => {
      const n = m.id === 'all' ? ALL.length : ALL.filter(p => p.media.includes(m.id)).length;
      if (!n) return '';
      const on = state.media === m.id;
      return `<button class="row${on ? ' on' : ''}" role="radio" aria-checked="${on}" data-media="${esc(m.id)}">
        <span>${esc(m.label)}</span><span class="n">${n}</span></button>`;
    }).join('');
  }

  function renderNav() {
    $('#nav').innerHTML = groups.map(g => {
      const shown = g.items.filter(id => matches(byId.get(id))).length;
      const sp = g.items.filter(id => state.spotted.has(id)).length;
      return `<a class="row${shown ? '' : ' empty'}" href="#g-${g.id}" data-nav="${g.id}">
        <span>${esc(g.name)}</span>
        <span class="n">${sp ? `<span class="spotted-n" title="${sp} spotted">${sp}</span>` : ''}${shown}</span></a>`;
    }).join('');
  }

  function renderView() {
    const app = $('#app');
    app.classList.toggle('telling', state.tell);
    app.dataset.size = state.size;
    $('#modal').classList.toggle('telling', state.tell);
    for (const b of [$('#tell-toggle'), $('#d-tell')]) b.setAttribute('aria-checked', state.tell);
    if (state.theme === 'auto') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = state.theme;
    document.querySelectorAll('#theme [data-theme]').forEach(b => {
      const on = b.dataset.theme === state.theme;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', on);
    });
    native?.postMessage({ type: 'theme', value: state.theme });
    document.querySelectorAll('#size [data-size]').forEach(b => {
      const on = b.dataset.size === state.size;
      b.classList.toggle('on', on);
      b.setAttribute('aria-checked', on);
    });
  }

  // ---------- main grid ----------
  function cardHTML(p) {
    const on = state.spotted.has(p.id);
    return `<div class="card${on ? ' spotted' : ''}" tabindex="0" data-open="${p.id}" aria-label="${esc(p.name)}">
      <div class="thumb">
        ${specHTML(p.id)}
        <button class="spot-toggle" data-spot="${p.id}" title="${on ? 'Unmark' : 'Mark as spotted'} (S)" aria-pressed="${on}">${on ? CHECK : PLUS}</button>
      </div>
      <h3 class="card-title">${highlight(p.name)}</h3>
      <p class="card-tell">${highlight(p.tell)}</p>
    </div>`;
  }

  function renderMain() {
    state.visible = [];
    const html = groups.map(g => {
      const ps = g.items.map(id => byId.get(id)).filter(matches);
      if (!ps.length) return '';
      ps.forEach(p => state.visible.push(p.id));
      return `<section class="group" id="g-${g.id}" data-group="${g.id}">
        <header class="group-head"><h2>${esc(g.name)}</h2><span class="n">${ps.length}</span></header>
        <p class="group-blurb">${esc(g.blurb)}</p>
        <div class="grid">${ps.map(cardHTML).join('')}</div>
      </section>`;
    }).join('');
    $('#main').innerHTML = html || `<div class="empty-state"><strong>No patterns match</strong>Try a different word, or set "Working on" back to Everything.</div>`;
    mountAll($('#main'));
    observeGroups();
  }

  function renderTray() {
    const ids = [...state.spotted];
    $('#tray').hidden = !ids.length;
    $('#tray-count').textContent = `${ids.length} spotted`;
    $('#tray-names').textContent = ids.map(id => byId.get(id).name).join(', ');
  }

  function renderAll() {
    renderMedia();
    renderNav();
    renderView();
    renderMain();
    renderTray();
  }

  // ---------- scroll spy ----------
  let io;
  function observeGroups() {
    io?.disconnect();
    io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const id = e.target.dataset.group;
        document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === id));
      });
    }, { rootMargin: '-8% 0px -82% 0px' });
    document.querySelectorAll('.group').forEach(s => io.observe(s));
  }

  // ---------- spotting ----------
  function toggleSpot(id) {
    state.spotted.has(id) ? state.spotted.delete(id) : state.spotted.add(id);
    save('spotted', [...state.spotted]);
    const on = state.spotted.has(id);
    document.querySelectorAll(`.card[data-open="${id}"]`).forEach(card => {
      card.classList.toggle('spotted', on);
      const b = card.querySelector('.spot-toggle');
      b.innerHTML = on ? CHECK : PLUS;
      b.setAttribute('aria-pressed', on);
      b.title = (on ? 'Unmark' : 'Mark as spotted') + ' (S)';
    });
    renderNav();
    renderTray();
    if (state.openId === id) renderSpotBtn();
  }

  function setTell(v) {
    state.tell = v;
    save('tell', v);
    renderView();
  }

  // ---------- detail sheet ----------
  function renderSpotBtn() {
    const on = state.spotted.has(state.openId);
    const b = $('#d-spot');
    b.classList.toggle('on', on);
    b.innerHTML = on ? `${CHECK} Spotted` : `${PLUS} Mark as spotted`;
    b.title = 'Mark as spotted (S)';
  }

  function fitFrame() {
    const stage = $('#d-stage');
    const frame = $('#d-frame');
    frame.style.width = '0px';
    const cs = getComputedStyle(stage);
    const availW = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const availH = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const w = Math.max(0, Math.min(availW, availH * 1.5));
    frame.style.width = Math.floor(w) + 'px';
  }

  function sourceLabel(url) {
    try {
      const h = new URL(url).hostname.replace(/^www\./, '');
      if (h.includes('youtube') || h === 'youtu.be') return 'YouTube';
      if (h.includes('instagram')) return 'Instagram';
      if (h.includes('github')) return 'GitHub gist';
      return h;
    } catch { return 'link'; }
  }

  function openDetail(id, { push = true } = {}) {
    const p = byId.get(id);
    if (!p) return;
    state.openId = id;
    const g = groupOf.get(id);
    $('#d-group').textContent = g ? g.name : '';
    $('#d-name').textContent = p.name;
    $('#d-tell-text').textContent = p.tell;
    $('#d-spot-text').textContent = p.spot;
    $('#d-why').textContent = p.why;
    $('#d-instead').textContent = p.instead;

    $('#d-frame').innerHTML = specHTML(id);
    mountSpecimen($('#d-frame .spec'));

    const rel = p.related.filter(r => byId.has(r));
    $('#d-related-wrap').hidden = !rel.length;
    $('#d-related').innerHTML = rel.map(r => {
      const q = byId.get(r);
      return `<button class="rel" data-goto="${q.id}"><div class="thumb">${specHTML(q.id)}</div><span>${esc(q.name)}</span></button>`;
    }).join('');
    mountAll($('#d-related'));

    const src = p.source ? `<a href="${esc(p.source)}" target="_blank" rel="noopener">${sourceLabel(p.source)}</a>` : '';
    const hasSource = Boolean(p.author || src);
    $('#d-source').hidden = !hasSource;
    $('#d-source').innerHTML = hasSource
      ? `Source: ${esc(p.author || '')}${p.author && src ? ', ' : ''}${src}`
      : '';

    renderSpotBtn();

    const m = $('#modal');
    const wasHidden = m.hidden;
    if (wasHidden) {
      m.hidden = false;
      document.body.style.overflow = 'hidden';
      $('.sheet').focus({ preventScroll: true });
    }
    fitFrame();
    $('.sheet-body').scrollTop = 0;
    if (push && location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  }

  function closeDetail({ push = true } = {}) {
    const id = state.openId;
    $('#modal').hidden = true;
    document.body.style.overflow = '';
    state.openId = null;
    $('#d-frame').innerHTML = '';
    if (push && location.hash) history.pushState(null, '', location.pathname + location.search);
    const card = id && document.querySelector(`.card[data-open="${id}"]`);
    if (card) {
      card.focus({ preventScroll: true });
      const r = card.getBoundingClientRect();
      if (r.top < 0 || r.bottom > innerHeight) card.scrollIntoView({ block: 'center' });
    }
  }

  const navList = () => (state.visible.includes(state.openId) ? state.visible : ORDER);
  function step(dir) {
    const list = navList();
    const i = list.indexOf(state.openId);
    const next = list[(i + dir + list.length) % list.length];
    openDetail(next, { push: false });
    history.replaceState(null, '', '#' + next);
  }

  // ---------- events ----------
  $('#q').addEventListener('input', e => {
    state.q = e.target.value.trim();
    renderNav();
    renderMain();
    window.scrollTo({ top: 0 });
  });

  $('#media').addEventListener('click', e => {
    const b = e.target.closest('[data-media]');
    if (!b) return;
    state.media = b.dataset.media;
    renderMedia();
    renderNav();
    renderMain();
    window.scrollTo({ top: 0 });
  });

  $('#nav').addEventListener('click', e => {
    const a = e.target.closest('[data-nav]');
    if (!a) return;
    e.preventDefault();
    document.getElementById('g-' + a.dataset.nav)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  $('#tell-toggle').addEventListener('click', () => setTell(!state.tell));
  $('#d-tell').addEventListener('click', () => setTell(!state.tell));
  $('#size').addEventListener('click', e => {
    const b = e.target.closest('[data-size]');
    if (!b) return;
    state.size = b.dataset.size;
    save('size', state.size);
    renderView();
  });

  function setTheme(t) {
    state.theme = ['auto', 'light', 'dark'].includes(t) ? t : 'auto';
    save('theme', state.theme);
    renderView();
  }
  $('#theme').addEventListener('click', e => {
    const b = e.target.closest('[data-theme]');
    if (b) setTheme(b.dataset.theme);
  });

  $('#main').addEventListener('click', e => {
    const s = e.target.closest('[data-spot]');
    if (s) { e.stopPropagation(); toggleSpot(s.dataset.spot); return; }
    const c = e.target.closest('[data-open]');
    if (c) openDetail(c.dataset.open);
  });

  $('#main').addEventListener('keydown', e => {
    if (state.openId) return;
    const c = e.target.closest('.card');
    if (!c || e.target !== c) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDetail(c.dataset.open); }
    if (e.key.toLowerCase() === 's') { e.preventDefault(); toggleSpot(c.dataset.open); }
  });

  $('#modal').addEventListener('click', e => {
    if (e.target.closest('[data-close]')) { closeDetail(); return; }
    const g = e.target.closest('[data-goto]');
    if (g) { openDetail(g.dataset.goto, { push: false }); history.replaceState(null, '', '#' + g.dataset.goto); }
  });
  $('#d-prev').addEventListener('click', () => step(-1));
  $('#d-next').addEventListener('click', () => step(1));
  $('#d-spot').addEventListener('click', () => toggleSpot(state.openId));
  $('#d-copy').addEventListener('click', () => copy(brief([state.openId]), 'Copied a fix note for your agent'));

  $('#tray-copy').addEventListener('click', () => copy(brief([...state.spotted]), `Copied a fix brief for ${state.spotted.size} pattern${state.spotted.size === 1 ? '' : 's'}`));
  $('#tray-clear').addEventListener('click', () => {
    state.spotted.clear();
    save('spotted', []);
    renderNav();
    renderMain();
    renderTray();
    if (state.openId) renderSpotBtn();
  });

  window.addEventListener('resize', () => { if (state.openId) fitFrame(); });

  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key.toLowerCase();
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName);
    if (state.openId) {
      if (e.key === 'Escape') { e.preventDefault(); closeDetail(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      else if (key === 's') { e.preventDefault(); toggleSpot(state.openId); }
      else if (key === 'c') { e.preventDefault(); $('#d-copy').click(); }
      else if (key === 't') { e.preventDefault(); setTell(!state.tell); }
      return;
    }
    if (typing) {
      if (e.key === 'Escape') { $('#q').value = ''; state.q = ''; renderNav(); renderMain(); $('#q').blur(); }
      return;
    }
    if (e.key === '/') { e.preventDefault(); $('#q').focus(); $('#q').select(); }
    else if (key === 't') { setTell(!state.tell); }
  });

  const followHash = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (byId.has(id)) { if (state.openId !== id) openDetail(id, { push: false }); }
    else if (state.openId) closeDetail({ push: false });
  };
  window.addEventListener('hashchange', followHash);
  // Used by the Mac app's menu and slopguide:// links.
  window.slopGuide = {
    open: id => { if (byId.has(id)) openDetail(id); },
    search: () => { if (state.openId) closeDetail(); $('#q').focus(); $('#q').select(); },
    toggleTell: () => setTell(!state.tell),
    setTheme: t => setTheme(t),
  };
  window.addEventListener('popstate', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (byId.has(id)) openDetail(id, { push: false });
    else if (state.openId) closeDetail({ push: false });
  });

  // ---------- boot ----------
  $('#total-count').textContent = ALL.length;
  renderAll();
  const initial = decodeURIComponent(location.hash.slice(1));
  if (byId.has(initial)) openDetail(initial, { push: false });
})();
