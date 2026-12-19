/* AVP GLOBAL SIDEBAR — the same navigation structure and labels as index.html. */
(()=>{"use strict";
if(window.self!==window.top||window.__AVP_GLOBAL_SIDEBAR__)return;
if(document.querySelector("body.avp-new-home .app-shell .sidebar"))return;
window.__AVP_GLOBAL_SIDEBAR__=true;
const trigger=document.createElement("button");
trigger.type="button";trigger.id="sidebarToggle";trigger.className="sidebar-toggle avp-global-sidebar-toggle";
trigger.setAttribute("aria-label","Mở menu điều hướng");trigger.setAttribute("aria-expanded","false");trigger.textContent="☰";
const aside=document.createElement("aside");aside.className="sidebar avp-global-sidebar";aside.setAttribute("aria-label","Điều hướng");
aside.innerHTML='<nav class="primary-nav" aria-label="Điều hướng"><a href="index.html"><span>⌂</span>Trang chủ</a><a href="learning-chapters.html"><span>♧</span>Học Excel <b>›</b></a><a href="excel-handbook.html"><span>▦</span>Ứng dụng thực tế <b>›</b></a><a href="tai-lieu-tham-khao.html"><span>▱</span>Thư viện file <b>›</b></a><a href="tools-center.html"><span>⚒</span>Công cụ tiện ích <b>›</b></a><a href="workbook-library.html"><span>▥</span>Mẫu báo cáo <b>›</b></a></nav><div class="side-divider"></div><nav class="secondary-nav"><a href="workbook-library.html"><span>♧</span>Đã lưu</a><a href="practice-video.html"><span>◷</span>Lịch sử học</a><a href="account.html"><span>⚙</span>Cài đặt</a></nav><div class="side-glow"></div>';
const backdrop=document.createElement("div");backdrop.className="sidebar-backdrop avp-global-sidebar-backdrop";backdrop.id="sidebarBackdrop";backdrop.setAttribute("aria-hidden","true");
document.body.append(trigger,aside,backdrop);
const current=location.pathname.split("/").pop()||"index.html";
aside.querySelectorAll("a").forEach(a=>{if(a.getAttribute("href")===current){a.classList.add("active");a.setAttribute("aria-current","page")}});
let open=false,timer=0;
function setOpen(value){open=!!value;document.body.classList.toggle("avp-global-sidebar-open",open);aside.classList.toggle("is-open",open);backdrop.classList.toggle("is-open",open);trigger.setAttribute("aria-expanded",String(open));backdrop.setAttribute("aria-hidden",String(!open));}
trigger.addEventListener("click",()=>setOpen(!open));backdrop.addEventListener("click",()=>setOpen(false));
aside.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setOpen(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open)setOpen(false)});
function recover(){clearTimeout(timer);timer=setTimeout(()=>{setOpen(false);document.body.classList.remove("avp-nav-v2-open","sidebar-lock");document.querySelectorAll(".avp-nav-v2-shade").forEach(n=>{n.classList.remove("is-open");n.style.pointerEvents="none"});void document.documentElement.offsetHeight},250)}
window.addEventListener("orientationchange",recover,{passive:true});window.addEventListener("resize",recover,{passive:true});window.addEventListener("pageshow",recover,{passive:true});if(window.visualViewport)window.visualViewport.addEventListener("resize",recover,{passive:true});
window.AVPGlobalSidebar={open:()=>setOpen(true),close:()=>setOpen(false)};
})();