(() => {
  const { g, lines, nav } = window.SPEC;

  specimen('eyebrows', {
    css: `
      .stage { background:#fff; }
      .sec { position:absolute; left:52px; right:52px; }
      .eb { font-size:12px; font-weight:650; letter-spacing:.06em; color:#4f46e5; display:inline-flex; align-items:center; gap:8px; margin-bottom:9px; }
      .eb::before { content:""; width:18px; height:1.5px; background:#4f46e5; }
      h2 { font-size:30px; font-weight:680; letter-spacing:-.025em; color:#111; line-height:1.08; margin-bottom:12px; }
      hr { position:absolute; left:52px; right:52px; height:1px; border:0; background:#ececec; }
    `,
    html: `
      <div class="sec" style="top:36px"><div class="eb" data-tell="box">Platform</div><h2>Understanding the systems we build</h2>${lines([360, 280])}</div>
      <div class="sec" style="top:178px"><div class="eb" data-tell="box">Features</div><h2>Everything in one place</h2>${lines([330])}</div>
      <div class="sec" style="top:292px"><div class="eb" data-tell="box">Pricing</div><h2>Simple, honest pricing</h2></div>`,
  });

  specimen('announcement-pill', {
    css: `
      .stage { background:#fff; }
      .hero { position:absolute; left:0; right:0; top:96px; display:flex; flex-direction:column; align-items:center; text-align:center; }
      .pill {
        display:inline-flex; align-items:center; gap:10px; padding:5px 14px 5px 5px; border-radius:999px;
        border:1px solid #e4e4e7; background:#fafafa; font-size:13px; color:#3f3f46; box-shadow:0 1px 2px rgba(0,0,0,.04);
      }
      .pill b { font-size:11.5px; font-weight:650; color:#fff; background:#18181b; border-radius:999px; padding:3px 9px; }
      .pill i { font-style:normal; color:#a1a1aa; }
      h1 { margin-top:22px; font-size:46px; line-height:1.06; font-weight:700; letter-spacing:-.032em; color:#09090b; }
      .sub { margin-top:20px; align-items:center; }
      .btns { margin-top:24px; gap:10px; }
    `,
    html: `
      ${nav()}
      <div class="hero">
        <span class="pill" data-tell="box"><b>New</b>v2.4 parallel sub-agents are here <i>→</i></span>
        <h1>Ship agents that<br>ship code</h1>
        <div class="col sub" style="gap:9px">${g(330)}${g(250)}</div>
        <div class="row btns"><i class="g" style="width:112px;height:36px;border-radius:8px;background:#09090b;opacity:.85"></i><i class="g" style="width:104px;height:36px;border-radius:8px;opacity:.12"></i></div>
      </div>`,
  });

  specimen('tags-pills', {
    css: `
      .stage { background:#1d2621; color:#e9eee9; }
      .block { position:absolute; left:64px; right:96px; }
      p { font-size:17px; line-height:1.45; color:#dfe6e0; }
      .chips { display:inline-flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
      .chip { font-family:var(--mono); font-size:11px; letter-spacing:.12em; text-transform:uppercase; padding:6px 12px; border-radius:999px; border:1px solid rgba(233,238,233,.5); color:#eef2ee; }
      .circ { position:absolute; right:30px; width:44px; height:44px; border-radius:50%; border:1px solid rgba(233,238,233,.35); }
      hr { position:absolute; left:0; right:0; top:44px; border:0; height:1px; background:rgba(233,238,233,.18); }
    `,
    html: `
      <hr>
      <div class="block" style="top:80px">
        <p>Strategy-led identities with a clear point of view: naming, logo, type, color and voice.</p>
        <div class="chips" data-tell="box"><span class="chip">Naming</span><span class="chip">Logo &amp; system</span><span class="chip">Guidelines</span></div>
      </div>
      <span class="circ" style="top:86px"></span>
      <div class="block" style="top:236px">
        <p>Websites designed around your content and your customers.</p>
        <div class="chips" data-tell="box"><span class="chip">UX &amp; structure</span><span class="chip">Visual design</span><span class="chip">Prototyping</span></div>
      </div>
      <span class="circ" style="top:242px"></span>`,
  });

  specimen('section-numbering', {
    css: `
      .stage { background:#fff; }
      .item { position:absolute; left:52px; right:52px; display:grid; grid-template-columns:118px 1fr; align-items:start; }
      .num { font-size:58px; line-height:.9; font-weight:300; letter-spacing:-.04em; color:#151515; font-variant-numeric:tabular-nums; justify-self:start; }
      h3 { font-size:22px; font-weight:650; letter-spacing:-.02em; margin:4px 0 12px; }
      .rule { position:absolute; left:52px; right:52px; height:1px; background:#e7e7e7; }
    `,
    html: `
      <div class="item" style="top:34px"><span class="num" data-tell="box">01</span><div><h3>Discover</h3>${lines([320, 240])}</div></div>
      <div class="rule" style="top:146px"></div>
      <div class="item" style="top:164px"><span class="num" data-tell="box">02</span><div><h3>Define</h3>${lines([300, 260])}</div></div>
      <div class="rule" style="top:276px"></div>
      <div class="item" style="top:294px"><span class="num" data-tell="box">03</span><div><h3>Deliver</h3>${lines([310, 200])}</div></div>`,
  });

  specimen('code-breadcrumbs', {
    css: `
      .stage { background:#fafaf9; }
      .sec { position:absolute; left:56px; right:56px; }
      .cm { font-family:var(--mono); font-size:13px; color:#16a34a; margin-bottom:10px; display:inline-block; }
      h2 { font-size:34px; font-weight:700; letter-spacing:-.03em; line-height:1.08; color:#111; margin-bottom:14px; }
      .cards { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-top:4px; }
      .cards i.g { height:54px !important; width:auto !important; border-radius:8px; opacity:.07; }
    `,
    html: `
      ${nav({ pad: 56 })}
      <div class="sec" style="top:74px"><span class="cm" data-tell="box">// how it works</span><h2>From prompt to production</h2>${lines([360, 290])}</div>
      <div class="sec" style="top:236px"><span class="cm" data-tell="box">/* features */</span><h2 style="font-size:26px">Everything in one place</h2><div class="cards">${g(0)}${g(0)}${g(0)}</div></div>`,
  });

  specimen('interpuncts', {
    css: `
      .stage { background:#fff; }
      .hero { position:absolute; left:0; right:0; top:74px; display:flex; flex-direction:column; align-items:center; text-align:center; }
      h1 { font-size:40px; font-weight:700; letter-spacing:-.03em; color:#111; }
      .btn { margin-top:22px; background:#111; color:#fff; font-size:14px; font-weight:600; padding:10px 18px; border-radius:9px; }
      .meta { margin-top:14px; font-size:13.5px; color:#71717a; }
      .d { width:12px; height:14px; line-height:14px; text-align:center; margin:0 3px; vertical-align:1px; color:#71717a; font-weight:700; outline-offset:1px !important; }
      .post { position:absolute; left:110px; right:110px; bottom:34px; display:flex; gap:16px; align-items:center; padding:14px; border-radius:12px; background:#f4f4f5; }
      .post .img { width:64px; height:48px; border-radius:7px; background:#e4e4e7; flex:none; }
      .post .t { font-size:14px; font-weight:600; color:#18181b; margin-bottom:4px; }
      .post .meta { margin:0; font-size:12.5px; }
    `,
    html: `
      <div class="hero">
        <h1>Forge for desktop</h1>
        <span class="btn">Download</span>
        <div class="meta">macOS <span class="d" data-tell="dot">·</span> Linux <span class="d" data-tell="dot">·</span> Windows <span class="d" data-tell="dot">·</span> MIT licensed</div>
      </div>
      <div class="post"><span class="img"></span><div><div class="t">How we cut cold starts in half</div>
        <div class="meta">Engineering <span class="d" data-tell="dot">·</span> 4 min read <span class="d" data-tell="dot">·</span> Mar 12</div></div></div>`,
  });

  specimen('arrows-on-every-button', {
    css: `
      .stage { background:#fff; }
      .top { position:absolute; left:40px; right:40px; top:22px; display:flex; justify-content:space-between; align-items:center; font-size:13px; color:#3f3f46; }
      .links { display:flex; gap:22px; align-items:center; }
      .a { display:inline-block; width:16px; height:16px; line-height:15px; text-align:center; margin-left:7px; outline-offset:1px !important; }
      .hero { position:absolute; left:40px; top:84px; }
      h1 { font-size:36px; font-weight:700; letter-spacing:-.03em; color:#111; margin-bottom:14px; }
      .btns { margin-top:22px; gap:10px; }
      .b { font-size:14px; font-weight:600; padding:10px 16px; border-radius:9px; }
      .b1 { background:#111; color:#fff; }
      .b2 { border:1px solid #e4e4e7; color:#111; }
      .cards { position:absolute; left:40px; right:40px; bottom:30px; display:grid; grid-template-columns:repeat(3,1fr); gap:12px; }
      .card { padding:14px; border-radius:10px; background:#f4f4f5; }
      .card .l { margin-top:12px; font-size:13px; font-weight:600; color:#111; }
    `,
    html: `
      <div class="top"><span class="row" style="gap:8px"><i class="g" style="width:18px;height:18px;border-radius:5px;opacity:.22"></i>${g(54, 8)}</span>
        <div class="links"><span>Docs</span><span>Pricing</span><span>Sign in<span class="a" data-tell="dot">→</span></span></div></div>
      <div class="hero">
        <h1>Deploy on every push</h1>${lines([340, 260])}
        <div class="row btns"><span class="b b1">Get started<span class="a" data-tell="dot">→</span></span><span class="b b2">Read the docs<span class="a" data-tell="dot">↗</span></span></div>
      </div>
      <div class="cards">
        <div class="card">${lines([120, 90], 7, 6)}<div class="l">Learn more<span class="a" data-tell="dot">→</span></div></div>
        <div class="card">${lines([110, 100], 7, 6)}<div class="l">See examples<span class="a" data-tell="dot">→</span></div></div>
        <div class="card">${lines([126, 80], 7, 6)}<div class="l">Talk to sales<span class="a" data-tell="dot">→</span></div></div>
      </div>`,
  });

  const spark = (c = 'url(#sg)') =>
    `<svg class="sp" data-tell="dot" viewBox="0 0 16 16"><path fill="${c}" d="M8 0.5C8.6 5 11 7.4 15.5 8 11 8.6 8.6 11 8 15.5 7.4 11 5 8.6 0.5 8 5 7.4 7.4 5 8 0.5Z"/></svg>`;
  specimen('sparkle-icons', {
    css: `
      .stage { background:#f4f4f5; }
      .win { position:absolute; left:36px; right:36px; top:30px; bottom:30px; border-radius:12px; background:#fff; box-shadow:0 1px 3px rgba(0,0,0,.08), 0 0 0 1px #e9e9ec; overflow:hidden; }
      .bar { display:flex; justify-content:space-between; align-items:center; padding:14px 16px; border-bottom:1px solid #f0f0f2; }
      .title { font-size:15px; font-weight:650; color:#18181b; display:flex; gap:10px; align-items:center; }
      .badge { font-size:11px; font-weight:600; color:#7c3aed; background:#f3eefe; border-radius:999px; padding:3px 8px 3px 6px; display:inline-flex; gap:4px; align-items:center; }
      .acts { display:flex; gap:8px; }
      .b { display:inline-flex; align-items:center; gap:6px; font-size:12.5px; font-weight:600; padding:7px 11px; border-radius:8px; border:1px solid #e4e4e7; color:#27272a; }
      .b.p { background:#18181b; color:#fff; border-color:#18181b; }
      .sp { width:12px; height:12px; border-radius:2px; }
      .badge .sp { width:10px; height:10px; }
      .rows { padding:6px 16px; }
      .r { display:flex; gap:16px; align-items:center; padding:11px 0; border-bottom:1px solid #f4f4f5; }
      .menu { position:absolute; right:70px; top:178px; width:170px; padding:6px; border-radius:10px; background:#fff; box-shadow:0 10px 30px rgba(0,0,0,.14), 0 0 0 1px #ececef; }
      .mi { display:flex; gap:9px; align-items:center; font-size:12.5px; color:#27272a; padding:7px 9px; border-radius:6px; }
      .mi:first-child { background:#f4f4f5; }
      .more { margin-left:auto; font-size:10px; letter-spacing:1px; color:#52525b; background:#f4f4f5; border-radius:6px; padding:2px 7px; }
    `,
    html: `
      <svg width="0" height="0" style="position:absolute"><defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a855f7"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs></svg>
      <div class="win">
        <div class="bar">
          <div class="title">Invoices <span class="badge">${spark()}New</span></div>
          <div class="acts"><span class="b">${spark()}Export CSV</span><span class="b p">${spark('#fff')}Save</span></div>
        </div>
        <div class="rows">${[1, 2, 3, 4, 5].map(i => `<div class="r">${g(90)}${g(150)}${i === 2 ? '<span class="more">•••</span>' : g(60, 7, 'margin-left:auto')}</div>`).join('')}</div>
      </div>
      <div class="menu">
        <div class="mi">${spark()}Rename</div><div class="mi">${spark()}Duplicate</div><div class="mi">${spark()}Settings</div><div class="mi">${spark()}Archive</div>
      </div>`,
  });

  specimen('emoji-bullets', {
    css: `
      .stage { background:#fff; display:grid; grid-template-columns:170px 1fr; }
      .side { background:#f7f7f8; border-right:1px solid #eeeef0; padding:22px 14px; font-size:13px; color:#3f3f46; }
      .side .it { display:flex; gap:8px; align-items:center; padding:7px 8px; border-radius:7px; }
      .side .it.on { background:#ececef; color:#111; font-weight:600; }
      .e { width:auto; font-size:1em; line-height:1; border-radius:4px; }
      .main { padding:28px 34px; }
      h2 { font-size:25px; font-weight:700; letter-spacing:-.025em; color:#111; margin-bottom:16px; }
      .f { display:flex; gap:10px; align-items:center; font-size:15px; font-weight:600; color:#18181b; margin-bottom:14px; }
      .tip { margin-top:18px; padding:12px 14px; border-radius:10px; background:#fef9e7; font-size:13px; color:#5b4a12; display:flex; gap:8px; align-items:center; }
    `,
    html: `
      <div class="side">
        <div class="it on"><span class="e" data-tell="dot">📊</span>Dashboard</div>
        <div class="it"><span class="e" data-tell="dot">📁</span>Projects</div>
        <div class="it"><span class="e" data-tell="dot">👥</span>Team</div>
        <div class="it"><span class="e" data-tell="dot">⚙️</span>Settings</div>
      </div>
      <div class="main">
        <h2>Why teams love us</h2>
        <div class="f"><span class="e" data-tell="dot">🚀</span>Fast performance</div>
        <div class="f"><span class="e" data-tell="dot">✨</span>Smart workflows</div>
        <div class="f"><span class="e" data-tell="dot">🔒</span>Secure by default</div>
        <div class="tip"><span class="e" data-tell="dot">💡</span><b>Pro tip:</b> press ⌘K to search anything</div>
      </div>`,
  });

  specimen('pulsing-green-dots', {
    css: `
      .stage { background:#0b0d10; color:#c9d1d9; font-family:var(--mono); }
      .dotw { position:relative; width:8px; height:8px; flex:none; border-radius:50%; }
      .dotw::before, .dotw::after { content:""; position:absolute; inset:0; border-radius:50%; background:#2fd66b; }
      .dotw::after { animation:ping 1.8s cubic-bezier(0,0,.2,1) infinite; }
      @keyframes ping { 0% { transform:scale(1); opacity:.7 } 80%, 100% { transform:scale(3); opacity:0 } }
      .head { position:absolute; left:44px; right:44px; top:42px; display:flex; align-items:center; gap:12px; font-size:13px; letter-spacing:.14em; color:#e6edf3; }
      .head .dim { color:#5d6773; margin-left:auto; letter-spacing:.08em; font-size:11px; }
      .list { position:absolute; left:44px; right:44px; top:96px; border:1px solid #1d232b; border-radius:10px; }
      .r { display:flex; align-items:center; gap:12px; padding:15px 16px; border-bottom:1px solid #1d232b; font-size:13px; }
      .r:last-child { border-bottom:0; }
      .r .ok { margin-left:auto; color:#2fd66b; font-size:12px; letter-spacing:.06em; }
      .live { position:absolute; right:44px; bottom:30px; display:flex; gap:9px; align-items:center; font-size:11px; letter-spacing:.16em; color:#9aa6b2; border:1px solid #1d232b; border-radius:999px; padding:6px 12px; }
    `,
    html: `
      <div class="head"><span class="dotw" data-tell="dot"></span>CONSTELLATION 48/48 NOMINAL<span class="dim">UPDATED 2S AGO</span></div>
      <div class="list">
        ${['api.gateway', 'workers.eu-1', 'realtime', 'vector-store'].map(n => `<div class="r"><span class="dotw" data-tell="dot"></span>${n}<span class="ok">OPERATIONAL</span></div>`).join('')}
      </div>
      <div class="live"><span class="dotw" data-tell="dot"></span>LIVE</div>`,
  });
})();
