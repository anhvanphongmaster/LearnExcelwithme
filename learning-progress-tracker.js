(()=>{'use strict';
function apiReady(fn){const api=window.AVPContentState;if(api&&api.isReady&&api.isReady()){fn(api);return}window.addEventListener('avp:content-state-ready',()=>{if(window.AVPContentState)fn(window.AVPContentState)},{once:true})}
function record(id,type,title,description,url){apiReady(api=>api.setCompleted(id,{type,title,description,url},true))}
document.addEventListener('click',event=>{
 const watch=event.target.closest('a.tt-watch,a.pyt-yt');
 if(watch){
  const card=watch.closest('.tt-lesson-card,.pyt-card');
  const title=card?.querySelector('h2,h3')?.textContent?.trim()||'Video Excel';
  const key=watch.closest('.tt-lesson-card')?.id?.replace(/^tt-lesson-/,'')||encodeURIComponent(watch.href).slice(0,135);
  record('video-'+key,'video',title,'Đã mở video để xem',watch.href);
 }
 const practice=event.target.closest('button[data-tt-download],a.pyt-homework,a.pyt-file-link[download]');
 if(practice){
  const card=practice.closest('.tt-lesson-card,.pyt-card,.pyt-stage-file');
  const title=card?.querySelector('h2,h3,strong')?.textContent?.trim()||'Bài thực hành video';
  const key=practice.dataset.ttDownload||encodeURIComponent(practice.href||title).slice(0,135);
  record('video-practice-'+key,'workbook',title,'Đã mở file hoặc bài thực hành từ video',practice.href||'');
 }
},true);
})();