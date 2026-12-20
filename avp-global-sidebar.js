/* AVP GLOBAL SIDEBAR — persistent site-wide menu trigger; homepage owns its own full header. */
(()=>{"use strict";
if(window.self!==window.top||window.__AVP_GLOBAL_SIDEBAR__)return;
const currentPage=(location.pathname.split("/").pop()||"index.html").toLowerCase();
if(currentPage==="index.html")return;
window.__AVP_GLOBAL_SIDEBAR__=true;
const oldNav=document.querySelector(".top-simple-nav");if(oldNav)oldNav.remove();
document.querySelector(".top-mobile-toggle")?.remove();
const trigger=document.createElement("button");
trigger.className="avp-global-menu-toggle";
trigger.type="button";
trigger.setAttribute("aria-label","Mở menu");
trigger.setAttribute("aria-expanded","false");
trigger.textContent="☰";
const aside=document.createElement("aside");aside.className="avp-global-sidebar";aside.setAttribute("aria-label","Điều hướng chính");
aside.innerHTML='<nav class="avp-global-primary-nav"><a href="index.html"><span>⌂</span>Trang chủ</a><button type="button" id="avpSidebarOpenReview"><span>☆</span>Đánh giá website</button><button type="button" id="avpSidebarOpenSurvey"><span>▤</span>Khảo sát ý kiến</button><a href="excel-race.html"><span>▦</span>Excel Arena</a><button type="button" id="avpSidebarOpenAdminChat"><span>✉</span>Chat với Admin</button><button type="button" id="avpSidebarOpenAI"><span>✧</span>Chat với AI</button><a href="account.html"><span>⚙</span>Cài đặt</a></nav><div class="avp-global-side-glow"></div>';
const backdrop=document.createElement("div");backdrop.className="avp-global-sidebar-backdrop";backdrop.setAttribute("aria-hidden","true");
document.body.append(trigger,backdrop,aside);
function setOpen(v){const open=!!v;document.body.classList.toggle("avp-global-sidebar-open",open);trigger.setAttribute("aria-expanded",String(open));trigger.setAttribute("aria-label",open?"Đóng menu":"Mở menu");trigger.textContent=open?"×":"☰";backdrop.setAttribute("aria-hidden",String(!open))}
trigger.addEventListener("click",()=>setOpen(!document.body.classList.contains("avp-global-sidebar-open")));
backdrop.addEventListener("click",()=>setOpen(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setOpen(false)});
aside.querySelectorAll("a").forEach(a=>{const page=location.pathname.split("/").pop()||"index.html";if(a.getAttribute("href")===page){a.classList.add("active");a.setAttribute("aria-current","page")}a.addEventListener("click",()=>setOpen(false))});
aside.querySelector("#avpSidebarOpenReview").addEventListener("click",()=>window.AVPSiteReview?.open?.());
aside.querySelector("#avpSidebarOpenSurvey").addEventListener("click",()=>window.AVPResearchSurvey?.open?.());
aside.querySelector("#avpSidebarOpenAdminChat").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"chat",source:"sidebar"}}));window.AVPAdminChatOpen?.();window.dispatchEvent(new CustomEvent("avp:admin-chat-request-open"))});
aside.querySelector("#avpSidebarOpenAI").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"aihub"}}));window.dispatchEvent(new CustomEvent("avp:open-ai-chat"))});
window.AVPGlobalSidebar={open:()=>setOpen(true),close:()=>setOpen(false)};
})();