import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const SUPABASE_URL="https://itnnbyhlpfredaqyhlpr.supabase.co";
const SUPABASE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml0bm5ieWhscGZyZWRhcXlobHByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY1Nzg1OTIsImV4cCI6MjEwMjE1NDU5Mn0.tpi8SuesLRFTHpOQ54KKQSHHnL7RxNsIuqByEBcUxxk";
const supabase=createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
const $=id=>document.getElementById(id);
const gateMsg=$("gateMsg"),loginLink=$("loginLink");
function deny(msg,login=false){gateMsg.textContent=msg;loginLink.hidden=!login;}
async function authorize(){
 const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 let session=null,lastAuthError=null;
 // Dùng chung session website; đợi hydrate và thử refresh nếu cần.
 const deadline=Date.now()+12000;
 while(Date.now()<deadline){
  try{
   const {data,error}=await supabase.auth.getSession();
   if(error)lastAuthError=error;
   session=data?.session||null;
   if(session?.user)break;
  }catch(e){lastAuthError=e;}
  await wait(200);
 }
 if(!session?.user){
  try{
   const {data,error}=await supabase.auth.refreshSession();
   if(error)lastAuthError=error;
   session=data?.session||null;
  }catch(e){lastAuthError=e;}
 }
 if(!session?.user){
  deny("Chưa có phiên đăng nhập trên thiết bị này. Hãy đăng nhập website bằng tài khoản Admin, sau đó mở lại Desk Clock."+(lastAuthError?.message?" ("+lastAuthError.message+")":""),true);
  return false;
 }
 // Xác thực danh tính với Supabase trước khi kiểm tra quyền.
 try{
  const {data,error}=await supabase.auth.getUser();
  if(!error&&data?.user)session.user=data.user;
 }catch(e){console.warn("Desk Clock getUser",e);}
 let rpcError=null,profileError=null,isAdmin=false;
 try{
  const {data,error}=await supabase.rpc("is_admin_user");
  if(error)rpcError=error;
  else isAdmin=data===true;
 }catch(e){rpcError=e;}
 if(!isAdmin){
  try{
   const {data,error}=await supabase.from("profiles").select("is_admin").eq("id",session.user.id).maybeSingle();
   if(error)profileError=error;
   else isAdmin=data?.is_admin===true;
  }catch(e){profileError=e;}
 }
 if(!isAdmin){
  const detail=profileError?.message||rpcError?.message||"RPC và hồ sơ đều không xác nhận quyền Admin";
  deny("Đã đăng nhập ("+(session.user.email||session.user.id)+") nhưng chưa xác minh được quyền Admin: "+detail,true);
  console.error("Desk Clock authorization",{userId:session.user.id,rpcError,profileError});
  return false;
 }
 $("gate").hidden=true;$("app").hidden=false;return true;
}
try{if(await authorize())boot();}catch(e){deny("Không thể xác minh quyền quản trị. Kiểm tra kết nối rồi tải lại.");console.error(e);}
supabase.auth.onAuthStateChange((event)=>{if(event==="SIGNED_OUT")location.reload();});
function boot(){
 clock();setInterval(clock,250);battery();loadWeather();loadAnalytics();loadGallery();
 setInterval(loadWeather,30*60*1000);setInterval(loadAnalytics,5*60*1000);setupSwipe();setupDots();setupTools();
 $("note").value=localStorage.getItem("avpDeskNote")||"";
 $("note").addEventListener("input",e=>localStorage.setItem("avpDeskNote",e.target.value));
 document.addEventListener("visibilitychange",()=>{if(!document.hidden){clock();loadWeather();loadAnalytics();}});
}
function clock(){const d=new Date();$("time").textContent=new Intl.DateTimeFormat("vi-VN",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false,timeZone:"Asia/Ho_Chi_Minh"}).format(d);$("date").textContent=new Intl.DateTimeFormat("vi-VN",{weekday:"long",day:"2-digit",month:"long",year:"numeric",timeZone:"Asia/Ho_Chi_Minh"}).format(d);}
async function battery(){if(!navigator.getBattery)return;try{const b=await navigator.getBattery();const draw=()=>{const v=Math.round(b.level*100)+"%";$("battery").textContent=v;$("batteryLarge").textContent=v;$("charging").textContent=b.charging?"Đang sạc":"Đang dùng pin";};draw();b.addEventListener("levelchange",draw);b.addEventListener("chargingchange",draw);}catch{}}
const wxCode=c=>c===0?["☀️","Trời quang"]:c<=2?["🌤️","Ít mây"]:c===3?["☁️","Nhiều mây"]:c<=48?["🌫️","Sương mù"]:c<=57?["🌦️","Mưa phùn"]:c<=67?["🌧️","Mưa"]:c<=77?["❄️","Tuyết"]:c<=82?["🌦️","Mưa rào"]:["⛈️","Dông"];
function outdoorAdvice(c,h,uv,rain,wind){
 const tips=[];
 if(rain>=60)tips.push("Mang ô hoặc áo mưa");
 else if(rain>=30)tips.push("Nên mang ô gấp");
 if(uv>=6)tips.push("Dùng kem chống nắng và che chắn");
 else if(uv>=3)tips.push("Nên che nắng nếu ở ngoài lâu");
 if(c.apparent_temperature>=35)tips.push("Trời nóng, mang nước và hạn chế đi lâu");
 if(c.apparent_temperature<=18)tips.push("Mang áo khoác");
 if(wind>=30)tips.push("Gió mạnh, chú ý khi đi xe");
 if(c.weather_code>=95)tips.push("Có dông, nên hoãn hoạt động ngoài trời");
 return tips.length?tips.join(" · "):"Thời tiết khá thuận lợi để ra ngoài. Mang nước và kiểm tra lại trước khi đi.";
}
async function loadWeather(){
 if(!navigator.geolocation){$("locationState").textContent="Thiết bị không hỗ trợ GPS";return;}
 $("locationState").textContent="Đang lấy vị trí…";
 navigator.geolocation.getCurrentPosition(async pos=>{
  try{
   const {latitude:lat,longitude:lon}=pos.coords;
   const url="https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,precipitation_probability,weather_code,uv_index&daily=uv_index_max,precipitation_probability_max&forecast_days=2&timezone=Asia%2FBangkok";
   const r=await fetch(url);if(!r.ok)throw Error("Không lấy được dữ liệu thời tiết");const j=await r.json(),c=j.current,[icon,desc]=wxCode(c.weather_code);
   $("locationState").textContent="Đã xác định vị trí";$("wIcon").textContent=icon;$("temp").textContent=Math.round(c.temperature_2m)+"°";$("wDesc").textContent=desc;
   $("feels").textContent=Math.round(c.apparent_temperature)+"°";$("humidity").textContent=c.relative_humidity_2m+"%";$("wind").textContent=Math.round(c.wind_speed_10m)+" km/h";$("uv").textContent=j.daily.uv_index_max?.[0]??"—";
   $("weatherAdvice").textContent=outdoorAdvice(c,c.relative_humidity_2m,currentUv,currentRain,c.wind_speed_10m);
   $("weatherUpdated").textContent="Cập nhật "+new Intl.DateTimeFormat("vi-VN",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Ho_Chi_Minh"}).format(new Date());
   const now=new Date(),times=j.hourly.time.map(t=>new Date(t)),nearest=times.reduce((best,t,i)=>Math.abs(t-now)<Math.abs(times[best]-now)?i:best,0),currentRain=j.hourly.precipitation_probability[nearest]??0,currentUv=j.hourly.uv_index[nearest]??(j.daily.uv_index_max?.[0]??0),future=times.map((t,i)=>({t,i})).filter(x=>x.t>=new Date(now.getTime()-30*60*1000));
   const chosen=[];for(const x of future){if(!chosen.length||x.t-chosen[chosen.length-1].t>=2.5*3600000)chosen.push(x);if(chosen.length===6)break;}
   $("forecast").innerHTML=chosen.map(({t,i})=>{const [ic]=wxCode(j.hourly.weather_code[i]);const rain=j.hourly.precipitation_probability[i]??0,uv=j.hourly.uv_index[i]??0,temp=j.hourly.temperature_2m[i];let note=rain>=50?"Mang ô":uv>=6?"Chống nắng":temp<=18?"Áo khoác":"Ổn";return '<div class="hour"><small>'+new Intl.DateTimeFormat("vi-VN",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Ho_Chi_Minh"}).format(t)+'</small><span>'+ic+'</span><strong>'+Math.round(temp)+'°</strong><em>'+rain+'% mưa</em><small>'+note+'</small></div>';}).join("");
  }catch(e){$("wDesc").textContent="Không tải được dự báo";$("weatherAdvice").textContent="Kiểm tra kết nối Internet rồi thử cập nhật lại.";console.warn(e);}
 },err=>{$("locationState").textContent="Chưa cấp quyền GPS";$("wDesc").textContent="Cấp quyền vị trí để xem dự báo";$("weatherAdvice").textContent="Cho phép truy cập vị trí trong cài đặt trình duyệt hoặc ứng dụng.";},{enableHighAccuracy:true,timeout:15000,maximumAge:1800000});
}
async function loadAnalytics(){
 try{
  const {data,error}=await supabase.rpc("avp_desk_clock_analytics");if(error)throw error;if(!data)throw Error("Chưa có dữ liệu");
  $("visitsToday").textContent=Number(data.page_views_today||0).toLocaleString("vi-VN");
  $("uniqueToday").textContent=Number(data.unique_visitors_today||0).toLocaleString("vi-VN");
  const pages=data.top_pages||[],top=pages[0];$("topPage").textContent=top?.path||"Chưa có dữ liệu";$("topPageCount").textContent=top?top.views.toLocaleString("vi-VN")+" lượt xem":"Chưa ghi nhận lượt xem";
  const days=data.daily_views||[],max=Math.max(1,...days.map(x=>Number(x.views)||0));
  $("visitsChart").innerHTML=days.map(x=>'<div class="bar" title="'+x.day+': '+x.views+' lượt xem" style="height:'+Math.max(5,(Number(x.views)||0)/max*100)+'%"></div>').join("");
  $("analyticsUpdated").textContent="Cập nhật "+new Intl.DateTimeFormat("vi-VN",{hour:"2-digit",minute:"2-digit"}).format(new Date());
  $("eventList").innerHTML=(data.events_today||[]).slice(0,6).map(x=>'<div class="event-row"><span>'+x.event+'</span><b>'+Number(x.total).toLocaleString("vi-VN")+'</b></div>').join("")||'<span class="muted">Chưa có hoạt động</span>';
 }catch(e){$("visitsToday").textContent="—";$("uniqueToday").textContent="—";$("topPage").textContent="Chưa thể tải dữ liệu";$("topPageCount").textContent=e.message||"Lỗi kết nối";console.warn("Analytics",e);}
}
async function loadGallery(){
 const buckets=["community-images","community-avatars"];const items=[];
 for(const bucket of buckets){try{const root=await supabase.storage.from(bucket).list("",{limit:100,sortBy:{column:"created_at",order:"desc"}});if(root.error)throw root.error;for(const entry of root.data||[]){if(!entry.name||entry.name.startsWith("."))continue;let candidates=[];if(!entry.id){const nested=await supabase.storage.from(bucket).list(entry.name,{limit:100,sortBy:{column:"created_at",order:"desc"}});if(nested.error)continue;candidates=(nested.data||[]).filter(x=>x.name&&x.id).map(x=>({...x,fullPath:entry.name+"/"+x.name}));}else candidates=[{...entry,fullPath:entry.name}];for(const f of candidates){const {data:u}=supabase.storage.from(bucket).getPublicUrl(f.fullPath);items.push({name:f.name,bucket,url:u.publicUrl,created:f.created_at});}}}catch(e){console.warn("Gallery "+bucket,e);}}
 $("galleryGrid").innerHTML=items.length?items.map((f,i)=>'<button class="gallery-item" data-index="'+i+'" aria-label="Mở ảnh"><img loading="lazy" src="'+f.url+'" alt="Ảnh thư viện"><span>'+f.name.replace(/[&<>"']/g,"")+'</span></button>').join(""):'<div class="gallery-empty">Chưa có ảnh trong thư viện công khai của website.</div>';
 $("galleryCount").textContent=items.length+" ảnh";
 [...$("galleryGrid").querySelectorAll(".gallery-item")].forEach(b=>b.addEventListener("click",()=>{const f=items[Number(b.dataset.index)];$("photoPreviewImg").src=f.url;$("photoPreview").hidden=false;}));
}
let page=0;const count=5;
function setupDots(){$("dots").innerHTML=Array.from({length:count},(_,i)=>'<button class="page-dot '+(i===0?"active":"")+'" aria-label="Màn hình '+(i+1)+'"></button>').join("");[...$("dots").children].forEach((b,i)=>b.addEventListener("click",()=>go(i)));}
function go(i){page=Math.max(0,Math.min(count-1,i));$("track").style.transform="translateX(-"+page*100+"%)";[...$("dots").children].forEach((b,n)=>b.classList.toggle("active",n===page));}
function setupSwipe(){let x=0,y=0;const el=$("viewport");el.addEventListener("touchstart",e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});el.addEventListener("touchend",e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)go(page+(dx<0?1:-1));},{passive:true});$("photoClose").onclick=()=>$("photoPreview").hidden=true;$("photoPreview").onclick=e=>{if(e.target===$("photoPreview"))$("photoPreview").hidden=true;};}
function setupTools(){
 let running=false,startAt=0,elapsed=0,watchTimer=null;
 $("startWatch").onclick=()=>{if(running){elapsed+=Date.now()-startAt;clearInterval(watchTimer);running=false;$("startWatch").textContent="Tiếp tục";}else{startAt=Date.now();running=true;$("startWatch").textContent="Tạm dừng";watchTimer=setInterval(()=>{const ms=elapsed+Date.now()-startAt;$("stopwatch").textContent=String(Math.floor(ms/60000)).padStart(2,"0")+":"+String(Math.floor(ms/1000)%60).padStart(2,"0");},250);}};
 $("resetWatch").onclick=()=>{clearInterval(watchTimer);running=false;elapsed=0;$("stopwatch").textContent="00:00";$("startWatch").textContent="Bắt đầu";};
 let timerId=null;
 $("startTimer").onclick=()=>{if(timerId){clearInterval(timerId);timerId=null;$("startTimer").textContent="Bắt đầu";$("timerText").textContent="Đã dừng";return;}let left=Math.max(1,Number($("timerMinutes").value)||1)*60;$("startTimer").textContent="Dừng";const draw=()=>{$("timerText").textContent=Math.floor(left/60)+":"+String(left%60).padStart(2,"0");if(left<=0){clearInterval(timerId);timerId=null;$("startTimer").textContent="Bắt đầu";$("timerText").textContent="Đã hết giờ";if("Notification"in window&&Notification.permission==="granted")new Notification("AVP Desk Clock",{body:"Đã hết giờ hẹn."});else if(navigator.vibrate)navigator.vibrate([400,200,400]);}};draw();timerId=setInterval(()=>{left--;draw();},1000);};
 $("fullScreen").onclick=()=>document.documentElement.requestFullscreen?.();
}
