(() => {
  const { g, lines, nav } = window.SPEC;
  const u = t => `<span data-tell="text">${t}</span>`;

  specimen('hype-verb-copy', {
    css: `
      .stage { background:#fff; font-family:var(--inter); color:#0f172a; }
      .hero { position:absolute; left:48px; right:48px; top:40px; }
      h1 { font-size:34px; line-height:1.12; font-weight:750; letter-spacing:-.03em; }
      p { margin-top:14px; font-size:15.5px; line-height:1.55; color:#475569; max-width:480px; }
      .btns { margin-top:24px; gap:10px; }
      .b { font-size:14px; font-weight:600; padding:10px 16px; border-radius:9px; }
      .b1 { background:#4f46e5; color:#fff; } .b2 { border:1px solid #e2e8f0; }
      .hi { position:absolute; left:48px; bottom:26px; font-size:13.5px; color:#334155; background:#f1f5f9; padding:9px 14px; border-radius:9px; }
    `,
    html: `
      <div class="hero">
        <h1>${u('Supercharge')} your team's ${u('velocity')} with ${u('next-generation')} issue tracking.</h1>
        <p>${u('Elevate')} your workflow, ${u('unleash')} your potential and ${u('streamline')} every sprint with our ${u('cutting-edge')}, ${u('intuitive')} and ${u('seamless')} platform.</p>
        <div class="row btns"><span class="b b1">${u('Unlock')} your potential</span><span class="b b2">${u('Transform')} your workflow</span></div>
      </div>
      <div class="hi">Welcome back, Alex! Ready to ${u('unleash')} today's potential?</div>`,
  });

  specimen('not-just-x-it-s-y', {
    css: `
      .stage { background:#fff; }
      .hero { position:absolute; left:52px; right:52px; top:66px; }
      h1 { font-size:38px; line-height:1.1; font-weight:720; letter-spacing:-.03em; color:#111; }
      p { margin-top:16px; font-size:17px; color:#52525b; }
      .cards { position:absolute; left:52px; right:52px; bottom:34px; display:grid; grid-template-columns:1fr 1fr; gap:14px; }
      .c { padding:16px; border-radius:12px; background:#f4f4f5; }
      .c b { display:block; font-size:15px; font-weight:650; color:#18181b; margin-bottom:10px; }
    `,
    html: `
      <div class="hero">
        <h1>${u('It’s not just a dashboard')} —<br>${u('it’s your command center.')}</h1>
        <p>${u('Not just notes. A second brain')} for your whole team.</p>
      </div>
      <div class="cards">
        <div class="c"><b>${u('More than a CRM. A growth engine.')}</b>${lines([200, 150], 8, 6)}</div>
        <div class="c"><b>${u('Not a tool. A teammate.')}</b>${lines([190, 160], 8, 6)}</div>
      </div>`,
  });

  specimen('the-word-real', {
    css: `
      .stage { background:#fff; }
      .hero { position:absolute; left:52px; right:52px; top:74px; }
      h1 { font-size:42px; line-height:1.08; font-weight:720; letter-spacing:-.032em; color:#111; }
      p { margin-top:16px; font-size:17px; color:#52525b; }
      .quote { position:absolute; left:52px; right:52px; bottom:36px; display:flex; gap:14px; align-items:center; padding:16px; border-radius:12px; background:#f4f4f5; }
      .av { width:36px; height:36px; border-radius:50%; background:#d4d4d8; flex:none; }
      .quote q { font-size:15px; color:#27272a; quotes:"\\201C" "\\201D"; }
    `,
    html: `
      ${nav({ pad: 52 })}
      <div class="hero">
        <h1>Built for people who do<br>the ${u('real')} work.</h1>
        <p>${u('Real')} tools for ${u('real')} teams shipping ${u('real')} products.</p>
      </div>
      <div class="quote"><span class="av"></span><q>Finally, software that gets ${u('real')} about how we work.</q></div>`,
  });

  specimen('the-word-quiet', {
    css: `
      .stage { background:#fff; }
      .wrap { position:absolute; left:64px; right:64px; top:46px; }
      h1 { font-size:40px; font-weight:700; letter-spacing:-.03em; color:#111; margin-bottom:26px; }
      .r { display:flex; justify-content:space-between; align-items:baseline; padding:11px 0; font-size:17px; color:#27272a; }
      .r > span:last-child { font-size:13px; color:#a1a1aa; }
    `,
    html: `
      <div class="wrap">
        <h1>Four ${u('quiet')} rules</h1>
        <div class="r"><span>${u('Quiet')} confidence over loud claims</span><span>Principle</span></div>
        <div class="r"><span>Software that stays ${u('quiet')} until you need it</span><span>Product</span></div>
        <div class="r"><span>A ${u('quiet')} kind of luxury</span><span>Brand</span></div>
        <div class="r"><span>Design that ${u('quietly')} gets out of the way</span><span>Craft</span></div>
      </div>`,
  });

  specimen('made-up-stats', {
    css: `
      .stage { background:#0a0a0b; color:#f4f4f5; }
      .top { position:absolute; left:44px; right:44px; top:42px; display:flex; justify-content:space-between; align-items:center; }
      .beta { font-size:12px; color:#a1a1aa; border:1px solid #27272a; border-radius:999px; padding:5px 11px; }
      .wl { font-size:13px; font-weight:650; background:#f4f4f5; color:#0a0a0b; padding:9px 14px; border-radius:9px; }
      h2 { position:absolute; left:44px; top:104px; font-size:30px; font-weight:700; letter-spacing:-.03em; }
      .strip { position:absolute; left:44px; right:44px; bottom:56px; display:grid; grid-template-columns:repeat(4,1fr); column-gap:18px; border-top:1px solid #27272a; padding-top:22px; }
      .cap { font-size:9.5px; letter-spacing:.14em; color:#71717a; margin-bottom:8px; white-space:nowrap; }
      .num { display:inline-block; font-family:var(--mono); font-size:29px; font-weight:500; letter-spacing:-.05em; }
    `,
    html: `
      <div class="top"><span class="beta">Private beta</span><span class="wl">Join the waitlist</span></div>
      <h2>The runtime for agents</h2>
      <div class="strip">
        <div><div class="cap">UPTIME SLA</div><span class="num" data-tell="box">99.99%</span></div>
        <div><div class="cap">STEPS / MONTH</div><span class="num" data-tell="box">12B+</span></div>
        <div><div class="cap">TEAMS</div><span class="num" data-tell="box">50k+</span></div>
        <div><div class="cap">FASTER DEPLOYS</div><span class="num" data-tell="box">3.2×</span></div>
      </div>`,
  });

  specimen('verbose-redundant-text', {
    css: `
      .stage { background:#fff; }
      .wrap { position:absolute; left:64px; right:64px; top:34px; }
      h2 { font-size:24px; font-weight:700; letter-spacing:-.02em; color:#111; margin-bottom:12px; }
      p { font-size:11.4px; line-height:1.55; color:#3f3f46; margin-bottom:9px; text-wrap:pretty; }
      .fade { position:absolute; left:0; right:0; bottom:0; height:60px; background:linear-gradient(transparent, #fff); }
    `,
    html: `
      <div class="wrap">
        <h2>Our story</h2>
        <div data-tell="area" style="padding:10px 12px;margin:-10px -12px">
        <p>When we started this company, we knew that there had to be a better way. We had spent years working at companies large and small, and over and over again we saw the same problem: teams struggling with tools that simply didn't work the way they did. We believed, deeply, that it didn't have to be this way, and that belief became the foundation of everything we do.</p>
        <p>So we set out to build something different. Something that would truly understand the way modern teams work, and that would adapt to them rather than forcing them to adapt to it. It wasn't easy. There were late nights and early mornings, and moments when we weren't sure we would make it. But we kept going, because we knew that what we were building mattered.</p>
        <p>Today, that vision has become a reality. Thousands of teams around the world rely on us every single day to get their most important work done. And yet, in many ways, we feel like we are only just getting started. Our mission remains the same as it was on day one: to help teams do their best work, together, in a way that feels effortless.</p>
        <p>We believe that great tools should get out of the way. We believe that teams deserve better. And we believe that the best is yet to come.</p>
        </div>
      </div>
      <div class="fade"></div>`,
  });

  specimen('slogan-stuffed-login-screens', {
    css: `
      .stage { background:#f5f5f4; }
      .card { position:absolute; left:150px; width:300px; top:22px; bottom:22px; background:#fff; border-radius:16px; padding:24px 26px; box-shadow:0 1px 3px rgba(0,0,0,.06), 0 0 0 1px #ebebea; }
      .eb { font-size:9.5px; font-weight:650; letter-spacing:.2em; color:#78716c; margin-bottom:10px; }
      h1 { font-size:21px; line-height:1.18; font-weight:700; letter-spacing:-.02em; color:#1c1917; }
      .sub { margin-top:8px; font-size:12.5px; color:#78716c; }
      .f { margin-top:12px; }
      .f label { display:block; font-size:11px; font-weight:600; color:#44403c; margin-bottom:5px; }
      .f div { height:32px; border-radius:8px; border:1px solid #e7e5e4; }
      .btn { margin-top:16px; height:36px; border-radius:9px; background:#1c1917; color:#fff; font-size:13px; font-weight:600; display:grid; place-items:center; }
      .foot { margin-top:12px; text-align:center; font-size:11.5px; color:#a8a29e; font-style:italic; }
    `,
    html: `
      <div class="card">
        <div class="eb" data-tell="text">YOUR LANGUAGE SPACE</div>
        <h1>${u('Thoughtful practice.')}<br>${u('Your pace. Your progress.')}</h1>
        <div class="sub">${u('Sign in to pick up where you left off.')}</div>
        <div class="f"><label>Email</label><div></div></div>
        <div class="f"><label>Password</label><div></div></div>
        <div class="btn">${u('Continue your journey')}</div>
        <div class="foot">${u('Every word counts.')}</div>
      </div>`,
  });
})();
