// Specimen engine: every pattern gets a hand-built 600x400 scene.
// Scenes render inside a shadow root (isolated CSS), scaled to fit their frame.
// Elements carrying data-tell get pointed out when the "show the tell" mode is on:
//   box  -> outlined      text -> underlined      dot -> ringed
//   line -> recolored     area -> dashed frame
(() => {
  window.SPECIMENS = {};
  window.specimen = (id, def) => { window.SPECIMENS[id] = def; };

  // Ghost primitives: neutral placeholders for the context around the tell.
  const g = (w, h = 7, extra = '') => `<i class="g" style="width:${w}px;height:${h}px;${extra}"></i>`;
  const lines = (widths, gap = 9, h = 7) =>
    `<div class="col" style="gap:${gap}px">${widths.map(w => g(w, h)).join('')}</div>`;
  const nav = (opts = {}) => {
    const { links = 4, cta = true, pad = 28 } = opts;
    return `<div class="ghost-nav" style="padding:22px ${pad}px 0">
      <div class="row" style="gap:8px"><i class="g" style="width:18px;height:18px;border-radius:5px;opacity:.22"></i>${g(54, 8)}</div>
      <div class="row" style="gap:22px">${Array.from({ length: links }, (_, i) => g([34, 42, 30, 38, 28][i % 5], 6)).join('')}</div>
      ${cta ? `<i class="g" style="width:74px;height:24px;border-radius:7px;opacity:.16"></i>` : '<span></span>'}
    </div>`;
  };

  // Superellipse ("squircle") path, centered in a size x size box.
  const squircle = (size, n = 5) => {
    const r = size / 2, pts = [];
    for (let i = 0; i <= 72; i++) {
      const t = (i / 72) * Math.PI * 2;
      const c = Math.cos(t), s = Math.sin(t);
      const x = r + r * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      const y = r + r * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      pts.push(`${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`);
    }
    return pts.join(' ') + 'Z';
  };

  window.SPEC = { g, lines, nav, squircle };

  window.SPECIMEN_BASE_CSS = `
    :host { display:block; position:absolute; inset:0; overflow:hidden; }
    *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
    .stage {
      position:absolute; left:0; top:0; width:600px; height:400px; overflow:hidden;
      transform-origin:0 0; transform:scale(var(--k, 1));
      font-family:-apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
      color:#17181b; background:#fff; line-height:1.3;
      -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
      --serif:"Instrument Serif Spec", "Instrument Serif", Didot, serif;
      --inter:"Inter Spec", Inter, -apple-system, sans-serif;
      --mono:ui-monospace, "SF Mono", Menlo, monospace;
    }
    i.g { display:block; flex:none; height:7px; border-radius:4px; background:currentColor; opacity:.13; }
    .row { display:flex; align-items:center; }
    .col { display:flex; flex-direction:column; }
    .ghost-nav { display:flex; align-items:center; justify-content:space-between; }

    /* --tell (0..1) is set from outside the shadow root: on hover, or with "Show the tell" on. */
    .stage { --pen: rgb(242 28 28 / var(--tell, 0)); }
    [data-tell] { transition: outline-color .2s ease, text-decoration-color .2s ease, box-shadow .2s ease; }
    [data-tell="box"] { outline:4px solid var(--pen); outline-offset:6px; border-radius:3px; }
    [data-tell="text"] { text-decoration:underline 4px var(--pen); text-underline-offset:.16em; text-decoration-skip-ink:none; }
    [data-tell="dot"] { display:inline-block; border-radius:50%; outline:3.5px solid var(--pen); outline-offset:2px; }
    [data-tell="area"] { outline:4px dashed var(--pen); outline-offset:-10px; }
    [data-tell="line"] { box-shadow:0 0 0 2.5px var(--pen); }
    /* glyph: ring a single small character without touching layout */
    [data-tell="glyph"] { position:relative; }
    [data-tell="glyph"]::after {
      content:""; position:absolute; left:50%; top:var(--gy, 50%); width:var(--r, 1em); height:var(--r, 1em);
      translate:-50% -50%; border-radius:50%; border:3.5px solid var(--pen); pointer-events:none; transition:border-color .2s ease;
    }

    :host(.still) *, :host(.still) *::before, :host(.still) *::after { animation-play-state:paused !important; }
    @media (prefers-reduced-motion: reduce) { * { animation:none !important; } }
  `;
})();
