(()=>{
  "use strict";
  if(!document.querySelector('link[data-avp-module-themes]')){
    const link=document.createElement('link');link.rel='stylesheet';link.href='module-themes-v2.css?v=20260913-mod3';link.dataset.avpModuleThemes='1';document.head.appendChild(link);
  }
  const $=id=>document.getElementById(id);
  function sync(){
    const mode=$('modeSelect')?.value||'';
    const topic=$('topicSelect')?.selectedOptions?.[0]?.textContent||'';
    const start=$('startArena');
    if(start)start.textContent=mode==='rank'?'Bắt đầu Rank →':'Bắt đầu học →';
    const hint=$('setupHint');
    if(hint&&mode&&$('topicSelect')?.value)hint.textContent=(mode==='rank'?'Rank':'Học')+' · '+topic.split(' · ')[0];
  }
  function init(){
    $('modeSelect')?.addEventListener('change',()=>setTimeout(sync,0));
    $('topicSelect')?.addEventListener('change',()=>setTimeout(sync,0));
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init,{once:true}):init();
})();