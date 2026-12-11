(() => {
"use strict";
const zone="Asia/Baghdad";
const parts=new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
const part=k=>parts.find(x=>x.type===k)?.value||"00";
const today=part("year")+"-"+part("month")+"-"+part("day");
const start="2026-12-11",end="2027-01-01";
if(today<start||today>end)return;
document.documentElement.classList.add("santa-infinity");
document.body.classList.add("santa-infinity");
const layer=document.createElement("div");
layer.className="santa-infinity-atmosphere";
layer.setAttribute("aria-hidden","true");
layer.innerHTML='<div class="si-snow"></div><div class="si-season-label"><span>✦</span> SANTA INFINITY · شتاء لا نهائي <span>✦</span></div>';
document.body.prepend(layer);
const snow=layer.querySelector(".si-snow");
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduced){
 for(let i=0;i<58;i++){
  const f=document.createElement("i");f.className="si-flake";
  f.style.setProperty("--x",(Math.random()*100).toFixed(2)+"%");
  f.style.setProperty("--s",(3+Math.random()*6).toFixed(1)+"px");
  f.style.setProperty("--o",(0.25+Math.random()*0.5).toFixed(2));
  f.style.setProperty("--d",(13+Math.random()*17).toFixed(2)+"s");
  f.style.setProperty("--delay",(-Math.random()*28).toFixed(2)+"s");
  f.style.setProperty("--drift",(Math.random()*100-50).toFixed(0)+"px");
  snow.append(f);
 }
 for(let i=0;i<18;i++){
  const s=document.createElement("i");s.className="si-spark";
  s.style.setProperty("--x",(Math.random()*100).toFixed(2)+"%");
  s.style.setProperty("--y",(Math.random()*75).toFixed(2)+"%");
  s.style.setProperty("--delay",(-Math.random()*3).toFixed(2)+"s");
  snow.append(s);
 }
}
const scene=document.createElement("div");scene.className="si-santa-scene";
scene.innerHTML='<div class="si-scene-glow"></div><svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مشهد بابا نؤيل الشتوي"><defs><linearGradient id="siSuit" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e34a56"/><stop offset="1" stop-color="#941d35"/></linearGradient><linearGradient id="siGold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ffe8a4"/><stop offset="1" stop-color="#c18a32"/></linearGradient><radialGradient id="siMoon"><stop stop-color="#fff"/><stop offset="1" stop-color="#b9e8f8"/></radialGradient></defs><ellipse cx="212" cy="265" rx="160" ry="14" fill="#75b9d2" opacity=".18"/><circle cx="330" cy="65" r="38" fill="url(#siMoon)" opacity=".8"/><circle cx="320" cy="55" r="3" fill="#fff"/><path d="M40 215 Q115 174 180 210 T360 204" fill="none" stroke="#b8e5f4" stroke-width="7" stroke-linecap="round" opacity=".65"/><g transform="translate(34 20)"><path d="M80 111 Q22 77 41 33 Q72 57 92 81 Q104 39 146 17 Q158 63 130 97 Q178 80 203 108 Q160 143 108 133Z" fill="#a51f37"/><path d="M42 34 Q69 54 91 83 Q112 44 145 19 Q153 56 126 96 Q161 88 187 106 Q144 122 106 119 Q66 102 42 34Z" fill="#d7354c"/><path d="M42 34 Q69 54 91 83 Q112 44 145 19" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="44" cy="34" r="13" fill="#fff"/><path d="M73 129 Q103 101 145 126 L170 212 Q117 242 55 211Z" fill="url(#siSuit)"/><path d="M55 211 Q113 225 170 212 L177 228 Q116 252 48 229Z" fill="#fff"/><path d="M90 125 Q104 145 128 125 L143 213 Q115 228 80 214Z" fill="#fff"/><circle cx="110" cy="102" r="49" fill="#f5c69e"/><path d="M65 96 Q69 40 120 48 Q155 52 158 93 Q128 76 104 83 Q84 88 65 96Z" fill="#c92740"/><path d="M65 96 Q110 80 158 93" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M76 114 Q57 128 67 151 Q81 171 109 160 Q143 178 158 149 Q170 126 145 113 Q132 147 111 143 Q91 148 76 114Z" fill="#fff"/><path d="M89 105 Q98 96 106 105 M125 105 Q134 96 142 105" fill="none" stroke="#573d36" stroke-width="5" stroke-linecap="round"/><circle cx="99" cy="109" r="3" fill="#27384b"/><circle cx="133" cy="109" r="3" fill="#27384b"/><ellipse cx="116" cy="126" rx="9" ry="7" fill="#d98f78"/><path d="M102 143 Q116 151 132 141" fill="none" stroke="#a95c56" stroke-width="3" stroke-linecap="round"/><path d="M66 150 Q43 154 37 177 L23 199 Q39 213 56 202 L82 172Z" fill="url(#siSuit)"/><path d="M23 199 Q38 210 55 202 L61 213 Q42 229 18 212Z" fill="#fff"/><path d="M154 151 Q180 155 187 180 L199 200 Q184 216 167 203 L143 173Z" fill="url(#siSuit)"/><path d="M187 197 Q202 198 208 210 Q199 225 181 213 L169 203Z" fill="#fff"/><path d="M79 229 L75 249 Q95 260 111 250 L111 228 M133 228 L135 250 Q154 260 171 248 L164 225" fill="#283b55"/><path d="M69 248 Q93 255 115 247 L119 262 Q92 274 63 262Z M128 247 Q151 255 176 246 L185 261 Q153 276 126 263Z" fill="#1b2d43"/><path d="M87 173 Q116 185 145 171" fill="none" stroke="url(#siGold)" stroke-width="5" stroke-linecap="round"/><rect x="107" y="181" width="18" height="17" rx="4" fill="url(#siGold)"/></g><g transform="translate(225 140)"><path d="M0 65 Q70 46 139 66 L126 91 Q62 105 5 87Z" fill="#a51f37"/><path d="M9 64 Q70 50 132 65" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M15 91 L0 112 M124 91 L145 112" stroke="#c08d3e" stroke-width="7" stroke-linecap="round"/><path d="M0 112 Q71 127 145 112" fill="none" stroke="#c08d3e" stroke-width="5" stroke-linecap="round"/><path d="M35 45 Q65 10 93 45" fill="none" stroke="#9c2737" stroke-width="12" stroke-linecap="round"/><path d="M35 45 Q62 27 93 45" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="34" cy="35" r="12" fill="#fff"/><circle cx="94" cy="35" r="12" fill="#fff"/></g><path d="M25 265 l7 -14 7 14 14 7 -14 7 -7 14 -7 -14 -14 -7Z" fill="url(#siGold)"/><path d="M360 190 l5 -10 5 10 10 5 -10 5 -5 10 -5 -10 -10 -5Z" fill="#d9ad55"/></svg>';
const stage=document.querySelector(".map-stage");
if(stage)stage.append(scene);else document.body.append(scene);
const midnight=new Date(new Date().toLocaleString("en-US",{timeZone:zone}));
const next=new Date(midnight);next.setHours(24,0,5,0);
const wait=Math.max(1000,next-midnight);
window.setTimeout(()=>window.location.reload(),wait);
})();