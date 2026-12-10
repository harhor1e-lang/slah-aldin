(() => {
  "use strict";
  const button = document.getElementById("install-app");
  if (!button) return;
  let installPrompt = null;
  const label = button.querySelector("span:last-child");
  const showHelp = () => {
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const message = isIOS
      ? "لتثبيت التطبيق على iPhone أو iPad:\n1. افتح الموقع في Safari.\n2. اضغط زر المشاركة.\n3. اختر «إضافة إلى الشاشة الرئيسية»."
      : "لتثبيت التطبيق على جهازك:\n1. افتح الموقع بمتصفح Chrome.\n2. افتح قائمة المتصفح ⋮.\n3. اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».";
    window.alert(message);
  };
  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    button.hidden = false;
    button.setAttribute("aria-label", "تثبيت تطبيق إعدادية صلاح الدين للبنين");
  });
  button.addEventListener("click", async () => {
    if (!installPrompt) {
      showHelp();
      return;
    }
    const promptEvent = installPrompt;
    installPrompt = null;
    button.disabled = true;
    try {
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === "accepted") {
        label.textContent = "جارٍ التثبيت";
      }
    } catch (error) {
      showHelp();
    } finally {
      button.disabled = false;
    }
  });
  window.addEventListener("appinstalled", () => {
    label.textContent = "تم التثبيت";
    button.disabled = true;
    button.setAttribute("aria-label", "تم تثبيت التطبيق");
  });
  if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) {
    button.hidden = true;
  }
})();