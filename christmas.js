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
    <div class="christmas-snow" aria-hidden="true"></div>
    <div class="santa-flight" aria-hidden="true">
      <svg class="santa-scene" viewBox="0 0 620 250" role="presentation">
        <defs>
          <linearGradient id="sleighRed" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#ff7772"/><stop offset="1" stop-color="#9e1729"/></linearGradient>
          <linearGradient id="sleighGold" x1="0" x2="1"><stop stop-color="#fff0a8"/><stop offset="1" stop-color="#c18b2d"/></linearGradient>
        </defs>
        <g class="reindeer reindeer-back" fill="#98613c" stroke="#704329" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M62 112 Q86 78 123 92 L150 115 134 145 91 145 70 132Z"/><path d="M83 137 73 190 85 193 103 146 M126 139 145 184 156 181 145 129"/>
          <path d="M78 95 63 61 72 54 88 86 M92 91 99 55 108 55 104 99" fill="none"/><path d="M65 63 51 49 M99 57 91 42" fill="none"/><circle cx="67" cy="108" r="6" fill="#f5d6b7" stroke="none"/>
        </g>
        <g class="reindeer reindeer-front" fill="#b77b4a" stroke="#704329" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M190 105 Q216 73 253 88 L280 112 264 144 220 145 198 130Z"/><path d="M210 137 200 191 212 194 230 146 M254 139 274 184 285 181 272 129"/>
          <path d="M205 91 190 54 199 48 216 83 M224 88 236 48 245 49 237 97" fill="none"/><path d="M194 55 180 42 M237 50 231 35" fill="none"/><circle cx="196" cy="106" r="7" fill="#ef5b55" stroke="none"/>
        </g>
        <path d="M275 115 Q321 94 352 112" fill="none" stroke="#b98a38" stroke-width="4" stroke-dasharray="7 8"/>
        <g class="sleigh">
          <path d="M340 125 Q396 151 474 127 L507 109 Q491 158 440 168 L372 163 Q344 157 340 125Z" fill="url(#sleighRed)" stroke="#8b1826" stroke-width="5"/>
          <path d="M350 163 Q409 194 486 161 Q468 204 394 198 Q351 192 334 169" fill="none" stroke="url(#sleighGold)" stroke-width="9" stroke-linecap="round"/>
          <path d="M383 119 Q374 82 408 68 Q439 58 455 90 L447 125Z" fill="#e4b27b"/>
          <path d="M379 91 Q392 48 435 60 L457 88 430 94 408 81 393 105Z" fill="#b91f31"/>
          <path d="M421 62 Q430 31 452 40 Q466 50 449 72Z" fill="#fff4e8"/><circle cx="453" cy="39" r="8" fill="#d7ad46"/>
          <path d="M393 100 Q409 91 423 104 L436 127 414 139 391 124Z" fill="#fff7ed"/>
          <path d="M410 99 Q420 91 432 99" fill="none" stroke="#75452f" stroke-width="4" stroke-linecap="round"/>
          <path d="M421 108 Q428 114 434 108" fill="none" stroke="#75452f" stroke-width="3" stroke-linecap="round"/>
          <path d="M396 126 Q414 140 442 127 L450 145 Q418 160 390 140Z" fill="#fff7ed"/>
          <path d="M394 119 429 119" stroke="#f0cf78" stroke-width="7" stroke-linecap="round"/>
          <path d="M478 119 496 94 508 100 495 127" fill="none" stroke="#d6a84c" stroke-width="6"/>
        </g>
        <g fill="#f5d77e"><circle cx="304" cy="87" r="4"/><circle cx="322" cy="69" r="3"/><circle cx="530" cy="78" r="4"/><circle cx="554" cy="104" r="3"/><circle cx="35" cy="77" r="4"/></g>
      </svg>
    </div>
    <div class="christmas-season-label"><span>✦</span> أجواء الشتاء والأعياد <span>✦</span></div>
  `;
  document.body.prepend(layer);

  const snow = layer.querySelector(".christmas-snow");
  for (let i = 0; i < 34; i++) {
    const flake = document.createElement("i");
    flake.className = "snowflake";
    flake.textContent = i % 4 === 0 ? "✦" : "•";
    flake.style.setProperty("--x", (Math.random() * 100).toFixed(2) + "%");
    flake.style.setProperty("--delay", (-Math.random() * 18).toFixed(2) + "s");
    flake.style.setProperty("--duration", (12 + Math.random() * 14).toFixed(2) + "s");
    flake.style.setProperty("--size", (7 + Math.random() * 11).toFixed(0) + "px");
    snow.append(flake);
  }
})();
