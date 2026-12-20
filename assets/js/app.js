/* Application bootstrap for the gradual SPA migration. */
(() => {
  "use strict";
  const router = window.AVPRouter;
  if (!router) {
    console.error("[AVP] Router chưa được tải.");
    return;
  }

  const settingsScript = document.createElement("script");
  settingsScript.src = "assets/js/views/settings.js?v=20261220-spa1";
  settingsScript.defer = true;
  document.head.appendChild(settingsScript);

  // Home remains the existing, fully working dashboard during migration.
  router.register("/home", {
    render: () => {
      const dashboard = document.querySelector(".dashboard");
      const outlet = document.querySelector("[data-avp-app-outlet]");
      if (dashboard) dashboard.hidden = false;
      if (outlet) { outlet.hidden = true; outlet.innerHTML = ""; }
      document.body.dataset.avpCurrentView = "home";
    }
  });

  // Settings is the first fully embedded SPA view; its markup is rendered in the shared app shell.
  router.register("/settings", {
    render: ({ outlet }) => {
      const dashboard = document.querySelector(".dashboard");
      if (dashboard) dashboard.hidden = true;
      if (!outlet) return;
      outlet.hidden = false;
      outlet.innerHTML = window.AVPSettingsView ? window.AVPSettingsView.render() :
        '<div class="avp-spa-error">Không tải được Cài đặt. Vui lòng tải lại trang.</div>';
      window.AVPSettingsView?.mount(outlet);
      document.body.dataset.avpCurrentView = "settings";
    }
  });

  // Future page modules register their routes before start().
  router.start({ outlet: "[data-avp-app-outlet]" });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-avp-route], .sidebar a[href=\"settings.html\"]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const path = link.getAttribute("data-avp-route") || (link.getAttribute("href") === "settings.html" ? "/settings" : null);
    if (!path || !router.resolve(path)) return;
    event.preventDefault();
    router.navigate(path);
  });
})();
