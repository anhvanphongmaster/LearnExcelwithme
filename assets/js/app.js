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
    ["lienhe.html", "Trợ giúp & Hỗ trợ"],
    ["workbook-library.html", "Kho Workbook"],
    ["excel-shortcut-library.html", "Thư viện phím tắt"],
    ["admin.html", "Quản trị"],
    ["auth.html", "Đăng nhập"]
  ]);

  // Home remains the existing, fully working dashboard during migration.
  router.register("/home", {
    render: () => {
      const dashboard = document.querySelector(".dashboard");
      const outlet = document.querySelector("[data-avp-app-outlet]");
      if (dashboard) { dashboard.hidden = false; dashboard.style.removeProperty("display"); }
      if (outlet) { outlet.hidden = true; outlet.innerHTML = ""; outlet.classList.remove("avp-settings-overlay-open", "avp-module-overlay"); }
      document.body.classList.remove("avp-settings-modal-open", "avp-module-modal-open", "avp-auth-modal-open");
      window.AVPGlobalSidebar?.setActivePage?.("index.html");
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
      outlet.classList.remove("avp-module-overlay");
      document.body.classList.remove("avp-module-modal-open");
      document.body.classList.remove("avp-auth-modal-open");
      window.AVPGlobalSidebar?.setActivePage?.("settings.html");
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
        <header class="avp-module-header"><div class="avp-module-heading"><span>LEARNEXCELWITHME · ỨNG DỤNG</span><h1 id="avpModuleTitle"></h1></div><button class="avp-module-close" type="button" aria-label="Đóng cửa sổ">×</button></header>
        <iframe class="avp-module-frame" title="Ứng dụng LearnExcelwithme" loading="eager"></iframe>
      </section>`;
      const frame = outlet.querySelector(".avp-module-frame");
      frame.addEventListener("load", fitModuleFrame);
      frame.src = activeModuleUrl;
      const url = new URL(activeModuleUrl);
      const fileName = url.pathname.split("/").pop().toLowerCase();
      const title = moduleTitles.get(fileName) || fileName.replace(/\.html?$/i, "").replace(/[-_]+/g, " ");
      outlet.querySelector("#avpModuleTitle").textContent = title || "Ứng dụng";
      outlet.querySelector(".avp-module-close").addEventListener("click", closeModule);
      document.body.classList.add("avp-settings-modal-open");
      document.body.classList.add("avp-module-modal-open");
      document.body.classList.toggle("avp-auth-modal-open", fileName === "auth.html");
      window.AVPGlobalSidebar?.setActivePage?.(fileName);
      document.body.dataset.avpCurrentView = "module";
      requestAnimationFrame(() => outlet.querySelector(".avp-module-close")?.focus());
    }
  });

  function fitModuleFrame(event) {
    const frame = event.currentTarget;
    let doc;
    try { doc = frame.contentDocument; } catch (_) { return; }
    if (!doc?.head || !doc.body) return;
    if (doc.querySelector(".arena-page")) doc.body.classList.add("avp-spa-arena");
    if (doc.querySelector("#progress-app")) doc.body.classList.add("avp-spa-progress");
    let style = doc.getElementById("avp-spa-module-fit");
    if (!style) {
      style = doc.createElement("style");
      style.id = "avp-spa-module-fit";
      doc.head.append(style);
    }
    style.textContent = `
      html,body{width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;margin:0!important;overflow:hidden!important}
      .topbar,.sidebar,.sidebar-backdrop,.account-topbar,.account-sidebar,.account-sidebar-backdrop,.account-menu-toggle,.legal-head,.support-top,.top-simple-nav,.top-mobile-toggle,.top-simple-links,.avp-global-sidebar,.avp-global-sidebar-backdrop,.avp-global-menu-toggle{display:none!important}
      body.avp-new-home .app-shell{position:relative!important;inset:0!important;width:100%!important;height:100%!important;min-height:0!important;display:block!important;overflow:hidden!important}
      body.avp-new-home .app-shell>.dashboard{position:relative!important;inset:auto!important;grid-column:1!important;grid-row:1!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;margin:0!important;padding:18px 24px!important;overflow:auto!important}
      body.avp-new-home.avp-spa-arena .app-shell>.dashboard{display:block!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important}
      body.avp-new-home.avp-spa-arena .app-shell>.dashboard{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;padding:0!important;overflow:hidden!important}
      body.avp-new-home.avp-spa-arena .arena-page{position:relative!important;inset:auto!important;width:100%!important;height:100%!important;min-height:0!important;max-height:100%!important;margin:0!important;padding:0!important}
      body.avp-new-home.avp-spa-arena #arenaSetup,body.avp-new-home.avp-spa-arena #arenaBoard{height:100%!important;min-height:0!important}
      body.avp-new-home.avp-spa-arena #arenaSetup{justify-content:flex-start!important}
      @media(min-width:761px){body.avp-new-home.avp-spa-arena .arena-page{grid-template-columns:minmax(0,1.35fr) minmax(280px,.65fr)!important;grid-template-rows:auto auto minmax(0,1fr)!important;gap:10px!important}}
      body.avp-new-home .arena-page{width:min(1500px,100%)!important;max-width:none!important;margin:0 auto!important;padding:8px 0 26px!important}
      body.account-hub-page .account-app{position:relative!important;inset:0!important;width:100%!important;height:100%!important;grid-template-columns:minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important}
      body.account-hub-page .account-shell{grid-column:1!important;grid-row:1!important;width:100%!important;height:100%!important;min-width:0!important;min-height:0!important;overflow:auto!important;padding:clamp(12px,2vh,24px) clamp(14px,2vw,28px)!important}
      body.avp-saved-page .saved-dashboard{padding-top:20px!important}
      body.avp-saved-page .saved-wrap{width:100%!important;max-width:none!important}
      body.avp-saved-page .saved-categories{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:none!important;grid-auto-rows:minmax(140px,auto)!important;align-content:start!important;gap:12px!important;overflow:auto!important;padding:2px 4px 8px!important}
      body.avp-saved-page .saved-category{box-sizing:border-box!important;min-height:140px!important;justify-content:space-between!important;overflow:visible!important;padding:15px!important}
      body.avp-saved-page .saved-category strong{margin-top:7px!important;line-height:1.35!important}
      body.avp-saved-page .saved-category small{line-height:1.45!important;white-space:normal!important;overflow-wrap:anywhere!important}
      body.avp-saved-page .saved-category:last-child{grid-column:1/-1!important}
      #progress-app .dashboard-heading{padding-left:0!important}
      body.avp-spa-progress .panel .panel-head h2{font-size:15px!important;line-height:1.25!important}
      body.avp-spa-progress .panel .eyebrow{font-size:9px!important;letter-spacing:1.5px!important}
      body.avp-spa-progress .panel .panel-head a,body.avp-spa-progress .panel .panel-head>span{font-size:11px!important}
      body.avp-spa-progress #chapterSummary,body.avp-spa-progress #activityCount{font-size:12px!important}
      body.avp-spa-progress .chapter-num{font-size:11px!important}
      body.avp-spa-progress .chapter-name{font-size:12px!important;line-height:1.3!important}
      body.avp-spa-progress .chapter-count{font-size:10px!important}
      body.avp-spa-progress .metric-copy b{font-size:14px!important;line-height:1.3!important}
      body.avp-spa-progress .metric-copy small{font-size:11px!important;line-height:1.35!important}
      body.avp-spa-progress .metric-row>strong{font-size:21px!important}
      body.avp-spa-progress .event b{font-size:12px!important;line-height:1.25!important}
      body.avp-spa-progress .event small{font-size:11px!important;line-height:1.25!important}
      body.avp-spa-progress .chapter-list{flex:1 1 auto!important;min-height:0!important;align-content:stretch!important;grid-template-rows:repeat(6,minmax(0,1fr))!important;row-gap:8px!important}
      body.avp-spa-progress .formula-content{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)!important;padding:4px 10px 8px!important}
      body.avp-spa-progress .formula-content .donut{width:min(100%,125px)!important}
      body.avp-spa-progress .legend{gap:3px!important}
      body.avp-spa-progress .legend-row span,body.avp-spa-progress .legend-row b{font-size:10px!important;line-height:1.15!important}
      body.avp-spa-progress .video-content{gap:8px!important;padding:4px 12px 8px!important}
      body.avp-spa-progress .metric-row{grid-template-columns:30px minmax(0,1fr) 34px!important;gap:8px!important}
      body.avp-spa-progress .metric-icon{width:28px!important;height:28px!important}
      body.avp-spa-progress .metric-copy b{font-size:13px!important}
      body.avp-spa-progress .metric-copy small{margin:3px 0 5px!important}
      body.avp-spa-progress .metric-row>strong{font-size:20px!important}
      body.avp-spa-progress .activity-panel .panel-head{padding:2px 12px 0!important}
      body.avp-spa-progress .activity-panel .panel-head h2{font-size:15px!important;line-height:1.25!important;margin-top:3px!important}
      body.avp-spa-progress .timeline{padding:0 8px 2px!important}
      body.avp-spa-progress .event{align-items:center!important;padding:0 8px!important}
      body.legal-hub{height:100%!important;min-height:0!important}
      body.legal-hub .legal-main{width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:14px 18px!important;display:grid!important;grid-template-rows:auto minmax(0,1fr) auto!important;justify-content:stretch!important;gap:12px!important;overflow:hidden!important}
      body.legal-hub .legal-workspace{height:auto!important;min-height:0!important;flex:none!important;grid-template-columns:minmax(190px,224px) minmax(0,1fr)!important;grid-template-rows:minmax(0,1fr)!important}
      body.legal-hub .legal-panel{height:100%!important;min-height:0!important}
      body.legal-hub .legal-section.active{display:grid!important;grid-template-rows:auto minmax(0,1fr) auto!important;align-content:stretch!important;gap:10px!important;overflow:hidden!important;padding:0 6px 10px 0!important}
      body.legal-hub .card-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:none!important;grid-auto-rows:minmax(90px,auto)!important;align-content:start!important;gap:9px!important;min-height:0!important;overflow:auto!important;padding:1px 3px 8px 0!important}
      body.legal-hub .info-card{box-sizing:border-box!important;min-width:0!important;padding:12px 14px!important}
      body.legal-hub .legal-note{position:relative!important;z-index:1!important;flex:none!important;margin:0!important}
      body.legal-hub .legal-footnote{position:static!important;align-self:end!important;margin:0 2px!important}
      .support-app{height:100%!important;min-height:0!important;grid-template-rows:minmax(0,1fr)!important}
      .support-main{height:100%!important;min-height:0!important;padding:18px!important;place-items:center!important}
      .support-card{width:min(1100px,100%)!important;max-height:100%!important;overflow:auto!important}
      @media(max-width:700px){body.avp-new-home .app-shell>.dashboard{padding:12px!important}body.account-hub-page .account-shell{padding:10px!important}body.avp-spa-progress .chapter-name{font-size:11px!important}body.avp-spa-progress .event b{font-size:11px!important}body.legal-hub .legal-main{padding:10px!important;grid-template-rows:auto minmax(0,1fr) auto!important}body.legal-hub .legal-workspace{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:auto minmax(0,1fr)!important}body.legal-hub .card-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-auto-rows:minmax(78px,auto)!important;gap:6px!important}body.avp-saved-page .saved-categories{grid-template-columns:minmax(0,1fr)!important;grid-template-rows:none!important;grid-auto-rows:minmax(122px,auto)!important}.support-main{padding:10px!important}}
    `;
    doc.body.classList.add("avp-spa-module-embedded");
  }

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
