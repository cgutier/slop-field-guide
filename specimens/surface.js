(() => {
  const { g, lines, nav } = window.SPEC;

  specimen('gradient-backgrounds', {
    css: `
      .stage { background:#fff; }
      .cta {
        position:absolute; left:52px; right:52px; top:96px; height:230px; border-radius:22px; overflow:hidden;
        background:
          radial-gradient(60% 90% at 12% 10%, #60a5fa 0%, transparent 60%),
          radial-gradient(55% 80% at 88% 18%, #c084fc 0%, transparent 62%),
          radial-gradient(70% 90% at 70% 100%, #818cf8 0%, transparent 60%),
          linear-gradient(120deg, #3b82f6, #8b5cf6);
        display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; color:#fff;
      }
      .cta h2 { font-size:32px; font-weight:700; letter-spacing:-.03em; }
      .cta p { margin-top:10px; font-size:15px; opacity:.85; }
      .cta .b { margin-top:20px; background:#fff; color:#4338ca; font-size:14px; font-weight:650; padding:10px 18px; border-radius:10px; }
      .top { position:absolute; left:52px; top:40px; }
    `,
    html: `
      <div class="top">${lines([260, 200])}</div>
      <div class="cta" data-tell="area"><h2>Ready to get started?</h2><p>Join thousands of teams building the future.</p><span class="b">Start free trial</span></div>
      <div style="position:absolute;left:52px;bottom:30px">${g(180)}</div>`,
  });

  specimen('cream-backgrounds', {
    css: `
      .stage { background:#f4f1ea; color:#1b1a17; }
      .hero { position:absolute; left:56px; top:88px; width:360px; }
      h1 { font-family:"New York", "Iowan Old Style", Georgia, serif; font-size:42px; line-height:1.08; font-weight:500; letter-spacing:-.015em; }
      h1 u { text-decoration:none; border-bottom:2px solid #c2562f; }
      .b { display:inline-block; margin-top:26px; background:#c2562f; color:#fbf7f0; font-size:14px; font-weight:600; padding:11px 18px; border-radius:6px; }
      .sub { margin-top:18px; color:#1b1a17; }
      .pal { position:absolute; right:40px; bottom:36px; display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:10px; background:rgba(255,255,255,.55); }
      .sw { display:flex; align-items:center; gap:10px; font:11px ui-monospace, Menlo, monospace; color:#5c574d; }
      .sw i { width:28px; height:20px; border-radius:4px; box-shadow:inset 0 0 0 1px rgba(0,0,0,.08); }
      .img { position:absolute; right:40px; top:88px; width:132px; height:150px; border-radius:8px; background:#e6dfd2; }
    `,
    html: `
      <div data-tell="area" style="position:absolute;inset:0"></div>
      <div style="color:#1b1a17">${nav({ pad: 56 })}</div>
      <div class="hero"><h1>Thoughtful tools for <u>considered</u> work.</h1><div class="sub">${lines([300, 240])}</div><span class="b">Request access</span></div>
      <div class="img"></div>
      <div class="pal" data-tell="box">
        <div class="sw"><i style="background:#f4f1ea"></i>#F4F1EA</div>
        <div class="sw"><i style="background:#1b1a17"></i>#1B1A17</div>
        <div class="sw"><i style="background:#c2562f"></i>#C2562F</div>
      </div>`,
  });

  specimen('light-with-no-source', {
    css: `
      .stage { background:#06060a; color:#f5f5f7; }
      .glow { position:absolute; left:110px; top:70px; width:380px; height:240px; border-radius:50%; }
      .glow::before { content:""; position:absolute; inset:0; border-radius:50%;
        background:radial-gradient(closest-side, rgba(124,92,255,.85), rgba(56,120,255,.45) 55%, transparent);
        filter:blur(40px); }
      .hero { position:absolute; left:0; right:0; top:128px; text-align:center; }
      h1 { font-size:44px; font-weight:700; letter-spacing:-.035em; line-height:1.05; }
      .hero .col { align-items:center; margin-top:18px; color:#fff; }
    `,
    html: `
      <div style="color:#f5f5f7">${nav()}</div>
      <div class="glow" data-tell="box"></div>
      <div class="hero"><h1>The platform for<br>what comes next</h1><div class="col" style="gap:9px">${g(280)}${g(200)}</div></div>`,
  });

  specimen('glassmorphism-blur', {
    css: `
      .stage { background:#1a1033; }
      .blob { position:absolute; border-radius:50%; }
      .glass {
        position:absolute; border-radius:20px; padding:18px 20px; color:#fff;
        background:rgba(255,255,255,.14); border:1px solid rgba(255,255,255,.35);
        backdrop-filter:blur(18px) saturate(140%); -webkit-backdrop-filter:blur(18px) saturate(140%);
        box-shadow:0 8px 32px rgba(0,0,0,.18), inset 0 1px 0 rgba(255,255,255,.35);
      }
      .l { font-size:12px; opacity:.75; }
      .v { font-size:30px; font-weight:700; letter-spacing:-.02em; margin-top:4px; }
      .chip { display:inline-block; margin-top:12px; font-size:11.5px; font-weight:600; padding:4px 10px; border-radius:999px; background:rgba(255,255,255,.2); }
      .glass i.g { background:#fff; opacity:.4; }
    `,
    html: `
      <div class="blob" style="left:40px;top:40px;width:220px;height:220px;background:#f97316"></div>
      <div class="blob" style="left:300px;top:-40px;width:260px;height:260px;background:#ec4899"></div>
      <div class="blob" style="left:250px;top:220px;width:240px;height:240px;background:#3b82f6"></div>
      <div class="glass" data-tell="box" style="left:70px;top:86px;width:260px;height:150px"><div class="l">Total balance</div><div class="v">$12,480.00</div><span class="chip">+4.2% this week</span></div>
      <div class="glass" data-tell="box" style="left:300px;top:190px;width:230px;height:150px"><div class="l">Next payout</div><div class="v" style="font-size:24px">Mar 28</div><div style="margin-top:14px">${lines([170, 120], 8, 6)}</div></div>`,
  });

  specimen('color-shades-opacities', {
    css: `
      .stage { background:#fff; }
      p { position:absolute; left:64px; right:64px; top:70px; font-size:25px; line-height:1.45; font-weight:500; letter-spacing:-.012em; }
      .wash { background:rgba(99,102,241,.16); color:#4f46e5; border-radius:4px; padding:0 4px; -webkit-box-decoration-break:clone; box-decoration-break:clone; }
    `,
    html: `
      <p>
        <span style="color:#111">We build tools for teams who care.</span>
        <span style="color:#6b6b6b" data-tell="text">Every detail is considered.</span>
        <span class="wash" data-tell="text">Nothing is left to chance.</span>
        <span style="color:#a3a3a3" data-tell="text">The result is software that feels inevitable,</span>
        <span style="color:#cfcfcf" data-tell="text">and quietly gets out of your way.</span>
      </p>`,
  });

  // Ordered (Bayer 8x8) dithering of a lit sphere over a gradient floor.
  const BAYER = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  specimen('dithering', {
    css: `
      .stage { background:#e9e8e3; }
      canvas { position:absolute; left:0; top:0; width:600px; height:400px; image-rendering:pixelated; }
      .cap { position:absolute; left:40px; top:36px; color:#151515; }
      .cap h2 { font-size:30px; font-weight:700; letter-spacing:-.03em; margin-bottom:12px; }
    `,
    html: `<canvas width="200" height="134" data-tell="area"></canvas><div class="cap"><h2>Compute, distilled.</h2>${lines([200, 150])}</div>`,
    init(stage) {
      const c = stage.querySelector('canvas'), ctx = c.getContext('2d');
      const W = c.width, H = c.height, img = ctx.createImageData(W, H);
      const cx = 132, cy = 72, R = 46;
      const L = [-0.55, -0.6, 0.58]; // light direction
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
        const dx = (x - cx) / R, dy = (y - cy) / R, d2 = dx * dx + dy * dy;
        let v;
        if (d2 <= 1) {
          const dz = Math.sqrt(1 - d2);
          v = Math.max(0, dx * L[0] + dy * L[1] + dz * L[2]) * 0.95 + 0.04;
        } else {
          v = 1 - Math.min(1, Math.max(0, (y - 64) / 70)) * 0.82; // floor gradient, clear behind the headline
          const sx = (x - cx - 10) / 60, sy = (y - 120) / 9;  // soft shadow
          if (sx * sx + sy * sy < 1) v *= 0.35 + 0.65 * (sx * sx + sy * sy);
        }
        const t = (BAYER[(y % 8) * 8 + (x % 8)] + 0.5) / 64;
        const on = v < t;
        const i = (y * W + x) * 4;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = on ? 21 : 233;
        img.data[i + 3] = on ? 255 : 0;
      }
      ctx.putImageData(img, 0, 0);
    },
  });

  specimen('ascii-images', {
    css: `
      .stage { background:#050605; color:#d8e8d8; font-family:var(--mono); }
      pre { position:absolute; left:236px; top:28px; font-size:10px; line-height:9px; letter-spacing:0; color:#d6ead6; }
      .cap { position:absolute; left:40px; top:120px; width:200px; }
      .cap h2 { font-family:-apple-system, sans-serif; font-size:30px; font-weight:700; letter-spacing:-.03em; color:#f3f6f3; margin-bottom:14px; line-height:1.05; }
      .cap i.g { background:#d8e8d8; }
    `,
    html: `<div class="cap"><h2>Intelligence, everywhere.</h2>${lines([180, 140])}</div><pre data-tell="area"></pre>`,
    init(stage) {
      const pre = stage.querySelector('pre');
      const ramp = ' .,:-=+*#%@';
      const COLS = 58, ROWS = 38, CW = 6.02, CH = 9, R = 166;
      let rot = 0, last = 0;
      const host = stage.getRootNode().host;
      const draw = () => {
        let out = '';
        for (let r = 0; r < ROWS; r++) {
          for (let c = 0; c < COLS; c++) {
            const x = ((c + 0.5) * CW - COLS * CW / 2) / R, y = ((r + 0.5) * CH - ROWS * CH / 2) / R;
            const d2 = x * x + y * y;
            if (d2 > 1) { out += ' '; continue; }
            const z = Math.sqrt(1 - d2);
            const lat = Math.asin(-y), lon = Math.atan2(x, z) + rot;
            const lit = Math.max(0, -0.5 * x - 0.4 * y + 0.77 * z);
            const land = Math.sin(lon * 3) * Math.cos(lat * 2.2) + 0.6 * Math.sin(lon * 5 + 1.3) * Math.sin(lat * 3.1) > 0.3;
            const grid = Math.abs(Math.sin(lon * 6)) < 0.1 || Math.abs(Math.sin(lat * 6)) < 0.09;
            let v = land ? 0.3 + 0.7 * lit : 0.08 + 0.32 * lit;
            if (grid) v = Math.max(v, 0.38);
            out += ramp[Math.min(ramp.length - 1, Math.floor(v * ramp.length))];
          }
          out += '\n';
        }
        pre.textContent = out;
      };
      draw();
      const tick = t => {
        if (!host.isConnected) return;
        if (t - last > 90 && !host.classList.contains('still') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          rot += 0.04; last = t; draw();
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    },
  });
})();
