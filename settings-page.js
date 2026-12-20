(()=>{"use strict";
const KEY="avp_user_preferences_v1",DEFAULTS={sidebarDim:true,reduceMotion:false};
const $=id=>document.getElementById(id);
function read(){try{return{...DEFAULTS,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch(_){return{...DEFAULTS}}}
function apply(p){document.body.classList.toggle("avp-reduce-motion",!!p.reduceMotion);document.documentElement.dataset.avpSidebarDim=p.sidebarDim===false?"off":"on";}
function status(message,error=false){const n=$("preferencesFeedback");if(!n)return;n.classList.toggle("is-error",error);n.innerHTML="<i></i>"+message;}
function save(p){try{localStorage.setItem(KEY,JSON.stringify(p));apply(p);window.dispatchEvent(new CustomEvent("avp:preferences-changed",{detail:p}));status("Đã lưu tự động")}catch(_){status("Không thể lưu cài đặt",true)}}
function show(name){document.querySelectorAll(".settings-nav-item").forEach(b=>b.classList.toggle("is-active",b.dataset.settingsView===name));document.querySelectorAll(".settings-view").forEach(v=>v.classList.toggle("is-active",v.id==="settings-view-"+name));}
document.addEventListener("DOMContentLoaded",()=>{const p=read(),dim=$("prefSidebarDim"),motion=$("prefReduceMotion");if(!dim||!motion)return;dim.checked=p.sidebarDim!==false;motion.checked=!!p.reduceMotion;apply(p);const update=()=>save({sidebarDim:dim.checked,reduceMotion:motion.checked});dim.addEventListener("change",update);motion.addEventListener("change",update);document.querySelectorAll(".settings-nav-item").forEach(b=>b.addEventListener("click",()=>show(b.dataset.settingsView)));$("resetPreferences")?.addEventListener("click",()=>{dim.checked=DEFAULTS.sidebarDim;motion.checked=DEFAULTS.reduceMotion;save({...DEFAULTS});show("appearance")});});
})();