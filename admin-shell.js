/* AVP ADMIN APP SHELL — presentation layer only; existing module logic remains intact. */
(()=>{"use strict";
if(window.__AVP_ADMIN_APP_SHELL__)return;window.__AVP_ADMIN_APP_SHELL__=true;
const $=id=>document.getElementById(id);
const labels={overview:"Tổng quan",users:"Học viên",race:"Excel Arena",practice:"Kho TikTok",content:"Content AVP",youtube:"YouTube Projects",downloads:"Thư viện tải xuống",tools:"Kho Tool",engagement:"Tương tác",analytics:"Phân tích",community:"Cộng đồng",survey:"Khảo sát AVP",reviews:"Đánh giá website",grader:"Bài tập tự chấm",professional:"Professional Track",retention:"Giữ chân học viên",projects:"Project Control"};
let ready=false;
function mount(){
 if(ready||!$("adminDashboard"))return;
 const dashboard=$("adminDashboard"),command=dashboard.querySelector(".admin-command-center");
 if(!command)return;
 ready=true;
 const shell=document.createElement("div");shell.className="avp-admin-shell";shell.id="avpAdminShell";
 const rail=document.createElement("aside");rail.className="avp-admin-rail";rail.innerHTML='<div class="avp-admin-rail-head"><b>AVP CONTROL</b><small>Điều hành hệ thống · Chọn khu vực</small></div>';
 const workspace=document.createElement("section");workspace.className="avp-admin-workspace";
 workspace.innerHTML='<header class="avp-admin-workspace-head"><strong id="avpAdminCurrentTitle">Tổng quan</strong><span>Không tải lại trang · Dữ liệu giữ nguyên khi chuyển khu vực</span></header><div class="avp-admin-view-host" id="avpAdminViewHost"></div>';
 const host=workspace.querySelector("#avpAdminViewHost");
 rail.appendChild(command);
 const grouped=new Map();
 [...dashboard.querySelectorAll("[data-admin-section]")].forEach(el=>{
  const key=el.getAttribute("data-admin-section");
  if(!grouped.has(key)){const view=document.createElement("div");view.className="avp-admin-view";view.dataset.workspaceView=key;view.setAttribute("aria-label",labels[key]||key);grouped.set(key,view);host.appendChild(view)}
  grouped.get(key).appendChild(el);
 });
 shell.append(rail,workspace);dashboard.replaceChildren(shell);
 const navButtons=[...command.querySelectorAll(".admin-view-tabs [data-admin-view]")];
 navButtons.forEach(btn=>btn.addEventListener("click",()=>activate(btn.dataset.adminView)));
 function activate(view){
  const target=grouped.get(view)||grouped.get("overview");if(!target)return;
  grouped.forEach((node,key)=>{node.classList.toggle("is-active",node===target);node.setAttribute("aria-hidden",String(node!==target))});
  $("avpAdminCurrentTitle").textContent=labels[view]||labels.overview;
  navButtons.forEach(btn=>{const active=btn.dataset.adminView===view;btn.classList.toggle("active",active);btn.setAttribute("aria-current",active?"page":"false")});
  try{localStorage.setItem("avp_admin_view_v1",view)}catch(_){}
 }
 window.addEventListener("avp:admin-view-change",e=>activate(e.detail?.view||"overview"));
 window.AVPAdminShell={activate,version:1};
 let saved="overview";try{saved=localStorage.getItem("avp_admin_view_v1")||"overview"}catch(_){}
 activate(saved);
}
window.addEventListener("avp:admin-ready",mount);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>{if(window.__AVP_ADMIN_READY__)mount()},{once:true});else if(window.__AVP_ADMIN_READY__)mount();
})();