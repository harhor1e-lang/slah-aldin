(() => {
"use strict";
const p=new Intl.DateTimeFormat("en",{timeZone:"Asia/Baghdad",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
const g=k=>p.find(x=>x.type===k)?.value||"00";
const today=g("year")+"-"+g("month")+"-"+g("day");
if(today<"2026-12-10"||today>"2027-01-01")return;
document.documentElement.classList.add("christmas-season");
document.body.classList.add("christmas-season");
const layer=document.createElement("div");layer.className="christmas-atmosphere";layer.setAttribute("aria-hidden","true");
layer.innerHTML='<div class="christmas-lights"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="christmas-snow"></div><div class="santa-flight"><div class="santa-lottie"></div></div><div class="christmas-season-label"><span>✦</span> أجواء الشتاء والأعياد <span>✦</span></div>';
document.body.prepend(layer);
const snow=layer.querySelector(".christmas-snow");
for(let i=0;i<52;i++){const f=document.createElement("i");f.className="snowflake";f.textContent=i%6===0?"✦":"•";f.style.setProperty("--x",(Math.random()*100).toFixed(2)+"%");f.style.setProperty("--delay",(-Math.random()*18).toFixed(2)+"s");f.style.setProperty("--duration",(12+Math.random()*14).toFixed(2)+"s");f.style.setProperty("--size",(7+Math.random()*11).toFixed(0)+"px");snow.append(f);}
const path=new URL("./assets/christmas/santa-sleigh-mobile.json",document.baseURI).href;
const start=()=>{const host=layer.querySelector(".santa-lottie");if(!host||!window.lottie||host.dataset.started)return;host.dataset.started="1";const a=window.lottie.loadAnimation({container:host,renderer:"svg",loop:true,autoplay:true,path,rendererSettings:{preserveAspectRatio:"xMidYMid meet",progressiveLoad:true}});a.addEventListener("data_failed",()=>layer.querySelector(".santa-flight").classList.add("santa-unavailable"));};
const load=(urls,i=0)=>{if(window.lottie){start();return;}if(i>=urls.length)return;const s=document.createElement("script");s.src=urls[i];s.async=true;s.onload=()=>window.lottie?start():load(urls,i+1);s.onerror=()=>load(urls,i+1);document.head.append(s);};
load(["https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js","https://unpkg.com/lottie-web@5.12.2/build/player/lottie.min.js"]);
})();