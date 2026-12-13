(() => {
  const { g, lines, squircle } = window.SPEC;

  const icon = {
    bolt: '<path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 3 2.6 15 0 18M12 3c-2.6 3-2.6 15 0 18"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    sync: '<path d="M20 7a8 8 0 00-14.5-1.5M4 17a8 8 0 0014.5 1.5"/><path d="M20 3v4h-4M4 21v-4h4"/>',
    cube: '<path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3L12 2.5z"/><path d="M3.5 7.3L12 12l8.5-4.7M12 12v9.5"/>',
  };
  const svg = (k, s = 18, w = 1.8) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${icon[k]}</svg>`;

  specimen('three-icon-cards-in-a-row', {
    css: `
      .stage { background:#f8fafc; }
      .head { position:absolute; left:0; right:0; top:42px; text-align:center; }
      h2 { font-size:28px; font-weight:700; letter-spacing:-.025em; color:#0f172a; margin-bottom:12px; }
      .head .col { align-items:center; }
      .row3 { position:absolute; left:40px; right:40px; top:150px; display:grid; grid-template-columns:repeat(3,1fr); gap:16px; padding:4px; border-radius:16px; }
      .c { min-width:0; background:#fff; border-radius:14px; padding:20px 18px; box-shadow:0 1px 3px rgba(15,23,42,.06), 0 0 0 1px #e9eef5; }
      .ic { width:40px; height:40px; border-radius:10px; display:grid; place-items:center; background:#eef2ff; color:#4f46e5; margin-bottom:16px; }
      h3 { font-size:15.5px; font-weight:650; color:#0f172a; margin-bottom:10px; letter-spacing:-.01em; }
    `,
    html: `
      <div class="head"><h2>Why teams choose Forge</h2><div class="col">${g(300)}</div></div>
      <div class="row3" data-tell="box">
        <div class="c"><div class="ic">${svg('bolt')}</div><h3>Lightning fast</h3>${lines([112, 90], 8, 6)}</div>
        <div class="c"><div class="ic">${svg('shield')}</div><h3>Secure by default</h3>${lines([116, 84], 8, 6)}</div>
        <div class="c"><div class="ic">${svg('chart')}</div><h3>Scales with you</h3>${lines([108, 96], 8, 6)}</div>
      </div>`,
  });

  specimen('containers-with-borders', {
    css: `
      .stage { background:#fff; }
      h2 { position:absolute; left:40px; top:34px; font-size:26px; font-weight:700; letter-spacing:-.025em; color:#111; }
      .grid { position:absolute; left:40px; right:40px; top:90px; bottom:36px; display:grid; grid-template-columns:repeat(3,1fr); grid-template-rows:1fr 1fr; gap:8px; }
      .cell { border:1px solid #e4e4e7; border-radius:10px; padding:16px; color:#3f3f46; outline-offset:-1px !important; }
      .cell svg { margin-bottom:12px; color:#52525b; }
      .t { font-size:13.5px; font-weight:650; color:#18181b; margin-bottom:9px; }
      .cell.wide { grid-column:span 2; }
    `,
    html: `
      <h2>Built for every workflow</h2>
      <div class="grid">
        <div class="cell wide" data-tell="box">${svg('layers', 16)}<div class="t">Workspaces</div>${lines([220, 160], 7, 6)}</div>
        <div class="cell" data-tell="box">${svg('globe', 16)}<div class="t">Edge network</div>${lines([110, 80], 7, 6)}</div>
        <div class="cell" data-tell="box">${svg('lock', 16)}<div class="t">Access control</div>${lines([110, 70], 7, 6)}</div>
        <div class="cell" data-tell="box">${svg('sync', 16)}<div class="t">Live sync</div>${lines([100, 84], 7, 6)}</div>
        <div class="cell" data-tell="box">${svg('cube', 16)}<div class="t">Integrations</div>${lines([110, 66], 7, 6)}</div>
      </div>`,
  });

  specimen('overusing-dividers', {
    css: `
      .stage { background:#fff; }
      .wrap { position:absolute; left:64px; right:64px; top:30px; }
      .hr { height:1px; background:#e2e2e2; }
      h2 { font-size:22px; font-weight:650; letter-spacing:-.02em; color:#111; padding:12px 0; }
      .item { display:grid; grid-template-columns:90px 1fr 60px; gap:20px; align-items:center; padding:13px 0; }
      .v { font-size:13px; font-weight:600; color:#111; font-variant-numeric:tabular-nums; }
      .d { font-size:12px; color:#8a8a8a; text-align:right; }
      .gap { height:7px; }
    `,
    html: `
      <div class="wrap">
        <div class="hr" data-tell="line"></div>
        <h2>Changelog</h2>
        <div class="hr" data-tell="line"></div><div class="gap"></div>
        ${[['v2.4.0', [300, 200], 'Mar 12'], ['v2.3.2', [260], 'Mar 03'], ['v2.3.1', [310, 150], 'Feb 21'], ['v2.3.0', [240], 'Feb 09']].map(([v, ws, d]) => `
          <div class="hr" data-tell="line"></div>
          <div class="item"><span class="v">${v}</span>${lines(ws, 7, 6)}<span class="d">${d}</span></div>
          <div class="hr" data-tell="line"></div><div class="gap"></div>`).join('')}
      </div>`,
  });

  specimen('colored-left-borders', {
    css: `
      .stage { background:#fff; }
      .art { position:absolute; left:80px; right:80px; top:28px; }
      .call { position:relative; padding:12px 16px 12px 20px; margin:16px 0; background:#fafafa; border-radius:0 8px 8px 0; }
      .bar { position:absolute; left:0; top:0; bottom:0; width:3px; }
      .q { font-size:17px; font-style:italic; color:#27272a; line-height:1.4; }
      .lab { font-size:12px; font-weight:700; margin-bottom:7px; }
    `,
    html: `
      <div class="art">
        ${lines([440, 400, 420], 9)}
        <div class="call" style="background:none"><span class="bar" data-tell="line" style="background:#6366f1"></span><div class="q">"Design is not just what it looks like. Design is how it works."</div></div>
        ${lines([430, 380], 9)}
        <div class="call" style="background:#fffbeb"><span class="bar" data-tell="line" style="background:#f59e0b"></span><div class="lab" style="color:#b45309">Note</div>${lines([330, 260], 7, 6)}</div>
        <div class="call" style="background:#f0fdf4"><span class="bar" data-tell="line" style="background:#22c55e"></span><div class="lab" style="color:#15803d">Tip</div>${lines([300], 7, 6)}</div>
      </div>`,
  });

  specimen('fingernail-cards', {
    css: `
      .stage { background:#f4f4f5; }
      .cards { position:absolute; left:36px; right:36px; top:74px; bottom:40px; display:grid; grid-template-columns:repeat(3,1fr); gap:16px; }
      .c { position:relative; background:#fff; border-radius:14px; padding:24px 18px 18px; box-shadow:0 1px 2px rgba(0,0,0,.05), 0 0 0 1px #e8e8eb; }
      .c.hot { box-shadow:0 0 0 2px #7c3aed, 0 12px 30px rgba(124,58,237,.15); }
      .name { font-size:14px; font-weight:650; color:#18181b; }
      .price { font-size:30px; font-weight:750; letter-spacing:-.03em; color:#09090b; margin:8px 0 14px; }
      .price span { font-size:13px; font-weight:500; color:#71717a; letter-spacing:0; }
      .btn { position:absolute; left:18px; right:18px; bottom:18px; height:34px; border-radius:9px; background:#f4f4f5; }
      .hot .btn { background:#7c3aed; }

      /* folder-tab nail with concave shoulders */
      .nail { position:absolute; left:50%; top:-26px; transform:translateX(-50%); height:26px; padding:0 16px; display:flex; align-items:center; white-space:nowrap;
        background:#7c3aed; color:#fff; font-size:12px; font-weight:650; border-radius:12px 12px 0 0; }
      .nail::before, .nail::after { content:""; position:absolute; bottom:0; width:12px; height:12px; }
      .nail::before { left:-12px; background:radial-gradient(circle at 0 0, transparent 11.5px, #7c3aed 12px); }
      .nail::after { right:-12px; background:radial-gradient(circle at 100% 0, transparent 11.5px, #7c3aed 12px); }
      /* pill that bites into the top edge */
      .bite { position:absolute; left:18px; top:-11px; height:22px; padding:0 10px; border-radius:999px; display:flex; align-items:center;
        font-size:11px; font-weight:650; background:#fde68a; color:#78350f; box-shadow:0 0 0 4px #f4f4f5; }
    `,
    html: `
      <div class="cards">
        <div class="c"><span class="bite" data-tell="box">Starter</span><div class="name">Hobby</div><div class="price">$0 <span>/mo</span></div>${lines([110, 90, 100], 8, 6)}<span class="btn"></span></div>
        <div class="c hot"><span class="nail" data-tell="box">Most popular</span><div class="name">Pro</div><div class="price">$29 <span>/mo</span></div>${lines([120, 96, 110], 8, 6)}<span class="btn"></span></div>
        <div class="c"><span class="bite" data-tell="box" style="background:#bfdbfe;color:#1e3a8a">Teams</span><div class="name">Business</div><div class="price">$99 <span>/mo</span></div>${lines([104, 120, 80], 8, 6)}<span class="btn"></span></div>
      </div>`,
  });

  const sq72 = squircle(76), sq42 = squircle(42);
  specimen('squircles', {
    css: `
      .stage { background:#fff; }
      .apps { position:absolute; left:0; right:0; top:46px; display:flex; justify-content:center; gap:22px; }
      .sq { width:76px; height:76px; clip-path:path('${sq72}'); display:grid; place-items:center; color:#fff; }
      .sm { width:42px; height:42px; clip-path:path('${sq42}'); display:grid; place-items:center; flex:none; }
      .wrap { display:inline-block; line-height:0; border-radius:24px; }
      .f .wrap { border-radius:14px; }
      .feats { position:absolute; left:110px; right:110px; top:178px; display:grid; grid-template-columns:1fr 1fr; gap:22px 28px; }
      .f { display:flex; gap:14px; align-items:center; }
      .f b { display:block; font-size:14px; font-weight:650; color:#18181b; margin-bottom:7px; }
    `,
    html: `
      <div class="apps">
        <span class="wrap" data-tell="box"><span class="sq" style="background:linear-gradient(160deg,#60a5fa,#2563eb)">${svg('layers', 34, 1.6)}</span></span>
        <span class="wrap" data-tell="box"><span class="sq" style="background:linear-gradient(160deg,#fb923c,#ea580c)">${svg('bolt', 34, 1.6)}</span></span>
        <span class="wrap" data-tell="box"><span class="sq" style="background:linear-gradient(160deg,#4ade80,#16a34a)">${svg('chart', 34, 1.6)}</span></span>
        <span class="wrap" data-tell="box"><span class="sq" style="background:linear-gradient(160deg,#c084fc,#9333ea)">${svg('globe', 34, 1.6)}</span></span>
      </div>
      <div class="feats">
        ${[['#eff6ff', '#2563eb', 'sync', 'Live sync'], ['#fff7ed', '#ea580c', 'lock', 'Private'], ['#f0fdf4', '#16a34a', 'cube', 'Plugins'], ['#faf5ff', '#9333ea', 'shield', 'Backups']].map(([bg, fg, k, t]) =>
          `<div class="f"><span class="wrap" data-tell="box"><span class="sm" style="background:${bg};color:${fg}">${svg(k, 20)}</span></span><div><b>${t}</b>${g(110, 6)}</div></div>`).join('')}
      </div>`,
  });

  const spark = (pts, c) => `<svg width="64" height="18" viewBox="0 0 64 18"><polyline fill="none" stroke="${c}" stroke-width="1.5" points="${pts}"/></svg>`;
  specimen('over-the-top-detailed-ui', {
    css: `
      .stage { background:#0c0e12; color:#c9ced6; font-size:8px; display:grid; grid-template-columns:96px 1fr; }
      .side { background:#10131a; border-right:1px solid #1c2029; padding:10px 8px; display:flex; flex-direction:column; gap:3px; }
      .logo { display:flex; gap:5px; align-items:center; font-size:10px; font-weight:700; color:#fff; margin-bottom:8px; }
      .logo i { width:12px; height:12px; border-radius:3px; background:linear-gradient(135deg,#8b5cf6,#06b6d4); }
      .ni { display:flex; align-items:center; gap:5px; padding:3px 4px; border-radius:4px; color:#8a93a3; }
      .ni.on { background:#1b2130; color:#fff; }
      .ni i { width:7px; height:7px; border-radius:2px; background:currentColor; opacity:.6; }
      .ni em { margin-left:auto; font-style:normal; font-size:6.5px; background:#7c3aed; color:#fff; border-radius:6px; padding:0 4px; }
      .pro { margin-top:auto; border-radius:6px; padding:6px; background:linear-gradient(135deg,#312e81,#4c1d95); color:#e0e7ff; font-size:7.5px; }
      .main { padding:9px 12px; display:flex; flex-direction:column; gap:8px; min-width:0; }
      .top { display:flex; align-items:center; gap:6px; }
      .search { flex:1; height:18px; border-radius:5px; background:#141823; border:1px solid #1f2533; color:#5b6475; padding:0 6px; display:flex; align-items:center; }
      .chip { font-size:7px; padding:1px 5px; border-radius:6px; font-weight:600; }
      .ok { background:#0f2f1f; color:#34d399; } .warn { background:#33270c; color:#fbbf24; } .bad { background:#3a1418; color:#f87171; } .info { background:#14223d; color:#60a5fa; }
      .av { width:18px; height:18px; border-radius:50%; background:linear-gradient(135deg,#f472b6,#8b5cf6); }
      .bell { position:relative; width:18px; height:18px; border-radius:5px; background:#141823; }
      .bell::after { content:"3"; position:absolute; right:-3px; top:-3px; width:9px; height:9px; border-radius:50%; background:#ef4444; color:#fff; font-size:6px; display:grid; place-items:center; }
      .kpis { display:grid; grid-template-columns:repeat(4,1fr); gap:6px; }
      .kpi { background:#121620; border:1px solid #1c2230; border-radius:6px; padding:6px 7px; }
      .kpi .l { color:#7d8696; font-size:7px; display:flex; justify-content:space-between; }
      .kpi .v { font-size:13px; font-weight:700; color:#fff; margin:2px 0; letter-spacing:-.02em; }
      .up { color:#34d399; } .down { color:#f87171; }
      .charts { display:grid; grid-template-columns:1.6fr 1fr; gap:6px; }
      .panel { background:#121620; border:1px solid #1c2230; border-radius:6px; padding:6px 7px; }
      .ph { display:flex; justify-content:space-between; align-items:center; margin-bottom:4px; color:#aab2c0; font-weight:600; }
      .tabs { display:flex; gap:2px; } .tabs span { padding:1px 4px; border-radius:3px; color:#6b7484; } .tabs span.on { background:#1d2433; color:#fff; }
      .bars { display:flex; align-items:flex-end; gap:3px; height:64px; }
      .bars i { flex:1; border-radius:2px 2px 0 0; background:linear-gradient(#8b5cf6,#6d28d9); }
      .bars i:nth-child(3n) { background:linear-gradient(#06b6d4,#0e7490); }
      .donut { width:58px; height:58px; border-radius:50%; background:conic-gradient(#8b5cf6 0 38%, #06b6d4 0 62%, #f59e0b 0 80%, #ef4444 0 90%, #334155 0); position:relative; margin:4px auto 0; }
      .donut::after { content:""; position:absolute; inset:12px; border-radius:50%; background:#121620; }
      .leg { display:grid; grid-template-columns:1fr 1fr; gap:2px 6px; margin-top:6px; color:#8a93a3; font-size:6.5px; }
      .leg span::before { content:""; display:inline-block; width:5px; height:5px; border-radius:1px; margin-right:3px; background:var(--c); }
      table { width:100%; border-collapse:collapse; font-size:7px; }
      th { text-align:left; color:#6b7484; font-weight:600; padding:2px 3px; border-bottom:1px solid #1c2230; }
      td { padding:3px; border-bottom:1px solid #161b26; color:#b9c0cc; }
    `,
    html: `
      <div class="side">
        <div class="logo"><i></i>Nexus</div>
        ${['Overview', 'Analytics', 'Revenue', 'Customers', 'Pipelines', 'Agents', 'Workflows', 'Reports', 'Alerts', 'Integrations', 'Billing', 'Settings'].map((n, i) =>
          `<div class="ni${i === 1 ? ' on' : ''}"><i></i>${n}${i === 5 ? '<em>12</em>' : i === 8 ? '<em style="background:#ef4444">3</em>' : ''}</div>`).join('')}
        <div class="pro"><b>Upgrade to Pro</b><br>Unlock AI insights</div>
      </div>
      <div class="main" data-tell="area">
        <div class="top"><span class="search">Search anything… ⌘K</span><span class="chip ok">● Live</span><span class="chip info">v3.2</span><span class="bell"></span><span class="av"></span></div>
        <div class="kpis">
          <div class="kpi"><div class="l">MRR <span class="chip ok">+12.4%</span></div><div class="v">$48.2k</div>${spark('0,14 8,12 16,13 24,9 32,10 40,6 48,7 56,3 64,4', '#34d399')}</div>
          <div class="kpi"><div class="l">Active users <span class="chip ok">+8.1%</span></div><div class="v">12,847</div>${spark('0,12 8,13 16,9 24,11 32,7 40,8 48,5 56,6 64,2', '#8b5cf6')}</div>
          <div class="kpi"><div class="l">Churn <span class="chip bad">+0.4%</span></div><div class="v">2.31%</div>${spark('0,10 8,9 16,11 24,8 32,9 40,7 48,8 56,5 64,6', '#f87171')}</div>
          <div class="kpi"><div class="l">Latency p95 <span class="chip warn">-3ms</span></div><div class="v">184ms</div>${spark('0,6 8,9 16,7 24,10 32,8 40,11 48,9 56,12 64,10', '#fbbf24')}</div>
        </div>
        <div class="charts">
          <div class="panel"><div class="ph">Revenue by channel<span class="tabs"><span>1D</span><span>7D</span><span class="on">30D</span><span>1Y</span></span></div>
            <div class="bars">${[40, 55, 35, 70, 62, 48, 80, 66, 90, 58, 74, 86, 60, 95, 72, 84].map(h => `<i style="height:${h}%"></i>`).join('')}</div></div>
          <div class="panel"><div class="ph">Traffic sources<span class="chip info">Beta</span></div><div class="donut"></div>
            <div class="leg"><span style="--c:#8b5cf6">Organic 38%</span><span style="--c:#06b6d4">Paid 24%</span><span style="--c:#f59e0b">Social 18%</span><span style="--c:#ef4444">Email 10%</span></div></div>
        </div>
        <div class="panel"><table><tr><th>Customer</th><th>Plan</th><th>Status</th><th>MRR</th><th>Health</th></tr>
          ${[['Acme Corp', 'Enterprise', 'ok', 'Active', '$4,200', '98'], ['Globex', 'Pro', 'warn', 'Trial', '$290', '72'], ['Initech', 'Business', 'bad', 'Past due', '$990', '41']].map(r =>
            `<tr><td>${r[0]}</td><td>${r[1]}</td><td><span class="chip ${r[2]}">${r[3]}</span></td><td>${r[4]}</td><td>${r[5]}</td></tr>`).join('')}</table></div>
      </div>`,
  });

  // Architecture diagram: many boxes, dashed pipes, tiny labels.
  const nodes = [
    ['Client', 30, 60], ['CDN', 30, 140], ['WAF', 30, 220],
    ['API Gateway', 150, 100], ['Auth', 150, 180], ['Rate Limiter', 150, 260],
    ['Orchestrator', 280, 60], ['Agent Pool', 280, 140], ['Tool Router', 280, 220], ['Queue', 280, 300],
    ['Vector DB', 420, 60], ['Cache', 420, 130], ['Postgres', 420, 200], ['Blob Store', 420, 270], ['Telemetry', 420, 330],
  ];
  const edges = [[0, 3], [1, 3], [2, 4], [3, 6], [3, 7], [4, 7], [5, 8], [6, 10], [6, 11], [7, 12], [7, 8], [8, 13], [9, 14], [8, 9], [7, 11], [5, 9], [4, 12], [6, 14]];
  const W = 92, H = 28;
  specimen('overly-detailed-diagrams', {
    css: `
      .stage { background:#fcfcfd; }
      svg { position:absolute; inset:0; }
      .t { font:600 8.5px -apple-system, sans-serif; fill:#334155; }
      .s { font:7px ui-monospace, Menlo, monospace; fill:#94a3b8; }
    `,
    html: `
      <svg viewBox="0 0 600 400" data-tell="area">
        <defs><marker id="ah" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L6 3 0 6z" fill="#94a3b8"/></marker></defs>
        <rect x="130" y="30" width="410" height="348" rx="10" fill="none" stroke="#c7d2fe" stroke-dasharray="4 3"/>
        <text x="140" y="44" class="s">VPC us-east-1 / prod</text>
        <rect x="400" y="46" width="132" height="320" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-dasharray="2 3"/>
        <text x="408" y="58" class="s">data plane</text>
        ${edges.map(([a, b], i) => {
          const [, x1, y1] = nodes[a], [, x2, y2] = nodes[b];
          const sx = x1 + W, sy = y1 + H / 2, ex = x2, ey = y2 + H / 2, mx = (sx + ex) / 2;
          return `<path d="M${sx} ${sy} C${mx} ${sy} ${mx} ${ey} ${ex - 2} ${ey}" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="${i % 3 ? '3 2' : '1 2'}" marker-end="url(#ah)"/>`;
        }).join('')}
        ${nodes.map(([n, x, y], i) => `
          <g><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="5" fill="#fff" stroke="${['#93c5fd', '#a5b4fc', '#c4b5fd', '#86efac', '#fcd34d'][i % 5]}"/>
          <rect x="${x + 6}" y="${y + 8}" width="12" height="12" rx="3" fill="${['#dbeafe', '#e0e7ff', '#ede9fe', '#dcfce7', '#fef3c7'][i % 5]}"/>
          <text x="${x + 23}" y="${y + 13}" class="t">${n}</text><text x="${x + 23}" y="${y + 22}" class="s">${['svc', 'k8s', 'lambda', 'rds', 'redis'][i % 5]}-${(i * 37) % 97}</text></g>`).join('')}
        <g transform="translate(30 330)"><rect width="88" height="50" rx="5" fill="#fff" stroke="#e2e8f0"/>
          <text x="8" y="14" class="s">— sync</text><text x="8" y="26" class="s">··· async</text><text x="8" y="38" class="s">▭ service</text></g>
      </svg>`,
  });
})();
