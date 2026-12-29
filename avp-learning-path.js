/* AVP Personalized Learning Path — keeps all 12 chapters visible while prioritizing what fits the learner */
(() => {
  "use strict";
  if (window.__AVP_LEARNING_PATH_V1__) return;
  window.__AVP_LEARNING_PATH_V1__ = true;

  const STORAGE_PREFIX = "avp_learning_path_v1:";
  const DISMISS_PREFIX = "avp_learning_path_skipped_v1:";
  const CHAPTER_META = {
    "01": { title: "Bắt đầu đúng với Excel", role: "Nền tảng" },
    "02": { title: "Thao tác & điều hướng nhanh", role: "Nền tảng" },
    "03": { title: "Công thức & tham chiếu", role: "Công thức" },
    "04": { title: "Hàm cơ bản & điều kiện", role: "Công thức" },
    "05": { title: "Định dạng & công cụ Ribbon", role: "Trình bày" },
    "06": { title: "Bảng dữ liệu (Excel Table)", role: "Dữ liệu" },
    "07": { title: "PivotTable để tổng hợp", role: "Phân tích" },
    "08": { title: "Biểu đồ & trực quan hóa", role: "Báo cáo" },
    "09": { title: "Power Query: tự động hóa", role: "Tự động hóa" },
    "10": { title: "Phân tích dữ liệu thực tế", role: "Phân tích" },
    "11": { title: "Macro & VBA cơ bản", role: "Tự động hóa" },
    "12": { title: "Dự án báo cáo hoàn chỉnh", role: "Ứng dụng" }
  };

  const QUESTIONS = [
    {
      id: "level",
      title: "Hiện tại bạn đang ở mức nào với Excel?",
      subtitle: "Chọn đúng cảm giác của bạn để hệ thống không xếp bài quá khó hoặc quá chán.",
      options: [
        { value: "beginner", icon: "🌱", title: "Mới tinh, gần như chưa biết gì", desc: "Cần làm quen từ giao diện, ô/dòng/cột và thao tác căn bản." },
        { value: "basic", icon: "📘", title: "Biết nhập liệu & SUM, AVERAGE", desc: "Đã dùng Excel nhưng hay vướng lỗi công thức và định dạng." },
        { value: "intermediate", icon: "📊", title: "Quen IF, tra cứu & PivotTable", desc: "Muốn xử lý dữ liệu bài bản, làm báo cáo nhanh và đẹp hơn." },
        { value: "advanced", icon: "⚡", title: "Muốn tự động hóa quy trình lặp lại", desc: "Quan tâm Power Query, phân tích sâu và Macro/VBA." }
      ]
    },
    {
      id: "goal",
      title: "Mục tiêu lớn nhất của bạn khi học là gì?",
      subtitle: "Tất cả 12 chương vẫn mở đầy đủ — hệ thống chỉ đánh dấu thứ tự ưu tiên phù hợp.",
      options: [
        { value: "foundation", icon: "🎯", title: "Đi làm văn phòng vững nền tảng", desc: "Nắm chắc thao tác, công thức và trình bày file chuẩn." },
        { value: "data", icon: "🧹", title: "Quản lý & làm sạch bảng dữ liệu", desc: "Xử lý Table, lọc/sắp xếp nhanh và tránh sai dữ liệu." },
        { value: "report", icon: "📈", title: "Làm báo cáo & biểu đồ thuyết phục", desc: "Tổng hợp bằng PivotTable, vẽ biểu đồ và phân tích KPI." },
        { value: "auto", icon: "🤖", title: "Tự động hóa tiết kiệm thời gian", desc: "Dùng Power Query & Macro để không phải làm tay mỗi tuần." }
      ]
    },
    {
      id: "time",
      title: "Mỗi ngày bạn có thể học khoảng bao lâu?",
      subtitle: "Dùng để ước tính nhịp độ hoàn thành 3 chương ưu tiên đầu tiên.",
      options: [
        { value: "10", icon: "⏱️", title: "Khoảng 10 phút / ngày", desc: "Nhịp nhẹ nhàng, mỗi ngày 1 bài ngắn." },
        { value: "25", icon: "🔥", title: "20–30 phút / ngày", desc: "Nhịp chuẩn: đọc hiểu + thực hành nhanh." },
        { value: "45", icon: "🚀", title: "45 phút trở lên / ngày", desc: "Tăng tốc, đi nhanh qua các dự án thực tế." }
      ]
    },
    {
      id: "role",
      title: "Bạn dùng Excel cho mảng nào nhiều nhất?",
      subtitle: "Giúp tinh chỉnh lời khuyên áp dụng sát công việc thực tế.",
      options: [
        { value: "office", icon: "🗂️", title: "Hành chính – Nhân sự – Tổng hợp", desc: "Danh sách, chấm công, báo cáo tuần/tháng." },
        { value: "finance", icon: "💰", title: "Kế toán – Tài chính – Công nợ", desc: "Số liệu chính xác, đối chiếu và tổng hợp kỳ." },
        { value: "sales", icon: "📣", title: "Kinh doanh – Marketing", desc: "Doanh số, KPI, biểu đồ theo dõi mục tiêu." },
        { value: "ops", icon: "🏭", title: "Sản xuất – Kho – QC / Học tập", desc: "Kiểm soát lỗi, tồn kho hoặc học chuẩn bị đi làm." }
      ]
    }
  ];

  const ROLE_LABELS = {
    office: "Hành chính – Nhân sự",
    finance: "Kế toán – Tài chính",
    sales: "Kinh doanh – Marketing",
    ops: "Sản xuất – Kho – QC"
  };

  let currentUserId = null;
  let currentPlan = null;
  let modalEl = null;
  let bannerEl = null;
  let stepIndex = 0;
  let answers = {};
  let autoPromptChecked = false;

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const getLS = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const setLS = (k, v) => { try { localStorage.setItem(k, v); } catch (_) {} };
  const delLS = (k) => { try { localStorage.removeItem(k); } catch (_) {} };

  function storageKey() { return STORAGE_PREFIX + (currentUserId || "guest"); }
  function skipKey() { return DISMISS_PREFIX + (currentUserId || "guest"); }

  function computePlan(ans) {
    const level = ans.level || "beginner";
    const goal = ans.goal || "foundation";
    const time = Number(ans.time || 25);
    const role = ans.role || "office";

    // Priority order always covers all 12 chapters — none are ever hidden.
    let top = ["01", "02", "03"];
    let label = "Lộ trình Nền tảng vững chắc";
    let summary = "Đi từ giao diện, thao tác nhanh rồi mới sang công thức để không bị ngợp.";

    if (level === "beginner") {
      if (goal === "report") { top = ["01", "03", "07"]; label = "Người mới → Báo cáo gọn"; summary = "Làm quen nhanh với Excel, nắm công thức cốt lõi rồi tiến thẳng lên PivotTable."; }
      else if (goal === "data") { top = ["01", "02", "06"]; label = "Người mới → Quản lý bảng"; summary = "Chuẩn hóa cách nhập, điều hướng nhanh và làm chủ Excel Table."; }
      else if (goal === "auto") { top = ["01", "04", "09"]; label = "Người mới → Tự động hóa"; summary = "Vững nền tảng, hàm cơ bản trước khi bước vào Power Query."; }
      else { top = ["01", "02", "03"]; label = "Người mới hoàn toàn"; summary = "Học chắc từng bước nhỏ từ giao diện, thao tác bàn phím đến công thức đầu tiên."; }
    } else if (level === "basic") {
      if (goal === "data") { top = ["06", "04", "05"]; label = "Làm sạch & quản lý dữ liệu"; summary = "Nâng cấp từ bảng rời rạc lên Excel Table, hàm điều kiện và định dạng chuẩn."; }
      else if (goal === "report") { top = ["04", "07", "08"]; label = "Tạo báo cáo & biểu đồ nhanh"; summary = "Chắc hàm cơ bản rồi chuyển sang PivotTable và Biểu đồ trực quan."; }
      else if (goal === "auto") { top = ["06", "09", "04"]; label = "Khởi động tự động hóa"; summary = "Chuẩn hóa bảng nguồn (Table) để sẵn sàng đưa vào Power Query."; }
      else { top = ["03", "04", "05"]; label = "Củng cố công thức & trình bày"; summary = "Xóa lỗi tham chiếu, thành thạo hàm thiết yếu và công cụ Ribbon."; }
    } else if (level === "intermediate") {
      if (goal === "auto") { top = ["09", "11", "06"]; label = "Tăng tốc tự động hóa"; summary = "Tập trung Power Query và Macro/VBA để giảm việc lặp tay."; }
      else if (goal === "data") { top = ["06", "09", "10"]; label = "Chuyên sâu xử lý dữ liệu"; summary = "Kết hợp Excel Table, Power Query và tư duy đọc/phân tích dữ liệu."; }
      else if (goal === "report") { top = ["07", "08", "12"]; label = "Nâng tầm Báo cáo & Dashboard"; summary = "Tổng hợp nhanh với PivotTable, vẽ biểu đồ sắc nét và ráp báo cáo hoàn chỉnh."; }
      else { top = ["06", "07", "10"]; label = "Chuẩn hóa kỹ năng phân tích"; summary = "Làm việc chuyên nghiệp hơn trên bảng lớn, PivotTable và phân tích thực tế."; }
    } else {
      if (goal === "report") { top = ["10", "08", "12"]; label = "Báo cáo & phân tích nâng cao"; summary = "Hoàn thiện tư duy KPI, trực quan hóa và dự án báo cáo hoàn chỉnh."; }
      else { top = ["09", "11", "12"]; label = "Tự động hóa chuyên sâu"; summary = "Ưu tiên Power Query, Macro/VBA và đóng gói quy trình báo cáo hoàn chỉnh."; }
    }

    const allIds = Object.keys(CHAPTER_META);
    const ordered = [...top, ...allIds.filter((id) => !top.includes(id))];
    const dailyLessons = time >= 45 ? 3 : time >= 25 ? 2 : 1;
    const estDaysTop3 = Math.ceil(35 / dailyLessons);

    return {
      version: 1,
      level,
      goal,
      time,
      role,
      roleLabel: ROLE_LABELS[role] || "Văn phòng",
      label,
      summary,
      top,
      ordered,
      estDaysTop3,
      updatedAt: new Date().toISOString()
    };
  }

  function loadPlan() {
    try {
      const raw = getLS(storageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.top) && parsed.top.length) {
          currentPlan = parsed;
          return currentPlan;
        }
      }
    } catch (_) {}
    currentPlan = null;
    return null;
  }

  async function syncPlanFromSupabase() {
    const sb = window.avpSupabase || window.supabaseClient;
    if (!sb?.auth || !currentUserId) return;
    try {
      const { data } = await sb.auth.getUser();
      const remote = data?.user?.user_metadata?.avp_learning_path;
      if (remote && Array.isArray(remote.top) && remote.top.length && !currentPlan) {
        currentPlan = remote;
        setLS(storageKey(), JSON.stringify(remote));
        renderBanner();
        window.dispatchEvent(new CustomEvent("avp:learning-path-updated", { detail: remote }));
      }
    } catch (_) {}
  }

  async function savePlan(plan) {
    currentPlan = plan;
    setLS(storageKey(), JSON.stringify(plan));
    delLS(skipKey());
    window.dispatchEvent(new CustomEvent("avp:learning-path-updated", { detail: plan }));
    const sb = window.avpSupabase || window.supabaseClient;
    if (sb?.auth && currentUserId) {
      sb.auth.updateUser({ data: { avp_learning_path: plan } }).catch(() => {});
    }
    renderBanner();
  }

  function ensureBanner() {
    if (bannerEl) return bannerEl;
    const grid = document.querySelector(".feature-grid");
    if (!grid || !grid.parentElement) return null;
    bannerEl = document.createElement("section");
    bannerEl.className = "avp-lp-banner";
    bannerEl.id = "avpLearningPathBanner";
    bannerEl.hidden = true;
    grid.parentElement.insertBefore(bannerEl, grid);
    return bannerEl;
  }

  function renderBanner() {
    const el = ensureBanner();
    if (!el) return;
    el.hidden = false;
    if (!currentPlan) {
      el.innerHTML =
        '<div class="avp-lp-banner-main">' +
        '<span class="avp-lp-kicker">✦ LỘ TRÌNH CÁ NHÂN HÓA</span>' +
        '<strong>Chưa biết bắt đầu từ chương nào trong 12 chương?</strong>' +
        '<small>Trả lời 4 câu ngắn (15 giây) để hệ thống gợi ý 3 chương ưu tiên — tất cả 12 chương vẫn mở đầy đủ.</small>' +
        '</div>' +
        '<div class="avp-lp-banner-actions">' +
        '<button type="button" class="avp-lp-btn" data-lp-open>Thiết lập lộ trình</button>' +
        '</div>';
    } else {
      const first = currentPlan.top[0];
      const meta = CHAPTER_META[first] || { title: "Chương " + first };
      el.innerHTML =
        '<div class="avp-lp-banner-main">' +
        '<span class="avp-lp-kicker">★ GỢI Ý CHO BẠN · ' + esc(currentPlan.label) + '</span>' +
        '<strong>Bắt đầu ưu tiên: Chương ' + esc(first) + ' — ' + esc(meta.title) + '</strong>' +
        '<small>Ưu tiên ' + currentPlan.top.map((c) => "Ch." + c).join(" → ") + ' (giữ đủ 12 chương) · Ước tính ~' + currentPlan.estDaysTop3 + ' ngày</small>' +
        '</div>' +
        '<div class="avp-lp-banner-actions">' +
        '<button type="button" class="avp-lp-btn" data-lp-start="' + esc(first) + '">Học Chương ' + esc(first) + ' ›</button>' +
        '<button type="button" class="avp-lp-btn ghost" data-lp-open>Đổi mục tiêu</button>' +
        '</div>';
    }
    el.querySelector("[data-lp-open]")?.addEventListener("click", () => openQuiz());
    el.querySelector("[data-lp-start]")?.addEventListener("click", (e) => {
      const ch = e.currentTarget.dataset.lpStart;
      if (typeof window.AVPOpenLearningChapter === "function") window.AVPOpenLearningChapter(ch);
      else document.querySelector(".feature.green")?.click();
    });
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "avp-lp-backdrop";
    modalEl.id = "avpLearningPathModal";
    modalEl.hidden = true;
    modalEl.innerHTML =
      '<div class="avp-lp-modal" role="dialog" aria-modal="true" aria-labelledby="avpLpTitle">' +
      '<button type="button" class="avp-lp-close" aria-label="Đóng">×</button>' +
      '<div id="avpLpBody"></div>' +
      '</div>';
    document.body.appendChild(modalEl);
    modalEl.querySelector(".avp-lp-close").addEventListener("click", () => closeModal(true));
    modalEl.addEventListener("click", (e) => { if (e.target === modalEl) closeModal(true); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl && !modalEl.hidden) closeModal(true);
    });
    return modalEl;
  }

  function closeModal(markSkipped = false) {
    if (modalEl) modalEl.hidden = true;
    if (markSkipped && !currentPlan) setLS(skipKey(), "1");
  }

  function openQuiz() {
    ensureModal();
    stepIndex = 0;
    answers = currentPlan ? {
      level: currentPlan.level,
      goal: currentPlan.goal,
      time: String(currentPlan.time),
      role: currentPlan.role
    } : {};
    modalEl.hidden = false;
    renderStep();
  }

  function renderStep() {
    const q = QUESTIONS[stepIndex];
    const body = modalEl.querySelector("#avpLpBody");
    const bars = QUESTIONS.map((_, i) => '<i class="' + (i <= stepIndex ? "done" : "") + '"></i>').join("");
    const opts = q.options.map((o) =>
      '<button type="button" class="avp-lp-option' + (answers[q.id] === o.value ? " selected" : "") + '" data-val="' + esc(o.value) + '">' +
      '<span class="avp-lp-opt-ico">' + o.icon + '</span>' +
      '<span class="avp-lp-opt-copy"><strong>' + esc(o.title) + '</strong><small>' + esc(o.desc) + '</small></span>' +
      '</button>'
    ).join("");

    body.innerHTML =
      '<div class="avp-lp-head">' +
      '<span class="avp-lp-kicker">CÁ NHÂN HÓA KHÓA HỌC · BƯỚC ' + (stepIndex + 1) + '/' + QUESTIONS.length + '</span>' +
      '<h2 id="avpLpTitle">' + esc(q.title) + '</h2>' +
      '<p>' + esc(q.subtitle) + '</p>' +
      '</div>' +
      '<div class="avp-lp-step-bar">' + bars + '</div>' +
      '<div class="avp-lp-options">' + opts + '</div>' +
      '<div class="avp-lp-foot">' +
      (stepIndex > 0
        ? '<button type="button" class="avp-lp-btn ghost" id="avpLpPrev">← Quay lại</button>'
        : '<button type="button" class="avp-lp-btn ghost" id="avpLpSkip">Để sau</button>') +
      '<button type="button" class="avp-lp-btn" id="avpLpNext">' + (stepIndex === QUESTIONS.length - 1 ? "Phân tích lộ trình ›" : "Tiếp tục ›") + '</button>' +
      '</div>';

    body.querySelectorAll(".avp-lp-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        answers[q.id] = btn.dataset.val;
        body.querySelectorAll(".avp-lp-option").forEach((b) => b.classList.toggle("selected", b === btn));
        if (stepIndex < QUESTIONS.length - 1) {
          setTimeout(() => { stepIndex++; renderStep(); }, 180);
        }
      });
    });
    body.querySelector("#avpLpPrev")?.addEventListener("click", () => { stepIndex--; renderStep(); });
    body.querySelector("#avpLpSkip")?.addEventListener("click", () => closeModal(true));
    body.querySelector("#avpLpNext")?.addEventListener("click", () => {
      if (!answers[q.id]) answers[q.id] = q.options[0].value;
      if (stepIndex < QUESTIONS.length - 1) { stepIndex++; renderStep(); }
      else runAnalysis();
    });
  }

  function runAnalysis() {
    const body = modalEl.querySelector("#avpLpBody");
    const steps = [
      "Đang đọc trình độ và mục tiêu học tập…",
      "Đang xếp thứ tự ưu tiên trên đủ 12 chương…",
      "Đang ước tính thời gian học theo nhịp mỗi ngày…",
      "Hoàn tất lộ trình cá nhân hóa của bạn!"
    ];
    body.innerHTML =
      '<div class="avp-lp-analyzing">' +
      '<div class="avp-lp-orb">✦</div>' +
      '<span class="avp-lp-kicker">PHÂN TÍCH LỘ TRÌNH THÔNG MINH</span>' +
      '<h2 id="avpLpTitle" style="margin:8px 0 4px">Đang thiết kế lộ trình cho bạn…</h2>' +
      '<p style="color:#a8cdb9;font-size:12.5px;margin:0">Hệ thống giữ nguyên đủ 12 chương và gắn nhãn ưu tiên phù hợp nhất.</p>' +
      '<div class="avp-lp-progress-track"><i id="avpLpBar"></i></div>' +
      '<div class="avp-lp-check-list">' +
      steps.map((s, i) => '<div class="avp-lp-check-item" data-step="' + i + '"><b>' + (i + 1) + '</b><span>' + esc(s) + '</span></div>').join("") +
      '</div></div>';

    const plan = computePlan(answers);
    const bar = body.querySelector("#avpLpBar");
    steps.forEach((_, idx) => {
      setTimeout(() => {
        if (bar) bar.style.width = ((idx + 1) / steps.length * 100) + "%";
        const row = body.querySelector('[data-step="' + idx + '"]');
        if (row) { row.classList.add("is-done"); row.querySelector("b").textContent = "✓"; }
      }, 280 + idx * 360);
    });
    setTimeout(async () => {
      await savePlan(plan);
      renderResult(plan);
    }, 1850);
  }

  function renderResult(plan) {
    const body = modalEl.querySelector("#avpLpBody");
    const items = plan.top.map((ch, i) => {
      const m = CHAPTER_META[ch] || { title: "Chương " + ch, role: "" };
      return '<div class="avp-lp-result-item">' +
        '<span class="avp-lp-result-rank">★ Ưu tiên ' + (i + 1) + '</span>' +
        '<div><strong>Chương ' + esc(ch) + ' · ' + esc(m.title) + '</strong><small>' + esc(m.role) + '</small></div>' +
        '<span style="color:#72f4bc;font-size:16px">›</span>' +
        '</div>';
    }).join("");

    body.innerHTML =
      '<div class="avp-lp-head">' +
      '<span class="avp-lp-result-pill">✓ ' + esc(plan.label) + '</span>' +
      '<h2 id="avpLpTitle">Lộ trình gợi ý đã sẵn sàng</h2>' +
      '<p>' + esc(plan.summary) + '</p>' +
      '</div>' +
      '<div class="avp-lp-result-list">' + items + '</div>' +
      '<p class="avp-lp-result-note"><b>Lưu ý:</b> Toàn bộ <b>12 chương</b> vẫn hiển thị và mở khóa đầy đủ trong mục <b>Học Excel</b>. Bạn có thể học tự do hoặc đi theo 3 chương ưu tiên (~' + plan.estDaysTop3 + ' ngày với ' + plan.time + ' phút/ngày · ' + esc(plan.roleLabel) + ').</p>' +
      '<div class="avp-lp-foot">' +
      '<button type="button" class="avp-lp-btn ghost" id="avpLpDone">Xem trang chủ</button>' +
      '<button type="button" class="avp-lp-btn" id="avpLpGoFirst">Mở Chương ' + esc(plan.top[0]) + ' ngay ›</button>' +
      '</div>';

    body.querySelector("#avpLpDone")?.addEventListener("click", () => closeModal(false));
    body.querySelector("#avpLpGoFirst")?.addEventListener("click", () => {
      closeModal(false);
      if (typeof window.AVPOpenLearningChapter === "function") window.AVPOpenLearningChapter(plan.top[0]);
      else document.querySelector(".feature.green")?.click();
    });
  }

  function handleUser(user) {
    if (!user?.id) return;
    currentUserId = user.id;
    loadPlan();
    renderBanner();
    syncPlanFromSupabase();
    if (!autoPromptChecked) {
      autoPromptChecked = true;
      if (!currentPlan && getLS(skipKey()) !== "1") {
        setTimeout(() => {
          if (!currentPlan && !document.body.classList.contains("avp-learning-open")) openQuiz();
        }, 700);
      }
    }
  }

  function init() {
    renderBanner();
    window.addEventListener("avp:auth-guard-ready", (e) => handleUser(e.detail?.user));
    const check = setInterval(async () => {
      const sb = window.avpSupabase || window.supabaseClient;
      if (sb?.auth) {
        clearInterval(check);
        try {
          const { data } = await sb.auth.getSession();
          if (data?.session?.user) handleUser(data.session.user);
        } catch (_) {}
      }
    }, 200);
    setTimeout(() => clearInterval(check), 12000);
  }

  window.AVPLearningPath = {
    getPlan: () => currentPlan,
    openQuiz,
    getPriorityRank: (chapterNo) => {
      if (!currentPlan?.top) return 0;
      const key = String(chapterNo).padStart(2, "0");
      const idx = currentPlan.top.indexOf(key);
      return idx >= 0 ? idx + 1 : 0;
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
