(() => {
  "use strict";
  const KEY = "avp_user_preferences_v1";
  const DEFAULTS = { sidebarDim: true, reduceMotion: false };
  const read = () => { try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (_) { return { ...DEFAULTS }; } };
  const apply = p => {
    document.body.classList.toggle("avp-reduce-motion", !!p.reduceMotion);
    document.documentElement.dataset.avpSidebarDim = p.sidebarDim === false ? "off" : "on";
  };
  const markup = () => `
    <main class="settings-main avp-spa-settings">
      <header class="settings-intro"><button class="avp-settings-close" type="button" aria-label="Đóng cài đặt" title="Đóng">×</button><span class="settings-eyebrow">WORKSPACE PREFERENCES</span><h1>Cài đặt</h1><p>Quản lý giao diện và cách LearnExcelwithme hoạt động trên thiết bị của bạn.</p></header>
      <div class="settings-layout">
        <nav class="settings-nav" aria-label="Danh mục cài đặt">
          <button class="settings-nav-item is-active" type="button" data-settings-view="appearance"><span>◐</span><span><b>Giao diện</b><small>Hiển thị và chuyển động</small></span><em>›</em></button>
          <button class="settings-nav-item" type="button" data-settings-view="system"><span>⚙</span><span><b>Hệ thống</b><small>Thiết lập và khôi phục</small></span><em>›</em></button>
        </nav>
        <div class="settings-content">
          <section class="settings-view is-active" id="settings-view-appearance">
            <div class="settings-view-heading"><div><span>01 / APPEARANCE</span><h2>Giao diện & hiển thị</h2><p>Thay đổi có hiệu lực ngay, không cần tải lại trang.</p></div><span class="settings-view-icon">◈</span></div>
            <div class="settings-group"><div class="settings-group-title">Điều hướng</div><label class="settings-option"><span class="settings-option-icon">☰</span><span class="settings-option-copy"><b>Làm mờ nút Sidebar</b><small>Nút menu giảm độ nổi bật sau 5 giây không thao tác. Tự sáng lại khi tương tác.</small></span><span class="settings-switch"><input id="prefSidebarDim" type="checkbox"><i></i></span></label></div>
            <div class="settings-group"><div class="settings-group-title">Trải nghiệm</div><label class="settings-option"><span class="settings-option-icon">✧</span><span class="settings-option-copy"><b>Giảm chuyển động</b><small>Hạn chế hoạt ảnh và hiệu ứng chuyển cảnh trên toàn website.</small></span><span class="settings-switch"><input id="prefReduceMotion" type="checkbox"><i></i></span></label></div>
            <div class="settings-info"><span>ⓘ</span><p>Giữ màu thương hiệu và màu chức năng riêng của từng khu vực để tránh sai lệch giao diện giữa các thư viện và công cụ. Tùy chỉnh màu toàn website chưa được bật.</p></div>
          </section>
          <section class="settings-view" id="settings-view-system">
            <div class="settings-view-heading"><div><span>02 / SYSTEM</span><h2>Hệ thống</h2><p>Quản lý các tùy chọn cá nhân trên trình duyệt này.</p></div><span class="settings-view-icon">⚙</span></div>
            <div class="settings-group"><div class="settings-group-title">Dữ liệu cài đặt</div>
              <div class="settings-option"><span class="settings-option-icon">↺</span><span class="settings-option-copy"><b>Khôi phục cài đặt mặc định</b><small>Chỉ đặt lại tùy chỉnh giao diện. Không xóa tiến độ học tập hoặc dữ liệu tài khoản.</small></span><button class="settings-reset-button" id="resetPreferences" type="button">Khôi phục</button></div>
              <div class="settings-option"><span class="settings-option-icon">▣</span><span class="settings-option-copy"><b>Nơi lưu cài đặt</b><small>Trình duyệt hiện tại · Lưu tự động khi thay đổi</small></span><span class="settings-local-badge">LOCAL</span></div>
            </div>
            <div class="settings-info"><span>✓</span><p>Các tùy chọn hiện tại lưu trong trình duyệt, không gửi dữ liệu cá nhân lên máy chủ. Khi xóa dữ liệu website, cài đặt có thể bị đặt lại.</p></div>
          </section>
        </div>
      </div>
      <div class="settings-feedback" id="preferencesFeedback" role="status"><i></i> Tự động lưu</div>
    </main>`;
  function mount(root) {
    root.querySelector(".avp-settings-close")?.addEventListener("click", () => window.AVPRouter?.navigate("/home", { scroll: false }));
    const prefs = read(), dim = root.querySelector("#prefSidebarDim"), motion = root.querySelector("#prefReduceMotion");
    if (!dim || !motion) return;
    dim.checked = prefs.sidebarDim !== false; motion.checked = !!prefs.reduceMotion; apply(prefs);
    const save = () => {
      const next = { sidebarDim: dim.checked, reduceMotion: motion.checked };
      try { localStorage.setItem(KEY, JSON.stringify(next)); apply(next); window.dispatchEvent(new CustomEvent("avp:preferences-changed", { detail: next })); const n=root.querySelector("#preferencesFeedback"); if(n)n.innerHTML="<i></i> Đã lưu tự động"; }
      catch (_) { const n=root.querySelector("#preferencesFeedback"); if(n){n.classList.add("is-error");n.textContent="Không thể lưu cài đặt";} }
    };
    dim.addEventListener("change", save); motion.addEventListener("change", save);
    root.querySelectorAll(".settings-nav-item").forEach(btn => btn.addEventListener("click", () => {
      root.querySelectorAll(".settings-nav-item").forEach(b=>b.classList.toggle("is-active",b===btn));
      root.querySelectorAll(".settings-view").forEach(v=>v.classList.toggle("is-active",v.id==="settings-view-"+btn.dataset.settingsView));
    }));
    root.querySelector("#resetPreferences")?.addEventListener("click", () => {
      dim.checked=DEFAULTS.sidebarDim; motion.checked=DEFAULTS.reduceMotion; save();
      root.querySelector('[data-settings-view="appearance"]')?.click();
    });
  }
  window.AVPSettingsView = { render: markup, mount };
})();
