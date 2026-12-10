(() => {
  "use strict";
  const BAGHDAD_TZ = "Asia/Baghdad";
  const START = "2026-12-10";
  const END = "2027-01-01";
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: BAGHDAD_TZ, year: "numeric", month: "2-digit", day: "2-digit"
  }).format(new Date());
  if (today < START || today > END) return;

  document.documentElement.classList.add("christmas-season");
  document.body.classList.add("christmas-season");

  const layer = document.createElement("div");
  layer.className = "christmas-atmosphere";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = `
    <div class="christmas-lights"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="christmas-snow"></div>
    <div class="santa-flight"><div class="santa-lottie"></div></div>
    <div class="christmas-season-label"><span>✦</span> أجواء الشتاء والأعياد <span>✦</span></div>
  `;
  document.body.prepend(layer);

  const snow = layer.querySelector(".christmas-snow");
  for (let i = 0; i < 42; i++) {
    const flake = document.createElement("i");
    flake.className = "snowflake";
    flake.textContent = i % 5 === 0 ? "✦" : "•";
    flake.style.setProperty("--x", (Math.random() * 100).toFixed(2) + "%");
    flake.style.setProperty("--delay", (-Math.random() * 18).toFixed(2) + "s");
    flake.style.setProperty("--duration", (12 + Math.random() * 14).toFixed(2) + "s");
    flake.style.setProperty("--size", (7 + Math.random() * 11).toFixed(0) + "px");
    snow.append(flake);
  }

  const mountSanta = () => {
    const host = layer.querySelector(".santa-lottie");
    if (!host || !window.lottie) return false;
    const animation = window.lottie.loadAnimation({
      container: host,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: "./assets/christmas/santa-sleigh-mobile.json",
      rendererSettings: { preserveAspectRatio: "xMidYMid meet", progressiveLoad: true }
    });
    animation.addEventListener("data_failed", () => {
      layer.querySelector(".santa-flight").classList.add("santa-unavailable");
    });
    return true;
  };
  if (window.lottie) mountSanta();
  else {
    let attempts = 0;
    const waitForPlayer = () => {
      if (mountSanta()) return;
      if (++attempts < 40) window.setTimeout(waitForPlayer, 150);
    };
    waitForPlayer();
  }
})();