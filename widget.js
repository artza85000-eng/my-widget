(() => {
  const MOUNT_ID = "genza888-widget-root";

  const injectStyles = () => {
    if (document.getElementById("gz-widget-styles")) return;
    const style = document.createElement("style");
    style.id = "gz-widget-styles";
    style.textContent = `
      #${MOUNT_ID} {
        --bg-panel: #140826;
        --bg-card: #241042;
        --border: rgba(216, 180, 254, 0.34);
        --accent: #c084fc;
        --gold: #facc15;
        --text-main: #faf5ff;
        --text-muted: #d8b4fe;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        color: var(--text-main);
        max-width: 980px;
        margin: 16px auto;
        padding: 18px;
        border-radius: 20px;
        background: radial-gradient(circle at 18% 15%, #581c87 0%, var(--bg-panel) 70%);
        border: 1px solid var(--border);
        box-shadow: 0 20px 55px rgba(107, 33, 168, 0.55);
        position: relative;
        overflow: hidden;
        z-index: 5;
      }
      #${MOUNT_ID}::before {
        content: "";
        position: absolute;
        inset: -40%;
        background: conic-gradient(from 0deg, transparent, rgba(250, 204, 21, 0.14), rgba(192, 132, 252, 0.22), transparent 65%);
        animation: gzAuraSpin 9s linear infinite;
        pointer-events: none;
      }
      @keyframes gzAuraSpin {
        to { transform: rotate(360deg); }
      }
      .gz-inner { position: relative; z-index: 1; }
      .gz-grid { display: grid; grid-template-columns: 1.05fr 1.35fr; gap: 16px; }
      @media (max-width: 768px) { .gz-grid { grid-template-columns: 1fr; } }
      .gz-box {
        background: rgba(16, 6, 32, 0.8);
        border: 1px solid var(--border);
        border-radius: 15px;
        padding: 18px;
        backdrop-filter: blur(6px);
      }
      .gz-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 22px;
        gap: 10px;
      }
      .gz-logo-wrap {
        display: inline-flex;
        align-items: center;
        gap: 11px;
        padding: 6px 12px 6px 6px;
        border-radius: 14px;
        background: linear-gradient(135deg, rgba(147, 51, 234, 0.35), rgba(250, 204, 21, 0.12));
        border: 1px solid rgba(250, 204, 21, 0.35);
      }
      .gz-logo-svg {
        width: 38px;
        height: 38px;
        flex-shrink: 0;
        animation: gzCrownFloat 2.2s ease-in-out infinite;
        filter: drop-shadow(0 0 12px rgba(250, 204, 21, 0.6));
      }
      @keyframes gzCrownFloat {
        0%, 100% { transform: translateY(0) scale(1); }
        50% { transform: translateY(-2.5px) scale(1.06); }
      }
      .gz-brand-wrap { position: relative; overflow: hidden; }
      .gz-brand {
        font-weight: 950;
        letter-spacing: 0.09em;
        font-size: 19px;
        background: linear-gradient(90deg, #ffffff 0%, #f5d0fe 35%, #facc15 65%, #ffffff 100%);
        background-size: 200% auto;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: gzShine 2.6s linear infinite;
      }
      @keyframes gzShine {
        to { background-position: 200% center; }
      }
      .gz-live {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 800;
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(168, 85, 247, 0.24);
        color: #fef08a;
        border: 1px solid rgba(250, 204, 21, 0.45);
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
        0%, 100% { opacity: 1; transform: scale(1.15); }
        50% { opacity: 0.35; transform: scale(0.75); }
      }
      .gz-jp-label { color: var(--text-muted); font-size: 13px; margin-bottom: 6px; }
      .gz-jp-value {
        font-size: clamp(28px, 4vw, 43px);
        font-weight: 900;
        font-variant-numeric: tabular-nums;
        color: #ffffff;
        text-shadow: 0 0 24px rgba(216, 180, 254, 0.75);
        transition: transform 0.12s ease;
      }
      .gz-jp-pulse { transform: scale(1.02); color: #fef08a; }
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
        border-color: rgba(250, 204, 21, 0.65);
        box-shadow: 0 0 14px rgba(192, 132, 252, 0.28);
      }
      @keyframes gzSlideIn {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .gz-badge { padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
      .gz-in { background: rgba(168, 85, 247, 0.32); color: #f5d0fe; }
      .gz-out { background: rgba(250, 204, 21, 0.24); color: #fef08a; }
      .gz-bank { color: var(--accent); font-size: 11px; margin-left: 6px; }
      .gz-feed {
        margin-top: 14px;
        padding: 10px 14px;
        border-radius: 12px;
        background: rgba(16, 6, 32, 0.9);
        border: 1px solid var(--border);
        display: flex;
        gap: 12px;
        align-items: center;
        overflow: hidden;
        white-space: nowrap;
        font-size: 12px;
      }
      .gz-feed-tag { color: var(--gold); font-weight: 800; flex-shrink: 0; }
      .gz-feed-track {
        display: inline-block;
        color: #f5d0fe;
        padding-left: 100%;
        animation: gzMarquee 15s linear infinite;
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

  const banks = ["TTB", "SCB", "KBANK", "KTB"];
  const phones = [
    "092-XXX-6663", "094-XXX-1011", "089-XXX-3101", "094-XXX-1287",
    "065-XXX-1312", "093-XXX-7779", "062-XXX-1167", "064-XXX-8444"
  ];

  const initialTx = [
    { type: "out", label: "ถอน", phone: "062-XXX-1167", bank: "SCB", amount: 14500, time: "15:40:51" },
    { type: "in", label: "ฝาก", phone: "064-XXX-8444", bank: "KTB", amount: 500, time: "15:39:11" },
    { type: "in", label: "ฝาก", phone: "093-XXX-2105", bank: "KBANK", amount: 300, time: "15:29:06" },
    { type: "out", label: "ถอน", phone: "063-XXX-5272", bank: "KBANK", amount: 1400, time: "15:22:09" },
    { type: "in", label: "ฝาก", phone: "092-XXX-6663", bank: "TTB", amount: 100, time: "15:22:00" },
    { type: "in", label: "ฝาก", phone: "094-XXX-1011", bank: "SCB", amount: 1000, time: "15:21:51" }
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
    <svg class="gz-logo-svg" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="gzCrownGrad" x1="4" y1="6" x2="44" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="50%" stop-color="#e879f9"/>
          <stop offset="100%" stop-color="#7e22ce"/>
        </linearGradient>
      </defs>
      <polygon points="24,3 43,14 43,34 24,45 5,34 5,14" fill="#3b0764" stroke="url(#gzCrownGrad)" stroke-width="2.6"/>
      <path d="M13 30L16 17L24 24L32 17L35 30H13Z" fill="url(#gzCrownGrad)"/>
      <circle cx="24" cy="13" r="3" fill="#fef08a"/>
      <circle cx="14" cy="15" r="2" fill="#f5d0fe"/>
      <circle cx="34" cy="15" r="2" fill="#f5d0fe"/>
    </svg>
  `;

  const mount = () => {
    injectStyles();
    let root = document.getElementById(MOUNT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = MOUNT_ID;
      placeRoot(root);
    }

    let jackpot = 4743296.59;
    let txCount = 1641;
    let onlineCount = 1588;
    let txList = [...initialTx];

    const render = () => {
      const nowTime = new Date().toTimeString().slice(0, 8);
      root.innerHTML = `
        <div class="gz-inner">
          <div class="gz-grid">
            <div class="gz-box">
              <div class="gz-top">
                <div class="gz-logo-wrap">
                  ${logoSvg}
                  <div class="gz-brand-wrap"><div class="gz-brand">GENZA888</div></div>
                </div>
                <div class="gz-live"><span class="gz-dot"></span>LIVE</div>
              </div>
              <div class="gz-jp-label">แจ็คพอตสะสมทุกค่าย</div>
              <div class="gz-jp-value" id="gz-jp">${formatMoney(jackpot)}</div>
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
      updateFeedDom();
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

    const updateFeedDom = () => {
      const feedEl = root.querySelector("#gz-feed-text");
      if (!feedEl) return;
      const feedText = txList
        .slice(0, 5)
        .map((t) => `${t.label} ${t.phone} (${t.bank}) ฿${t.amount.toLocaleString("en-US")}`)
        .join("  •  ");
      feedEl.textContent = `${feedText}  •  GENZA888 อัปเดตเรียลไทม์`;
    };

    render();

    setInterval(() => {
      jackpot += 1.45 + Math.random() * 6.85;
      const jpEl = document.getElementById("gz-jp");
      if (jpEl) {
        jpEl.textContent = formatMoney(jackpot);
        jpEl.classList.add("gz-jp-pulse");
        setTimeout(() => jpEl.classList.remove("gz-jp-pulse"), 90);
      }
      const clockEl = document.getElementById("gz-clock");
      if (clockEl) clockEl.textContent = `${new Date().toTimeString().slice(0, 8)} น.`;
    }, 85);

    setInterval(() => {
      onlineCount = Math.max(1200, onlineCount + (Math.floor(Math.random() * 19) - 8));
      txCount += Math.floor(Math.random() * 3) + 1;
      const onlineEl = document.getElementById("gz-online");
      const txCountEl = document.getElementById("gz-tx-count");
      if (onlineEl) onlineEl.textContent = `${onlineCount.toLocaleString("en-US")} คน`;
      if (txCountEl) txCountEl.textContent = `${txCount.toLocaleString("en-US")} รายการ`;
    }, 1100);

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
    }, 2200);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
