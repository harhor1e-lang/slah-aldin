(() => {
"use strict";
const root=document.documentElement,scene=document.querySelector(".weather-scene");
if(!scene)return;
const layers={};
["weather-stars","weather-clouds","weather-rain","weather-snow"].forEach(n=>{const e=document.createElement("div");e.className=n;e.setAttribute("aria-hidden","true");scene.append(e);layers[n]=e});
for(let i=0;i<28;i++){const e=document.createElement("i");e.style.setProperty("--x",((i*37)%100)+"%");e.style.setProperty("--y",((i*53)%90)+"%");e.style.setProperty("--delay",(-i%9*.7)+"s");layers["weather-stars"].append(e)}
for(let i=0;i<5;i++){const e=document.createElement("i");e.className="weather-cloud";e.style.setProperty("--cloud-y",(7+i*16)+"%");e.style.setProperty("--cloud-speed",(62+i*17)+"s");e.style.setProperty("--cloud-delay",(-i*13)+"s");layers["weather-clouds"].append(e)}
for(let i=0;i<30;i++){const e=document.createElement("i");e.style.setProperty("--x",((i*29)%100)+"%");e.style.setProperty("--delay",(-i%11*.2)+"s");e.style.setProperty("--duration",(.8+i%5*.13)+"s");layers["weather-rain"].append(e)}
for(let i=0;i<15;i++){const e=document.createElement("i");e.style.setProperty("--x",((i*41)%100)+"%");e.style.setProperty("--delay",(-i%8*.8)+"s");e.style.setProperty("--duration",(8+i%5*2)+"s");layers["weather-snow"].append(e)}
const kind=c=>c===0?"clear":[1,2].includes(c)?"partly":c===3?"cloudy":[45,48].includes(c)?"fog":[51,53,55,56,57].includes(c)?"drizzle":[61,63,65,66,67,80,81,82].includes(c)?"rain":[71,73,75,77,85,86].includes(c)?"snow":[95,96,99].includes(c)?"storm":"cloudy";
function apply(data){const c=data.current||{},d=data.daily||{},code=Number(c.weather_code),rain=Math.max(0,Number(c.rain||0)),showers=Math.max(0,Number(c.showers||0)),precip=Math.max(0,Number(c.precipitation||0)),snow=Math.max(0,Number(c.snowfall||0)),cloud=Math.max(0,Number(c.cloud_cover||0)),now=String(c.time||""),rise=String((d.sunrise||[])[0]||""),set=String((d.sunset||[])[0]||"");let phase=Number(c.is_day)===1?"day":"night";
const minutes=s=>{const m=s.match(/T(\d{2}):(\d{2})/);return m?Number(m[1])*60+Number(m[2]):null};
if(now&&rise&&set){const n=minutes(now),r=minutes(rise),s=minutes(set);if(n!==null&&r!==null&&s!==null){if(Math.abs(n-r)<65)phase="dawn";else if(Math.abs(n-s)<70)phase="dusk"}}
let weather=kind(code);\n// Open-Meteo precipitation codes can describe precipitation accumulated in the preceding hour.\n// Require measurable precipitation before animating it; otherwise show the actual sky state.\nif(["rain","drizzle","storm"].includes(weather)){const rate=rain+showers;if(weather==="drizzle"?(rate<0.12||precip<0.15):(rate<0.35||precip<0.45)){weather=cloud<18?"clear":cloud<48?"partly":"cloudy";}}\nif(weather==="snow"&&snow<0.08)weather=cloud<18?"clear":cloud<48?"partly":"cloudy";\nroot.dataset.weather=weather;root.dataset.phase=phase;root.dataset.weatherReady="true";root.style.setProperty("--weather-cloud",Math.max(.08,Math.min(1,cloud/100)));root.style.setProperty("--weather-wind",Math.max(.35,Math.min(1.8,Number(c.wind_speed_10m||8)/18)));
}
const url="https://api.open-meteo.com/v1/forecast?latitude=33.3152&longitude=44.3661&current=temperature_2m,precipitation,rain,showers,snowfall,weather_code,cloud_cover,is_day,wind_speed_10m&daily=sunrise,sunset&timezone=Asia%2FBaghdad&forecast_days=1";
const load=()=>fetch(url,{cache:"no-store",credentials:"omit"}).then(r=>{if(!r.ok)throw Error("weather API");return r.json()}).then(apply).catch(()=>{root.dataset.weatherReady="fallback"});
load();setInterval(load,20*60*1000);
})();