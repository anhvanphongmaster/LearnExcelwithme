/* AVP GLOBAL SIDEBAR — shared homepage navigation for non-home pages. */
(()=>{"use strict";
if(window.self!==window.top||window.__AVP_GLOBAL_SIDEBAR__)return;
if(document.querySelector("body.avp-new-home .app-shell .sidebar"))return;
window.__AVP_GLOBAL_SIDEBAR__=true;
const groups=[
["TỔNG QUAN",[['index.html','⌂','Trang chủ'],['learning-coach.html','▱','Lộ trình học']]],
["HỌC TẬP",[['practice-video.html','▤','Học Excel · 12 chương'],['excel-handbook.html','▦','Thư viện kiến thức'],['formula-library.html','▥','Thư viện công thức'],['excel-shortcuts.html','▥','Phím tắt Excel'],['excel-dictionary.html','▥','Từ điển Excel']]],
["THỰC HÀNH",[['practice-video.html','⊳','Khu thực hành'],['excel-doctor.html','⊳','Bài tập Excel'],['excel-arena.html','⊳','Excel Arena']]],
["KHÁM PHÁ",[['tools-center.html','⚒','Trung tâm công cụ'],['workbook-library.html','▥','Kho Tool']]],
["TRỢ GIÚP",[['contact.html','?','Trợ giúp & hỗ trợ'],['account.html','◉','Hồ sơ cá nhân']]]
];
const trigger=document.createElement("button");trigger.type="button";trigger.className="avp-global-sidebar-trigger";trigger.setAttribute("aria-label","Mở thanh điều hướng");trigger.setAttribute("aria-expanded","false");trigger.textContent="☰";
const aside=document.createElement("aside");aside.className="sidebar avp-global-sidebar";aside.setAttribute("aria-label","Điều hướng website");
groups.forEach(([label,items],i)=>{const section=document.createElement("div");section.className="sidebar-group";const h=document.createElement("h3");h.textContent=label;h.style.cssText="margin:10px 11px 7px;color:#8fb3a1;font-size:10px;letter-spacing:1.8px";section.append(h);items.forEach(([href,icon,title])=>{const a=document.createElement("a");a.href=href;const s=document.createElement("span");s.textContent=icon;a.append(s,document.createTextNode(title));if((location.pathname.split("/").pop()||"index.html")===href)a.classList.add("active");section.append(a)});aside.append(section);if(i===0){const d=document.createElement("div");d.className="side-divider";aside.append(d)}});
const triggerBackdrop=document.createElement("div");triggerBackdrop.className="avp-global-sidebar-backdrop";
document.body.append(trigger,aside,triggerBackdrop);
let opened=false,orientationTimer=0;
function setOpen(next){opened=!!next;aside.classList.toggle("is-open",opened);triggerBackdrop.classList.toggle("is-open",opened);document.body.classList.toggle("avp-global-sidebar-open",opened);trigger.setAttribute("aria-expanded",String(opened))}
trigger.addEventListener("click",()=>setOpen(!opened));triggerBackdrop.addEventListener("click",()=>setOpen(false));aside.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>setOpen(false)));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&opened)setOpen(false)});
function recover(){clearTimeout(orientationTimer);orientationTimer=setTimeout(()=>{setOpen(false);document.body.classList.remove("avp-global-sidebar-open","avp-nav-v2-open","sidebar-lock");document.querySelectorAll(".avp-nav-v2-shade").forEach(x=>{x.classList.remove("is-open");x.style.pointerEvents="none"});triggerBackdrop.classList.remove("is-open");aside.classList.remove("is-open");void document.documentElement.offsetHeight},220)}
window.addEventListener("orientationchange",recover,{passive:true});window.addEventListener("resize",recover,{passive:true});window.addEventListener("pageshow",recover,{passive:true});if(window.visualViewport)window.visualViewport.addEventListener("resize",recover,{passive:true});
window.AVPGlobalSidebar={open:()=>setOpen(true),close:()=>setOpen(false)};
})();