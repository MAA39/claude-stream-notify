// Claude Stream Notify v1.2.0
// Claude.aiの返信生成状態をタブのfavicon+titleで可視化

(function () {
  "use strict";

  const TAG = "[Claude Stream Notify]";

  // ── 状態 ──
  let streaming = false;
  let spinnerTimer = null;
  let angle = 0;

  // ── 検知セレクタ ──
  const STOP_SELECTORS = [
    'button[aria-label="応答を停止"]',
    'button[aria-label="Stop response"]',
    'button[aria-label="Stop generating"]',
  ];

  // ── Canvas favicon ──
  const C = document.createElement("canvas");
  C.width = 32;
  C.height = 32;

  function renderFrame() {
    try {
      const g = C.getContext("2d");
      g.clearRect(0, 0, 32, 32);

      // 紫の角丸背景（roundRect不使用、互換性重視）
      g.fillStyle = "#7F77DD";
      g.fillRect(0, 0, 32, 32);

      // 回転する3ドット
      for (let i = 0; i < 3; i++) {
        const a = angle + (i * 2 * Math.PI) / 3;
        const x = 16 + Math.cos(a) * 9;
        const y = 16 + Math.sin(a) * 9;
        g.beginPath();
        g.arc(x, y, 3.5, 0, Math.PI * 2);
        g.fillStyle = "rgba(255,255,255," + (1 - i * 0.3) + ")";
        g.fill();
      }
      angle += 0.3;

      // favicon更新
      let link = document.getElementById("csn-favicon");
      if (!link) {
        link = document.createElement("link");
        link.id = "csn-favicon";
        link.rel = "icon";
        document.head.appendChild(link);
      }
      link.href = C.toDataURL("image/png");
    } catch (e) {
      console.error(TAG, "renderFrame error:", e);
    }
  }

  function startSpinner() {
    if (spinnerTimer) return;
    spinnerTimer = setInterval(renderFrame, 120);
    console.log(TAG, "spinner started");
  }

  function stopSpinner() {
    if (spinnerTimer) {
      clearInterval(spinnerTimer);
      spinnerTimer = null;
    }
    const link = document.getElementById("csn-favicon");
    if (link) link.remove();
    console.log(TAG, "spinner stopped");
  }

  // ── Title ──
  function setPrefix(p) {
    document.title = p + document.title.replace(/^[⏳✅]\s*/g, "");
  }

  // ── 検知 ──
  function hasStopButton() {
    for (const sel of STOP_SELECTORS) {
      if (document.querySelector(sel)) return true;
    }
    return false;
  }

  let debounce = null;
  function check() {
    if (debounce) return;
    debounce = setTimeout(() => {
      debounce = null;
      const now = hasStopButton();

      if (now && !streaming) {
        streaming = true;
        startSpinner();
        setPrefix("⏳ ");
        console.log(TAG, "🟠 streaming started");
      } else if (!now && streaming) {
        streaming = false;
        stopSpinner();
        setPrefix("✅ ");
        console.log(TAG, "🟢 streaming done");
        setTimeout(() => {
          if (!streaming) {
            document.title = document.title.replace(/^[⏳✅]\s*/g, "");
          }
        }, 5000);
      }
    }, 150);
  }

  // ── Observer ──
  const obs = new MutationObserver(check);
  obs.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-label"],
  });

  check();
  console.log(TAG, "✅ init OK (v1.2.0)");
})();
