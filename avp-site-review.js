/* AVP Site Review — uses existing Supabase RPCs and site_reviews table */
(()=>{'use strict';
 const $=id=>document.getElementById(id);
 const labels={1:'Rất không hài lòng',2:'Chưa hài lòng',3:'Bình thường',4:'Hài lòng',5:'Rất hài lòng'};
 const KEY='avp_site_review_browser_id_v1';
 let rating=0,browserId='';
 function uuid(){try{if(crypto.randomUUID)return crypto.randomUUID()}catch(_){}return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?(r&3|8):r).toString(16)})}
 function getBrowserId(){try{let v=localStorage.getItem(KEY);if(!v){v=uuid();localStorage.setItem(KEY,v)}return v}catch(_){return uuid()}}
 function status(t,error=false){const el=$('avrStatus');if(el){el.textContent=t;el.classList.toggle('error',error)}}
 function renderStars(){document.querySelectorAll('#avpSiteReview .avr-star').forEach(b=>{const n=Number(b.dataset.rating);b.classList.toggle('is-on',n<=rating);b.setAttribute('aria-pressed',String(n===rating))});$('avrRatingText').textContent=rating?labels[rating]:'Chọn số sao để đánh giá'}
 function close(){const root=$('avpSiteReview');if(root)root.hidden=true;document.body.style.overflow=''}
 async function clientReady(){for(let i=0;i<80;i++){const c=window.avpSupabase||window.supabaseClient;if(c?.rpc)return c;await new Promise(r=>setTimeout(r,100))}return null}
 async function open(){const root=$('avpSiteReview');if(!root)return;root.hidden=false;document.body.style.overflow='hidden';rating=0;renderStars();$('avrContent').value='';$('avrCount').textContent='0 / 1000';status('Đang kiểm tra trạng thái đánh giá…');$('avrForm').hidden=false;$('avrDone').hidden=true;
  const client=await clientReady();if(!client){status('Chưa kết nối được hệ thống. Hãy thử lại sau.',true);return}
  browserId=getBrowserId();
  try{const {data,error}=await client.rpc('site_review_status_v2',{p_browser_id:browserId});if(error)throw error;if(data?.has_review){$('avrForm').hidden=true;$('avrDone').hidden=false;$('avrDoneTitle').textContent='Bạn đã gửi đánh giá';$('avrDoneText').textContent='Mỗi tài khoản hoặc trình duyệt chỉ gửi được một đánh giá. Cảm ơn bạn đã đóng góp.';return}status('Ý kiến của bạn sẽ được gửi về khu vực quản trị Admin.')}
  catch(e){console.error('[AVP Site Review status]',e);status('Không kiểm tra được trạng thái. '+(e.message||'Vui lòng thử lại.'),true)}
 }
 async function submit(e){e.preventDefault();if(!rating){status('Hãy chọn số sao trước khi gửi.',true);return}
  const client=await clientReady();if(!client){status('Kết nối dữ liệu chưa sẵn sàng.',true);return}
  const button=$('avrSubmit');button.disabled=true;button.textContent='Đang gửi…';status('Đang gửi đánh giá…');
  try{const {data,error}=await client.rpc('submit_site_review',{p_rating:rating,p_content:$('avrContent').value.trim(),p_browser_id:browserId||getBrowserId(),p_page_path:location.pathname+location.search});if(error)throw error;
   if(data?.already_submitted){$('avrForm').hidden=true;$('avrDone').hidden=false;$('avrDoneTitle').textContent='Đánh giá đã được ghi nhận trước đó';$('avrDoneText').textContent='Mỗi tài khoản hoặc trình duyệt chỉ gửi được một đánh giá.'}
   else{$('avrForm').hidden=true;$('avrDone').hidden=false;$('avrDoneTitle').textContent='Cảm ơn bạn đã đánh giá';$('avrDoneText').textContent='Đánh giá và ý kiến của bạn đã được gửi về Admin.'}
  }catch(err){console.error('[AVP Site Review submit]',err);status('Chưa gửi được đánh giá. '+(err.message||'Vui lòng thử lại.'),true)}
  finally{button.disabled=false;button.textContent='Gửi đánh giá'}
 }
 function init(){if(!$('avpSiteReview')){const root=document.createElement('div');root.id='avpSiteReview';root.hidden=true;root.innerHTML='<section class="avr-card" role="dialog" aria-modal="true" aria-labelledby="avrTitle"><button class="avr-close" id="avrClose" type="button" aria-label="Đóng">×</button><span class="avr-kicker">LEARNEXCELWITHME · WEBSITE REVIEW</span><h2 id="avrTitle">Đánh giá website</h2><p class="avr-desc">Mức độ hài lòng của bạn giúp Anh Văn Phòng cải thiện trải nghiệm và chất lượng nội dung.</p><form id="avrForm"><label class="avr-label">Bạn đánh giá website ở mức nào?</label><div class="avr-stars" role="group" aria-label="Chọn số sao">'+[1,2,3,4,5].map(n=>'<button class="avr-star" type="button" data-rating="'+n+'" aria-label="'+n+' sao" aria-pressed="false">★</button>').join('')+'</div><p class="avr-rating-text" id="avrRatingText">Chọn số sao để đánh giá</p><label class="avr-label" for="avrContent">Ý kiến của bạn (không bắt buộc)</label><textarea id="avrContent" maxlength="1000" placeholder="Điều gì bạn hài lòng? Điều gì cần cải thiện?"></textarea><small class="avr-count" id="avrCount">0 / 1000</small><button class="avr-submit" id="avrSubmit" type="submit">Gửi đánh giá</button><p class="avr-status" id="avrStatus" role="status" aria-live="polite"></p></form><div class="avr-done" id="avrDone" hidden><div style="font-size:42px;color:#ffd36a">★</div><strong id="avrDoneTitle">Cảm ơn bạn</strong><p id="avrDoneText"></p><button class="avr-submit" id="avrDoneClose" type="button">Đóng</button></div></section>';document.body.appendChild(root)}
  $('avpSidebarOpenReview')?.addEventListener('click',open);$('avrClose')?.addEventListener('click',close);$('avrDoneClose')?.addEventListener('click',close);$('avpSiteReview')?.addEventListener('click',e=>{if(e.target.id==='avpSiteReview')close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('avpSiteReview')?.hidden)close()});
  document.querySelectorAll('#avpSiteReview .avr-star').forEach(b=>b.addEventListener('click',()=>{rating=Number(b.dataset.rating);renderStars();status('')}));
  $('avrContent')?.addEventListener('input',()=>{$('avrCount').textContent=$('avrContent').value.length+' / 1000'});
  $('avrForm')?.addEventListener('submit',submit);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
 window.AVPSiteReview={open};
})();