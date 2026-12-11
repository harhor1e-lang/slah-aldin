(() => {
"use strict";
const zone="Asia/Baghdad";
const dateKey=()=>new Intl.DateTimeFormat("en-CA",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const active=()=>dateKey()>="2026-12-11"&&dateKey()<="2027-01-01";
if(!active())return;
document.documentElement.classList.add("santa-infinity");
document.body.classList.add("santa-infinity");
const layer=document.createElement("div");
layer.className="santa-infinity-atmosphere";
layer.setAttribute("aria-hidden","true");
layer.innerHTML='<div class="si-aurora"></div><div class="si-snow"></div><div class="si-lights si-lights-a"></div><div class="si-lights si-lights-b"></div><div class="si-welcome">WELCOME <b>2027</b></div><div class="si-season-label">✦ SANTA INFINITY · WINTER MAGIC ✦</div>';
document.body.prepend(layer);
const snow=layer.querySelector(".si-snow");
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduced){
 for(let i=0;i<64;i++){
  const f=document.createElement("i");f.className="si-flake";
  f.style.setProperty("--x",(Math.random()*100).toFixed(2)+"%");
  f.style.setProperty("--s",(3+Math.random()*6).toFixed(1)+"px");
  f.style.setProperty("--o",(0.25+Math.random()*0.55).toFixed(2));
  f.style.setProperty("--d",(12+Math.random()*18).toFixed(2)+"s");
  f.style.setProperty("--delay",(-Math.random()*28).toFixed(2)+"s");
  f.style.setProperty("--drift",(Math.random()*100-50)+"px");
  snow.append(f);
 }
 for(let i=0;i<24;i++){
  const s=document.createElement("i");s.className="si-spark";
  s.style.setProperty("--x",(Math.random()*100).toFixed(2)+"%");
  s.style.setProperty("--y",(Math.random()*85).toFixed(2)+"%");
  s.style.setProperty("--delay",(-Math.random()*4).toFixed(2)+"s");
  snow.append(s);
 }
}
const checkSeason=()=>{if(!active()){document.documentElement.classList.remove("santa-infinity");document.body.classList.remove("santa-infinity");layer.remove();window.location.reload();}};
window.setInterval(checkSeason,60000);
})();