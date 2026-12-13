(() => {
  const { g, lines } = window.SPEC;

  specimen('fade-up-on-scroll', {
    css: `
      .stage { background:#fafafa; }
      .column { position:absolute; left:150px; width:300px; top:26px; }
      .head { margin-bottom:18px; }
      .slot { position:relative; height:84px; margin-bottom:14px; }
      .ghost { position:absolute; left:0; right:0; top:26px; height:84px; border-radius:12px; border:1.5px dashed #d4d4d8; }
      .card {
        position:absolute; inset:0; border-radius:12px; background:#fff; padding:16px 18px;
        box-shadow:0 1px 2px rgba(0,0,0,.05), 0 0 0 1px #ececef, 0 8px 24px rgba(0,0,0,.05);
        animation:rise 4.2s cubic-bezier(.2,.7,.2,1) infinite; animation-delay:var(--d);
      }
      .card b { display:block; font-size:14px; font-weight:650; color:#18181b; margin-bottom:10px; }
      @keyframes rise {
        0% { opacity:0; transform:translateY(26px); }
        22%, 78% { opacity:1; transform:none; }
        92%, 100% { opacity:0; transform:translateY(26px); }
      }
      .arrow { position:absolute; left:-34px; top:30px; color:#a1a1aa; font-size:18px; animation:nudge 4.2s ease infinite; animation-delay:var(--d); }
      @keyframes nudge { 0% { transform:translateY(10px); opacity:0 } 20% { opacity:1 } 30%, 100% { transform:none; opacity:0 } }
      .bar { position:absolute; right:22px; top:24px; bottom:24px; width:4px; border-radius:2px; background:#ececef; }
      .thumb { position:absolute; left:0; right:0; height:70px; border-radius:2px; background:#c4c4c8; animation:scroll 4.2s ease-in-out infinite; }
      @keyframes scroll { 0% { top:0 } 70%, 100% { top:calc(100% - 70px) } }
      @media (prefers-reduced-motion: reduce) { .card { opacity:.55; transform:translateY(14px); } }
    `,
    html: `
      <div class="column">
        <div class="head">${lines([220, 160])}</div>
        ${['Collaborate in real time', 'Ship with confidence', 'Scale without limits'].map((t, i) => `
          <div class="slot" style="--d:${i * 0.35}s">
            <span class="ghost"></span><span class="arrow">↑</span>
            <div class="card" data-tell="box"><b>${t}</b>${lines([220, 170], 8, 6)}</div>
          </div>`).join('')}
      </div>
      <div class="bar"><div class="thumb"></div></div>`,
  });

  specimen('scroll-parallax-for-its-own-sake', {
    css: `
      .stage { background:linear-gradient(#0b1026, #1b2350 70%, #2b2f63); overflow:hidden; }
      .layer { position:absolute; left:0; right:0; animation:drift 5s ease-in-out infinite alternate; }
      @keyframes drift { from { transform:translateY(calc(var(--amp) * -1)); } to { transform:translateY(var(--amp)); } }
      .moon { position:absolute; left:400px; top:50px; width:90px; height:90px; border-radius:50%; background:radial-gradient(circle at 35% 35%, #fff7d6, #f1d58a); box-shadow:0 0 60px rgba(255,230,160,.35); }
      .star { position:absolute; width:2px; height:2px; border-radius:50%; background:#fff; opacity:.7; }
      .hero { position:absolute; left:48px; top:104px; color:#fff; }
      .hero h1 { font-size:38px; font-weight:750; letter-spacing:-.03em; line-height:1.05; }
      .hero i.g { background:#fff; opacity:.3; }
      .float { position:absolute; width:120px; height:78px; border-radius:12px; background:rgba(255,255,255,.92); box-shadow:0 20px 40px rgba(0,0,0,.35); padding:12px; }
      .bar { position:absolute; right:10px; top:16px; bottom:16px; width:4px; border-radius:2px; background:rgba(255,255,255,.12); }
      .thumb { position:absolute; left:0; right:0; height:60px; border-radius:2px; background:rgba(255,255,255,.5); animation:scroll 5s ease-in-out infinite alternate; }
      @keyframes scroll { from { top:0 } to { top:calc(100% - 60px) } }
    `,
    html: `
      <div class="layer" style="--amp:6px;inset:0">
        ${Array.from({ length: 34 }, (_, i) => `<span class="star" style="left:${(i * 97) % 590}px;top:${(i * 53) % 260}px"></span>`).join('')}
        <span class="moon"></span>
      </div>
      <div class="layer" style="--amp:22px;top:200px;height:240px">
        <svg width="600" height="240" viewBox="0 0 600 240"><path d="M0 120 L80 60 L150 110 L240 30 L330 100 L420 50 L520 120 L600 80 V240 H0Z" fill="#3a3f7a"/></svg>
      </div>
      <div class="layer" style="--amp:48px;top:262px;height:200px">
        <svg width="600" height="200" viewBox="0 0 600 200"><path d="M0 70 Q90 20 180 60 T360 50 T600 40 V200 H0Z" fill="#232857"/></svg>
      </div>
      <div class="layer" style="--amp:34px;inset:0"><div class="hero"><h1>Explore the<br>unknown</h1><div style="margin-top:16px">${lines([200, 150])}</div></div></div>
      <div class="layer" style="--amp:90px;inset:0">
        <div class="float" style="left:330px;top:200px">${lines([80, 60], 7, 6)}</div>
        <div class="float" style="left:460px;top:250px;width:100px">${lines([60, 70], 7, 6)}</div>
      </div>
      <div class="bar"><div class="thumb"></div></div>
      <div data-tell="area" style="position:absolute;inset:0"></div>`,
  });

  specimen('animated-gradient-borders', {
    css: `
      .stage { background:#09090b; color:#fafafa; }
      .plans { position:absolute; left:36px; right:36px; top:52px; display:grid; grid-template-columns:1fr 1.15fr 1fr; gap:16px; align-items:center; }
      .plain { border-radius:16px; padding:20px; background:#131316; box-shadow:inset 0 0 0 1px #232328; height:236px; }
      .name { font-size:14px; font-weight:650; color:#e4e4e7; }
      .price { font-size:30px; font-weight:750; letter-spacing:-.03em; margin:8px 0 16px; }
      .price span { font-size:13px; font-weight:500; color:#71717a; }
      .stage i.g { background:#fafafa; }
      .hotwrap { position:relative; height:276px; }
      .glow { position:absolute; inset:6px; border-radius:18px; overflow:hidden; filter:blur(22px); opacity:.65; }
      .ring { position:absolute; inset:0; border-radius:18px; overflow:hidden; padding:2px; }
      .glow::before, .ring::before {
        content:""; position:absolute; left:50%; top:50%; width:200%; height:200%; translate:-50% -50%;
        background:conic-gradient(from 0deg, #f43f5e, #f59e0b, #22c55e, #06b6d4, #8b5cf6, #f43f5e);
        animation:spin 3.2s linear infinite;
      }
      @keyframes spin { to { transform:rotate(1turn); } }
      .inner { position:relative; height:100%; border-radius:16px; background:#111114; padding:22px; }
      .btn { position:absolute; left:22px; right:22px; bottom:22px; height:36px; border-radius:10px; background:#fafafa; color:#09090b; font-size:13.5px; font-weight:650; display:grid; place-items:center; }
    `,
    html: `
      <div class="plans">
        <div class="plain"><div class="name">Hobby</div><div class="price">$0 <span>/mo</span></div>${lines([110, 90, 100], 9, 6)}</div>
        <div class="hotwrap" data-tell="box" style="border-radius:18px">
          <div class="glow"></div>
          <div class="ring"><div class="inner"><div class="name">Pro</div><div class="price">$29 <span>/mo</span></div>${lines([130, 100, 116, 90], 9, 6)}<span class="btn">Upgrade</span></div></div>
        </div>
        <div class="plain"><div class="name">Team</div><div class="price">$99 <span>/mo</span></div>${lines([100, 120, 80], 9, 6)}</div>
      </div>`,
  });
})();
