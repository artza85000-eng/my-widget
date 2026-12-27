(() => {
  const MOUNT_ID = "genza888-widget-root";

  const injectStyles = () => {
    if (document.getElementById("gz-widget-styles")) return;
    const style = document.createElement("style");
    style.id = "gz-widget-styles";
    style.textContent = `
      #${MOUNT_ID} {
        --bg-panel: #160c24;
        --bg-card: #221338;
        --border: rgba(192, 132, 252, 0.25);
        --accent: #c084fc;
        --accent-strong: #9333ea;
        --text-main: #faf5ff;
        --text-muted: #c4b5fd;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        color: var(--text-main);
        max-width: 980px;
        margin: 16px auto;
        padding: 18px;
        border-radius: 18px;
        background: radial-gradient(circle at 15% 20%, #3b1764 0%, var(--bg-panel) 65%);
        border: 1px solid var(--border);
        box-shadow: 0 20px 50px rgba(88, 28, 135, 0.45);
      }
      .gz-grid { display: grid; grid-template-columns: 1.05fr 1.35fr; gap: 16px; }
      @media (max-width: 768px) { .gz-grid { grid-template-columns: 1fr; } }
      .gz-box { background: rgba(18, 8, 32, 0.72); border: 1px solid var(--border); border-radius: 14px; padding: 18px; }
      .gz-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
      .gz-brand { font-weight: 800; letter-spacing: 0.06em; font-size: 16px; color: #e9d5ff; }
      .gz-live { font-size: 12px; padding: 4px 10px; border-radius: 999px; background: rgba(192, 132, 252, 0.16); color: var(--accent); border: 1px solid rgba(192, 132, 252, 0.4); }
      .gz-jp-label { color: var(--text-muted); font-size: 13px; margin-bottom: 6px; }
      .gz-jp-value { font-size: clamp(28px, 4vw, 42px); font-weight: 800; color: #ffffff; text-shadow: 0 0 20px rgba(192, 132, 252, 0.45); }
      .gz-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 14px; }
      .gz-stat-num { font-size: 20px; font-weight: 700; margin-top: 4px; color: #f3e8ff; }
      .gz-tx-head { display: flex; justify-content: space-between; font-size: 13px; color: var(--text-muted); margin-bottom: 10px; }
      .gz-tx-list { display: flex; flex-direction: column; gap: 8px; }
      .gz-tx-row { display: grid; grid-template-columns: auto 1fr auto auto; gap: 10px; align-items: center; padding: 9px 12px; border-radius: 10px; background: var(--bg-card); border: 1px solid rgba(192, 132, 252, 0.12); font-size: 13px; }
      .gz-badge { padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; }
      .gz-in { background: rgba(168, 85, 247, 0.25); color: #e9d5ff; }
      .gz-out { background: rgba(244, 114, 182, 0.22); color: #fbcfe8; }
      .gz-bank { color: var(--accent); font-size: 11px; margin-left: 6px; }
      .gz-feed { margin-top: 14px; padding: 10px 14px; border-radius: 12px; background: rgba(18, 8, 32, 0.85); border: 1px solid var(--border); display: flex; gap: 12px; align-items: center; overflow: hidden; white-space: nowrap; font-size: 12px; }
      .gz-feed-tag { color: var(--accent); font-weight: 700; flex-shrink: 0; }
      .gz-feed-text { overflow: hidden; text-overflow: ellipsis; color: #e9d5ff; }
    `;
    document.head.appendChild(style);
  };

  const formatMoney = (n) =>
    "฿" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const banks = ["TTB", "SCB", "KBANK"];
  const phones = ["092-XXX-6663", "094-XXX-1011", "089-XXX-3101", "094-XXX-1287", "065-XXX-1312", "093-XXX-7779"];

  const initialTx = [
    { type: "in", label: "ฝาก", phone: "092-XXX-6663", bank: "TTB", amount: 100, time: "15:22:00" },
    { type: "in", label: "ฝาก", phone: "094-XXX-1011", bank: "SCB", amount: 1000, time: "15:21:51" },
    { type: "out", label: "ถอน", phone: "089-XXX-3101", bank: "SCB", amount: 3850, time: "15:21:42" },
    { type: "in", label: "ฝาก", phone: "094-XXX-1287", bank: "KBANK", amount: 100, time: "15:21:32" },
    { type: "out", label: "ถอน", phone: "065-XXX-1312", bank: "KBANK", amount: 3650, time: "15:21:18" },
    { type: "out", label: "ถอน", phone: "093-XXX-7779", bank: "SCB", amount: 1100, time: "15:21:08" }
  ];

  const placeRoot = (root) => {
    const slider = document.querySelector(
      '[class*="swiper"], [class*="carousel"], [class*="slider"], [class*="banner"]'
    );
    const anchor = slider
      ? slider.closest('section, .section, [class*="wrapper"], [class*="container"]') || slider
      : null;

    if (anchor && anchor.parentElement) {
      anchor.insertAdjacentElement("afterend", root);
    } else {
      document.body.prepend(root);
      root.style.marginTop = "72px";
    }
  };

  const mount = () => {
    injectStyles();
    let root = document.getElementById(MOUNT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = MOUNT_ID;
      placeRoot(root);
    }

    let jackpot = 4738936.38;
    let txList = [...initialTx];

    const render = () => {
      const nowTime = new Date().toTimeString().slice(0, 8);
      root.innerHTML = `
        <div class="gz-grid">
          <div class="gz-box">
            <div class="gz-top">
              <div class="gz-brand">GENZA888</div>
              <div class="gz-live">● LIVE</div>
            </div>
            <div class="gz-jp-label">แจ็คพอตสะสมทุกค่าย</div>
            <div class="gz-jp-value" id="gz-jp">${formatMoney(jackpot)}</div>
          </div>
          <div>
            <div class="gz-stats">
              <div class="gz-box">
                <div class="gz-jp-label">รายการสำเร็จวันนี้</div>
                <div class="gz-stat-num">1,613 รายการ</div>
              </div>
              <div class="gz-box">
                <div class="gz-jp-label">ผู้เล่นออนไลน์</div>
                <div class="gz-stat-num">1,918 คน</div>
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
          <span class="gz-feed-text" id="gz-feed-text"></span>
        </div>
      `;

      const txEl = root.querySelector("#gz-tx");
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

      const feedText = txList
        .slice(0, 4)
        .map((t) => `${t.label} ${t.phone} (${t.bank}) ฿${t.amount.toLocaleString("en-US")}`)
        .join(" • ");
      root.querySelector("#gz-feed-text").textContent = `${feedText} • GENZA888 อัปเดตเรียลไทม์`;
    };

    render();

    setInterval(() => {
      jackpot += Math.random() * 14.5;
      const jpEl = document.getElementById("gz-jp");
      if (jpEl) jpEl.textContent = formatMoney(jackpot);
      const clockEl = document.getElementById("gz-clock");
      if (clockEl) clockEl.textContent = `${new Date().toTimeString().slice(0, 8)} น.`;
    }, 1500);

    setInterval(() => {
      const isDeposit = Math.random() > 0.45;
      const item = {
        type: isDeposit ? "in" : "out",
        label: isDeposit ? "ฝาก" : "ถอน",
        phone: phones[Math.floor(Math.random() * phones.length)],
        bank: banks[Math.floor(Math.random() * banks.length)],
        amount: [100, 300, 500, 1000, 1100, 2500, 3650, 3850][Math.floor(Math.random() * 8)],
        time: new Date().toTimeString().slice(0, 8)
      };
      txList = [item, ...txList.slice(0, 5)];
      render();
    }, 7000);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
