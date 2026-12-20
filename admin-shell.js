/* AVP ADMIN CONTROL CENTER — rebuilt app shell; feature IDs and existing data handlers are preserved. */
(()=>{"use strict";
if(window.__AVP_ADMIN_APP_SHELL_V2__)return;window.__AVP_ADMIN_APP_SHELL_V2__=true;
const $=id=>document.getElementById(id);
const labels={overview:"Tổng quan",projects:"Tiến độ dự án",analytics:"Phân tích & KPI",retention:"Giữ chân học viên",engagement:"Tương tác",users:"Học viên",race:"Excel Arena",grader:"Bài tập chấm điểm",professional:"Professional Track",practice:"TikTok Practice",content:"Content AVP",youtube:"YouTube Projects",downloads:"Quản lý tải xuống",tools:"Kho Tool",community:"Cộng đồng",survey:"Khảo sát AVP",reviews:"Đánh giá website",maintenance:"Bảo trì website"};
const icons={overview:"⌂",projects:"▱",analytics:"▥",retention:"◴",engagement:"⌁",users:"♙",race:"▦",grader:"☑",professional:"✧",practice:"▷",content:"✎",youtube:"▶",downloads:"⇩",tools:"⚒",community:"☷",survey:"◉",reviews:"☆",maintenance:"⚙"};
let ready=false;
function mount(){
 if(ready||!$("adminDashboard"))return;
 const dashboard=$("adminDashboard"),command=dashboard.querySelector(".admin-command-center");
 if(!command)return;
 ready=true;
 const shell=document.createElement("div");shell.className="avp-admin-shell";shell.id="avpAdminShell";
 const rail=document.createElement("aside");rail.className="avp-admin-rail";rail.innerHTML='<div class="avp-admin-rail-brand"><span class="avp-admin-brand-mark">AVP</span><div><b>AVP CONTROL</b><small>Điều hành hệ thống</small></div></div><div class="avp-admin-rail-scroll" id="avpAdminRailScroll"></div><div class="avp-admin-rail-foot"><span class="avp-live-dot"></span> Phiên quản trị đang hoạt động</div>';
 const workspace=document.createElement("section");workspace.className="avp-admin-workspace";
 workspace.innerHTML='<header class="avp-admin-workspace-head"><div class="avp-workspace-title"><span id="avpAdminViewIcon">⌂</span><div><strong id="avpAdminCurrentTitle">Tổng quan</strong><small id="avpAdminViewSubtitle">Điều hành hệ thống · Học viên · Nội dung · Vận hành</small></div></div><div class="avp-workspace-actions"><span class="avp-workspace-state"><i></i> Dữ liệu trực tiếp</span></div></header><div class="avp-admin-view-host" id="avpAdminViewHost"></div>';
 const railScroll=rail.querySelector("#avpAdminRailScroll"),host=workspace.querySelector("#avpAdminViewHost");
 const nav=command.querySelector(".admin-view-tabs");
 const groups=[...nav.querySelectorAll(".admin-view-group")].filter(g=>!g.classList.contains("avp-survey-featured-group"));
 const groupNames=["ĐIỀU HÀNH","HỌC VIÊN & ĐÁNH GIÁ","NỘI DUNG & TÀI NGUYÊN","CỘNG ĐỒNG & HỖ TRỢ"];
 const groupWraps=[];
 groups.forEach((g,i)=>{
  const wrap=document.createElement("section");wrap.className="avp-admin-nav-group";
  const title=document.createElement("h3");title.textContent=g.querySelector(":scope>h3")?.textContent?.trim()||groupNames[i]||"QUẢN LÝ";
  wrap.appendChild(title);
  const list=document.createElement("div");list.className="avp-admin-nav-list";
  [...g.querySelectorAll("[data-admin-view]")].forEach(btn=>{
   btn.classList.add("avp-admin-nav-item");
   const icon=document.createElement("span");icon.className="avp-admin-nav-icon";icon.setAttribute("aria-hidden","true");icon.textContent=icons[btn.dataset.adminView]||"•";
   const copy=document.createElement("span");copy.className="avp-admin-nav-copy";
   while(btn.firstChild)copy.appendChild(btn.firstChild);
   btn.append(icon,copy);list.appendChild(btn);
  });
  wrap.appendChild(list);railScroll.appendChild(wrap);groupWraps.push({title,list,wrap});
 });
 const maintenance=$("adminMaintenancePanel");
 if(maintenance)maintenance.setAttribute("data-admin-section","maintenance");
 const ops=groupWraps.find(x=>/ĐIỀU HÀNH/i.test(x.title.textContent))||groupWraps[0];
 if(maintenance&&ops){
  const b=document.createElement("button");b.type="button";b.dataset.adminView="maintenance";b.className="avp-admin-nav-item";
  b.innerHTML='<span class="avp-admin-nav-icon" aria-hidden="true">'+icons.maintenance+'</span><span class="avp-admin-nav-copy"><b>Bảo trì website</b><small>Trạng thái & thông báo</small></span>';
  ops.list.appendChild(b);
 }
 const grouped=new Map();
 [...dashboard.querySelectorAll("[data-admin-section]")].forEach(el=>{
  if(el===maintenance)return;
  const key=el.getAttribute("data-admin-section");
  if(!grouped.has(key)){const view=document.createElement("div");view.className="avp-admin-view";view.dataset.workspaceView=key;view.setAttribute("aria-label",labels[key]||key);grouped.set(key,view);host.appendChild(view)}
  grouped.get(key).appendChild(el);
 });
 if(maintenance){const view=document.createElement("div");view.className="avp-admin-view";view.dataset.workspaceView="maintenance";view.setAttribute("aria-label",labels.maintenance);view.appendChild(maintenance);host.appendChild(view);grouped.set("maintenance",view)}
 const overview=grouped.get("overview");
 if(overview){
  const intro=document.createElement("section");intro.className="avp-admin-overview-intro";
  intro.innerHTML='<div><span class="avp-admin-eyebrow">AVP · CONTROL CENTER</span><h2>Trung tâm điều hành</h2><p>Theo dõi sức khỏe website và truy cập nhanh các khu vực cần xử lý.</p></div><div class="avp-overview-date" id="avpOverviewDate"></div>';
  const metrics=document.createElement("div");metrics.className="avp-admin-overview-metrics";
  const metricDefs=[["Tổng học viên","kpiRegistered","kpiNewUsers","♙"],["Lượt xem website","kpiViews","kpiTodayViews","◉"],["Người truy cập","kpiVisitors","kpiTodayVisitors","⌁"],["User đang hoạt động","kpiActiveUsers","kpiLogins","●"]];
  metricDefs.forEach(([title,source,sub,icon])=>{const card=document.createElement("article");card.className="avp-overview-metric";card.innerHTML='<span class="avp-overview-metric-icon">'+icon+'</span><div><small>'+title+'</small><strong data-mirror="'+source+'">—</strong><em data-mirror="'+sub+'">Đang đồng bộ…</em></div>';metrics.appendChild(card)});
  const priority=document.createElement("section");priority.className="avp-admin-priority";
  priority.innerHTML='<div class="avp-priority-heading"><div><span class="avp-admin-eyebrow">CẦN ƯU TIÊN</span><h3>Công việc đang chờ</h3></div><small>Chọn để mở đúng khu vực xử lý</small></div><div class="avp-priority-grid"><button type="button" data-jump="survey"><span class="avp-priority-icon">◉</span><span><b>Khảo sát mới</b><small>Phản hồi & nhu cầu người dùng</small></span><strong data-badge-mirror="avpSurveyAdminBadge">—</strong><i>›</i></button><button type="button" data-jump="grader"><span class="avp-priority-icon">☑</span><span><b>Bài tập chờ xử lý</b><small>Bài nộp & yêu cầu chấm lại</small></span><strong data-badge-mirror="adminGraderPendingBadge">—</strong><i>›</i></button><button type="button" data-jump="professional"><span class="avp-priority-icon">✧</span><span><b>Professional Track</b><small>Hồ sơ cần xét duyệt</small></span><strong data-badge-mirror="adminProfessionalPendingBadge">—</strong><i>›</i></button></div>';
  const health=overview.querySelector("#adminSystemHealth");
  overview.insertBefore(priority,health||overview.firstChild);overview.insertBefore(metrics,priority);overview.insertBefore(intro,metrics);
  const flow=document.createElement("section");flow.className="avp-admin-flow";
  flow.innerHTML='<div class="avp-flow-title"><span class="avp-admin-eyebrow">QUY TRÌNH VẬN HÀNH</span><b>Luồng thao tác trong Admin</b></div><div class="avp-flow-steps"><span>Đăng nhập Admin</span><i>→</i><span>Tổng quan</span><i>→</i><span>Chọn module</span><i>→</i><span>Xem · Lọc · Xử lý</span><i>→</i><span>Lưu dữ liệu</span><i>→</i><strong>Cập nhật tức thì trong khung</strong></div>';
  overview.appendChild(flow);
  const date=intro.querySelector("#avpOverviewDate");if(date)date.textContent=new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"2-digit",month:"long",year:"numeric"}).format(new Date());
 }
 shell.append(rail,workspace);dashboard.replaceChildren(shell);
 const navButtons=[...rail.querySelectorAll("[data-admin-view]")];
 const scrollPositions=new Map();let activeKey="overview";
 function mirror(){
  document.querySelectorAll("[data-mirror]").forEach(el=>{const src=$(el.dataset.mirror);if(src)el.textContent=src.textContent||"—"});
  document.querySelectorAll("[data-badge-mirror]").forEach(el=>{const src=$(el.dataset.badgeMirror);if(src){const v=(src.textContent||"0").trim();el.textContent=v||"0"}});
 }
 const observer=new MutationObserver(mirror);["kpiRegistered","kpiViews","kpiVisitors","kpiActiveUsers","kpiNewUsers","kpiTodayViews","kpiTodayVisitors","kpiLogins","avpSurveyAdminBadge","adminGraderPendingBadge","adminProfessionalPendingBadge"].forEach(id=>{const el=$(id);if(el)observer.observe(el,{childList:true,subtree:true,characterData:true,attributes:true})});
 function activate(view){
  const target=grouped.get(view)||grouped.get("overview");if(!target)return;
  target.querySelectorAll("[data-admin-section]").forEach(el=>el.classList.remove("admin-view-hidden"));
  if(activeKey&&host.scrollTop!==undefined)scrollPositions.set(activeKey,host.scrollTop);
  grouped.forEach((node,key)=>{node.classList.toggle("is-active",node===target);node.setAttribute("aria-hidden",String(node!==target))});
  activeKey=view;
  $("avpAdminCurrentTitle").textContent=labels[view]||labels.overview;$("avpAdminViewIcon").textContent=icons[view]||icons.overview;
  $("avpAdminViewSubtitle").textContent=view==="overview"?"Điều hành hệ thống · Học viên · Nội dung · Vận hành":"Quản lý "+(labels[view]||"khu vực")+" · Thao tác trực tiếp trong khung";
  navButtons.forEach(btn=>{const active=btn.dataset.adminView===view;btn.classList.toggle("active",active);btn.setAttribute("aria-current",active?"page":"false")});
  host.scrollTop=scrollPositions.get(view)||0;mirror();
  try{localStorage.setItem("avp_admin_view_v1",view)}catch(_){}
  window.dispatchEvent(new CustomEvent("avp:admin-view-activated",{detail:{view}}));
 }
 navButtons.forEach(btn=>btn.addEventListener("click",()=>activate(btn.dataset.adminView)));
 host.addEventListener("click",e=>{const jump=e.target.closest("[data-jump]");if(jump)activate(jump.dataset.jump)});
 window.addEventListener("avp:admin-view-change",e=>activate(e.detail?.view||"overview"));
 window.AVPAdminShell={activate,version:2};
 let saved="overview";try{saved=localStorage.getItem("avp_admin_view_v1")||"overview"}catch(_){}
 activate(grouped.has(saved)?saved:"overview");mirror();
}
window.addEventListener("avp:admin-ready",mount);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>{if(window.__AVP_ADMIN_READY__)mount()},{once:true});else if(window.__AVP_ADMIN_READY__)mount();
})();