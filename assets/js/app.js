/* Application bootstrap for the gradual SPA migration. */
(() => {
  "use strict";
  const router = window.AVPRouter;
  if (!router) {
    console.error("[AVP] Router chưa được tải.");
    return;
  }

  // Home remains the existing, fully working dashboard during migration.
  router.register("/home", {
    render: () => {
      const dashboard = document.querySelector(".dashboard");
      const outlet = document.querySelector("[data-avp-app-outlet]");
      if (dashboard) { dashboard.hidden = false; dashboard.style.removeProperty("display"); }
      if (outlet) { outlet.hidden = true; outlet.innerHTML = ""; }
      document.body.dataset.avpCurrentView = "home";
    }
  });

  // Settings is the first fully embedded SPA view; its markup is rendered in the shared app shell.
  router.register("/settings", {
    render: ({ outlet }) => {
      const dashboard = document.querySelector(".dashboard");
      if (dashboard) { dashboard.hidden = true; dashboard.style.setProperty("display", "none", "important"); }
      if (!outlet) { console.error("[AVP] SPA outlet missing"); return; }
      if (!window.AVPSettingsView) { console.error("[AVP] Settings module missing"); outlet.hidden = false; outlet.innerHTML = "<p style=\"padding:40px;color:#fff\">Không tải được mô-đun Cài đặt. Hãy tải lại trang.</p>"; return; }
      outlet.hidden = false;
      outlet.innerHTML = window.AVPSettingsView.render();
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
