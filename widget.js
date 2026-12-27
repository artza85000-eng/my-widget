(() => {
  const MOUNT_ID = "genza888-widget-root";

  const injectStyles = () => {
    if (document.getElementById("gz-widget-styles")) return;
    const style = document.createElement("style");
    style.id = "gz-widget-styles";
    style.textContent = `
      #${MOUNT_ID} {
        --bg-panel: #140a24;
        --bg-card: #22113b;
        --border: rgba(192, 132, 252, 0.28);
        --accent: #c084fc;
        --gold: #facc15;
        --text-main: #faf5ff;
        --text-muted: #c4b5fd;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        color: var(--text-main);
        max-width: 980px;
        margin: 16px auto;
        padding: 18px;
        border-radius: 18px;
        background: radial-gradient(circle at 18% 15%, #4c1d95 0%, var(--bg-panel) 68%);
        border: 1px solid var(--border);
        box-shadow: 0 20px 50px rgba(88, 28, 135, 0.5);
        position: relative;
        z-index: 5;
      }
      .gz-grid { display: grid; grid-template-columns: 1.05fr 1.35fr; gap: 16px; }
      @media (max-width: 768px) { .gz-grid { grid-template-columns: 1fr; } }
      .gz-box {
        background: rgba(16, 7, 30, 0.74);
        border: 1px solid var(--border);
        border-radius: 14px;
        padding: 18px;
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
        gap: 10px;
      }
      .gz-logo-svg {
        width: 34px;
        height: 34px;
        flex-shrink: 0;
        filter: drop-shadow(0 0 10px rgba(250, 204, 21, 0.35));
      }
      .gz-brand {
        font-weight: 900;
        letter-spacing: 0.08em;
        font-size: 18px;
        background: linear-gradient(90deg, #ffffff 0%, #e9d5ff 45%, #fde047 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .gz-live {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        font-weight: 700;
        padding: 4px 11px;
        border-radius: 999px;
        background: rgba(192, 132, 252, 0.16);
        color: #f3e8ff;
        border: 1px solid rgba(216, 180, 254, 0.45);
      }
      .gz-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: #4ade80;
        box-shadow: 0 0 8px #4ade80;
        animation: gzPulse 1.2s infinite;
      }
      @keyframes gzPulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.45; transform: scale(0.8); }
      }
      .gz-jp-label { color: var(--text-muted); font-size: 13px; margin-bottom: 6px; }
      .gz-jp-value {
        font-size: clamp(28px, 4vw, 42px);
        font-weight: 900;
        font-variant-numeric: tabular-nums;
        color: #ffffff;
        text-shadow: 0 0 22px rgba(192, 132, 252, 0.55);
      }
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
        border: 1px solid rgba(192, 132, 252, 0.16);
        font-size: 13px;
        font-variant-numeric: tabular-nums;
        animation: gzSlideIn 0.35s ease;
      }
      @keyframes gzSlideIn {
        from { opacity: 0; transform: translateY(-6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .gz-badge { padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 700; }
      .gz-in { background: rgba(168, 85, 247, 0.28); color: #f3e8ff; }
      .gz-out { background: rgba(250, 204, 21, 0.2); color: #fef08a; }
      .gz-bank { color: var(--accent); font-size: 11px; margin-left: 6px; }
      .gz-feed {
        margin-top: 14px;
        padding: 10px 14px;
        border-radius: 12px;
        background: rgba(16, 7, 30, 0.88);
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
        color: #f3e8ff;
        padding-left: 100%;
        animation: gzMarquee 22s linear infinite;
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
    "092-XXX-6663",
    "094-XXX-1011",
    "089-XXX-3101",
    "094-XXX-1287",
    "065-XXX-1312",
    "093-XXX-7779",
    "062-XXX-1167",
    "064-XXX-8444"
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
      ? stopEl.closest("section, .section, [class*='wrap'], [class*='container'], div")?.parentElement ||
        stopEl.parentElement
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
        <linearGradient id="gzGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#facc15"/>
          <stop offset="50%" stop-color="#c084fc"/>
          <stop offset="100%" stop-color="#7e22ce"/>
        </linearGradient>
      </defs>
      <path d="M24 4L41 13V35L24 44L7 35V13L24 4Z" fill="#2e1065" stroke="url(#gzGrad)" stroke-width="2.5"/>
      <path d="M14 28L17 17L24 23L31 17L34 28H14Z" fill="url(#gzGrad)"/>
      <circle cx="24" cy="14" r="2.3" fill="#fef08a"/>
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
        <div class="gz-grid">
          <div class="gz-box">
            <div class="gz-top">
              <div class="gz-logo-wrap">
                ${logoSvg}
                <div class="gz-brand">GENZA888</div>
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
      `;
      updateTxDom();
      updateFeedDom();
    };

    const updateTxDom = () => {
      const txEl = root.querySelector("#gz-tx");
      if (!txEl) return;
      txEl.innerHTML = txList
        .map(
          (t) => `
          <div class="gz-tx-row">
            <span class="gz-badge ${t.type === "in" ? "gz-in" : "gz-out"}">${t.label}</span>
            <span>${t.phone}<span class="gz-bank">● ${t.bank}</span></span>
            <strong>฿${t.amount.toLocaleString("en-US")}</strong>
            <span style="color:#c4b5fd">${t.time}</span>
          </div>`
        )
        .join("");
    };

    const updateFeedDom = () => {
      const feedEl = root.querySelector("#gz-feed-text");
      if (!feedEl) return;
      const feedText = txList
        .slice(0, 5)
        .map((t) => `${t.label} ${t.phone} (${t.bank}) ฿${t.amount.toLocaleString("en-US")}`)
        .join("  •  ");
      feedEl.textContent = `${feedText}  •  GENZA888 แจ็คพอตสะสมอัปเดตเรียลไทม์`;
    };

    render();

    // ตัวเลขแจ็กพอตวิ่งถี่และลื่น
    setInterval(() => {
      jackpot += 0.37 + Math.random() * 2.45;
      const jpEl = document.getElementById("gz-jp");
      if (jpEl) jpEl.textContent = formatMoney(jackpot);
      const clockEl = document.getElementById("gz-clock");
      if (clockEl) clockEl.textContent = `${new Date().toTimeString().slice(0, 8)} น.`;
    }, 180);

    // ผู้เล่นออนไลน์และยอดรายการขยับเรื่อย ๆ
    setInterval(() => {
      onlineCount = Math.max(1200, onlineCount + (Math.floor(Math.random() * 9) - 4));
      const onlineEl = document.getElementById("gz-online");
      if (onlineEl) onlineEl.textContent = `${onlineCount.toLocaleString("en-US")} คน`;
    }, 2400);

    // รายการฝาก-ถอนเด้งใหม่ต่อเนื่อง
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
      if (isDeposit) {
        txCount += 1;
        const txCountEl = document.getElementById("gz-tx-count");
        if (txCountEl) txCountEl.textContent = `${txCount.toLocaleString("en-US")} รายการ`;
      }
      updateTxDom();
      updateFeedDom();
    }, 4200);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
