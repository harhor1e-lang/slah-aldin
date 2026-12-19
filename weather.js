(() => {
  "use strict";
  const root = document.documentElement;
  const scene = document.querySelector(".weather-scene");
  if (!scene) return;

  scene.innerHTML = '<span class="weather-label">أجواء بغداد · مباشر</span><span class="weather-temp" dir="ltr">--°</span><span class="weather-date" dir="ltr"></span><span class="weather-sky" aria-hidden="true"><i class="weather-sun"></i><i class="weather-moon"></i><i class="weather-cloud cloud-one"></i><i class="weather-cloud cloud-two"></i><i class="weather-rain"></i><i class="weather-stars"></i><i class="weather-haze"></i><i class="weather-wind"></i></span><span class="weather-condition" aria-live="polite">يتم جلب حالة الطقس…</span>';
  const dateNode = scene.querySelector(".weather-date");
  function updateBaghdadDate() {
    const date = new Intl.DateTimeFormat("en-GB", {timeZone:"Asia/Baghdad",day:"2-digit",month:"2-digit",year:"numeric"}).format(new Date());
    dateNode.textContent = date;
    dateNode.style.display = "block";
    dateNode.style.visibility = "visible";
    dateNode.setAttribute("aria-label", "تاريخ بغداد " + date);
  }
  updateBaghdadDate();
  window.setInterval(updateBaghdadDate, 60 * 1000);

  const setState = (weather, phase, label) => {
    root.dataset.weather = weather;
    root.dataset.phase = phase;
    scene.dataset.weather = weather;
    scene.dataset.phase = phase;
    scene.querySelector(".weather-condition").textContent = label;
    scene.dataset.ready = "true";
  };

  const url = "https://api.open-meteo.com/v1/forecast?latitude=33.3152&longitude=44.3661&current=temperature_2m,precipitation,rain,showers,snowfall,weather_code,cloud_cover,is_day,wind_speed_10m&timezone=Asia%2FBaghdad";
  async function refresh() {
    try {
      const response = await fetch(url, {cache:"no-store", credentials:"omit"});
      if (!response.ok) throw new Error("Weather request failed");
      const data = await response.json();
      const c = data.current || {};
      const code = Number(c.weather_code);
      const rain = Number(c.rain || 0);
      const showers = Number(c.showers || 0);
      const precipitation = Number(c.precipitation || 0);
      const snowfall = Number(c.snowfall || 0);
      const clouds = Number(c.cloud_cover || 0);
      const isDay = Number(c.is_day) === 1;
      let weather = "clear", label = "سماء صافية";
      if ([95,96,99].includes(code)) { weather = "storm"; label = "عاصفة"; }
      else if ([71,73,75,77,85,86].includes(code) && snowfall >= 0.1) { weather = "snow"; label = "تساقط ثلجي"; }
      else if ([61,63,65,66,67,80,81,82,51,53,55,56,57].includes(code) && rain + showers >= 0.2 && precipitation >= 0.2) {
        weather = code >= 61 || [80,81,82].includes(code) ? "rain" : "drizzle";
        label = weather === "rain" ? "أمطار" : "رذاذ";
      } else if ([45,48].includes(code)) { weather = "fog"; label = "ضباب"; }
      else if (clouds >= 80 || code === 3) { weather = "cloudy"; label = "غائم"; }
      else if (clouds >= 30 || [1,2].includes(code)) { weather = "partly"; label = "غائم جزئياً"; }
      const phase = isDay ? "day" : "night";
      if (!isDay) label += " · ليلاً";
      else if (weather === "clear" || weather === "partly") label += " · نهاراً";
      setState(weather, phase, label);
      const tempNode = scene.querySelector(".weather-temp");
      if (tempNode && Number.isFinite(Number(c.temperature_2m))) tempNode.textContent = Math.round(Number(c.temperature_2m)) + "°";
      scene.querySelector(".weather-label").textContent = "أجواء بغداد · مباشر";
    } catch (_) {
      // No guessed rain or stale atmospheric effect when live data is unavailable.
      setState("neutral", "neutral", "بيانات الطقس غير متاحة");
    }
  }
  refresh();
  window.setInterval(refresh, 20 * 60 * 1000);
})();