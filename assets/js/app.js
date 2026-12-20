/* Application bootstrap for the gradual SPA migration. */
(() => {
  "use strict";
  const router = window.AVPRouter;
  if (!router) {
    console.error("[AVP] Router chưa được tải.");
    return;
  }

  let activeModuleUrl = "";
  let returnFocus = null;
  const moduleTitles = new Map([
    ["excel-race.html", "Excel Arena"],
    ["terms-privacy.html", "Điều khoản & Quyền riêng tư"],
    ["account.html", "Hồ sơ tài khoản"],
    ["progress.html", "Tiến độ học tập"],
    ["saved-content.html", "Nội dung đã lưu"],
    ["lienhe.html", "Trợ giúp & Hỗ trợ"]
  ]);

  // Home remains the existing, fully working dashboard during migration.
  router.register("/home", {
    render: () => {
      const dashboard = document.querySelector(".dashboard");
      const outlet = document.querySelector("[data-avp-app-outlet]");
      if (dashboard) { dashboard.hidden = false; dashboard.style.removeProperty("display"); }
      if (outlet) { outlet.hidden = true; outlet.innerHTML = ""; outlet.classList.remove("avp-settings-overlay-open", "avp-module-overlay"); }
      document.body.classList.remove("avp-settings-modal-open");
      document.body.dataset.avpCurrentView = "home";
    }
  });

  // Settings is the first fully embedded SPA view; its markup is rendered in the shared app shell.
  router.register("/settings", {
    render: ({ outlet }) => {
      if (!outlet) return;
      outlet.hidden = false;
      outlet.innerHTML = window.AVPSettingsView.render();
      outlet.classList.add("avp-settings-overlay-open");
      window.AVPSettingsView.mount(outlet);
      document.body.classList.add("avp-settings-modal-open");
      document.body.dataset.avpCurrentView = "settings";
    }
  });

  // Standalone tools keep their own application code, but open in a shared modal
  // so the dashboard and its current state stay mounted underneath.
  router.register("/module", {
    render: ({ outlet }) => {
      if (!outlet || !activeModuleUrl) return;
      outlet.hidden = false;
      outlet.classList.add("avp-settings-overlay-open", "avp-module-overlay");
      outlet.innerHTML = `<section class="avp-module-dialog" role="dialog" aria-modal="true" aria-labelledby="avpModuleTitle">
        <header class="avp-module-header"><div><span>LEARNEXCELWITHME · ỨNG DỤNG</span><h1 id="avpModuleTitle"></h1></div><button class="avp-module-close" type="button" aria-label="Đóng cửa sổ">×</button></header>
        <iframe class="avp-module-frame" title="Ứng dụng LearnExcelwithme" loading="eager"></iframe>
      </section>`;
      const frame = outlet.querySelector(".avp-module-frame");
      frame.src = activeModuleUrl;
      const url = new URL(activeModuleUrl);
      const fileName = url.pathname.split("/").pop().toLowerCase();
      const title = moduleTitles.get(fileName) || fileName.replace(/\.html?$/i, "").replace(/[-_]+/g, " ");
      outlet.querySelector("#avpModuleTitle").textContent = title || "Ứng dụng";
      outlet.querySelector(".avp-module-close").addEventListener("click", closeModule);
      document.body.classList.add("avp-settings-modal-open");
      document.body.dataset.avpCurrentView = "module";
      requestAnimationFrame(() => outlet.querySelector(".avp-module-close")?.focus());
    }
  });

  function closeModule() {
    if (router.current === "/module") router.navigate("/home", { scroll: false });
    returnFocus?.focus?.();
  }

  // Future page modules register their routes before start().
  router.start({ outlet: "[data-avp-app-outlet]" });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href], a[data-avp-route]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hasAttribute("download")) return;
    const declaredPath = link.getAttribute("data-avp-route");
    if (declaredPath && router.resolve(declaredPath)) {
      event.preventDefault();
      router.navigate(declaredPath, { scroll: false });
      return;
    }

    let url;
    try { url = new URL(link.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin || !/\.html?$/i.test(url.pathname)) return;
    if (/\/index\.html?$/i.test(url.pathname)) {
      if (url.search || url.hash) return; // Existing launcher links handle their own in-page views.
      event.preventDefault();
      router.navigate("/home", { scroll: false });
      return;
    }
    event.preventDefault();
    returnFocus = link;
    activeModuleUrl = url.href;
    router.navigate("/module", { scroll: false });
  });

  document.addEventListener("click", (event) => {
    const outlet = event.target.closest(".avp-module-overlay");
    if (outlet && event.target === outlet) closeModule();
  });
  document.addEventListener("keydown", (event) => {
    const outlet = document.querySelector(".avp-module-overlay");
    if (event.key === "Escape" && outlet && !outlet.hidden) {
      event.preventDefault();
      closeModule();
    }
  });
})();
