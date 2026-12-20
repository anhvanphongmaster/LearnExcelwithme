/* AVP GLOBAL SIDEBAR — the same navigation structure and labels as index.html. */
(()=>{"use strict";
if(window.self!==window.top||window.__AVP_GLOBAL_SIDEBAR__)return;
if(document.querySelector("body.avp-new-home .app-shell .sidebar"))return;
window.__AVP_GLOBAL_SIDEBAR__=true;
const trigger=document.createElement("button");
trigger.type="button";trigger.id="sidebarToggle";trigger.className="sidebar-toggle avp-global-sidebar-toggle";
trigger.setAttribute("aria-label","Mở menu điều hướng");trigger.setAttribute("aria-expanded","false");trigger.textContent="☰";
const aside=document.createElement("aside");aside.className="sidebar avp-global-sidebar";aside.setAttribute("aria-label","Điều hướng");
aside.innerHTML='<nav class="primary-nav" aria-label="Điều hướng chính"><a href="index.html"><span>⌂</span>Trang chủ</a><a href="excel-race.html"><span>▦</span>Excel Arena</a><button type="button" id="avpSidebarOpenReview"><span>☆</span>Đánh giá website</button><button type="button" id="avpSidebarOpenSurvey"><span>▤</span>Khảo sát ý kiến</button><button type="button" id="avpSidebarOpenAdminChat"><span>✉</span>Chat với Admin</button><button type="button" id="avpSidebarOpenAI"><span>✧</span>Chat với AI</button><a href="account.html"><span>⚙</span>Cài đặt</a></nav><div class="side-glow"></div>';
const backdrop=document.createElement("div");backdrop.className="sidebar-backdrop avp-global-sidebar-backdrop";backdrop.id="sidebarBackdrop";backdrop.setAttribute("aria-hidden","true");
document.body.append(trigger,aside,backdrop);
aside.querySelector("#avpSidebarOpenReview")?.addEventListener("click",()=>window.AVPSiteReview?.open?.());
aside.querySelector("#avpSidebarOpenSurvey")?.addEventListener("click",()=>window.AVPResearchSurvey?.open?.());
aside.querySelector("#avpSidebarOpenAdminChat")?.addEventListener("click",()=>{
 window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"chat",source:"sidebar"}}));
 window.AVPAdminChatOpen?.();
 window.dispatchEvent(new CustomEvent("avp:admin-chat-request-open"));
});
aside.querySelector("#avpSidebarOpenAI")?.addEventListener("click",()=>{
 window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"aihub"}}));
 window.dispatchEvent(new CustomEvent("avp:open-ai-chat"));
});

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