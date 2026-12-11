(() => {
"use strict";
const zone="Asia/Baghdad";
const dateKey=()=>{const p=new Intl.DateTimeFormat("en-US",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());const v=Object.fromEntries(p.map(x=>[x.type,x.value]));return `${v.year}-${v.month}-${v.day}`;};
const active=()=>dateKey()>="2026-12-11"&&dateKey()<="2027-01-01";
if(!active())return;
document.documentElement.classList.add("santa-infinity");
document.body.classList.add("santa-infinity");
const layer=document.createElement("div");
layer.className="santa-infinity-atmosphere";
layer.setAttribute("aria-hidden","true");
layer.innerHTML='<div class="si-snow"></div>';
document.body.prepend(layer);
const snow=layer.querySelector(".si-snow");
const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduced){
 const count=window.matchMedia("(max-width:600px)").matches?52:82;
 for(let i=0;i<count;i++){
  const f=document.createElement("i");f.className="si-flake";
  f.style.setProperty("--x",(Math.random()*100).toFixed(2)+"%");
  f.style.setProperty("--s",(2.5+Math.random()*5).toFixed(1)+"px");
  f.style.setProperty("--o",(0.38+Math.random()*0.58).toFixed(2));
  f.style.setProperty("--d",(10+Math.random()*17).toFixed(2)+"s");
  f.style.setProperty("--delay",(-Math.random()*25).toFixed(2)+"s");
  f.style.setProperty("--drift",(Math.random()*70-35)+"px");
  snow.append(f);
 }
}
const checkSeason=()=>{if(!active()){document.documentElement.classList.remove("santa-infinity");document.body.classList.remove("santa-infinity");layer.remove();window.location.reload();}};
window.setInterval(checkSeason,60000);
})();