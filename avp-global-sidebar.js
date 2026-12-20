/* AVP GLOBAL SHELL — mirrors the homepage header and sidebar on every inner page. */
(()=>{"use strict";
if(window.self!==window.top||window.__AVP_GLOBAL_SIDEBAR__)return;
if(document.body.classList.contains("avp-new-home"))return;
window.__AVP_GLOBAL_SIDEBAR__=true;
const oldNav=document.querySelector(".top-simple-nav");
if(oldNav)oldNav.remove();
document.querySelector(".top-mobile-toggle")?.remove();
const header=document.createElement("header");header.className="avp-global-topbar";
header.innerHTML='<button class="avp-global-menu-toggle" type="button" aria-label="Mở menu" aria-expanded="false">☰</button><a class="avp-global-brand" href="index.html"><img src="avp-logo.svg" alt=""><strong>LearnExcelwithme</strong></a><label class="avp-global-search"><span>⌕</span><input id="avpGlobalSearchInput" type="search" placeholder="Tìm bài học, file mẫu, công cụ..." autocomplete="off"></label><a class="avp-global-help" href="contact.html" aria-label="Trợ giúp">?</a><a class="avp-global-account" href="account.html" aria-label="Tài khoản"><span>AVP</span></a>';
const trigger=header.querySelector(".avp-global-menu-toggle");
const aside=document.createElement("aside");aside.className="avp-global-sidebar";aside.setAttribute("aria-label","Điều hướng chính");
aside.innerHTML='<nav class="avp-global-primary-nav"><a href="index.html"><span>⌂</span>Trang chủ</a><button type="button" id="avpSidebarOpenReview"><span>☆</span>Đánh giá website</button><button type="button" id="avpSidebarOpenSurvey"><span>▤</span>Khảo sát ý kiến</button><a href="excel-race.html"><span>▦</span>Excel Arena</a><button type="button" id="avpSidebarOpenAdminChat"><span>✉</span>Chat với Admin</button><button type="button" id="avpSidebarOpenAI"><span>✧</span>Chat với AI</button><a href="account.html"><span>⚙</span>Cài đặt</a></nav><div class="avp-global-side-glow"></div>';
const backdrop=document.createElement("div");backdrop.className="avp-global-sidebar-backdrop";
document.body.prepend(backdrop,aside);document.body.prepend(header);
function setOpen(v){const open=!!v;document.body.classList.toggle("avp-global-sidebar-open",open);trigger.setAttribute("aria-expanded",String(open));trigger.textContent=open?"×":"☰";backdrop.setAttribute("aria-hidden",String(!open))}
trigger.addEventListener("click",()=>setOpen(!document.body.classList.contains("avp-global-sidebar-open")));
backdrop.addEventListener("click",()=>setOpen(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setOpen(false)});
aside.querySelectorAll("a").forEach(a=>{const page=location.pathname.split("/").pop()||"index.html";if(a.getAttribute("href")===page){a.classList.add("active");a.setAttribute("aria-current","page")}a.addEventListener("click",()=>setOpen(false))});
aside.querySelector("#avpSidebarOpenReview").addEventListener("click",()=>window.AVPSiteReview?.open?.());
aside.querySelector("#avpSidebarOpenSurvey").addEventListener("click",()=>window.AVPResearchSurvey?.open?.());
aside.querySelector("#avpSidebarOpenAdminChat").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"chat",source:"sidebar"}}));window.AVPAdminChatOpen?.();window.dispatchEvent(new CustomEvent("avp:admin-chat-request-open"))});
aside.querySelector("#avpSidebarOpenAI").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"aihub"}}));window.dispatchEvent(new CustomEvent("avp:open-ai-chat"))});
const search=header.querySelector("#avpGlobalSearchInput");
search.addEventListener("keydown",e=>{if(e.key==="Enter"&&search.value.trim()){window.location.href="index.html?search="+encodeURIComponent(search.value.trim())}});
window.AVPGlobalSidebar={open:()=>setOpen(true),close:()=>setOpen(false)};
})();