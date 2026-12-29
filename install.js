// TOP SNACK installable app: service worker + install button.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
(function () {
  if (window.matchMedia("(display-mode: standalone)").matches) return;
  let deferred = null;
  const btn = document.createElement("button");
  btn.textContent = "📱 Installer l'app TOP SNACK";
  btn.style.cssText = "display:none;position:fixed;left:12px;right:12px;bottom:12px;z-index:9998;background:#ffd400;color:#111;font-weight:bold;font-size:17px;padding:15px;border:0;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.6)";
  document.body.appendChild(btn);
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferred = e;
    btn.style.display = "block";
  });
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIOS) btn.style.display = "block";
  btn.onclick = async () => {
    if (deferred) {
      deferred.prompt();
      await deferred.userChoice;
      deferred = null;
      btn.style.display = "none";
    } else if (isIOS) {
      alert("Pour installer l'app : touchez Partager ⬆️ puis « Sur l'écran d'accueil ».");
    }
  };
})();
