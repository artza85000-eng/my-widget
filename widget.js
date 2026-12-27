(() => {
  const MOUNT_ID = "genza888-widget-root";

  const injectStyles = () => {
    if (document.getElementById("gz-widget-styles")) return;
    const style = document.createElement("style");
    style.id = "gz-widget-styles";
    style.textContent = `
      #${MOUNT_ID} {
        --bg-panel: #120624;
        --bg-card: #220e3f;
        --border: rgba(216, 180, 254, 0.36);
        --accent: #c084fc;
        --gold: #facc15;
        --gold-bright: #fef08a;
        --text-main: #faf5ff;
        --text-muted: #d8b4fe;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        color: var(--text-main);
        max-width: 1020px;
        margin: 16px auto;
        padding: 18px;
        border-radius: 22px;
        background: radial-gradient(circle at 16% 14%, #6b21a8 0%, var(--bg-panel) 72%);
        border: 1px solid var(--border);
        box-shadow: 0 22px 60px rgba(88, 28, 135, 0.6);
        position: relative;
        overflow: hidden;
        z-index: 5;
      }
      #${MOUNT_ID}.gz-shake {
        animation: gzShake 0.55s cubic-bezier(.36,.07,.19,.97) both;
      }
      @keyframes gzShake {
        10%, 90% { transform: translate3d(-2px, 1px, 0); }
        20%, 80% { transform: translate3d(4px, -2px, 0); }
        30%, 50%, 70% { transform: translate3d(-6px, 2px, 0); }
        40%, 60% { transform: translate3d(6px, -2px, 0); }
      }
      .gz-fx-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 20;
      }
      .gz-burst-banner {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        background: radial-gradient(circle, rgba(250, 204, 21, 0.34) 0%, rgba(88, 28, 135, 0.88) 68%, rgba(18, 6, 36, 0.94) 100%);
        opacity: 0;
        pointer-events: none;
        z-index: 25;
        transition: opacity 0.25s ease;
        text-align: center;
        padding: 16px;
      }
      .gz-burst-banner.show {
        opacity: 1;
        animation: gzBannerPop 0.45s ease;
      }
      @keyframes gzBannerPop {
        0% { transform: scale(0.75); }
        65% { transform: scale(1.06); }
        100% { transform: scale(1); }
      }
      .gz-burst-title {
        font-size: clamp(24px, 4.5vw, 40px);
        font-weight: 950;
        letter-spacing: 0.08em;
        color: var(--gold-bright);
        text-shadow: 0 0 24px rgba(250, 204, 21, 0.95), 0 4px 0 #7e22ce;
      }
      .gz-burst-sub {
        font-size: clamp(16px, 2.6vw, 24px);
        font-weight: 800;
        color: #ffffff;
        text-shadow: 0 0 14px rgba(232, 121, 249, 0.9);
      }
      .gz-inner { position: relative; z-index: 2; }
      .gz-grid { display: grid; grid-template-columns: 1.12fr 1.28fr; gap: 16px; }
      @media (max-width: 820px) { .gz-grid { grid-template-columns: 1fr; } }
      .gz-box {
        background: rgba(14, 5, 29, 0.82);
        border: 1px solid var(--border);
        border-radius: 16px;
        padding: 18px;
        backdrop-filter: blur(6px);
      }
      .gz-hero-col { display: flex; flex-direction: column; gap: 14px; }
      .gz-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 16px;
      }
      .gz-logo-card {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        padding: 10px 16px 10px 10px;
        border-radius: 18px;
        background: linear-gradient(135deg, rgba(147, 51, 234, 0.45), rgba(250, 204, 21, 0.18));
        border: 1.5px solid rgba(250, 204, 21, 0.55);
        box-shadow: 0 0 28px rgba(168, 85, 247, 0.45), inset 0 0 16px rgba(250, 204, 21, 0.16);
      }
      .gz-logo-ring {
        position: relative;
        width: 58px;
        height: 58px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
      }
      .gz-logo-ring::before {
        content: "";
        position: absolute;
        inset: -2px;
        border-radius: 50%;
        background: conic-gradient(from 0deg, #facc15, #e879f9, #7e22ce, #facc15);
        animation: gzSpinSlow 3.5s linear infinite;
        -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
        mask: radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px));
      }
      @keyframes gzSpinSlow { to { transform: rotate(360deg); } }
      .gz-logo-svg {
        width: 50px;
        height: 50px;
        filter: drop-shadow(0 0 12px rgba(250, 204, 21, 0.75));
        animation: gzLogoFloat 2.1s ease-in-out infinite;
      }
      @keyframes gzLogoFloat {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-3px) scale(1.07); }
      }
      .gz-brand-main {
        font-weight: 950;
        letter-spacing: 0.1em;
        font-size: clamp(21px, 2.8vw, 28px);
        line-height: 1.05;
        background: linear-gradient(90deg, #ffffff 0%, #fef08a 35%, #e879f9 65%, #ffffff 100%);
        background-size: 220% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: gzShine 2.4s linear infinite;
      }
      .gz-brand-tag {
        font-size: 11px;
        letter-spacing: 0.18em;
        color: var(--gold-bright);
        font-weight: 700;
        margin-top: 3px;
      }
      @keyframes gzShine { to { background-position: 220% center; } }
      .gz-controls { display: flex; align-items: center; gap: 8px; }
      .gz-live {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 800;
        padding: 6px 12px;
        border-radius: 999px;
        background: rgba(168, 85, 247, 0.25);
        color: var(--gold-bright);
        border: 1px solid rgba(250, 204, 21, 0.5);
      }
      .gz-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #4ade80;
        box-shadow: 0 0 10px #4ade80;
        animation: gzPulse 0.8s infinite;
      }
      @keyframes gzPulse {
        0%, 100% { opacity: 1; transform: scale(1.2); }
        50% { opacity: 0.35; transform: scale(0.75); }
      }
      .gz-test-btn {
        cursor: pointer;
        border: 1px solid rgba(250, 204, 21, 0.7);
        background: linear-gradient(135deg, #9333ea, #ca8a04);
        color: #fff;
        font-weight: 800;
        font-size: 11px;
        padding: 6px 10px;
        border-radius: 999px;
        transition: transform 0.12s ease;
      }
      .gz-test-btn:active { transform: scale(0.94); }
      .gz-jp-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 6px;
      }
      .gz-jp-label { color: var(--text-muted); font-size: 13px; font-weight: 600; }
      .gz-state-pill {
        font-size: 11px;
        font-weight: 800;
        padding: 3px 10px;
        border-radius: 999px;
        background: rgba(250, 204, 21, 0.16);
        color: var(--gold-bright);
        border: 1px solid rgba(250, 204, 21, 0.45);
      }
      .gz-state-pill.hold {
        background: rgba(244, 114, 182, 0.22);
        color: #fbcfe8;
        border-color: rgba(244, 114, 182, 0.6);
      }
      .gz-jp-value {
        font-size: clamp(30px, 4.4vw, 46px);
        font-weight: 950;
        font-variant-numeric: tabular-nums;
        color: #ffffff;
        text-shadow: 0 0 26px rgba(232, 121, 249, 0.8);
        line-height: 1.1;
      }
      .gz-meter-wrap {
        margin-top: 14px;
        padding: 12px;
        border-radius: 13px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(250, 204, 21, 0.25);
      }
      .gz-meter-head {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: var(--gold-bright);
        font-weight: 700;
        margin-bottom: 7px;
        font-variant-numeric: tabular-nums;
      }
      .gz-meter-bar {
        height: 10px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.1);
        overflow: hidden;
      }
      .gz-meter-fill {
        height: 100%;
        width: 58%;
        border-radius: 999px;
        background: linear-gradient(90deg, #a855f7, #ec4899, #facc15);
        background-size: 200% 100%;
        animation: gzBarFlow 1.4s linear infinite;
        transition: width 0.28s ease;
      }
      @keyframes gzBarFlow { to { background-position: 200% 0; } }
      .gz-stage {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 10px;
      }
      .gz-reel {
        padding: 12px 10px;
        border-radius: 13px;
        text-align: center;
        background: linear-gradient(180deg, rgba(126, 34, 206, 0.36), rgba(24, 9, 46, 0.92));
        border: 1px solid rgba(250, 204, 21, 0.38);
      }
      .gz-reel-mult {
        font-size: 20px;
        font-weight: 950;
        color: var(--gold-bright);
        animation: gzReelPop 1.6s ease-in-out infinite;
      }
      .gz-reel:nth-child(2) .gz-reel-mult { animation-delay: 0.25s; }
      .gz-reel:nth-child(3) .gz-reel-mult { animation-delay: 0.5s; }
      @keyframes gzReelPop {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.12); color: #ffffff; }
      }
      .gz-reel-lbl { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
      .gz-winners { display: flex; flex-direction: column; gap: 7px; }
      .gz-winner-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 12px;
        border-radius: 10px;
        background: rgba(250, 204, 21, 0.1);
        border: 1px solid rgba(250, 204, 21, 0.32);
        font-size: 12px;
        animation: gzSlideIn 0.35s ease;
      }
      .gz-winner-amt { color: var(--gold-bright); font-weight: 900; }
      .gz-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
      .gz-stat-num {
        font-size: 20px;
        font-weight: 800;
        margin-top: 4px;
        color: #f3e8ff;
        font-variant-numeric: tabular-nums;
      }
      .gz-tx-head {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        color: var(--text-muted);
        margin-bottom: 10px;
        font-variant-numeric: tabular-nums;
      }
      .gz-tx-list { display: flex; flex-direction: column; gap: 8px; }
      .gz-tx-row {
        display: grid;
        grid-template-columns: auto 1fr auto auto;
        gap: 10px;
        align-items: center;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--bg-card);
        border: 1px solid rgba(216, 180, 254, 0.22);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        animation: gzSlideIn 0.32s ease;
      }
      .gz-tx-row:first-child {
        border-color: rgba(250, 204, 21, 0.75);
        box-shadow: 0 0 16px rgba(250, 204, 21, 0.25);
      }
      @keyframes gzSlideIn {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .gz-badge { padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
      .gz-in { background: rgba(168, 85, 247, 0.34); color: #f5d0fe; }
      .gz-out { background: rgba(250, 204, 21, 0.25); color: #fef08a; }
      .gz-bank { color: var(--accent); font-size: 11px; margin-left: 6px; }
      .gz-feed {
        margin-top: 14px;
        padding: 10px 14px;
        border-radius: 12px;
        background: rgba(14, 5, 29, 0.92);
        border: 1px solid var(--border);
        display: flex;
        gap: 12px;
        align-items: center;
        overflow: hidden;
        white-space: nowrap;
        font-size: 12px;
      }
      .gz-feed-tag { color: var(--gold); font-weight: 900; flex-shrink: 0; }
      .gz-feed-track {
        display: inline-block;
        color: #fef08a;
        padding-left: 100%;
        animation: gzMarquee 14s linear infinite;
      }
      @keyframes gzMarquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-100%); }
      }
    `;
    document.head.appendChild(style);
  };

  const formatMoney = (n) =>
    "฿" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  const banks = ["TTB", "SCB", "KBANK", "KTB"];
  const phones = [
    "092-XXX-6663", "094-XXX-1011", "089-XXX-3101", "094-XXX-1287",
    "065-XXX-1312", "093-XXX-7779", "062-XXX-1167", "064-XXX-8444"
  ];

  const initialTx = [
    { type: "out", label: "ถอน", phone: "094-XXX-1011", bank: "SCB", amount: 100, time: "16:42:09" },
    { type: "out", label: "ถอน", phone: "065-XXX-1312", bank: "KBANK", amount: 300, time: "16:42:07" },
    { type: "in", label: "ฝาก", phone: "065-XXX-1312", bank: "KBANK", amount: 300, time: "16:42:05" },
    { type: "out", label: "ถอน", phone: "094-XXX-1011", bank: "TTB", amount: 500, time: "16:42:03" },
    { type: "in", label: "ฝาก", phone: "094-XXX-1287", bank: "TTB", amount: 1400, time: "16:42:01" },
    { type: "in", label: "ฝาก", phone: "093-XXX-7779", bank: "KTB", amount: 14500, time: "16:41:58" }
  ];

  const placeRoot = (root) => {
    const candidates = Array.from(document.querySelectorAll("button, div, span"));
    const stopEl = candidates.find((el) => {
      const txt = (el.textContent || "").trim();
      return txt === "หยุด" || txt === "1/3" || txt.startsWith("1/");
    });
    const slider = document.querySelector(
      '[class*="swiper"], [class*="carousel"], [class*="slider"], [class*="banner"]'
    );
    const anchor = stopEl
      ? stopEl.closest("section, .section, [class*='wrap'], [class*='container'], div")?.parentElement || stopEl.parentElement
      : slider
      ? slider.closest("section, .section, [class*='wrapper'], [class*='container']") || slider
      : null;

    if (anchor && anchor !== document.body && anchor.parentElement) {
      anchor.insertAdjacentElement("afterend", root);
    } else {
      document.body.prepend(root);
      root.style.marginTop = "76px";
    }
  };

  const logoSvg = `
    <svg class="gz-logo-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="gzGoldGrad" x1="6" y1="6" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fef9c3"/>
          <stop offset="45%" stop-color="#facc15"/>
          <stop offset="100%" stop-color="#d97706"/>
        </linearGradient>
        <linearGradient id="gzGemGrad" x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#f5d0fe"/>
          <stop offset="55%" stop-color="#a855f7"/>
          <stop offset="100%" stop-color="#4c1d95"/>
        </linearGradient>
      </defs>
      <polygon points="32,4 57,18 57,46 32,60 7,46 7,18" fill="url(#gzGemGrad)" stroke="url(#gzGoldGrad)" stroke-width="3.2"/>
      <path d="M16 42L21 22L32 32L43 22L48 42H16Z" fill="url(#gzGoldGrad)" stroke="#fffbeb" stroke-width="1.2"/>
      <rect x="18" y="44" width="28" height="5" rx="2.5" fill="#fef08a"/>
      <circle cx="32" cy="16" r="4" fill="#fef9c3"/>
      <circle cx="19" cy="19" r="2.6" fill="#f5d0fe"/>
      <circle cx="45" cy="19" r="2.6" fill="#f5d0fe"/>
    </svg>
  `;

  const spawnBurstParticles = (canvas, count = 85) => {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.floor(rect.width));
    canvas.height = Math.max(1, Math.floor(rect.height));

    const colors = ["#facc15", "#fef08a", "#e879f9", "#c084fc", "#ffffff"];
    const particles = Array.from({ length: count }, () => ({
      x: canvas.width * (0.2 + Math.random() * 0.6),
      y: canvas.height * (0.35 + Math.random() * 0.3),
      vx: (Math.random() - 0.5) * 14,
      vy: -4 - Math.random() * 11,
      size: 4 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.35,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    }));

    let frame = 0;
    const step = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.34;
        p.rot += p.vr;
        p.life -= 0.018;
        if (p.life > 0) {
          alive += 1;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
          ctx.restore();
        }
      }
      if (alive > 0 && frame < 120) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
    requestAnimationFrame(step);
  };

  const mount = () => {
    injectStyles();
    let root = document.getElementById(MOUNT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = MOUNT_ID;
      placeRoot(root);
    }

    let jackpot = 4744660.65;
    let txCount = 1702;
    let onlineCount = 1559;
    let meterPct = randInt(42, 78);
    let targetMeterPct = randInt(30, 98);
    let paceMode = "FAST"; // FAST | SLOW
    let phase = "RUN"; // RUN | HOLD | BURST
    let phaseTicks = 0;
    let maxRunTicks = randInt(45, 210); // สุ่มจังหวะแตกเร็ว-ช้า
    let txList = [...initialTx];
    let winners = [
      { phone: "089-XXX-3101", game: "ROMA X", amount: 88800 },
      { phone: "092-XXX-6663", game: "MAH JONG 2", amount: 124500 }
    ];

    const pickNextCycle = () => {
      paceMode = Math.random() < 0.45 ? "FAST" : "SLOW";
      maxRunTicks = paceMode === "FAST" ? randInt(32, 75) : randInt(125, 240);
      targetMeterPct = randInt(28, 99);
      phaseTicks = 0;
    };

    const render = () => {
      const nowTime = new Date().toTimeString().slice(0, 8);
      root.innerHTML = `
        <canvas class="gz-fx-canvas" id="gz-canvas"></canvas>
        <div class="gz-burst-banner" id="gz-burst-banner">
          <div class="gz-burst-title">💥 MEGA JACKPOT แตก! 💥</div>
          <div class="gz-burst-sub" id="gz-burst-sub">ยูส 089-XXX-3101 รับ ฿128,888.00</div>
        </div>
        <div class="gz-inner">
          <div class="gz-grid">
            <div class="gz-hero-col">
              <div class="gz-box">
                <div class="gz-top">
                  <div class="gz-logo-card">
                    <div class="gz-logo-ring">${logoSvg}</div>
                    <div>
                      <div class="gz-brand-main">GENZA888</div>
                      <div class="gz-brand-tag">ROYAL JACKPOT</div>
                    </div>
                  </div>
                  <div class="gz-controls">
                    <div class="gz-live"><span class="gz-dot"></span>LIVE</div>
                    <button type="button" class="gz-test-btn" id="gz-test-burst">TEST แตก</button>
                  </div>
                </div>
                <div class="gz-jp-row">
                  <span class="gz-jp-label">แจ็คพอตสะสมทุกค่าย</span>
                  <span class="gz-state-pill" id="gz-state">กำลังวิ่งลุ้น</span>
                </div>
                <div class="gz-jp-value" id="gz-jp">${formatMoney(jackpot)}</div>
                <div class="gz-meter-wrap">
                  <div class="gz-meter-head">
                    <span>🔥 พลังแจ็คพอตใกล้แตก</span>
                    <span id="gz-meter-pct">${meterPct}%</span>
                  </div>
                  <div class="gz-meter-bar">
                    <div class="gz-meter-fill" id="gz-meter-fill" style="width:${meterPct}%"></div>
                  </div>
                </div>
              </div>
              <div class="gz-box">
                <div class="gz-stage">
                  <div class="gz-reel"><div class="gz-reel-mult" id="gz-m1">x50</div><div class="gz-reel-lbl">โบนัสคูณ</div></div>
                  <div class="gz-reel"><div class="gz-reel-mult" id="gz-m2">x100</div><div class="gz-reel-lbl">ซุปเปอร์คอมโบ</div></div>
                  <div class="gz-reel"><div class="gz-reel-mult" id="gz-m3">MAX</div><div class="gz-reel-lbl">เรทแตก</div></div>
                </div>
                <div class="gz-winners" id="gz-winners" style="margin-top:12px;"></div>
              </div>
            </div>
            <div>
              <div class="gz-stats">
                <div class="gz-box">
                  <div class="gz-jp-label">รายการสำเร็จวันนี้</div>
                  <div class="gz-stat-num" id="gz-tx-count">${txCount.toLocaleString("en-US")} รายการ</div>
                </div>
                <div class="gz-box">
                  <div class="gz-jp-label">ผู้เล่นออนไลน์</div>
                  <div class="gz-stat-num" id="gz-online">${onlineCount.toLocaleString("en-US")} คน</div>
                </div>
              </div>
              <div class="gz-box">
                <div class="gz-tx-head">
                  <span>ฝาก-ถอนล่าสุด</span>
                  <span id="gz-clock">${nowTime} น.</span>
                </div>
                <div class="gz-tx-list" id="gz-tx"></div>
              </div>
            </div>
          </div>
          <div class="gz-feed">
            <span class="gz-feed-tag">⚡ LIVE FEED</span>
            <div class="gz-feed-track" id="gz-feed-text"></div>
          </div>
        </div>
      `;
      updateTxDom();
      updateWinnersDom();
      updateFeedDom();

      const btn = root.querySelector("#gz-test-burst");
      if (btn) btn.addEventListener("click", triggerBurst);
    };

    const updateTxDom = () => {
      const txEl = root.querySelector("#gz-tx");
      if (!txEl) return;
      txEl.innerHTML = txList
        .map((t) => `
          <div class="gz-tx-row">
            <span class="gz-badge ${t.type === "in" ? "gz-in" : "gz-out"}">${t.label}</span>
            <span>${t.phone}<span class="gz-bank">● ${t.bank}</span></span>
            <strong>฿${t.amount.toLocaleString("en-US")}</strong>
            <span style="color:#d8b4fe">${t.time}</span>
          </div>`)
        .join("");
    };

    const updateWinnersDom = () => {
      const el = root.querySelector("#gz-winners");
      if (!el) return;
      el.innerHTML = winners
        .slice(0, 2)
        .map((w) => `
          <div class="gz-winner-item">
            <span>🏆 <strong>${w.phone}</strong> • ${w.game}</span>
            <span class="gz-winner-amt">+฿${w.amount.toLocaleString("en-US")}</span>
          </div>`)
        .join("");
    };

    const updateFeedDom = () => {
      const feedEl = root.querySelector("#gz-feed-text");
      if (!feedEl) return;
      const feedText = txList
        .slice(0, 5)
        .map((t) => `${t.label} ${t.phone} (${t.bank}) ฿${t.amount.toLocaleString("en-US")}`)
        .join("  •  ");
      feedEl.textContent = `${feedText}  •  🏆 แตกใหญ่ ${winners[0].phone} +฿${winners[0].amount.toLocaleString("en-US")}  •  GENZA888`;
    };

    const triggerBurst = () => {
      phase = "BURST";
      const winPhone = phones[Math.floor(Math.random() * phones.length)];
      const games = ["ROMA X", "MAH JONG 2", "TREASURE AZTEC", "FORTUNE TIGER"];
      const winGame = games[Math.floor(Math.random() * games.length)];
      const winAmount = [48500, 88800, 128888, 256000][Math.floor(Math.random() * 4)];

      winners = [{ phone: winPhone, game: winGame, amount: winAmount }, ...winners.slice(0, 2)];
      jackpot = Math.max(4100000, jackpot - winAmount * 0.35);
      meterPct = randInt(18, 42);

      const banner = root.querySelector("#gz-burst-banner");
      const sub = root.querySelector("#gz-burst-sub");
      if (sub) sub.textContent = `ยูส ${winPhone} (${winGame}) รับ ฿${winAmount.toLocaleString("en-US")}.00`;
      if (banner) banner.classList.add("show");

      root.classList.remove("gz-shake");
      void root.offsetWidth;
      root.classList.add("gz-shake");

      spawnBurstParticles(root.querySelector("#gz-canvas"), 95);
      updateWinnersDom();
      updateFeedDom();

      setTimeout(() => {
        if (banner) banner.classList.remove("show");
        phase = "RUN";
        pickNextCycle();
      }, 2600);
    };

    render();

    // วงจรสุ่ม % ไป ๆ มา ๆ + จังหวะแตกช้าและเร็ว
    setInterval(() => {
      phaseTicks += 1;
      const stateEl = document.getElementById("gz-state");
      const jpEl = document.getElementById("gz-jp");
      const clockEl = document.getElementById("gz-clock");
      if (clockEl) clockEl.textContent = `${new Date().toTimeString().slice(0, 8)} น.`;

      if (phase === "RUN") {
        // เปลี่ยนเป้า % เรื่อย ๆ ให้วิ่งขึ้นลงสลับกัน
        if (phaseTicks % randInt(18, 34) === 0 || Math.abs(meterPct - targetMeterPct) <= 1) {
          targetMeterPct = randInt(24, 99);
        }

        const step = paceMode === "FAST" ? randInt(2, 6) : randInt(1, 3);
        if (meterPct < targetMeterPct) {
          meterPct = Math.min(99, meterPct + (Math.random() < 0.72 ? step : 0));
        } else if (meterPct > targetMeterPct) {
          meterPct = Math.max(15, meterPct - (Math.random() < 0.65 ? randInt(1, 4) : 0));
        }

        jackpot += paceMode === "FAST" ? (9 + Math.random() * 34) : (2.2 + Math.random() * 11);

        if (stateEl) {
          stateEl.textContent = paceMode === "FAST" ? "⚡ เร่งสปีดลุ้นแตก" : "กำลังวิ่งลุ้น";
          stateEl.classList.remove("hold");
        }

        const chanceToHold = meterPct >= 92 ? 0.09 : meterPct >= 80 ? 0.025 : 0.004;
        if (phaseTicks >= maxRunTicks || (phaseTicks >= 24 && Math.random() < chanceToHold)) {
          phase = "HOLD";
          phaseTicks = 0;
        }
      } else if (phase === "HOLD") {
        if (Math.random() > 0.65) jackpot += 0.55;
        if (Math.random() < 0.35) meterPct = Math.min(99, Math.max(75, meterPct + randInt(-3, 4)));
        if (stateEl) {
          stateEl.textContent = "⏸ หยุดลุ้นแตก!";
          stateEl.classList.add("hold");
        }
        const holdLimit = paceMode === "FAST" ? randInt(14, 24) : randInt(28, 48);
        if (phaseTicks >= holdLimit) {
          triggerBurst();
        }
      }

      if (jpEl && phase !== "BURST") jpEl.textContent = formatMoney(jackpot);

      const pctEl = document.getElementById("gz-meter-pct");
      const fillEl = document.getElementById("gz-meter-fill");
      if (pctEl) pctEl.textContent = `${meterPct}%`;
      if (fillEl) fillEl.style.width = `${meterPct}%`;
    }, 80);

    // ตัวคูณและตัวเลขสถิติขยับต่อเนื่อง
    setInterval(() => {
      const mults = ["x25", "x50", "x88", "x100", "x250", "MEGA"];
      const m1 = document.getElementById("gz-m1");
      const m2 = document.getElementById("gz-m2");
      const m3 = document.getElementById("gz-m3");
      if (m1) m1.textContent = mults[Math.floor(Math.random() * mults.length)];
      if (m2) m2.textContent = mults[Math.floor(Math.random() * mults.length)];
      if (m3) m3.textContent = Math.random() > 0.35 ? "MAX" : "x500";

      onlineCount = Math.max(1200, onlineCount + (Math.floor(Math.random() * 21) - 9));
      txCount += Math.floor(Math.random() * 3) + 1;
      const onlineEl = document.getElementById("gz-online");
      const txCountEl = document.getElementById("gz-tx-count");
      if (onlineEl) onlineEl.textContent = `${onlineCount.toLocaleString("en-US")} คน`;
      if (txCountEl) txCountEl.textContent = `${txCount.toLocaleString("en-US")} รายการ`;
    }, 1200);

    // รายการฝาก-ถอนเด้งใหม่
    setInterval(() => {
      const isDeposit = Math.random() > 0.45;
      const amount = [100, 300, 500, 1000, 1400, 2500, 3850, 14500][Math.floor(Math.random() * 8)];
      const item = {
        type: isDeposit ? "in" : "out",
        label: isDeposit ? "ฝาก" : "ถอน",
        phone: phones[Math.floor(Math.random() * phones.length)],
        bank: banks[Math.floor(Math.random() * banks.length)],
        amount,
        time: new Date().toTimeString().slice(0, 8)
      };
      txList = [item, ...txList.slice(0, 5)];
      updateTxDom();
      updateFeedDom();
    }, 2400);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
