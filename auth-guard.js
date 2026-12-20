import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
(() => {
  "use strict";
  // Hard exclusion: the login/register page is the destination, never a protected page.
  // This also protects against a stale loader injecting the guard accidentally.
  const currentPage = (location.pathname.split("/").pop() || "").toLowerCase();
  if (currentPage === "auth.html") {
    document.documentElement.classList.remove("avp-auth-pending");
    window.AVP_AUTH_GUARD_READY = Promise.resolve(null);
    return;
  }
  if (window.__AVP_GLOBAL_AUTH_GUARD__) return;
  window.__AVP_GLOBAL_AUTH_GUARD__ = true;
  const authUrl = new URL("auth.html", import.meta.url);
  const html = document.documentElement;
  let ready = false, redirecting = false;
  function goToLogin() {
    if (redirecting) return;
    redirecting = true;
    const url = new URL(authUrl.href);
    url.searchParams.set("next", location.pathname + location.search + location.hash);
    location.replace(url.href);
  }
  function showError(message) {
    html.classList.remove("avp-auth-pending");
    let box = document.getElementById("avpAuthGuardError");
    if (!box) {
      box = document.createElement("div");
      box.id = "avpAuthGuardError";
      box.setAttribute("role", "alert");
      box.style.cssText = "position:fixed;z-index:2147483647;inset:0;display:grid;place-content:center;gap:12px;padding:24px;background:#071b16;color:#f4fff8;font:14px/1.6 system-ui;text-align:center";
      box.innerHTML = '<strong>Không thể xác minh phiên đăng nhập</strong><span></span><button type="button" style="justify-self:center;padding:10px 18px;border:0;border-radius:10px;background:#20d58a;color:#062016;font-weight:700;cursor:pointer">Thử lại</button>';
      document.body.appendChild(box);
      box.querySelector("button").addEventListener("click", () => location.reload());
    }
    box.querySelector("span").textContent = message;
  }
  async function boot() {
    const cfg = window.AVP_SUPABASE_CONFIG || {};
    if (!cfg.url || !cfg.publishableKey) { showError("Cấu hình Supabase chưa sẵn sàng. Vui lòng tải lại trang."); return; }
    let client = window.avpSupabase || window.supabaseClient || null;
    if (!client?.auth) {
      client = createClient(cfg.url, cfg.publishableKey, { auth: { persistSession:true, autoRefreshToken:true, detectSessionInUrl:true } });
      window.avpSupabase = client;
    }
    let result;
    try {
      result = await Promise.race([
        client.auth.getSession(),
        new Promise((_, reject) => setTimeout(() => reject(new Error("AUTH_CHECK_TIMEOUT")), 12000))
      ]);
    } catch (error) {
      showError(error?.message === "AUTH_CHECK_TIMEOUT" ? "Máy chủ xác thực phản hồi quá lâu." : "Kết nối xác thực đang gặp sự cố.");
      return;
    }
    if (result?.error) { showError("Không thể kiểm tra phiên đăng nhập. Vui lòng thử lại."); return; }
    const session = result?.data?.session;
    if (!session?.user) { goToLogin(); return; }
    ready = true;
    html.classList.remove("avp-auth-pending");
    window.AVP_AUTH_GUARD_READY = Promise.resolve(session.user);
    window.dispatchEvent(new CustomEvent("avp:auth-guard-ready", { detail:{ user:session.user } }));
    client.auth.onAuthStateChange((event, nextSession) => {
      if (ready && (event === "SIGNED_OUT" || !nextSession?.user)) goToLogin();
    });
  }
  boot().catch(error => { console.error("[AVP Auth Guard]", error); showError("Đã xảy ra lỗi khi kiểm tra đăng nhập."); });
})();