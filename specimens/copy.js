(() => {
  const { g, lines } = window.SPEC;
  const u = t => `<span data-tell="text">${t}</span>`;

  specimen('context-leakage', {
    css: `
      .stage { background:#f6f7f9; }
      .app { position:absolute; left:60px; right:60px; top:28px; bottom:28px; background:#fff; border-radius:14px; box-shadow:0 1px 3px rgba(0,0,0,.06), 0 0 0 1px #e7e9ee; padding:20px 24px; display:flex; flex-direction:column; }
      .head { display:flex; justify-content:space-between; align-items:center; }
      .title { font-size:18px; font-weight:700; letter-spacing:-.02em; color:#111827; }
      .badge { font-size:11px; font-weight:600; color:#047857; background:#ecfdf5; border-radius:999px; padding:4px 10px; }
      .drop { margin-top:16px; flex:1; border:1.5px dashed #cbd5e1; border-radius:12px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:6px; }
      .drop b { font-size:15px; color:#1f2937; }
      .drop span { font-size:12.5px; color:#6b7280; }
      .note { margin-top:12px; font-size:12px; color:#6b7280; }
      .foot { margin-top:10px; padding-top:10px; border-top:1px solid #f1f2f4; font-size:11.5px; color:#9ca3af; text-align:center; }
    `,
    html: `
      <div class="app">
        <div class="head"><span class="title">Merge PDFs</span><span class="badge">${u('100% Client-Side WebAssembly Processing')}</span></div>
        <div class="drop"><b>Drop PDFs here</b><span>or click to browse</span></div>
        <div class="note">${u('All files processed locally in your browser for privacy.')}</div>
        <div class="foot">${u('Built with Hugo. Written from Neovim.')}</div>
      </div>`,
  });

  specimen('database-speak-labels', {
    css: `
      .stage { background:#fff; }
      .wrap { position:absolute; left:56px; right:56px; top:34px; }
      h2 { font-size:22px; font-weight:700; letter-spacing:-.02em; color:#111; margin-bottom:14px; }
      .r { display:flex; align-items:center; gap:14px; padding:12px 14px; border-radius:10px; background:#f7f7f8; margin-bottom:8px; }
      .ic { width:30px; height:36px; border-radius:5px; background:#e4e4e7; flex:none; }
      .r b { display:block; font-size:13.5px; color:#18181b; margin-bottom:3px; }
      .r span.s { font-size:12.5px; color:#71717a; }
      .tag { margin-left:auto; font-family:var(--mono); font-size:11px; color:#71717a; background:#ececef; border-radius:5px; padding:3px 7px; }
      .btn { display:inline-block; margin-top:14px; background:#18181b; color:#fff; font-size:13.5px; font-weight:600; padding:10px 16px; border-radius:9px; }
    `,
    html: `
      <div class="wrap">
        <h2>Imports</h2>
        <div class="r"><span class="ic"></span><div><b>contacts.csv</b><span class="s">${u('Your upload is in the queue.')}</span></div><span class="tag">${u('status: pending')}</span></div>
        <div class="r"><span class="ic"></span><div><b>leads_q3.csv</b><span class="s">${u('Not processed yet.')}</span></div><span class="tag">${u('is_verified: false')}</span></div>
        <div class="r"><span class="ic"></span><div><b>team.csv</b><span class="s">${u('3 records matched existing entities.')}</span></div></div>
        <span class="btn">${u('Save 3 contacts as known people')}</span>
      </div>`,
  });

  specimen('hint-that-repeats-the-button', {
    css: `
      .stage { background:#fff; }
      .wrap { position:absolute; left:72px; right:72px; top:40px; }
      .blk { padding:18px 20px; border-radius:12px; background:#f7f7f8; margin-bottom:16px; }
      .lab { font-size:13px; font-weight:650; color:#18181b; margin-bottom:12px; }
      .row2 { display:flex; align-items:center; gap:10px; }
      .btn { display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; color:#18181b; background:#fff; border:1px solid #e4e4e7; padding:8px 12px; border-radius:8px; }
      .hint { margin-top:10px; font-size:12.5px; line-height:1.45; color:#71717a; }
      .btn b { font-weight:600; }
    `,
    html: `
      <div class="wrap">
        <div class="blk"><div class="lab">References</div>
          <span class="btn">+ Add a reference</span>
          <div class="hint">${u('Add a reference to something whose value you know, then type its value.')}</div>
        </div>
        <div class="blk"><div class="lab">Your data</div>
          <span class="btn">Export data</span>
          <div class="hint">${u('Click Export data to export your data.')}</div>
        </div>
      </div>`,
  });

  specimen('instruction-as-disabled-button-label', {
    css: `
      .stage { background:#e9e9eb; }
      .modal { position:absolute; left:110px; right:110px; top:30px; bottom:30px; background:#fff; border-radius:14px; box-shadow:0 20px 50px rgba(0,0,0,.18); display:flex; flex-direction:column; }
      .mh { padding:18px 20px 8px; font-size:17px; font-weight:700; letter-spacing:-.015em; color:#18181b; }
      .list { padding:6px 20px; flex:1; }
      .it { display:flex; align-items:center; gap:12px; padding:10px 0; border-bottom:1px solid #f2f2f3; }
      .cb { width:16px; height:16px; border-radius:4px; border:1.5px solid #c4c4c8; flex:none; }
      .ft { display:flex; justify-content:flex-end; gap:8px; padding:14px 20px; border-top:1px solid #f0f0f1; }
      .b { font-size:13px; font-weight:600; padding:9px 14px; border-radius:8px; }
      .cancel { color:#3f3f46; border:1px solid #e4e4e7; }
      .dis { background:#e4e4e7; color:#a1a1aa; cursor:not-allowed; }
    `,
    html: `
      <div class="modal">
        <div class="mh">Import contacts</div>
        <div class="list">${[150, 120, 170, 110].map(w => `<div class="it"><span class="cb"></span>${g(w)}${g(60, 7, 'margin-left:auto;opacity:.08')}</div>`).join('')}</div>
        <div class="ft"><span class="b cancel">Cancel</span><span class="b dis" data-tell="box">Select items to import</span></div>
      </div>`,
  });

  specimen('periods-in-titles', {
    css: `
      .stage { background:#fafafa; }
      h1 { position:absolute; left:48px; top:40px; font-size:40px; font-weight:720; letter-spacing:-.035em; color:#111; }
      .cards { position:absolute; left:48px; right:48px; top:134px; display:grid; grid-template-columns:repeat(3,1fr); gap:14px; }
      .c { background:#fff; border-radius:12px; padding:18px; box-shadow:0 0 0 1px #ececec; min-height:150px; }
      .c h3 { font-size:17px; font-weight:680; letter-spacing:-.02em; color:#111; margin-bottom:12px; line-height:1.2; }
      .p { --r:17px; --gy:74%; }
      h1 .p { --r:30px; }
    `,
    html: `
      <h1>Work, simplified<span class="p" data-tell="glyph">.</span></h1>
      <div class="cards">
        <div class="c"><h3>Ship faster<span class="p" data-tell="glyph">.</span></h3>${lines([130, 100], 8, 6)}</div>
        <div class="c"><h3>Stay in control<span class="p" data-tell="glyph">.</span></h3>${lines([120, 110], 8, 6)}</div>
        <div class="c"><h3>Built for teams<span class="p" data-tell="glyph">.</span> Loved by developers<span class="p" data-tell="glyph">.</span></h3>${lines([120], 8, 6)}</div>
      </div>
      <div style="position:absolute;left:48px;bottom:36px;font-size:15px;font-weight:650;color:#111">Your data, your rules<span class="p" data-tell="glyph">.</span></div>`,
  });
})();
