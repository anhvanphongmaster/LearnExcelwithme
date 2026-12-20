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
      document.body.dataset.avpCurrentView = "home";
    }
  });

  // Future page modules register their routes before start().
  router.start({ outlet: "[data-avp-app-outlet]" });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-avp-route]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const path = link.getAttribute("data-avp-route");
    if (!path || !router.resolve(path)) return;
    event.preventDefault();
    router.navigate(path);
  });
})();
