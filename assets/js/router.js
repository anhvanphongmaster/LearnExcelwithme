/* LearnExcelwithme SPA router foundation.
 * Legacy pages remain available until each view has been migrated and verified.
 */
(() => {
  "use strict";
  if (window.AVPRouter) return;

  const routes = new Map();
  const normalize = (value) => {
    let path = String(value || "/home").replace(/^#/, "").split("?")[0];
    if (!path || path === "/") path = "/home";
    if (!path.startsWith("/")) path = "/" + path;
    return path.replace(/\/+$/, "") || "/home";
  };

  let current = normalize(location.hash || "/home");
  let outlet = null;
  let started = false;

  function resolve(path) {
    const key = normalize(path);
    return routes.get(key) || null;
  }

  function emit(name, detail = {}) {
    window.dispatchEvent(new CustomEvent("avp:route:" + name, {
      detail: { path: current, ...detail }
    }));
  }

  async function render(path, options = {}) {
    const key = normalize(path);
    const route = resolve(key);
    if (!route) return false;

    const previous = current;
    current = key;
    if (!options.fromHistory && location.hash !== "#" + key) {
      history.pushState({ avpRoute: key }, "", "#" + key);
    }

    if (typeof route.beforeEnter === "function") {
      const allowed = await route.beforeEnter({ path: key, previous });
      if (allowed === false) {
        current = previous;
        return false;
      }
    }

    if (typeof route.render === "function") {
      const result = await route.render({ path: key, previous, outlet });
      if (typeof result === "string" && outlet) outlet.innerHTML = result;
    }

    if (typeof route.afterEnter === "function") {
      await route.afterEnter({ path: key, previous, outlet });
    }

    if (options.scroll !== false) {
      const scrollRoot = document.querySelector("[data-avp-scroll-root]") || window;
      if (scrollRoot === window) window.scrollTo({ top: 0, behavior: "instant" });
      else scrollRoot.scrollTop = 0;
    }
    emit("changed", { previous });
    return true;
  }

  function register(path, config) {
    const key = normalize(path);
    if (!config || typeof config !== "object") {
      throw new TypeError("AVPRouter.register cần cấu hình route.");
    }
    routes.set(key, config);
    return () => routes.delete(key);
  }

  function navigate(path, options = {}) {
    const key = normalize(path);
    if (!resolve(key)) {
      emit("unregistered", { requested: key });
      return false;
    }
    return render(key, options);
  }

  function start(config = {}) {
    if (started) return;
    started = true;
    outlet = typeof config.outlet === "string"
      ? document.querySelector(config.outlet)
      : (config.outlet || document.querySelector("[data-avp-app-outlet]"));

    window.addEventListener("popstate", () => {
      const key = normalize(location.hash || "/home");
      if (resolve(key)) render(key, { fromHistory: true, scroll: false });
    });
    window.addEventListener("hashchange", () => {
      const key = normalize(location.hash || "/home");
      if (resolve(key) && key !== current) render(key, { fromHistory: true, scroll: false });
    });

    const initial = normalize(location.hash || "/home");
    if (resolve(initial)) render(initial, { fromHistory: true, scroll: false });
    else if (location.hash && initial !== "/home") {
      emit("legacy-route", { requested: initial });
    }
  }

  window.AVPRouter = Object.freeze({
    register, navigate, start, resolve,
    get current() { return current; },
    get routes() { return Array.from(routes.keys()); }
  });
})();
