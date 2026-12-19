(()=>{'use strict';
const $=id=>document.getElementById(id),overlay=$('avpPracticeOverlay'),trigger=$('avpPracticeOpen'),close=$('avpPracticeClose'),back=$('avpPracticeBack'),grid=$('avpPracticeGrid'),app=$('avpPracticeApp'),title=$('avpPracticeTitle'),subtitle=$('avpPracticeSubtitle');
if(!overlay||!trigger||!close||!back||!grid||!app||!title||!subtitle)return;
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arr=v=>{if(Array.isArray(v))return v;if(typeof v==='string'){try{const x=JSON.parse(v);return Array.isArray(x)?x:[]}catch(_){return []}}return []};
const flowNames={tiktok:'Kho bài TikTok',youtube:'Project theo YouTube',homework:'Bài tập về nhà',grader:'Bài tập tự chấm',pro:'Lộ trình chuyên nghiệp',guides:'Hướng dẫn thực hành'};
const state={flow:'',view:'root',group:'',current:'',query:'',data:{}};
const folders=[{id:'data',icon:'▤',name:'Dữ liệu',desc:'Làm sạch, chuẩn hóa và kết hợp dữ liệu',re:/data|dữ liệu|power query|query|làm sạch|gộp|combine|transform|unpivot|merge/i},{id:'report',icon:'▥',name:'Báo cáo',desc:'Báo cáo, biểu đồ, KPI và dashboard',re:/báo cáo|report|dashboard|kpi|pivot|biểu đồ|chart|phân tích/i},{id:'formula',icon:'ƒx',name:'Công thức',desc:'Hàm Excel và xử lý nghiệp vụ',re:/công thức|formula|hàm|function|lookup|tính toán/i},{id:'auto',icon:'↻',name:'Tự động hóa',desc:'Tối ưu thao tác và quy trình lặp lại',re:/tự động|automation|vba|macro|nâng cao/i},{id:'error',icon:'⌕',name:'Sửa lỗi Excel',desc:'Tìm nguyên nhân và xử lý lỗi',re:/lỗi|error|sửa lỗi|debug|kiểm tra|khắc phục/i}];
function header(h,p){title.textContent=h;subtitle.textContent=p||''}
function root(){state.flow='';state.view='root';grid.hidden=false;app.hidden=true;back.hidden=true;header('Thực hành Excel','Chọn một luồng thực hành để bắt đầu.')}
function view(v){state.view=v;grid.hidden=true;app.hidden=false;back.hidden=false;app.scrollTop=0;render()}
function show(){overlay.hidden=false;overlay.setAttribute('aria-hidden','false');document.body.classList.add('avp-practice-library-open');requestAnimationFrame(()=>overlay.classList.add('is-open'))}
function hide(){if(new URLSearchParams(location.search).get('from')==='saved-content'){location.href='saved-content.html';return}overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');document.body.classList.remove('avp-practice-library-open');setTimeout(()=>{overlay.hidden=true;root()},220)}
function backOne(){if(state.view==='grader')root();else if(state.view==='detail')view('list');else if(state.view==='list')view('groups');else if(state.view==='groups')root()}
function backHtml(t){return '<button class="avp-knowledge-back" type="button" data-pback>‹ '+esc(t)+'</button>'}
function tile(icon,name,desc,count,id){return '<button class="avp-knowledge-category" type="button" data-pgroup="'+esc(id)+'"><span class="ico">'+esc(icon)+'</span><strong>'+esc(name)+'</strong><small>'+esc(desc)+'</small><em>'+count+' nội dung　›</em></button>'}
function row(id,name,desc,i){return '<button class="avp-knowledge-topic" type="button" data-pitem="'+esc(id)+'"><span class="num">'+String(i+1).padStart(2,'0')+'</span><span><strong>'+esc(name)+'</strong><small>'+esc(desc)+'</small></span><em>›</em></button>'}
function rpcClient(){return window.avpSupabase||window.supabaseClient||null}
async function loadRpc(key,name){if(state.data[key])return state.data[key];let c=rpcClient();for(let i=0;!c&&i<40;i++){await new Promise(r=>setTimeout(r,100));c=rpcClient()}if(!c)throw Error('Chưa kết nối được dữ liệu.');const res=await c.rpc(name);if(res.error)throw res.error;state.data[key]=res.data||[];return state.data[key]}
function guideRows(){return arr(window.AVP_PRACTICE_GUIDES)}
function graderRows(){return arr(window.AVP_PRACTICE_LESSONS).filter(x=>x.isActive!==false)}
function proDomains(){return window.AVPProfessionalTrackData?.domains||{}}
function groups(){
 const f=state.flow;
 if(f==='tiktok'){
  const d=state.data.tiktok||{},lessons=arr(d.lessons),topics=arr(d.topics);
  return topics.map(t=>({
   id:String(t.id),
   name:t.title||t.name||'Chủ đề',
   icon:'▶',
   desc:t.description||'Danh sách bài TikTok được quản lý trong Admin.',
   items:lessons.filter(l=>String(l.topic_id)===String(t.id))
  })).filter(g=>g.items.length);
 }
 if(f==='youtube')return [{id:'projects',name:'Danh sách project',icon:'▣',desc:'Project và các phần được quản lý trong Admin.',items:arr(state.data.youtube)}];
 if(f==='homework'){const a=arr(state.data.homework);return [...new Set(a.map(x=>String(x.topic||'Khác').trim()))].map(n=>({id:n,name:n,icon:'✎',desc:'Bài tập và video giải theo chủ đề.',items:a.filter(x=>String(x.topic||'Khác').trim()===n)}))}
 if(f==='grader'){const a=graderRows(),ns=[...new Set(a.map(x=>x.topicLabel||x.topic||'Khác'))];return ns.map(n=>({id:n,name:n,icon:'✓',desc:'Bài thực hành có tiêu chí chấm điểm.',items:a.filter(x=>(x.topicLabel||x.topic||'Khác')===n)}))}
 if(f==='guides'){const a=guideRows(),ns=[...new Set(a.map(x=>x.topicLabel||x.topic||'Khác'))];return ns.map(n=>({id:n,name:n,icon:'?',desc:'Hướng dẫn thao tác, lưu ý và bước kiểm tra.',items:a.filter(x=>(x.topicLabel||x.topic||'Khác')===n)}))}
 if(f==='pro'){return Object.entries(proDomains()).map(([id,x])=>({id,name:x.title||id,icon:'◆',desc:'Module kỹ năng và tình huống nghiệp vụ.',items:arr(x.items)}))}
 return [];
}
function group(){return groups().find(x=>String(x.id)===String(state.group))}
function item(){return arr(group()?.items).find(x=>String(x.id||x.lessonKey||x.slug||x.title)===String(state.current))}
function groupsView(){const gs=groups();header(flowNames[state.flow],'Chọn một nhóm nội dung để tiếp tục.');app.innerHTML=backHtml('Tất cả luồng thực hành')+'<p class="avp-learning-intro">Chọn một thư mục để xem nội dung bên trong.</p><div class="avp-knowledge-grid">'+gs.map(g=>tile(g.icon,g.name,g.desc,g.items.length,g.id)).join('')+'</div>'+(gs.length?'':'<div class="avp-knowledge-empty">Chưa có nội dung được phát hành trong luồng này.</div>');app.querySelector('[data-pback]')?.addEventListener('click',root);app.querySelectorAll('[data-pgroup]').forEach(b=>b.addEventListener('click',()=>{state.group=b.dataset.pgroup;state.query='';view('list')}))}
function listView(){const g=group();if(!g){view('groups');return}const f=state.flow;const name=x=>x.title||x.name||'Nội dung';const desc=x=>f==='tiktok'?x.description||'Video và file thực hành':f==='youtube'?x.summary||'Project thực hành':f==='homework'?'Bài '+(x.order_no||1)+' · '+(x.solution_video_url?'Có video giải':'Chưa có video giải'):f==='grader'?x.description||x.difficulty||'Bài tự chấm':f==='guides'?x.objective||'Hướng dẫn thao tác':x.focus||x.skills||'Tình huống nghiệp vụ';const rows=g.items.filter(x=>(name(x)+' '+desc(x)).toLocaleLowerCase('vi').includes(state.query.toLocaleLowerCase('vi')));header(g.name,rows.length+' nội dung');app.innerHTML=backHtml('Tất cả nhóm')+'<div class="avp-knowledge-toolbar"><input class="avp-knowledge-search" id="practiceSearch" type="search" placeholder="Tìm bài, chủ đề hoặc kỹ năng..." value="'+esc(state.query)+'"></div><div>'+rows.map((x,i)=>row(x.id||x.lessonKey||x.slug||x.title,name(x),desc(x),i)).join('')+'</div>'+(rows.length?'':'<div class="avp-knowledge-empty">Không tìm thấy nội dung phù hợp.</div>');app.querySelector('[data-pback]')?.addEventListener('click',()=>view('groups'));$('practiceSearch')?.addEventListener('input',e=>{state.query=e.target.value;const p=e.target.selectionStart;listView();const n=$('practiceSearch');n?.focus();n?.setSelectionRange(p,p)});app.querySelectorAll('[data-pitem]').forEach(b=>b.addEventListener('click',()=>{state.current=b.dataset.pitem;view('detail')}))}
function safeUrl(v){const s=String(v||'').trim();return /^https?:\/\/[^\s<>"']+$/i.test(s)?s:''}
function matrix(a){if(!Array.isArray(a)||!a.length)return '';return '<div class="formula-sheet-wrap"><table class="formula-sheet formula-excel-grid"><thead><tr><th></th>'+arr(a[0]).map((_,i)=>'<th class="formula-col-letter">'+String.fromCharCode(65+i)+'</th>').join('')+'</tr></thead><tbody>'+a.map((r,i)=>'<tr><th class="formula-row-number">'+(i+1)+'</th>'+arr(r).map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function progressId(){return 'practice-'+state.flow+'-'+state.current}
function isDone(){return !!window.AVPContentState?.get(progressId())?.is_completed}
function isSaved(){return !!window.AVPContentState?.get(progressId())?.is_saved}
function detailActions(name,description){
 const d=isDone(),s=isSaved();
 return '<div class="avp-knowledge-actions"><button type="button" id="practiceMark" class="'+(d?'is-complete':'')+'">'+(d?'✓ Đã đánh dấu hoàn thành':'Đánh dấu đã hoàn thành')+'</button><button type="button" id="practiceSave" class="'+(s?'is-saved':'')+'">'+(s?'★ Đã lưu · Bỏ lưu':'☆ Lưu để xem lại')+'</button></div>';
}
function bindDetailActions(name,description){
 const url='index.html?openPracticeFlow='+encodeURIComponent(state.flow)+'&openPracticeItem='+encodeURIComponent(state.current);
 $('practiceMark')?.addEventListener('click',()=>{const was=isDone();window.AVPContentState?.setCompleted(progressId(),{type:'practice',title:name,description:description||'',url:url},!was);detailView()});
 $('practiceSave')?.addEventListener('click',()=>{const was=isSaved();window.AVPContentState?.setSaved(progressId(),{type:'practice',title:name,description:description||'',url:url},!was);detailView()});
}
function detailView(){
 const x=item();if(!x){view('list');return}const f=state.flow,n=x.title||x.name||'Nội dung thực hành';let html='';
 header(n,(group()?.name||flowNames[f])+' · Chi tiết');
 if(f==='tiktok'){const T=window.AVPTikTok;html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách video</button><span class="formula-eyebrow">TIKTOK PRACTICE</span><h2>'+esc(n)+'</h2><p>'+esc(x.description||'Video hướng dẫn ngắn và file thực hành đi kèm.')+'</p><section class="avp-workbook-panel"><h3>VIDEO HƯỚNG DẪN</h3><a class="avp-reference-open" href="'+esc(T?.videoUrl(x.tiktok_url)||'#')+'" target="_blank" rel="noopener">▶ Xem video TikTok</a></section><section class="avp-workbook-panel"><h3>FILE THỰC HÀNH</h3><p>'+esc(x.file_name||'File thực hành đi kèm')+'</p><button type="button" class="avp-reference-open" id="practiceTiktokDownload" data-id="'+esc(x.id)+'">↓ Tải file thực hành</button><p id="practiceDownloadNotice" hidden></p></section></article>'}
 else if(f==='youtube'){const parts=arr(x.parts).filter(p=>p&&p.is_active!==false&&p.status!=='draft'&&p.status!=='archived').sort((a,b)=>(a.sort_order??a.part_number??0)-(b.sort_order??b.part_number??0));const resources=arr(x.resources).filter(r=>r&&r.is_active!==false&&safeUrl(r.url));html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách project</button><span class="formula-eyebrow">YOUTUBE PROJECT</span><h2>'+esc(n)+'</h2><p>'+esc(x.summary||'Project thực hành theo từng phần.')+'</p><div class="avp-workbook-meta"><span>'+parts.length+' phần</span><span>'+resources.length+' tài nguyên</span></div><h3>CÁC PHẦN THỰC HÀNH</h3>'+parts.map((p,i)=>'<section class="avp-workbook-panel"><span class="formula-eyebrow">PHẦN '+String(p.part_number||i+1).padStart(2,'0')+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description||'')+'</p>'+(safeUrl(p.video_url)?'<a class="avp-reference-open" href="'+esc(p.video_url)+'" target="_blank" rel="noopener">▶ Xem YouTube</a>':'<span>Video đang cập nhật</span>')+'</section>').join('')+(resources.length?'<h3>TÀI NGUYÊN PROJECT</h3>'+resources.map(r=>'<p><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.label||r.type||'Tài nguyên')+'</a></p>').join(''):'')+'</article>'}
 else if(f==='homework'){const guide=safeUrl(x.guide_video_url),file=safeUrl(x.file_url),sol=safeUrl(x.solution_video_url);html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách bài tập</button><span class="formula-eyebrow">HOMEWORK · BÀI '+String(x.order_no||1).padStart(2,'0')+'</span><h2>'+esc(n)+'</h2><section class="avp-workbook-panel"><h3>TÀI NGUYÊN</h3>'+(guide?'<p><a class="avp-reference-open" href="'+esc(guide)+'" target="_blank" rel="noopener">▶ Video hướng dẫn</a></p>':'<p>Video hướng dẫn: chưa có</p>')+(file?'<p><a class="avp-reference-open" href="'+esc(file)+'" download>↓ Tải file bài tập</a></p>':'<p>File bài tập: chưa có</p>')+(sol?'<p><a class="avp-reference-open" href="'+esc(sol)+'" target="_blank" rel="noopener">▶ Video giải bài</a></p>':'<p>Video giải bài: chưa có</p>')+'</section><section class="avp-workbook-panel"><h3>GỢI Ý</h3><p>'+esc(x.hint1||'Chưa có gợi ý 1.')+'</p><p>'+esc(x.hint2||'Chưa có gợi ý 2.')+'</p></section></article>'}
 else if(f==='grader'){
  html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách bài tự chấm</button><span class="formula-eyebrow">AUTO GRADING</span><h2>Bài tập tự chấm</h2><p>Khôi phục bộ chấm tự động nguyên bản trong cửa sổ Thực hành.</p><div id="avpGraderMount" class="avp-grader-mount"><p>Đang tải bộ chấm cũ…</p></div></article>';
}
 else if(f==='guides'){html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách hướng dẫn</button><span class="formula-eyebrow">PRACTICE GUIDE</span><h2>'+esc(n)+'</h2><p>'+esc(x.objective||'')+'</p><section class="avp-workbook-panel"><h3>CÁC BƯỚC THỰC HIỆN</h3><ol>'+arr(x.steps).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol></section><section class="avp-workbook-panel"><h3>LỖI CẦN TRÁNH</h3><ul>'+arr(x.pitfalls).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></section><section class="avp-workbook-panel"><h3>KIỂM TRA KẾT QUẢ</h3><ul>'+arr(x.checks).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></section></article>'}
 else {html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách module</button><span class="formula-eyebrow">PROFESSIONAL TRACK</span><h2>'+esc(n)+'</h2><section class="avp-workbook-panel"><h3>TRỌNG TÂM</h3><p>'+esc(x.focus||'')+'</p></section><section class="avp-workbook-panel"><h3>KỸ NĂNG</h3><p>'+esc(x.skills||'')+'</p></section><section class="avp-workbook-panel"><h3>ĐẦU RA</h3><p>'+esc(x.output||'')+'</p></section></article>'}
 app.innerHTML=html+detailActions(n,x.description||x.objective||x.focus||'');
 if(f==='grader')mountLegacyGrader();
 app.querySelector('[data-pback]')?.addEventListener('click',()=>view('list'));
 bindDetailActions(n,x.description||x.objective||x.focus||'');
 $('practiceTiktokDownload')?.addEventListener('click',e=>{const b=e.currentTarget,note=$('practiceDownloadNotice');if(window.AVPTikTok?.download)window.AVPTikTok.download(b.dataset.id,b,note);else{note.hidden=false;note.textContent='Chức năng tải file chưa sẵn sàng.'}})
}
let graderMounted=false,graderLoading=false;
async function loadScriptOnce(src,key){
 if(document.querySelector('script[data-avp-dynamic="'+key+'"]'))return;
 await new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=src;el.dataset.avpDynamic=key;el.onload=resolve;el.onerror=()=>reject(Error('Không tải được '+src));document.body.appendChild(el)});
}
function loadStyleOnce(href,key){
 if(document.querySelector('link[data-avp-dynamic="'+key+'"]'))return;
 const el=document.createElement('link');el.rel='stylesheet';el.href=href;el.dataset.avpDynamic=key;document.head.appendChild(el);
}
async function mountLegacyGrader(){
 const host=$('avpGraderMount');if(!host||graderLoading)return;
 graderLoading=true;
 try{
  loadStyleOnce('practice-grader.css?v=20261030-folders1','grader-css');
  loadStyleOnce('practice-roll.css?v=20260901-autoflow4','grader-roll-css');
  const response=await fetch('practice-grader.html',{cache:'no-store'});
  if(!response.ok)throw Error('Không đọc được giao diện bài tự chấm cũ ('+response.status+').');
  const source=await response.text();
  const doc=new DOMParser().parseFromString(source,'text/html');
  const workspace=doc.querySelector('.pw-workspace');
  if(!workspace)throw Error('Không tìm thấy vùng bài tập trong giao diện cũ.');
  host.innerHTML=workspace.innerHTML;
  await loadScriptOnce('practice-roll.js?v=20260901-rollfix3','grader-roll');
  const graderWasLoaded=!!document.querySelector('script[data-avp-dynamic="grader-engine"]');
  await loadScriptOnce('practice-grader.js?v=20261030-folders1','grader-engine');
  if(graderWasLoaded)window.AVPPracticeGraderInit?.();
  graderMounted=true;
 }catch(e){host.innerHTML='<p class="avp-knowledge-empty">'+esc(e.message||e)+'</p>'}
 finally{graderLoading=false}
}
function render(){if(state.view==='groups')groupsView();else if(state.view==='list')listView();else if(state.view==='detail')detailView()}
async function openFlow(f){state.flow=f;state.group='';state.current='';state.query='';show();app.hidden=false;grid.hidden=true;back.hidden=false;if(f==='grader'){state.view='grader';header('Bài tập tự chấm','Hệ thống chấm điểm Excel');app.innerHTML='<div id="avpGraderMount" class="avp-grader-mount"><p>Đang tải hệ thống tự chấm…</p></div>';await mountLegacyGrader();return}app.innerHTML='<div class="avp-knowledge-empty">Đang tải nội dung thực hành…</div>';try{if(f==='tiktok')await loadRpc('tiktok','tiktok_catalog_v1');if(f==='youtube')await loadRpc('youtube','youtube_projects_public');if(f==='homework')await loadRpc('homework','homework_public_v1');view('groups')}catch(e){app.innerHTML='<div class="avp-knowledge-empty">Không tải được dữ liệu: '+esc(e.message||e)+'<p>Dữ liệu sẽ được tải lại khi bạn thử lại.</p><button type="button" class="avp-knowledge-back" id="practiceRetry">Thử lại</button></div>';$('practiceRetry')?.addEventListener('click',()=>openFlow(f))}}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-practice-flow]');if(b)openFlow(b.dataset.practiceFlow)});
back.addEventListener('click',backOne);close.addEventListener('click',hide);trigger?.addEventListener('click',show);
overlay.addEventListener('click',e=>{if(e.target===overlay)hide()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden){e.preventDefault();backOne()}});
root();
const launch=new URLSearchParams(location.search),launchFlow=launch.get('openPracticeFlow'),launchItem=launch.get('openPracticeItem');
if(launchFlow&&flowNames[launchFlow])openFlow(launchFlow).then(()=>{for(const g of groups()){const found=arr(g.items).find(x=>String(x.id||x.lessonKey||x.slug||x.title)===String(launchItem));if(found){state.group=g.id;state.current=launchItem;view('detail');break}}});
window.addEventListener('avp:content-state-ready',()=>{if(state.view==='detail')detailView()});
})();