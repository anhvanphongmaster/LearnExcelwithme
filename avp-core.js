/* GLOBAL SIDEBAR SAFETY BOOTSTRAP — ensure navigation exists on every page using AVP core. */
(function(){
 if(window.self!==window.top)return;
 function ensure(){
  if(!document.querySelector('link[data-avp-core-sidebar-css]')){
   var css=document.createElement('link');
   css.rel='stylesheet';
   css.href='avp-global-sidebar.css?v=20261220-universal-sidebar1';
   css.setAttribute('data-avp-core-sidebar-css','1');
   (document.head||document.documentElement).appendChild(css);
  }
  if(!document.querySelector('script[data-avp-core-sidebar-js]')&&!window.__AVP_GLOBAL_NAV_V2__){
   var script=document.createElement('script');
   script.src='avp-global-sidebar.js?v=20261220-universal-sidebar1';
   script.setAttribute('data-avp-core-sidebar-js','1');
   (document.head||document.documentElement).appendChild(script);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ensure,{once:true});
 else ensure();
})();
(() => {
  // Single-instance guard: avp-core must never mount the global UI twice.
  if(window.__AVP_CORE_BOOTED__) return;
  window.__AVP_CORE_BOOTED__=true;
  const KEY_HISTORY='avp_learning_history_v2', KEY_BOOK='avp_bookmarks_v2';
  const AVP_EMBEDDED=(function(){try{return new URLSearchParams(location.search).get('embed')==='1'||window.self!==window.top;}catch(e){return window.self!==window.top;}})();
  if(AVP_EMBEDDED){document.documentElement.classList.add('avp-embedded-frame','avp-embedded-youtube');}

  const IGNORE=new Set(['auth.html','admin.html','terms-privacy.html','lienhe.html']);
  const page=location.pathname.split('/').pop()||'index.html';
  const title=(document.querySelector('h1')?.textContent||document.title.split('|')[0]||page).trim();

  /* One read-only page context shared by Robot / AI / Admin chat. */
  const AVP_PAGE_META={
    'index.html':['Trang chủ','Trang chủ','home'],
    'practice-tiktok.html':['Khu bài tập','TikTok Practice','practice'],
    'practice-youtube.html':['Khu bài tập','YouTube Practice','practice'],
    'practice-grader.html':['Khu bài tập','Bài tập tự chấm','practice'],
    'practice-guides.html':['Khu bài tập','Hướng dẫn thực hành','practice'],
    'excel-race.html':['Thử thách','Excel Race','game'],
    'professional-access.html':['Professional Track','Điều kiện truy cập','professional'],
    'professional-track.html':['Professional Track','Khu bài tập Professional','professional'],
    'tools-center.html':['Công cụ',title,'tools'],
    'tools-library.html':['Công cụ','Kho Tool','tools'],
  };
  const avpMeta=AVP_PAGE_META[page]||['Learn Excel',title,'general'];
  const pageContext=Object.freeze({
    page,area:avpMeta[0],label:avpMeta[1],kind:avpMeta[2],title,href:location.href
  });
  window.AVPPageContext=pageContext;
  document.documentElement.dataset.avpArea=pageContext.kind;
  const now=Date.now();
  const safe=(k,d=[])=>{try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch{return d}};
  const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
  const toast=(t)=>{let e=document.querySelector('.avp-save-toast');if(!e){e=document.createElement('div');e.className='avp-save-toast';document.body.appendChild(e)}e.textContent=t;e.classList.add('show');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('show'),1800)};
  if(!IGNORE.has(page)){
    const hist=safe(KEY_HISTORY).filter(x=>x.url!==page);hist.unshift({url:page,title,ts:now});save(KEY_HISTORY,hist.slice(0,12));
  }
  /* Legacy floating robot, draggable launcher, mini-preview and floating hub
     were removed. Page context and local learning history above remain intact. */
  if('serviceWorker'in navigator)window.addEventListener('load',()=>{
    const hadController=!!navigator.serviceWorker.controller;
    let refreshing=false;
    navigator.serviceWorker.addEventListener('controllerchange',()=>{
      if(!hadController||refreshing)return;
      try{
        const nowTs=Date.now(),last=Number(sessionStorage.getItem('avp_sw_reload_ts')||0);
        if(nowTs-last<15000)return;
        sessionStorage.setItem('avp_sw_reload_ts',String(nowTs));
      }catch(_){}
      refreshing=true;
      location.reload();
    });
    navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>reg?.update?.().catch(()=>{})).catch(()=>{});
  });
  // Lưu lời mời cài PWA để giao diện sau đăng nhập gọi trong thao tác nhấn của người dùng.
  let deferredInstallPrompt=null;
  window.AVPInstallPromptAvailable=false;
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();
    deferredInstallPrompt=event;
    window.AVPInstallPromptAvailable=true;
    window.dispatchEvent(new Event('avp:install-available'));
    // Keep the legacy prompt on non-home pages. The homepage uses the
    // post-login setup dialog in avp-user-notifications.js instead.
    if(page!=='index.html')showLegacyInstallBanner();
  });
  function showLegacyInstallBanner(){
    if(sessionStorage.getItem('avp_install_hide')||document.querySelector('.avp-install-banner'))return;
    const banner=document.createElement('div');
    banner.className='avp-install-banner show';
    banner.innerHTML='<strong>📱 Cài Learn Excel như ứng dụng</strong><p>Mở nhanh hơn và dùng được một phần nội dung khi mạng yếu.</p><div class="avp-hub-actions"><button class="avp-hub-btn" data-install>Cài ứng dụng</button><button class="avp-hub-btn secondary" data-hide>Để sau</button></div>';
    document.body.appendChild(banner);
    banner.querySelector('[data-install]').onclick=async()=>{
      const result=await window.AVPInstallApp();
      if(result?.available)banner.remove();
    };
    banner.querySelector('[data-hide]').onclick=()=>{
      sessionStorage.setItem('avp_install_hide','1');
      banner.remove();
    };
  }
  window.AVPInstallApp=async function(){
    if(!deferredInstallPrompt)return {available:false};
    const event=deferredInstallPrompt;
    deferredInstallPrompt=null;
    window.AVPInstallPromptAvailable=false;
    event.prompt();
    const choice=await event.userChoice;
    window.dispatchEvent(new CustomEvent('avp:install-result',{detail:choice}));
    return {available:true,outcome:choice?.outcome||'unknown'};
  };
  window.addEventListener('appinstalled',()=>{
    deferredInstallPrompt=null;
    window.AVPInstallPromptAvailable=false;
    document.querySelector('.avp-install-banner')?.remove();
    window.dispatchEvent(new Event('avp:app-installed'));
  });
})();

/* Global Download Manager loader */
(()=>{if(document.querySelector('script[data-avp-download-manager]'))return;const s=document.createElement('script');s.src='download-manager.js?v=20260828a';s.defer=true;s.dataset.avpDownloadManager='1';document.head.appendChild(s);})();
