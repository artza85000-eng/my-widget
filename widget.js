(() => {
  const MOUNT_ID = "tronbet-widget-root";

  const injectStyles = () => {
    if (document.getElementById("tb-widget-styles")) return;
    const style = document.createElement("style");
    style.id = "tb-widget-styles";
    style.textContent = `
      #${MOUNT_ID} {
        --bg-panel: #0d2328;
        --bg-card: #123138;
        --border: rgba(94, 234, 212, 0.16);
        --accent: #34d399;
        --text-main: #ecfdf5;
        --text-muted: #94a3b8;
        font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
        color: var(--text-main);
        max-width: 980px;
        margin: 16px auto;
        padding: 18px;
        border-radius: 18px;
        background: radial-gradient(circle at 15% 20%, #15434b 0%, var(--bg-panel) 65%);
        border: 1px solid var(--border);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
      }
      .tb-grid {
        display: grid;
        grid-template-columns: 1.05fr 1.35fr;
        gap: 16px;
      }
      @media (max-width: 768px) {
        .tb-grid { grid-template-columns: 1fr; }
      }
      .tb-box {
        background: rgba(9, 25, 30, 0.65);
        border: 1px solid var(--border);
        border-radius: 14px;
        padding: 18px;
      }
      .tb-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
      }
      .tb-brand { font-weight: 700; letter-spacing: 0.06em; font-size: 15px; }
      .tb-live {
        font-size: 12px;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(52, 211, 153, 0.14);
        color: var(--accent);
        border: 1px solid rgba(52, 211, 153, 0.35);
      }
      .tb-jp-label { color: var(--text-muted); font-size: 13px; margin-bottom: 6px; }
      .tb-jp-value { font-size: clamp(28px, 4vw, 42px); font-weight: 800; color: #f8fafc; }
      .tb-stats {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
        margin-bottom: 14px;
      }
      .tb-stat-num { font-size: 20px; font-weight: 700; margin-top: 4px; }
      .tb-tx-head {
        display: flex;
        justify-content: space-between;
        font-size: 13px;
        color: var(--text-muted);
        margin-bottom: 10px;
      }
      .tb-tx-list { display: flex; flex-direction: column; gap: 8px; }
      .tb-tx-row {
        display: grid;
        grid-template-columns: auto 1fr auto auto;
        gap: 10px;
        align-items: center;
        padding: 9px 12px;
        border-radius: 10px;
        background: var(--bg-card);
        border: 1px solid rgba(255, 255, 255, 0.05);
        font-size: 13px;
      }
      .tb-badge {
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 600;
      }
      .tb-in { background: rgba(52, 211, 153, 0.18); color: #6ee7b7; }
      .tb-out { background: rgba(251, 191, 36, 0.18); color: #fcd34d; }
      .tb-bank { color: var(--accent); font-size: 11px; margin-left: 6px; }
      .tb-feed {
        margin-top: 14px;
        padding: 10px 14px;
        border-radius: 12px;
        background: rgba(9, 25, 30, 0.8);
        border: 1px solid var(--border);
        display: flex;
        gap: 12px;
        align-items: center;
        overflow: hidden;
        white-space: nowrap;
        font-size: 12px;
      }
      .tb-feed-tag { color: var(--accent); font-weight: 700; flex-shrink: 0; }
      .tb-feed-text { overflow: hidden; text-overflow: ellipsis; color: #cbd5e1; }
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

  const mount = () => {
    injectStyles();
    let root = document.getElementById(MOUNT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = MOUNT_ID;
      document.body.prepend(root);
    }

    let jackpot = 4738936.38;
    let txList = [...initialTx];

    const render = () => {
      const nowTime = new Date().toTimeString().slice(0, 8);
      root.innerHTML = `
        <div class="tb-grid">
          <div class="tb-box">
            <div class="tb-top">
              <div class="tb-brand">TRONBET7</div>
              <div class="tb-live">● LIVE</div>
            </div>
            <div class="tb-jp-label">แจ็คพอตสะสมทุกค่าย</div>
            <div class="tb-jp-value" id="tb-jp">${formatMoney(jackpot)}</div>
          </div>
          <div>
            <div class="tb-stats">
              <div class="tb-box">
                <div class="tb-jp-label">รายการสำเร็จวันนี้</div>
                <div class="tb-stat-num">1,613 รายการ</div>
              </div>
              <div class="tb-box">
                <div class="tb-jp-label">ผู้เล่นออนไลน์</div>
                <div class="tb-stat-num">1,918 คน</div>
              </div>
            </div>
            <div class="tb-box">
              <div class="tb-tx-head">
                <span>ฝาก-ถอนล่าสุด</span>
                <span id="tb-clock">${nowTime} น.</span>
              </div>
              <div class="tb-tx-list" id="tb-tx"></div>
            </div>
          </div>
        </div>
        <div class="tb-feed">
          <span class="tb-feed-tag">⚡ LIVE FEED</span>
          <span class="tb-feed-text" id="tb-feed-text"></span>
        </div>
      `;

      const txEl = root.querySelector("#tb-tx");
      txEl.innerHTML = txList
        .map(
          (t) => `
          <div class="tb-tx-row">
            <span class="tb-badge ${t.type === "in" ? "tb-in" : "tb-out"}">${t.label}</span>
            <span>${t.phone}<span class="tb-bank">● ${t.bank}</span></span>
            <strong>฿${t.amount.toLocaleString("en-US")}</strong>
            <span style="color:#94a3b8">${t.time}</span>
          </div>`
        )
        .join("");

      const feedText = txList
        .slice(0, 4)
        .map((t) => `${t.label} ${t.phone} (${t.bank}) ฿${t.amount.toLocaleString("en-US")}`)
        .join(" • ");
      root.querySelector("#tb-feed-text").textContent = `${feedText} • แจ็คพอตสะสมอัปเดตเรียลไทม์`;
    };

    render();

    setInterval(() => {
      jackpot += Math.random() * 14.5;
      const jpEl = document.getElementById("tb-jp");
      if (jpEl) jpEl.textContent = formatMoney(jackpot);
      const clockEl = document.getElementById("tb-clock");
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