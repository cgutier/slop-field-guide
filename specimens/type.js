(() => {
  const { g, lines, nav } = window.SPEC;

  specimen('instrument-serif', {
    css: `
      .stage { background:#fff; }
      .hero { position:absolute; left:0; right:0; top:92px; text-align:center; }
      h1 { font-family:var(--serif); font-weight:400; font-size:68px; line-height:.98; letter-spacing:-.012em; color:#121212; display:inline-block; }
      h1 em { font-style:italic; }
      .sub { margin:26px auto 0; width:300px; align-items:center; }
    `,
    html: `
      ${nav()}
      <div class="hero">
        <h1 data-tell="box">Be in the meeting.<br><em>Quill</em> takes the notes.</h1>
        <div class="col sub" style="gap:9px">${g(300)}${g(220)}</div>
        ${g(118, 36, 'margin:26px auto 0;border-radius:999px;background:#121212;opacity:.88')}
      </div>`,
  });

  specimen('inter-by-default', {
    css: `
      .stage { background:#fff; font-family:var(--inter); color:#0f172a; }
      .hero { position:absolute; left:52px; top:118px; width:440px; }
      h1 { font-size:44px; line-height:1.08; font-weight:700; letter-spacing:-.028em; position:relative; }
      p { margin-top:16px; font-size:16px; line-height:1.5; color:#64748b; width:380px; }
      .btns { margin-top:26px; gap:10px; }
      .b { font-size:14px; font-weight:600; padding:10px 16px; border-radius:8px; }
      .b1 { background:#4f46e5; color:#fff; }
      .b2 { border:1px solid #e2e8f0; color:#0f172a; }
      .inspect { position:absolute; inset:-4px -6px; background:rgba(111,168,220,.22); outline:1px solid rgba(111,168,220,.9); }
      .tip {
        position:absolute; left:150px; top:68px; background:#202124; color:#e8eaed; border-radius:6px;
        font:13.5px/1 -apple-system, sans-serif; padding:9px 12px; box-shadow:0 6px 18px rgba(0,0,0,.25); white-space:nowrap;
      }
      .tip::after { content:""; position:absolute; left:22px; bottom:-6px; border:6px solid transparent; border-bottom:0; border-top-color:#202124; }
      .tip b { color:#c58af9; font-weight:600; }
      .tip .dim { color:#9aa0a6; }
      .tip .font { color:#fff; font-weight:600; }
    `,
    html: `
      ${nav({ pad: 52 })}
      <div class="tip" data-tell="box"><b>h1</b> <span class="font">Inter</span> <span class="dim">700 · 44px · -0.028em</span></div>
      <div class="hero">
        <h1><span class="inspect"></span>Build better products, faster.</h1>
        <p>The all-in-one platform for modern teams to plan, track, and ship great work.</p>
        <div class="row btns"><span class="b b1">Get started</span><span class="b b2">Learn more</span></div>
      </div>`,
  });

  specimen('excessive-italics', {
    css: `
      .stage { background:#fff; }
      .hero { position:absolute; left:56px; top:88px; }
      h1 { font-size:60px; line-height:1.12; font-weight:650; letter-spacing:-.035em; color:#141414; }
      h1 em, .card em { font-family:var(--serif); font-style:italic; font-weight:400; letter-spacing:-.01em; }
      h1 em { font-size:70px; display:inline-block; line-height:.9; padding:0 2px; }
      .sub { margin-top:26px; }
      .card { position:absolute; right:40px; bottom:30px; width:232px; padding:16px 18px; border-radius:12px; background:#f4f4f5; }
      .card h3 { font-size:22px; font-weight:650; letter-spacing:-.02em; margin-bottom:12px; white-space:nowrap; }
      .card em { font-size:27px; display:inline-block; line-height:.9; padding:0 2px; margin-left:4px; }
    `,
    html: `
      ${nav({ pad: 56 })}
      <div class="hero">
        <h1>Small studio.<br><em data-tell="box">Wide-open</em> thinking.</h1>
        <div class="sub">${lines([250, 190])}</div>
      </div>
      <div class="card"><h3>Work that <em data-tell="box">matters</em></h3>${lines([168, 120], 8, 6)}</div>`,
  });

  specimen('negative-kerning', {
    css: `
      .stage { background:#0d0d0d; color:#f3f3f1; }
      h1 {
        position:absolute; left:40px; top:84px; font-size:104px; line-height:.84; font-weight:900;
        letter-spacing:-.09em; text-transform:uppercase; white-space:nowrap;
      }
      .sub { position:absolute; left:44px; bottom:44px; color:#f3f3f1; }
    `,
    html: `
      <div style="color:#f3f3f1">${nav({ pad: 40 })}</div>
      <h1 data-tell="box">Let's make<br>it move.</h1>
      <div class="sub">${lines([260, 190])}</div>`,
  });

  specimen('excessive-mono-fonts', {
    css: `
      .stage { background:#0a0c0a; color:#d5ddd5; font-family:var(--mono); }
      .rain { position:absolute; inset:0; color:#3ddc84; opacity:.075; font-size:12px; line-height:15px; white-space:pre; overflow:hidden; letter-spacing:4px; }
      .top { position:absolute; left:40px; right:40px; top:22px; display:flex; justify-content:space-between; font-size:12px; color:#8d978d; }
      .top span + span { margin-left:20px; }
      .pill { position:absolute; left:40px; top:84px; font-size:11.5px; border:1px solid #2f3a2f; border-radius:999px; padding:5px 11px; color:#9fb59f; }
      .pill b { color:#3ddc84; font-weight:500; }
      h1 { position:absolute; left:40px; top:124px; font-size:38px; line-height:1.15; font-weight:500; letter-spacing:-.02em; color:#eef3ee; }
      .cur { display:inline-block; width:.55em; height:.95em; background:#3ddc84; vertical-align:-.12em; margin-left:4px; animation:blink 1.05s steps(1) infinite; }
      @keyframes blink { 50% { opacity:0 } }
      .install { position:absolute; left:40px; top:262px; width:330px; display:flex; justify-content:space-between; align-items:center;
        font-size:14px; padding:12px 14px; border:1px solid #2f3a2f; border-radius:8px; background:#0f130f; }
      .install .p { color:#3ddc84; }
      .copy { width:14px; height:14px; border:1.5px solid #6c776c; border-radius:3px; box-shadow:3px -3px 0 -1.5px #0f130f, 3px -3px 0 0 #6c776c; }
      .foot { position:absolute; left:40px; bottom:24px; font-size:11px; color:#5d675d; }
    `,
    html: `
      <div class="rain">${Array.from({ length: 28 }, (_, r) => Array.from({ length: 52 }, (_, c) => '01{}<>/=;$#'[(r * 7 + c * 13 + (r * c) % 5) % 11]).join('')).join('\n')}</div>
      <div class="top"><span>forge_</span><span><span>docs</span><span>pricing</span><span>github ★ 12.4k</span></span></div>
      <div class="pill" data-tell="box"><b>v0.14.2</b> — now with MCP support</div>
      <h1 data-tell="box">An engineer that<br>lives in your terminal<span class="cur"></span></h1>
      <div class="install" data-tell="box"><span><span class="p">$</span> npm i -g @forge/cli</span><span class="copy"></span></div>
      <div class="foot">~/forge  ⎇ main  —  built for the command line</div>`,
  });

  specimen('all-caps-subtitles', {
    css: `
      .stage { background:#fff; }
      .caps { display:inline-block; font-size:10.5px; font-weight:600; letter-spacing:.24em; text-transform:uppercase; color:#3a3a3a; }
      .hero { position:absolute; left:48px; top:78px; }
      .hero .caps { margin-bottom:14px; }
      .tile + .caps { display:inline-block; }
      h1 { font-size:46px; line-height:1.02; font-weight:650; letter-spacing:-.03em; color:#121212; }
      .cols { position:absolute; left:48px; right:48px; top:236px; display:grid; grid-template-columns:1fr 1fr; gap:28px; }
      .tile { height:72px; border-radius:8px; background:#efefef; margin:10px 0 10px; }
    `,
    html: `
      ${nav({ pad: 48 })}
      <div class="hero">
        <div class="caps" data-tell="box">• Studio for independent brands</div>
        <h1>A better kind<br>of everyday.</h1>
      </div>
      <div class="cols">
        <div><div class="caps" data-tell="box">Selected work</div><div class="tile"></div><div class="caps" style="font-size:9px;color:#888" data-tell="box">Branding / 2024</div></div>
        <div><div class="caps" data-tell="box">Our approach</div><div class="tile"></div><div class="caps" style="font-size:9px;color:#888" data-tell="box">Strategy / Ongoing</div></div>
      </div>`,
  });
})();
