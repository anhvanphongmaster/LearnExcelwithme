(()=>{"use strict";
const $=id=>document.getElementById(id);
const parse=(key,fallback)=>{try{const v=JSON.parse(localStorage.getItem(key));return v??fallback}catch(_){return fallback}};
const arr=v=>Array.isArray(v)?v:(v&&typeof v==="object"?Object.values(v):[]);
const clean=s=>String(s??"").replace(/[<>]/g,"").trim();
let user=null;let selectedAvatar="initial";let uploadedAvatar="";let uploadedFile=null;let savedAvatarPath="initial";let communityBio="";
function displayName(u){return clean(u?.user_metadata?.display_name||u?.user_metadata?.full_name||u?.email?.split("@")[0]||"Người học")}
function setIdentity(){const n=displayName(user);$("accountName").textContent=n;$("accountEmail").textContent=user?.email||"Chưa đăng nhập";$("accountStatus").textContent=user?"Đã đăng nhập":"Khách";$("displayName").value=n;$("accountEmailInput").value=user?.email||"";const action=$("logoutAccount");if(action){action.textContent=user?"Đăng xuất":"Đăng nhập";action.disabled=false;action.classList.toggle("account-login",!user);action.classList.toggle("account-logout",!!user);action.setAttribute("aria-label",user?"Đăng xuất tài khoản":"Đăng nhập tài khoản");}renderAvatar();}
function renderAvatar(){const node=$("accountAvatar");if(!node)return;const initial=Array.from(displayName(user))[0]?.toLocaleUpperCase("vi-VN")||"A";const initialButton=document.querySelector('.avatar-preset[data-avatar="initial"]');if(initialButton){initialButton.textContent=initial;initialButton.setAttribute("aria-label","Chữ cái đầu tên "+displayName(user));}const uploadButton=document.querySelector('.avatar-preset[data-avatar="upload"]');if(uploadButton){uploadButton.innerHTML=uploadedAvatar?'<img src="'+uploadedAvatar+'" alt="Ảnh đã tải lên">':'<span class="avatar-upload-placeholder"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="15" r="9" fill="currentColor"/><path d="M7 42c1-10 7-16 17-16s16 6 17 16" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>';}node.innerHTML="";if(uploadedAvatar){const img=document.createElement("img");img.src=uploadedAvatar;img.alt="Ảnh đại diện";node.append(img);}else{node.textContent=selectedAvatar==="initial"?initial:selectedAvatar;}document.querySelectorAll(".avatar-preset").forEach(b=>b.classList.toggle("is-selected",b.dataset.avatar==="upload"?!!uploadedAvatar:(b.dataset.avatar===selectedAvatar&&!uploadedAvatar)));}
function switchTab(name){document.querySelectorAll(".account-tab").forEach(b=>b.classList.toggle("is-active",b.dataset.tab===name));document.querySelectorAll(".account-panel").forEach(p=>p.classList.toggle("is-active",p.id==="panel-"+name));}
function countCompleted(){const keys=["avp_playground_completed_v1","avp_recent_lessons_v1","avp_learning_events_v1","avp_learning_history_v2"];const seen=new Set();keys.forEach(k=>arr(parse(k,[])).forEach(x=>{if(x&&typeof x==="object"&&(x.completed||x.status==="completed"||x.type==="lesson_completed"))seen.add(String(x.id||x.lesson_id||x.title||JSON.stringify(x)));}));return seen.size}
let learningKpis={lessons:0,formulas:0,shortcuts:0,videos:0,practice:null,practiceCount:0,arena:null};
function renderKpiCards(target,items){
 const el=$(target);if(!el)return;
 el.innerHTML=items.map(([icon,value,label,detail])=>'<article class="account-kpi"><span class="account-kpi-icon">'+icon+'</span><div class="account-kpi-copy"><strong>'+value+'</strong><span>'+label+'</span><small>'+detail+'</small></div></article>').join("");
}
function renderAchievements(){
 const k=learningKpis;
 renderKpiCards("accountStats",[
  ["▣",Number(k.lessons).toLocaleString("vi-VN"),"Bài học hoàn thành","Ghi nhận từ chương trình 12 chương"],
  ["✓",k.practice===null?"—":Number(k.practice).toLocaleString("vi-VN",{maximumFractionDigits:1})+"/100","Điểm bài tập tự chấm",k.practiceCount+" bài đã được chấm"],
  ["♜",k.arena===null?"—":Number(k.arena).toLocaleString("vi-VN"),"Điểm Excel Arena","Thành tích cá nhân, không đưa lên bảng xếp hạng"]
 ]);
}
function renderCollection(){
 const k=learningKpis;
 renderKpiCards("accountCollection",[
  ["ƒx",Number(k.formulas).toLocaleString("vi-VN"),"Công thức đã học","Đã đánh dấu hoàn thành trong thư viện"],
  ["⌨",Number(k.shortcuts).toLocaleString("vi-VN"),"Phím tắt đã học","Đã đánh dấu hoàn thành trong thư viện"],
  ["▷",Number(k.videos).toLocaleString("vi-VN"),"Video đã mở","Lượt mở video được hệ thống ghi nhận"]
 ]);
}
async function loadLearningKpis(){
 if(!user||!window.avpSupabase)return;
 const sb=window.avpSupabase;let rows=[];
 try{
  const cached=JSON.parse(localStorage.getItem("avp_content_state_cache_v1:"+user.id)||"[]");
  if(Array.isArray(cached))rows=cached;
 }catch(_){}
 try{
  const r=await sb.from("avp_user_content_state").select("*").eq("user_id",user.id);
  if(!r.error){const m=new Map(rows.map(x=>[x.content_id,x]));(r.data||[]).forEach(x=>m.set(x.content_id,x));rows=Array.from(m.values());}
 }catch(_){}
 const completed=type=>rows.filter(x=>x.content_type===type&&x.is_completed);
 const operations=completed("operation").filter(x=>/^operation-C\\d+L/.test(String(x.content_id||"")));
 const formulaIds=new Set(completed("formula").map(x=>String(x.content_id||"").replace(/^formula-/,"")));
 const shortcutIds=new Set(completed("shortcut").map(x=>String(x.content_id||"").replace(/^shortcut-/,"")));
 try{
  const lp=await sb.from("learner_progress_v1").select("progress").eq("user_id",user.id).maybeSingle();
  const progress=lp.data&&lp.data.progress||{};
  ["avp_formula_library_catalog_v2","avp_shortcut_library_v1"].forEach((key,i)=>{
   let v=progress[key];if(typeof v==="string"){try{v=JSON.parse(v)}catch(_){v=null}}
   if(Array.isArray(v&&v.completed))v.completed.forEach(id=>(i===0?formulaIds:shortcutIds).add(String(id)));
  });
 }catch(_){}
 let submissions=[];
 try{const g=await sb.rpc("practice_grader_my_submissions_v18");if(!g.error&&Array.isArray(g.data))submissions=g.data;}catch(_){}
 const scored=submissions.filter(x=>x.score!==null&&x.score!==undefined&&Number.isFinite(Number(x.score)));
 const average=scored.length?scored.reduce((sum,x)=>sum+Number(x.score),0)/scored.length:null;
 let arenaScore=null;
 try{const a=await sb.rpc("arena_my_score_v1",{p_topic:"mixed"});const mine=Array.isArray(a.data)?a.data[0]:null;if(!a.error&&mine&&mine.best_score!==null&&mine.best_score!==undefined)arenaScore=Number(mine.best_score);}catch(_){}
 learningKpis={lessons:operations.length,formulas:formulaIds.size,shortcuts:shortcutIds.size,videos:completed("video").length,practice:average,practiceCount:scored.length,arena:arenaScore};
 renderAchievements();renderCollection();
}
const PREF_KEY="avp_user_preferences_v1";
const DEFAULT_PREFS={sidebarDim:true,reduceMotion:false};
function readPreferences(){try{return{...DEFAULT_PREFS,...JSON.parse(localStorage.getItem(PREF_KEY)||"{}")}}catch(_){return{...DEFAULT_PREFS}}}
function applyPreferences(p){document.body.classList.toggle("avp-reduce-motion",!!p.reduceMotion);document.documentElement.dataset.avpSidebarDim=p.sidebarDim===false?"off":"on";}
function showPreferenceStatus(message,kind="saved"){const node=$("preferencesFeedback");if(!node)return;node.classList.toggle("is-error",kind==="error");node.innerHTML="<i></i>"+message;}
function savePreferences(next){try{localStorage.setItem(PREF_KEY,JSON.stringify(next));applyPreferences(next);window.dispatchEvent(new CustomEvent("avp:preferences-changed",{detail:next}));showPreferenceStatus("Đã lưu tự động");}catch(_){showPreferenceStatus("Không thể lưu cài đặt","error");}}
function switchSettingsView(name){document.querySelectorAll(".settings-nav-item").forEach(b=>b.classList.toggle("is-active",b.dataset.settingsView===name));document.querySelectorAll(".settings-view").forEach(v=>v.classList.toggle("is-active",v.id==="settings-view-"+name));}
function initPreferences(){
 const p=readPreferences(),dim=$("prefSidebarDim"),motion=$("prefReduceMotion"),reset=$("resetPreferences");
 if(!dim||!motion)return;
 dim.checked=p.sidebarDim!==false;motion.checked=!!p.reduceMotion;applyPreferences(p);
 const update=()=>savePreferences({sidebarDim:dim.checked,reduceMotion:motion.checked});
 dim.addEventListener("change",update);motion.addEventListener("change",update);
 document.querySelectorAll(".settings-nav-item").forEach(b=>b.addEventListener("click",()=>switchSettingsView(b.dataset.settingsView)));
 if(reset)reset.addEventListener("click",()=>{dim.checked=DEFAULT_PREFS.sidebarDim;motion.checked=DEFAULT_PREFS.reduceMotion;savePreferences({...DEFAULT_PREFS});switchSettingsView("appearance");});
}
async function loadUser(){
 const wait=(ms)=>new Promise(resolve=>setTimeout(resolve,ms));
 for(let i=0;i<80&&!window.avpSupabase;i++)await wait(100);
 const sb=window.avpSupabase;
 if(!sb){user=null;setIdentity();$("accountStatus").textContent="Khách";$("accountFeedback").textContent="Dịch vụ tài khoản chưa kết nối. Bạn vẫn có thể chuyển đến trang đăng nhập.";return;}
 try{
  const sessionResult=await Promise.race([sb.auth.getSession(),wait(10000).then(()=>({error:new Error("AUTH_TIMEOUT")}))]);
  if(sessionResult.error)throw sessionResult.error;
  user=sessionResult.data?.session?.user||null;
  if(!user){setIdentity();$("accountFeedback").textContent="Phiên đăng nhập chưa tồn tại. Hãy đăng nhập lại.";return;}
  setIdentity();
  $("accountStatus").textContent="Đang đồng bộ hồ sơ…";
  const profileResult=await Promise.race([
   sb.rpc("community_user_profile_get",{p_user_id:user.id}),
   wait(10000).then(()=>({error:new Error("PROFILE_TIMEOUT")}))
  ]);
  if(profileResult.error)throw profileResult.error;
  const cp=Array.isArray(profileResult.data)?profileResult.data[0]:profileResult.data;
  communityBio=cp?.bio||"";
  savedAvatarPath=cp?.avatar_path||"initial";
  if(savedAvatarPath.startsWith("emoji:")){selectedAvatar=savedAvatarPath.slice(6);uploadedAvatar="";}
  else if(savedAvatarPath!=="initial"&&savedAvatarPath){
   selectedAvatar="uploaded";
   const {data:urlData}=sb.storage.from("community-avatars").getPublicUrl(savedAvatarPath);
   uploadedAvatar=urlData?.publicUrl||"";
  }else{selectedAvatar="initial";uploadedAvatar="";}
  setIdentity();
  $("accountStatus").textContent="Đã kết nối";
 }catch(e){
  if(!user)setIdentity();
  $("accountStatus").textContent=user?"Chưa đồng bộ được hồ sơ":"Khách";
  $("accountFeedback").textContent="Tài khoản đã tải nhưng hồ sơ chưa đồng bộ: "+clean(e.message||"Lỗi kết nối");
  console.warn("Account profile load",e);
 }
}
async function save(){if(!user||!window.avpSupabase){$("accountFeedback").textContent="Hãy đăng nhập trước khi lưu.";return}const sb=window.avpSupabase;const name=clean($("displayName").value).slice(0,60);if(!name){$("accountFeedback").textContent="Tên hiển thị không được để trống.";return}const btn=$("saveAccount");btn.disabled=true;btn.textContent="Đang lưu…";try{
 let avatarPath=savedAvatarPath||"initial";
 if(uploadedFile){const path=user.id+"/account-"+Date.now()+".jpg";const {error}=await sb.storage.from("community-avatars").upload(path,uploadedFile,{contentType:"image/jpeg",cacheControl:"3600",upsert:false});if(error)throw error;avatarPath=path;}
 else if(selectedAvatar!=="uploaded")avatarPath=selectedAvatar==="initial"?"initial":"emoji:"+selectedAvatar;
 const {data:communityData,error:communityError}=await sb.rpc("community_user_profile_get",{p_user_id:user.id});
 if(communityError)throw communityError;const community=Array.isArray(communityData)?communityData[0]:communityData;
 const {error:rpcError}=await sb.rpc("community_user_profile_update",{p_avatar_path:avatarPath,p_bio:community?.bio??communityBio??null});
 if(rpcError)throw rpcError;
 const {data:profile,error:profileError}=await sb.from("profiles").upsert({id:user.id,display_name:name,avatar:avatarPath,updated_at:new Date().toISOString()},{onConflict:"id"});
 if(profileError)throw profileError;
 const {data,error}=await sb.auth.updateUser({data:{...user.user_metadata,display_name:name,avatar_choice:selectedAvatar}});
 if(error)throw error;user=data.user||user;savedAvatarPath=avatarPath;uploadedFile=null;communityBio=community?.bio||communityBio;setIdentity();$("accountFeedback").textContent="Đã lưu hồ sơ và đồng bộ avatar với Cộng đồng.";window.dispatchEvent(new CustomEvent("avp:auth-changed"));
 }catch(e){$("accountFeedback").textContent="Lưu thất bại: "+clean(e.message||"Lỗi kết nối");}finally{btn.disabled=false;btn.textContent="Lưu thay đổi"}}
function chooseAvatar(value){selectedAvatar=value;uploadedAvatar="";uploadedFile=null;renderAvatar();$("avatarHint").textContent="Đã chọn avatar. Nhấn Lưu thay đổi để đồng bộ với Cộng đồng và Chat Admin.";}
function uploadAvatar(file){if(!file)return;if(!/^image\/(png|jpeg|webp)$/.test(file.type)){$("avatarHint").textContent="Chỉ nhận ảnh PNG, JPG hoặc WEBP.";return;}if(file.size>8*1024*1024){$("avatarHint").textContent="Ảnh gốc cần nhỏ hơn 8 MB.";return;}const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const canvas=document.createElement("canvas");const size=320;const scale=Math.min(1,size/Math.max(img.width,img.height));canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));canvas.getContext("2d").drawImage(img,0,0,canvas.width,canvas.height);canvas.toBlob(blob=>{if(!blob){$("avatarHint").textContent="Không thể xử lý ảnh.";return;}uploadedFile=blob;uploadedAvatar=URL.createObjectURL(blob);selectedAvatar="uploaded";renderAvatar();$("avatarHint").textContent="Ảnh đã tối ưu. Nhấn Lưu thay đổi để đồng bộ lên tài khoản.";}, "image/jpeg",.82);};img.onerror=()=>$("avatarHint").textContent="Không thể đọc ảnh này.";img.src=reader.result;};reader.readAsDataURL(file);}
async function logout(){if(!user){location.href="auth.html?tab=login";return;}if(window.avpLogout){await window.avpLogout();return;}if(window.avpSupabase){await window.avpSupabase.auth.signOut({scope:"local"});}location.href="index.html";}
document.addEventListener("DOMContentLoaded",()=>{document.querySelectorAll(".account-tab").forEach(b=>b.addEventListener("click",()=>switchTab(b.dataset.tab)));$("saveAccount").addEventListener("click",save);document.querySelectorAll(".avatar-preset").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.avatar==="upload")$("avatarFile").click();else chooseAvatar(b.dataset.avatar);}));$("avatarFile").addEventListener("change",e=>uploadAvatar(e.target.files?.[0]));$("logoutAccount").addEventListener("click",logout);renderAchievements();renderCollection();initPreferences();loadUser().then(loadLearningKpis);});
})();