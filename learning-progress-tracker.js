(()=>{'use strict';
function apiReady(fn){
 const api=window.AVPContentState;
 if(api&&api.isReady&&api.isReady()){fn(api);return}
 window.addEventListener('avp:content-state-ready',()=>{if(window.AVPContentState)fn(window.AVPContentState)},{once:true});
}
function record(id,type,title,description,url){
 apiReady(api=>api.setCompleted(id,{type,title,description,url},true));
}
document.addEventListener('click',event=>{
 const watch=event.target.closest('a[data-avp-video-watch],a.tt-watch,a.pyt-yt');
 if(!watch)return;
 const card=watch.closest('.tt-lesson-card,.pyt-card');
 const title=card?.querySelector('h2,h3')?.textContent?.trim()||watch.closest('.avp-knowledge-article')?.querySelector('h2')?.textContent?.trim()||'Video Excel';
 const key=watch.dataset.avpVideoId||('video-'+(watch.closest('.tt-lesson-card')?.id?.replace(/^tt-lesson-/,'')||encodeURIComponent(watch.href).slice(0,135)));
 record(key,'video',title,'Đã nhấn mở liên kết video',watch.href);
},true);
})();