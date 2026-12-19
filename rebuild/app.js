const app=document.querySelector("#app");
const nav=document.querySelector("#main-nav");
const pageLabel=document.querySelector("#page-label");
const sidebar=document.querySelector("#sidebar");
const scrim=document.querySelector("#mobile-scrim");
const routes={
  home:{label:"Tổng quan",title:"Một không gian làm việc tốt hơn.",description:"Học Excel bài bản, thực hành trên tình huống thực tế và sử dụng những công cụ giúp công việc gọn gàng hơn.",eyebrow:"LEARN · PRACTICE · BUILD"},
  learning:{label:"Học tập",title:"Học tập",description:"Lộ trình học được tổ chức theo chương, bài học và mục tiêu rõ ràng.",items:[["Lộ trình Excel","Các chương học và thứ tự bài học."],["Bài học của tôi","Tiếp tục nội dung đang học."],["Tiến độ học tập","Theo dõi kết quả và những phần đã hoàn thành."]]},
  practice:{label:"Luyện tập",title:"Luyện tập",description:"Khu vực thực hành và kiểm tra kiến thức bằng bài tập có mục tiêu.",items:[["Bài tập thực hành","Bài tập theo chủ đề và cấp độ."],["Chấm bài","Kết quả, nhận xét và lịch sử nộp bài."],["Thử thách","Bài luyện tập ngắn theo kỹ năng."]]},
  library:{label:"Thư viện Excel",title:"Thư viện Excel",description:"Tra cứu kiến thức, công thức, phím tắt và tài liệu tham khảo.",items:[["Công thức Excel","Tra cứu cú pháp và ví dụ sử dụng."],["Kiến thức Excel","Các chủ đề được hệ thống hóa."],["Tài liệu và workbook","Tài liệu học tập và file thực hành."]]},
  tools:{label:"Công cụ",title:"Công cụ",description:"Các tiện ích phục vụ xử lý dữ liệu, báo cáo và công việc văn phòng.",items:[["Công cụ Excel","Tiện ích hỗ trợ thao tác và xử lý dữ liệu."],["Mẫu báo cáo","Các mẫu có thể tái sử dụng."],["QC Workspace","Không gian hỗ trợ công việc chất lượng."]]},
  arena:{label:"Excel Arena",title:"Excel Arena",description:"Khu vực thử thách kỹ năng và luyện phản xạ Excel.",items:[["Thử thách kiến thức","Câu hỏi và tình huống Excel."],["Bảng xếp hạng","Kết quả thi đấu khi được kết nối dữ liệu."],["Lịch sử lượt chơi","Các lượt chơi và kết quả cá nhân."]]},
  account:{label:"Tài khoản",title:"Tài khoản",description:"Thông tin cá nhân, thiết lập và dữ liệu học tập của bạn.",items:[["Hồ sơ cá nhân","Thông tin tài khoản và tùy chọn hiển thị."],["Tiến độ của tôi","Dữ liệu học tập gắn với tài khoản."],["Thiết lập","Các tùy chọn cá nhân và bảo mật."]]},
  admin:{label:"Quản trị",title:"Trung tâm quản trị",description:"Khu vực dành riêng cho tài khoản có quyền quản trị.",items:[["Tổng quan quản trị","Thống kê và tình trạng vận hành."],["Quản lý nội dung","Quản lý nội dung học tập và thư viện."],["Quản lý người dùng","Tài khoản, quyền và hoạt động người dùng."]]}
};
const modules=[
  ["learning","▤","Học tập","Lộ trình, bài học và tiến độ học."],
  ["practice","✳","Luyện tập","Thực hành, bài tập và chấm bài."],
  ["library","▧","Thư viện Excel","Công thức, kiến thức và workbook."],
  ["tools","⌘","Công cụ","Tiện ích xử lý công việc và báo cáo."],
  ["arena","◈","Excel Arena","Thử thách kỹ năng Excel."]
];
function closeMenu(){sidebar.classList.remove("is-open");scrim.classList.remove("is-visible");document.querySelector("#menu-toggle").setAttribute("aria-expanded","false")}
function renderHome(){return `
  <div class="hero">
    <div><p class="eyebrow">ANH VĂN PHÒNG · ${routes.home.eyebrow}</p><h1>${routes.home.title}</h1><p class="hero-copy">${routes.home.description}</p></div>
    <aside class="hero-aside"><small>ĐỊNH HƯỚNG NỀN TẢNG</small><strong>Một nơi để học, thực hành và xây dựng những kỹ năng có thể dùng ngay trong công việc.</strong></aside>
  </div>
  <div class="section-heading"><div><h2>Không gian của bạn</h2><p>Chọn khu vực bạn muốn bắt đầu.</p></div></div>
  <div class="module-grid">${modules.map(([id,icon,title,desc])=>`<a class="module-card" href="#${id}"><div class="module-top"><span class="module-symbol">${icon}</span><span class="module-arrow">↗</span></div><h3>${title}</h3><p>${desc}</p><span class="module-status">ĐANG CHUYỂN ĐỔI</span></a>`).join("")}</div>
  <div class="bottom-grid"><section class="info-panel"><div class="panel-kicker">NGUYÊN TẮC HỌC TẬP</div><h3>Học để giải quyết công việc thật.</h3><p>Nội dung được định hướng theo tình huống thực tế, ưu tiên khả năng áp dụng thay vì ghi nhớ công thức rời rạc.</p></section><section class="info-panel"><div class="panel-kicker">PHIÊN BẢN</div><h3>Giao diện nền tảng mới</h3><p>Đây là bản dựng Frontend độc lập. Các luồng dữ liệu và tài khoản sẽ được tích hợp sau khi đối chiếu hợp đồng Backend hiện tại.</p></section></div>`}
function renderModule(route){const r=routes[route];return `<div class="page-heading"><p class="eyebrow">ANH VĂN PHÒNG · ${r.label.toUpperCase()}</p><h1>${r.title}</h1><p>${r.description}</p></div><div class="module-list">${r.items.map(([title,desc])=>`<article class="module-row"><div><strong>${title}</strong><p>${desc}</p></div><span class="status-pill">CHỜ TÍCH HỢP</span></article>`).join("")}</div><div class="notice">Bản dựng này chưa kết nối chức năng hoặc dữ liệu thật. Các luồng hiện tại sẽ chỉ được tích hợp sau khi xác minh API, quyền truy cập và cấu trúc dữ liệu tương ứng.</div>`}
function render(){const route=(location.hash.replace("#","")||"home").toLowerCase();const key=routes[route]?route:"home";pageLabel.textContent=routes[key].label;nav.querySelectorAll("[data-route]").forEach(a=>a.classList.toggle("is-active",a.dataset.route===key));app.innerHTML=key==="home"?renderHome():renderModule(key);closeMenu();window.scrollTo({top:0,behavior:"auto"})}
nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.querySelector("#menu-toggle").addEventListener("click",()=>{const open=!sidebar.classList.contains("is-open");sidebar.classList.toggle("is-open",open);scrim.classList.toggle("is-visible",open);document.querySelector("#menu-toggle").setAttribute("aria-expanded",String(open))});
scrim.addEventListener("click",closeMenu);
window.addEventListener("hashchange",render);
render();
