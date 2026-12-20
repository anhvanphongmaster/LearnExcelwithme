/* Global auth bootstrap: new pages using the shared AVP sidebar inherit the login guard.
   The authentication page itself must never receive the guard, or it redirects to itself. */
(()=>{
  const currentFile=(location.pathname.split("/").pop()||"").toLowerCase();
  if(currentFile==="auth.html") return;
  if(document.querySelector('script[data-avp-global-auth-guard="1"]')) return;
  document.documentElement.classList.add("avp-auth-pending");
  if(!document.getElementById("avp-global-auth-pending-style")){
    const style=document.createElement("style");
    style.id="avp-global-auth-pending-style";
    style.textContent="html.avp-auth-pending body{visibility:hidden!important}";
    document.head.appendChild(style);
  }
  const loadGuard=()=>{
    if(document.querySelector('script[data-avp-global-auth-guard="1"]')) return;
    const guard=document.createElement("script");
    guard.type="module";
    guard.src=new URL("auth-guard.js?v=20261220-auth-hard-exclude2",document.currentScript?.src||location.href).href;
    guard.dataset.avpGlobalAuthGuard="1";
    document.head.appendChild(guard);
  };
  if(window.AVP_SUPABASE_CONFIG){loadGuard();return;}
  if(!document.querySelector('script[data-avp-global-auth-config="1"]')){
    const config=document.createElement("script");
    config.src=new URL("supabase-config.js?v=20261220-global-auth1",document.currentScript?.src||location.href).href;
    config.dataset.avpGlobalAuthConfig="1";
    config.onload=loadGuard;
    config.onerror=loadGuard;
    document.head.appendChild(config);
  }else{
    const existing=document.querySelector('script[data-avp-global-auth-config="1"]');
    if(existing.dataset.loaded==="1"||window.AVP_SUPABASE_CONFIG) loadGuard();
    else { existing.addEventListener("load",loadGuard,{once:true}); existing.addEventListener("error",loadGuard,{once:true}); }
  }
})();
/* AVP GLOBAL NAVIGATION — one shared drawer for every page. */
(()=>{"use strict";
if(window.self!==window.top||window.__AVP_GLOBAL_NAV_V2__)return;
window.__AVP_GLOBAL_NAV_V2__=true;
const path=(location.pathname.split("/").pop()||"index.html").toLowerCase();
const home=path==="index.html";
document.body.classList.add(home?"avp-home-page":"avp-inner-page");
function getAVPPreferences(){try{return{sidebarDim:true,reduceMotion:false,...JSON.parse(localStorage.getItem("avp_user_preferences_v1")||"{}")}}catch(_){return{sidebarDim:true,reduceMotion:false}}}
function applyAVPPreferences(){const p=getAVPPreferences();document.documentElement.dataset.avpSidebarDim=p.sidebarDim===false?"off":"on";document.body.classList.toggle("avp-reduce-motion",!!p.reduceMotion);}
applyAVPPreferences();
window.addEventListener("storage",e=>{if(e.key==="avp_user_preferences_v1")applyAVPPreferences()});
window.addEventListener("avp:preferences-changed",applyAVPPreferences);

/* Remove every legacy navigation implementation before mounting the shared one. */
document.querySelectorAll(".top-simple-nav,.top-mobile-toggle,.sidebar-toggle,.sidebar,.sidebar-backdrop,.top-simple-links").forEach(n=>n.remove());
if(!home){
 document.querySelectorAll(".app-shell > .topbar,body > header.topbar").forEach(n=>{
  if(n.querySelector(".brand,.global-search,.top-actions"))n.remove();
 });
}
const trigger=document.createElement("button");
trigger.className="avp-global-menu-toggle";
trigger.type="button";
trigger.setAttribute("aria-label","Mở menu");
trigger.setAttribute("aria-expanded","false");
trigger.innerHTML='<span aria-hidden="true">☰</span>';

const aside=document.createElement("aside");
aside.className="avp-global-sidebar";
aside.setAttribute("aria-label","Điều hướng chính");
aside.innerHTML='<nav class="avp-global-primary-nav">'+
'<a href="index.html" data-page="index.html"><span>⌂</span>Trang chủ</a>'+
'<button type="button" id="avpSidebarOpenAdminChat" data-action="admin-chat"><span>✉</span>Chat với Admin</button>'+
'<button type="button" id="avpSidebarOpenAI" data-action="ai-chat"><span>✧</span>Chat với AI</button>'+
'<a href="excel-race.html" data-page="excel-race.html"><span>▦</span>Excel Arena</a>'+
'<button type="button" data-action="reference-library"><span>▱</span>Tài liệu tham khảo</button>'+
'<a href="/LearnExcelwithme/settings.html" data-page="settings.html" data-settings-link="1"><span>⚙</span>Cài đặt</a>'+
'<div class="avp-global-nav-divider" role="separator"></div>'+
'<div class="avp-global-nav-group-label">ĐÓNG GÓP &amp; PHẢN HỒI</div>'+
'<button type="button" id="avpSidebarOpenReview" data-action="review"><span>☆</span>Đánh giá website</button>'+
'<button type="button" id="avpSidebarOpenSurvey" data-action="survey"><span>▤</span>Khảo sát ý kiến</button>'+
'<div class="avp-global-nav-divider" role="separator"></div>'+
'<div class="avp-global-nav-group-label">THÔNG TIN</div>'+
'<a href="terms-privacy.html" data-page="terms-privacy.html"><span>§</span>Điều khoản &amp; quyền riêng tư</a>'+
'</nav><div class="avp-global-side-glow" aria-hidden="true"></div>';
const backdrop=document.createElement("button");
backdrop.type="button";
backdrop.className="avp-global-sidebar-backdrop";
backdrop.setAttribute("aria-label","Đóng menu");
backdrop.tabIndex=-1;
if(home){
 const bar=document.querySelector(".app-shell > .topbar,body > header.topbar");
 if(bar)bar.insertBefore(trigger,bar.firstChild);else document.body.append(trigger);
}else document.body.append(trigger);
document.body.append(backdrop,aside);

function setOpen(open){
 document.body.classList.toggle("avp-global-sidebar-open",!!open);
 trigger.setAttribute("aria-expanded",String(!!open));
 trigger.setAttribute("aria-label",open?"Đóng menu":"Mở menu");
 trigger.innerHTML=open?'<span aria-hidden="true">×</span>':'<span aria-hidden="true">☰</span>';
}
trigger.addEventListener("click",()=>setOpen(!document.body.classList.contains("avp-global-sidebar-open")));
 /* Fade the menu affordance only after five seconds of inactivity. */
 let idleTimer=0;
 const clearIdle=()=>{
  trigger.classList.remove("is-idle");
  window.clearTimeout(idleTimer);
  if(!document.body.classList.contains("avp-global-sidebar-open")&&getAVPPreferences().sidebarDim!==false){
   idleTimer=window.setTimeout(()=>trigger.classList.add("is-idle"),5000);
  }
 };
 ["pointerdown","pointermove","touchstart","keydown","focusin"].forEach(type=>{
  window.addEventListener(type,clearIdle,{passive:true});
 });
 const idleObserver=new MutationObserver(()=>{
  if(document.body.classList.contains("avp-global-sidebar-open"))clearIdle();
  else clearIdle();
 });
 idleObserver.observe(document.body,{attributes:true,attributeFilter:["class"]});
 clearIdle();
 
backdrop.addEventListener("click",()=>setOpen(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")setOpen(false)});
aside.querySelectorAll("a[data-page]").forEach(a=>{
 if(a.dataset.page===path){a.classList.add("active");a.setAttribute("aria-current","page")}
 a.addEventListener("click",e=>{
  setOpen(false);
  if(a.dataset.settingsLink==="1"){
   e.preventDefault();e.stopImmediatePropagation();
   window.location.assign("https://anhvanphongmaster.github.io/LearnExcelwithme/settings.html?from=sidebar");
  }
 });
});
aside.addEventListener("click",e=>{
 const b=e.target.closest("button[data-action]");if(!b)return;
 setOpen(false);
 switch(b.dataset.action){
  case "reference-library":
   window.dispatchEvent(new CustomEvent("avp:open-reference-library"));
   break;
  case "review":
   if(window.AVPSiteReview?.open)window.AVPSiteReview.open();
   else window.dispatchEvent(new CustomEvent("avp:open-site-review"));
   break;
  case "survey":
   if(window.AVPResearchSurvey?.open)window.AVPResearchSurvey.open();
   else window.dispatchEvent(new CustomEvent("avp:open-research-survey"));
   break;
  case "admin-chat":
   window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"chat",source:"global-sidebar"}}));
   if(window.AVPAdminChatOpen)window.AVPAdminChatOpen();
   else {window.dispatchEvent(new CustomEvent("avp:admin-chat-request-open"));let tries=0;const timer=setInterval(()=>{if(window.AVPAdminChatOpen){clearInterval(timer);window.AVPAdminChatOpen()}else if(++tries>=80)clearInterval(timer)},100)}
   break;
  case "ai-chat":
   window.dispatchEvent(new CustomEvent("avp:surface-open",{detail:{surface:"aihub"}}));
   window.dispatchEvent(new CustomEvent("avp:open-ai-chat"));
   if(window.AVPAIChat?.open)window.AVPAIChat.open();
   else {let tries=0;const timer=setInterval(()=>{if(window.AVPAIChat?.open){clearInterval(timer);window.AVPAIChat.open()}else if(++tries>=60)clearInterval(timer)},100)}
   break;
 }
});
window.AVPGlobalSidebar={open:()=>setOpen(true),close:()=>setOpen(false),version:2};
})();