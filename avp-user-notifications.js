(() => {
  "use strict";
  if (window.__AVP_USER_NOTIFICATIONS_V1__) return;
  window.__AVP_USER_NOTIFICATIONS_V1__ = true;

  const PAGE = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (PAGE !== "index.html" && PAGE !== "") return;

  const VAPID_PUBLIC_KEY = "BFxmt13_QrywtqzR4quLrMHefc9LbrMuodSThZslO9Qb-b3LksiS3XzniutjGl99Ce3Vn8fqPtf7SymsFlVJp4c";
  const PROMPT_KEY = "avp_user_setup_dismissed_v1:";
  const PUSH_SYNC_KEY = "avp_user_push_sync_v1:";
  let client = null;
  let currentUser = null;
  let isAdmin = false;
  let panel = null;
  let listNode = null;
  let countNode = null;
  let setup = null;
  let setupMessage = null;
  let setupInstallButton = null;
  let setupPushButton = null;
  let setupInstallHelp = null;
  let refreshTimer = null;
  let realtimeChannel = null;
  let lastRows = [];

  const one = (selector, root = document) => root.querySelector(selector);
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  };
  const storageGet = (key) => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const storageSet = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };

  // The shared AVP core owns beforeinstallprompt and exposes AVPInstallApp.

  async function registerAppServiceWorker() {
    if (!("serviceWorker" in navigator)) return null;
    try {
      const registration = await navigator.serviceWorker.register("./sw.js", { scope: "./", updateViaCache: "none" });
      await navigator.serviceWorker.ready;
      return registration;
    } catch (error) {
      console.warn("[AVP Notifications] Service Worker registration failed", error);
      return null;
    }
  }

  function injectCss() {
    if (document.querySelector('link[data-avp-user-notify-css]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "avp-user-notifications.css?v=20261227-push-diagnostics2";
    link.dataset.avpUserNotifyCss = "1";
    document.head.appendChild(link);
  }

  async function waitClient() {
    for (let i = 0; i < 100; i++) {
      const candidate = window.avpSupabase || window.supabaseClient;
      if (candidate && candidate.auth && candidate.rpc) {
        client = candidate;
        return candidate;
      }
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    return null;
  }

  async function getSessionUser() {
    const c = await waitClient();
    if (!c) return null;
    try {
      const { data, error } = await c.auth.getSession();
      if (error) throw error;
      return data && data.session ? data.session.user : null;
    } catch (error) {
      console.warn("[AVP Notifications] Session check failed", error);
      return null;
    }
  }

  async function checkAdmin() {
    if (!client || !currentUser) return false;
    try {
      const { data, error } = await client.rpc("is_admin_user");
      if (!error && data === true) return true;
    } catch (_) {}
    return false;
  }

  function isIOS() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent || "");
  }

  function isStandalone() {
    return window.matchMedia?.("(display-mode: standalone)")?.matches === true ||
      navigator.standalone === true;
  }

  function pushSupport() {
    if (!("serviceWorker" in navigator)) return { ok: false, reason: "Trình duyệt này không hỗ trợ Service Worker." };
    if (!("PushManager" in window)) return { ok: false, reason: "Trình duyệt này chưa hỗ trợ Web Push." };
    if (!("Notification" in window)) return { ok: false, reason: "Thiết bị này không hỗ trợ thông báo." };
    if (isIOS() && !isStandalone()) return { ok: false, reason: "Trên iPhone/iPad, hãy cài LearnExcelwithme vào Màn hình chính rồi mở ứng dụng từ biểu tượng đó trước khi bật thông báo." };
    return { ok: true, reason: "" };
  }

  function deviceLabel() {
    const ua = navigator.userAgent || "";
    if (/iphone|ipad/i.test(ua)) return "iPhone/iPad";
    if (/android/i.test(ua)) return "Android";
    if (/windows/i.test(ua)) return "Windows";
    if (/macintosh|mac os/i.test(ua)) return "Mac";
    return navigator.platform || "Thiết bị";
  }

  function base64ToBytes(value) {
    const padding = "=".repeat((4 - value.length % 4) % 4);
    const base64 = (value + padding).replace(/-/g, "+").replace(/_/g, "/");
    const raw = atob(base64);
    return Uint8Array.from(Array.from(raw).map((char) => char.charCodeAt(0)));
  }

  async function getSubscription() {
    try {
      const registration = await navigator.serviceWorker.ready;
      return await registration.pushManager.getSubscription();
    } catch (_) {
      return null;
    }
  }

  function subscriptionPayload(subscription) {
    const json = subscription.toJSON();
    return {
      endpoint: json.endpoint || subscription.endpoint,
      p256dh: json.keys?.p256dh || "",
      auth: json.keys?.auth || ""
    };
  }

  async function saveSubscription(subscription) {
    const keys = subscriptionPayload(subscription);
    if (!keys.endpoint || !keys.p256dh || !keys.auth) throw new Error("PUSH_KEYS_MISSING");
    const { error } = await client.rpc("avp_chat_save_push_subscription", {
      p_endpoint: keys.endpoint,
      p_p256dh: keys.p256dh,
      p_auth: keys.auth,
      p_role: "user",
      p_thread_id: null
    });
    if (error) throw error;
    const uaResult = await client.rpc("avp_chat_set_push_user_agent", {
      p_endpoint: keys.endpoint,
      p_user_agent: navigator.userAgent || deviceLabel()
    });
    if (uaResult.error) throw uaResult.error;
    storageSet(PUSH_SYNC_KEY + currentUser.id, "1");
  }

  async function readLastPushDiagnostic() {
    if (!("indexedDB" in window)) return null;
    return new Promise((resolve) => {
      let request;
      try { request = indexedDB.open("avp-push-diagnostics", 1); }
      catch (_) { resolve(null); return; }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("events")) db.createObjectStore("events", { keyPath: "id", autoIncrement: true });
      };
      request.onerror = () => resolve(null);
      request.onsuccess = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains("events")) { db.close(); resolve(null); return; }
        try {
          const tx = db.transaction("events", "readonly");
          const get = tx.objectStore("events").getAll();
          get.onsuccess = () => {
            const rows = Array.isArray(get.result) ? get.result : [];
            rows.sort((a, b) => String(b.receivedAt || "").localeCompare(String(a.receivedAt || "")));
            resolve(rows[0] || null);
            db.close();
          };
          get.onerror = () => { db.close(); resolve(null); };
        } catch (_) { db.close(); resolve(null); }
      };
    });
  }

  async function enablePush() {
    const support = pushSupport();
    if (!support.ok) throw new Error(support.reason);
    if (Notification.permission === "denied") {
      throw new Error("Thông báo đang bị chặn. Hãy mở Cài đặt website trong trình duyệt và cho phép thông báo cho LearnExcelwithme.");
    }

    const permission = Notification.permission === "granted"
      ? "granted"
      : await Notification.requestPermission();

    if (permission !== "granted") throw new Error("Bạn chưa cấp quyền thông báo.");

    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: base64ToBytes(VAPID_PUBLIC_KEY)
      });
    }

    await saveSubscription(subscription);
    try {
      await registration.showNotification("LearnExcelwithme đã bật thông báo", {
        body: "Thiết bị này sẽ nhận tin nhắn Admin và thông báo cộng đồng.",
        icon: "icon-192.png",
        badge: "icon-192.png",
        tag: "avp-user-push-enabled",
        data: { url: "index.html?avp-open-notifications=1" }
      });
    } catch (_) {}
    return subscription;
  }

  async function disablePush() {
    const subscription = await getSubscription();
    if (subscription) {
      const { error } = await client.rpc("avp_chat_remove_push_subscription", {
        p_endpoint: subscription.endpoint
      });
      if (error) throw error;
      await subscription.unsubscribe();
    }
    storageSet(PUSH_SYNC_KEY + currentUser.id, "0");
  }

  async function syncExistingSubscription() {
    if (isAdmin || !currentUser || !("Notification" in window) || Notification.permission !== "granted") return;
    const subscription = await getSubscription();
    if (!subscription) return;
    try {
      const uaResult = await client.rpc("avp_chat_set_push_user_agent", {
        p_endpoint: subscription.endpoint,
        p_user_agent: navigator.userAgent || deviceLabel()
      });
      if (uaResult.error) throw uaResult.error;
      if (storageGet(PUSH_SYNC_KEY + currentUser.id) !== "1") {
        await saveSubscription(subscription);
      }
    } catch (error) {
      console.warn("[AVP Notifications] Subscription sync failed", error);
    }
  }

  function ensurePanel() {
    if (panel) return;
    const bell = one(".top-actions .icon-btn.notification") || one(".icon-btn.notification");
    if (!bell) return;
    bell.setAttribute("aria-haspopup", "dialog");
    bell.setAttribute("aria-expanded", "false");

    countNode = make("span", "avp-notification-count");
    countNode.hidden = true;
    bell.appendChild(countNode);

    panel = make("section", "avp-user-notification-panel");
    panel.id = "avpUserNotificationPanel";
    panel.hidden = true;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Thông báo");
    const head = make("div", "avp-user-notification-head");
    const titleWrap = make("div", "avp-user-notification-title");
    titleWrap.append(make("strong", "", "Thông báo"), make("small", "", "Tin nhắn Admin và thông báo cộng đồng"));
    const headActions = make("div", "avp-user-notification-head-actions");
    const allRead = make("button", "", "Đọc tất cả");
    allRead.type = "button";
    allRead.addEventListener("click", markAllRead);
    const close = make("button", "avp-user-notification-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Đóng thông báo");
    close.addEventListener("click", () => closePanel());
    headActions.append(allRead, close);
    head.append(titleWrap, headActions);

    listNode = make("div", "avp-user-notification-list");
    listNode.appendChild(make("p", "avp-user-notification-empty", "Đang tải thông báo…"));

    const footer = make("div", "avp-user-notification-footer");
    const status = make("span", "avp-user-push-status", "Thông báo đẩy chưa được kiểm tra");
    const manage = make("button", "avp-user-push-manage", "Cài đặt thông báo");
    manage.type = "button";
    manage.addEventListener("click", () => showSetup(true));
    footer.append(status, manage);

    panel.append(head, listNode, footer);
    document.body.appendChild(panel);
    panel._status = status;

    bell.addEventListener("click", async () => {
      if (panel.hidden) {
        openPanel();
        await loadNotifications();
      } else {
        closePanel();
      }
    });

    document.addEventListener("click", (event) => {
      if (panel.hidden) return;
      if (panel.contains(event.target) || bell.contains(event.target)) return;
      closePanel();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) closePanel();
    });
  }

  function openPanel() {
    if (!panel) return;
    panel.hidden = false;
    one(".top-actions .icon-btn.notification")?.setAttribute("aria-expanded", "true");
  }

  function closePanel() {
    if (!panel) return;
    panel.hidden = true;
    one(".top-actions .icon-btn.notification")?.setAttribute("aria-expanded", "false");
  }

  function setUnreadCount(value) {
    const count = Math.max(0, Number(value) || 0);
    if (!countNode) return;
    countNode.textContent = count > 99 ? "99+" : String(count);
    countNode.hidden = count === 0;
    const bell = one(".top-actions .icon-btn.notification") || one(".icon-btn.notification");
    if (bell) bell.setAttribute("aria-label", count ? "Thông báo, " + count + " tin chưa đọc" : "Thông báo");
  }

  function formatDate(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }).format(date);
  }

  function renderRows(rows) {
    if (!listNode) return;
    listNode.replaceChildren();
    if (!rows.length) {
      listNode.appendChild(make("p", "avp-user-notification-empty", "Bạn chưa có thông báo mới."));
      return;
    }

    rows.forEach((row) => {
      const item = make("button", "avp-user-notification-item" + (row.is_read ? "" : " is-unread"));
      item.type = "button";
      const marker = make("span", "avp-user-notification-marker", row.kind === "personal" ? "✉" : "◉");
      const copy = make("span", "avp-user-notification-copy");
      const top = make("span", "avp-user-notification-item-top");
      top.append(make("strong", "", row.title || "Thông báo"), make("time", "", formatDate(row.created_at)));
      const body = make("span", "avp-user-notification-body", row.content || "Mở để xem chi tiết.");
      const meta = make("span", "avp-user-notification-meta", row.source_type === "admin_chat" ? "Tin nhắn cá nhân từ Admin" : (row.kind === "system" ? "Thông báo cộng đồng" : "Thông báo cá nhân"));
      copy.append(top, body, meta);
      item.append(marker, copy);
      if (row.is_pinned) item.appendChild(make("span", "avp-user-notification-pinned", "Ghim"));
      item.addEventListener("click", () => openNotification(row));
      listNode.appendChild(item);
    });
  }

  async function loadNotifications() {
    if (!client || !currentUser) return;
    try {
      const [listResult, countResult] = await Promise.all([
        client.rpc("notification_center_list", { p_limit: 50 }),
        client.rpc("notification_unread_count")
      ]);
      if (listResult.error) throw listResult.error;
      if (countResult.error) throw countResult.error;
      lastRows = Array.isArray(listResult.data) ? listResult.data : [];
      renderRows(lastRows);
      setUnreadCount(countResult.data);
      updatePushStatus();
    } catch (error) {
      if (listNode) {
        listNode.replaceChildren(make("p", "avp-user-notification-empty", "Không tải được thông báo. Vui lòng thử lại."));
      }
      console.warn("[AVP Notifications] Load failed", error);
    }
  }

  async function markAllRead() {
    if (!client) return;
    const { error } = await client.rpc("notification_mark_all_read");
    if (error) {
      console.warn("[AVP Notifications] Mark-all-read failed", error);
      return;
    }
    await loadNotifications();
  }

  function showDetails(row) {
    const overlay = make("div", "avp-user-notification-detail-backdrop");
    const card = make("article", "avp-user-notification-detail");
    const close = make("button", "avp-user-notification-close", "×");
    close.type = "button";
    close.setAttribute("aria-label", "Đóng");
    close.addEventListener("click", () => overlay.remove());
    const heading = make("h3", "", row.title || "Thông báo");
    const date = make("time", "", formatDate(row.created_at));
    const content = make("p", "", row.content || "Không có nội dung chi tiết.");
    card.append(close, heading, date, content);
    overlay.appendChild(card);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
  }

  async function openNotification(row) {
    if (row.notification_key) {
      const { error } = await client.rpc("notification_mark_read", { p_key: row.notification_key });
      if (error) console.warn("[AVP Notifications] Mark-read failed", error);
    }
    await loadNotifications();
    closePanel();

    if (row.source_type === "admin_chat") {
      openAdminChat();
      return;
    }
    showDetails(row);
  }

  function openAdminChat() {
    let attempts = 0;
    const tryOpen = () => {
      if (typeof window.AVPAdminChatOpen === "function") {
        window.AVPAdminChatOpen();
        return;
      }
      if (attempts++ < 30) {
        window.setTimeout(tryOpen, 200);
        return;
      }
      window.dispatchEvent(new CustomEvent("avp:admin-chat-request-open"));
    };
    tryOpen();
  }

  function createSetup() {
    if (setup) return;
    setup = make("div", "avp-user-setup-backdrop");
    setup.id = "avpUserSetup";
    setup.hidden = true;
    setup.innerHTML = [
      '<section class="avp-user-setup-card" role="dialog" aria-modal="true" aria-labelledby="avpUserSetupTitle">',
      '  <button class="avp-user-setup-close" type="button" aria-label="Đóng">×</button>',
      '  <span class="avp-user-setup-kicker">LEARNEXCELWITHME</span>',
      '  <h2 id="avpUserSetupTitle">Thiết lập trải nghiệm học tập</h2>',
      '  <p class="avp-user-setup-intro">Cài website như một ứng dụng và bật thông báo để không bỏ lỡ tin nhắn từ Admin.</p>',
      '  <div class="avp-user-setup-section" id="avpInstallSection">',
      '    <div><strong>Cài LearnExcelwithme thành ứng dụng</strong><small id="avpInstallStatus">Truy cập nhanh từ màn hình chính.</small></div>',
      '    <button type="button" id="avpInstallAction">Cài ứng dụng</button>',
      '    <p class="avp-user-setup-help" id="avpInstallHelp" hidden></p>',
      '  </div>',
      '  <div class="avp-user-setup-section" id="avpPushSection">',
      '    <div><strong>Bật thông báo</strong><small id="avpPushStatus">Nhận tin nhắn riêng và thông báo cộng đồng.</small></div>',
      '    <button type="button" id="avpPushAction">Bật thông báo</button>',
      '  </div>',
      '  <div class="avp-user-setup-diagnostics"><strong>Chẩn đoán thiết bị</strong><small id="avpPushDiagnostics">Đang kiểm tra quyền, Service Worker và đăng ký Push…</small><button type="button" id="avpPushRefresh">Kiểm tra lại</button></div>',
      '  <p class="avp-user-setup-message" id="avpSetupMessage" role="status"></p>',
      '  <div class="avp-user-setup-actions"><button type="button" id="avpSetupLater">Để sau</button></div>',
      '</section>'
    ].join("");
    document.body.appendChild(setup);
    setupMessage = one("#avpSetupMessage", setup);
    setupInstallButton = one("#avpInstallAction", setup);
    setupPushButton = one("#avpPushAction", setup);
    setupInstallHelp = one("#avpInstallHelp", setup);

    one(".avp-user-setup-close", setup).addEventListener("click", dismissSetup);
    one("#avpSetupLater", setup).addEventListener("click", dismissSetup);
    setup.addEventListener("click", (event) => { if (event.target === setup) dismissSetup(); });
    setupInstallButton.addEventListener("click", handleInstallClick);
    setupPushButton.addEventListener("click", handlePushClick);
    one("#avpPushRefresh", setup).addEventListener("click", refreshSetupStatus);
  }

  function setSetupMessage(message, isError = false) {
    if (!setupMessage) return;
    setupMessage.textContent = message || "";
    setupMessage.classList.toggle("is-error", !!isError);
  }

  async function refreshSetupStatus() {
    if (!setup) return;
    const installed = isStandalone();
    const installSection = one("#avpInstallSection", setup);
    const installStatus = one("#avpInstallStatus", setup);
    if (installed) {
      installSection.hidden = true;
    } else {
      installSection.hidden = false;
      if (isIOS()) {
        installStatus.textContent = "Trên iPhone: dùng Safari, nhấn Chia sẻ rồi chọn Thêm vào Màn hình chính.";
        setupInstallButton.textContent = "Xem hướng dẫn";
      } else if (window.AVPInstallPromptAvailable) {
        installStatus.textContent = "Cài ứng dụng trực tiếp từ lời mời của trình duyệt.";
        setupInstallButton.textContent = "Cài ứng dụng";
      } else {
        installStatus.textContent = "Có thể cài từ menu của trình duyệt nếu tùy chọn này được hỗ trợ.";
        setupInstallButton.textContent = "Xem hướng dẫn";
      }
    }

    const pushStatus = one("#avpPushStatus", setup);
    const support = pushSupport();
    const registration = ("serviceWorker" in navigator)
      ? await navigator.serviceWorker.getRegistration("./").catch(() => null)
      : null;
    const subscription = support.ok ? await getSubscription() : null;
    const pushIsEnabled = !!subscription && Notification.permission === "granted";
    const diagnosticNode = one("#avpPushDiagnostics", setup);
    if (diagnosticNode) {
      const permission = "Notification" in window ? Notification.permission : "không hỗ trợ";
      const worker = registration?.active || registration?.waiting || registration?.installing;
      const lastPush = await readLastPushDiagnostic();
      const lines = [
        "Thiết bị: " + deviceLabel(),
        "Quyền thông báo: " + permission,
        "Service Worker: " + (worker ? worker.state : "chưa đăng ký") + (registration?.scope ? " | " + registration.scope : ""),
        "Trang đang được Service Worker điều khiển: " + (navigator.serviceWorker?.controller ? "Có" : "Không"),
        "Đăng ký Push: " + (subscription ? "Có" : "Chưa có")
      ];
      if (lastPush?.result === "shown") {
        lines.push("Push gần nhất: Service Worker đã nhận và trình duyệt chấp nhận showNotification lúc " + new Date(lastPush.receivedAt).toLocaleString("vi-VN") + ".");
      } else if (lastPush?.result === "show_failed") {
        lines.push("Push gần nhất: Service Worker nhận được nhưng không hiển thị được: " + (lastPush.error || "lỗi không xác định"));
      } else {
        lines.push("Push gần nhất: chưa ghi nhận sự kiện Push từ máy chủ trên thiết bị này.");
      }
      diagnosticNode.textContent = lines.join("\n");
    }
    setupPushButton.dataset.enabled = pushIsEnabled ? "1" : "0";
    if (pushIsEnabled) {
      pushStatus.textContent = "Thông báo đang bật trên thiết bị này.";
      setupPushButton.textContent = "Tắt thông báo trên thiết bị này";
      setupPushButton.classList.add("is-enabled");
    } else {
      pushStatus.textContent = support.ok
        ? "Nhận tin nhắn riêng từ Admin và thông báo cộng đồng."
        : support.reason;
      setupPushButton.textContent = "Bật thông báo";
      setupPushButton.classList.remove("is-enabled");
      setupPushButton.disabled = !support.ok;
    }
    if (pushIsEnabled && support.ok) setupPushButton.disabled = false;
  }

  async function handleInstallClick() {
    setSetupMessage("");
    if (isStandalone()) {
      setSetupMessage("LearnExcelwithme đã được cài trên thiết bị này.");
      await refreshSetupStatus();
      return;
    }

    if (isIOS()) {
      setupInstallHelp.hidden = false;
      setupInstallHelp.textContent = "Mở trang này bằng Safari → nhấn nút Chia sẻ → chọn Thêm vào Màn hình chính → nhấn Thêm. Sau đó mở LearnExcelwithme từ biểu tượng vừa tạo để bật Web Push.";
      return;
    }

    if (typeof window.AVPInstallApp === "function" && window.AVPInstallPromptAvailable) {
      try {
        const result = await window.AVPInstallApp();
        if (result?.outcome === "accepted") {
          setSetupMessage("Đã chấp nhận cài đặt. Mở ứng dụng LearnExcelwithme từ màn hình chính sau khi trình duyệt hoàn tất.");
        } else {
          setSetupMessage("Bạn có thể cài đặt sau trong menu của trình duyệt.");
        }
        await refreshSetupStatus();
      } catch (error) {
        setSetupMessage(error?.message || "Không mở được lời mời cài đặt.", true);
      }
      return;
    }

    setupInstallHelp.hidden = false;
    setupInstallHelp.textContent = "Chrome/Edge: mở menu trình duyệt (⋮ hoặc …) → chọn Cài đặt ứng dụng hoặc Thêm vào màn hình chính. Tên mục có thể khác nhau tùy trình duyệt.";
  }

  async function handlePushClick() {
    const wasEnabled = setupPushButton?.dataset.enabled === "1";
    setupPushButton.disabled = true;
    setSetupMessage("");
    try {
      if (wasEnabled) {
        if (!window.confirm("Tắt thông báo đẩy trên thiết bị này?")) return;
        await disablePush();
        setSetupMessage("Đã tắt thông báo đẩy trên thiết bị này.");
      } else {
        // Call enablePush without an earlier await so requestPermission retains
        // the browser's direct user-gesture activation.
        await enablePush();
        setSetupMessage("Đã bật thông báo. Thiết bị này sẽ nhận tin nhắn Admin và thông báo cộng đồng.");
      }
    } catch (error) {
      setSetupMessage(error?.message || "Không thể thay đổi cài đặt thông báo.", true);
    } finally {
      setupPushButton.disabled = false;
      await refreshSetupStatus();
      updatePushStatus();
    }
  }

  function dismissSetup() {
    if (currentUser?.id) {
      storageSet(PROMPT_KEY + currentUser.id, "1");
    } else {
      storageSet(PROMPT_KEY + "guest", "1");
    }
    setup?.remove();
    setup = null;
    setupMessage = null;
    setupInstallButton = null;
    setupPushButton = null;
    setupInstallHelp = null;
  }

  async function showSetup(force = false) {
    if (!currentUser || isAdmin) return;

    const dismissed = storageGet(PROMPT_KEY + currentUser.id) === "1" || storageGet(PROMPT_KEY + "guest") === "1";
    if (!force && dismissed) return;

    createSetup();
    setSetupMessage("");
    await refreshSetupStatus();

    const support = pushSupport();
    const subscription = support.ok ? await getSubscription() : null;
    const pushDone = !!subscription && Notification.permission === "granted";

    if (!force && pushDone) {
      setup.remove();
      setup = null;
      return;
    }
    setup.hidden = false;
  }

  async function updatePushStatus() {
    if (!panel || !panel._status || !currentUser) return;
    if (isAdmin) {
      panel._status.textContent = "Thông báo Admin được quản lý trong trang Admin";
      return;
    }
    const support = pushSupport();
    if (!support.ok) {
      panel._status.textContent = "Push chưa sẵn sàng trên thiết bị này";
      return;
    }
    const subscription = await getSubscription();
    if (subscription && Notification.permission === "granted") {
      const lastPush = await readLastPushDiagnostic();
      if (lastPush?.result === "shown") {
        panel._status.textContent = "Service Worker đã nhận Push lúc " + new Date(lastPush.receivedAt).toLocaleTimeString("vi-VN") + "; trình duyệt đã chấp nhận hiển thị.";
      } else if (lastPush?.result === "show_failed") {
        panel._status.textContent = "Đã nhận Push nhưng hiển thị lỗi: " + (lastPush.error || "không rõ nguyên nhân");
      } else {
        panel._status.textContent = "Đã đăng ký Push trên thiết bị này; chưa có xác nhận nhận Push từ máy chủ.";
      }
    } else if (Notification.permission === "denied") {
      panel._status.textContent = "Thông báo đã bị chặn trong trình duyệt";
    } else {
      panel._status.textContent = "Thiết bị này chưa hoàn tất đăng ký Push";
    }
  }

  async function maybeOpenDeepLink() {
    const params = new URLSearchParams(location.search);
    if (params.get("avp-open-chat") === "1") {
      window.setTimeout(openAdminChat, 900);
    } else if (params.get("avp-open-notifications") === "1") {
      window.setTimeout(async () => {
        ensurePanel();
        openPanel();
        await loadNotifications();
        const targetId = params.get("notification");
        if (targetId) {
          const row = lastRows.find((item) => item.source_id === targetId);
          if (row) await openNotification(row);
        }
      }, 900);
    }
    if (params.has("avp-open-chat") || params.has("avp-open-notifications")) {
      params.delete("avp-open-chat");
      params.delete("avp-open-notifications");
      params.delete("notification");
      const query = params.toString();
      history.replaceState(history.state, "", location.pathname + (query ? "?" + query : "") + location.hash);
    }
  }

  async function connectRealtime() {
    if (!client || !currentUser) return;
    if (realtimeChannel) {
      try { await client.removeChannel(realtimeChannel); } catch (_) {}
      realtimeChannel = null;
    }

    const userId = currentUser.id;
    realtimeChannel = client
      .channel("avp-user-notifications-" + userId)
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "user_notifications",
        filter: "user_id=eq." + userId
      }, () => {
        if (currentUser?.id === userId) loadNotifications();
      })
      .on("postgres_changes", {
        event: "INSERT",
        schema: "public",
        table: "system_notifications"
      }, (payload) => {
        if (currentUser?.id !== userId) return;
        const row = payload?.new || {};
        const isForAll = row.target_type === "all";
        const isForThisUser = row.target_type === "user" && row.target_user_id === userId;
        if (isForAll || isForThisUser) loadNotifications();
      })
      .subscribe((status) => {
        if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
          console.warn("[AVP Notifications] Realtime status:", status);
        }
      });
  }

  async function handleUser(user) {
    if (!user || !user.id || currentUser?.id === user.id) return;
    currentUser = user;
    ensurePanel();
    isAdmin = await checkAdmin();
    await connectRealtime();
    await loadNotifications();
    if (!isAdmin) {
      await syncExistingSubscription();
      window.setTimeout(() => showSetup(false), 500);
    }
    maybeOpenDeepLink();
    if (refreshTimer) clearInterval(refreshTimer);
    refreshTimer = window.setInterval(() => {
      if (!document.hidden && currentUser) loadNotifications();
    }, 45000);
  }

  function handleSignedOut() {
    currentUser = null;
    isAdmin = false;
    if (realtimeChannel && client) {
      client.removeChannel(realtimeChannel).catch(() => {});
      realtimeChannel = null;
    }
    closePanel();
    if (refreshTimer) clearInterval(refreshTimer);
    if (setup) {
      setup.remove();
      setup = null;
    }
    setUnreadCount(0);
  }

  async function init() {
    injectCss();
    await registerAppServiceWorker();
    await waitClient();
    ensurePanel();
    const user = await getSessionUser();
    if (user) await handleUser(user);

    if (client?.auth?.onAuthStateChange) {
      client.auth.onAuthStateChange((event, session) => {
        window.setTimeout(() => {
          if (session?.user) handleUser(session.user);
          else if (event === "SIGNED_OUT") handleSignedOut();
        }, 0);
      });
    }

    window.addEventListener("avp:auth-guard-ready", (event) => {
      if (event.detail?.user) handleUser(event.detail.user);
    });
    navigator.serviceWorker?.addEventListener("message", (event) => {
      if (event.data?.type !== "AVP_PUSH_DIAGNOSTIC") return;
      storageSet("avp_push_last_diagnostic", JSON.stringify(event.data.detail || {}));
      if (setup) refreshSetupStatus();
      updatePushStatus();
    });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && currentUser) loadNotifications();
    });
    window.addEventListener("focus", () => {
      if (currentUser) loadNotifications();
    });
    window.addEventListener("avp:install-available", () => {
      if (setup) refreshSetupStatus();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();