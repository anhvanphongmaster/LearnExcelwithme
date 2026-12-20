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
function hide(){if(new URLSearchParams(location.search).get('from')==='saved-content'){location.href='saved-content.html';return}overlay.classList.remove('is-open');overlay.setAttribute('aria-hidden','true');document.body.classList.remove('avp-practice-library-open');setTimeout(()=>{overlay.hidden=true;root();try{const raw=sessionStorage.getItem('avp_resume_learning_lesson_v1');if(raw){sessionStorage.removeItem('avp_resume_learning_lesson_v1');const saved=JSON.parse(raw);if(typeof window.AVPResumeLearningLesson==='function')window.AVPResumeLearningLesson(saved.id,saved.chapter)}}catch(err){console.warn('[AVP] Không thể khôi phục bài học Excel trước đó.',err)}},220)}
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
 if(f==='tiktok'){const T=window.AVPTikTok;html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách video</button><span class="formula-eyebrow">TIKTOK PRACTICE</span><h2>'+esc(n)+'</h2><p>'+esc(x.description||'Video hướng dẫn ngắn và file thực hành đi kèm.')+'</p><section class="avp-workbook-panel"><h3>VIDEO HƯỚNG DẪN</h3><a class="avp-reference-open" data-avp-video-watch data-avp-video-id="'+esc('video-tiktok-'+x.id)+'" href="'+esc(T?.videoUrl(x.tiktok_url)||'#')+'" target="_blank" rel="noopener">▶ Xem video TikTok</a></section><section class="avp-workbook-panel"><h3>FILE THỰC HÀNH</h3><p>'+esc(x.file_name||'File thực hành đi kèm')+'</p><button type="button" class="avp-reference-open" id="practiceTiktokDownload" data-id="'+esc(x.id)+'">↓ Tải file thực hành</button><p id="practiceDownloadNotice" hidden></p></section></article>'}
 else if(f==='youtube'){const parts=arr(x.parts).filter(p=>p&&p.is_active!==false&&p.status!=='draft'&&p.status!=='archived').sort((a,b)=>(a.sort_order??a.part_number??0)-(b.sort_order??b.part_number??0));const resources=arr(x.resources).filter(r=>r&&r.is_active!==false&&safeUrl(r.url));html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách project</button><span class="formula-eyebrow">YOUTUBE PROJECT</span><h2>'+esc(n)+'</h2><p>'+esc(x.summary||'Project thực hành theo từng phần.')+'</p><div class="avp-workbook-meta"><span>'+parts.length+' phần</span><span>'+resources.length+' tài nguyên</span></div><h3>CÁC PHẦN THỰC HÀNH</h3>'+parts.map((p,i)=>'<section class="avp-workbook-panel"><span class="formula-eyebrow">PHẦN '+String(p.part_number||i+1).padStart(2,'0')+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.description||'')+'</p>'+(safeUrl(p.video_url)?'<a class="avp-reference-open" data-avp-video-watch data-avp-video-id="'+esc('video-youtube-'+x.id+'-'+(p.part_number||i+1))+'" href="'+esc(p.video_url)+'" target="_blank" rel="noopener">▶ Xem YouTube</a>':'<span>Video đang cập nhật</span>')+'</section>').join('')+(resources.length?'<h3>TÀI NGUYÊN PROJECT</h3>'+resources.map(r=>'<p><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.label||r.type||'Tài nguyên')+'</a></p>').join(''):'')+'</article>'}
 else if(f==='homework'){const guide=safeUrl(x.guide_video_url),file=safeUrl(x.file_url),sol=safeUrl(x.solution_video_url);html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách bài tập</button><span class="formula-eyebrow">HOMEWORK · BÀI '+String(x.order_no||1).padStart(2,'0')+'</span><h2>'+esc(n)+'</h2><section class="avp-workbook-panel"><h3>TÀI NGUYÊN</h3>'+(guide?'<p><a class="avp-reference-open" data-avp-video-watch data-avp-video-id="'+esc('video-homework-'+x.id+'-guide')+'" href="'+esc(guide)+'" target="_blank" rel="noopener">▶ Video hướng dẫn</a></p>':'<p>Video hướng dẫn: chưa có</p>')+(file?'<p><a class="avp-reference-open" href="'+esc(file)+'" download>↓ Tải file bài tập</a></p>':'<p>File bài tập: chưa có</p>')+(sol?'<p><a class="avp-reference-open" data-avp-video-watch data-avp-video-id="'+esc('video-homework-'+x.id+'-solution')+'" href="'+esc(sol)+'" target="_blank" rel="noopener">▶ Video giải bài</a></p>':'<p>Video giải bài: chưa có</p>')+'</section><section class="avp-workbook-panel"><h3>GỢI Ý</h3><p>'+esc(x.hint1||'Chưa có gợi ý 1.')+'</p><p>'+esc(x.hint2||'Chưa có gợi ý 2.')+'</p></section></article>'}
 else if(f==='grader'){html='<div class="avp-grader-inline-note">Chọn chủ đề, mở bài tập, tải file mẫu và nộp bài để nhận kết quả chấm tự động.</div>'}
 else if(f==='guides'){html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách hướng dẫn</button><span class="formula-eyebrow">PRACTICE GUIDE</span><h2>'+esc(n)+'</h2><p>'+esc(x.objective||'')+'</p><section class="avp-workbook-panel"><h3>CÁC BƯỚC THỰC HIỆN</h3><ol>'+arr(x.steps).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol></section><section class="avp-workbook-panel"><h3>LỖI CẦN TRÁNH</h3><ul>'+arr(x.pitfalls).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></section><section class="avp-workbook-panel"><h3>KIỂM TRA KẾT QUẢ</h3><ul>'+arr(x.checks).map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul></section></article>'}
 else {html='<article class="avp-knowledge-article"><button class="avp-knowledge-back" data-pback>‹ Danh sách module</button><span class="formula-eyebrow">PROFESSIONAL TRACK</span><h2>'+esc(n)+'</h2><section class="avp-workbook-panel"><h3>TRỌNG TÂM</h3><p>'+esc(x.focus||'')+'</p></section><section class="avp-workbook-panel"><h3>KỸ NĂNG</h3><p>'+esc(x.skills||'')+'</p></section><section class="avp-workbook-panel"><h3>ĐẦU RA</h3><p>'+esc(x.output||'')+'</p></section></article>'}
 app.innerHTML=html+detailActions(n,x.description||x.objective||x.focus||'');

 app.querySelector('[data-pback]')?.addEventListener('click',()=>view('list'));
 bindDetailActions(n,x.description||x.objective||x.focus||'');
 $('practiceTiktokDownload')?.addEventListener('click',e=>{const b=e.currentTarget,note=$('practiceDownloadNotice');if(window.AVPTikTok?.download)window.AVPTikTok.download(b.dataset.id,b,note);else{note.hidden=false;note.textContent='Chức năng tải file chưa sẵn sàng.'}})
}
let graderReady=false,graderLoading=false;
function graderShell(){
 return '<section class="avp-native-grader">'+

 '<section id="pgTopicPicker" class="avp-native-panel"><div class="avp-native-section-head"><div><small>THƯ VIỆN CHỦ ĐỀ</small><h3>Chọn chủ đề</h3></div><span>05 chủ đề</span></div><div id="pgTopicRoll"><div id="pgTopicRollStage" class="avp-native-topic-grid" data-practice-roll-stage></div></div><div class="avp-native-roll-dots" data-practice-roll-dots></div></section>'+
 '<section id="pgLessonFrame" class="avp-native-panel" hidden><button id="pgTopicBack" class="avp-native-back" type="button">← Tất cả chủ đề</button><div class="avp-native-section-head"><div><small>DANH SÁCH BÀI TẬP</small><h3 id="pgLessonTopicTitle">Bài tập</h3></div><span id="pgEngineSummary"></span></div><div class="avp-native-filters"><div id="pgTopicTabs"></div><div class="avp-native-levels"><button data-pg-difficulty="all" class="active">Tất cả</button><button data-pg-difficulty="basic">Cơ bản</button><button data-pg-difficulty="intermediate">Trung cấp</button><button data-pg-difficulty="advanced">Nâng cao</button></div></div><div id="pgLessonScroll"><div id="pgLessonGrid"></div></div><div data-board-slot></div></section>'+
 '<section id="pgBoardSection" class="avp-native-panel"><div class="avp-native-section-head"><div><small>BẢNG THÀNH TÍCH</small><h3>Học viên nổi bật</h3></div><button id="pgBoardRefresh" type="button">↻ Làm mới</button></div><div class="avp-native-levels"><button data-rank-difficulty="basic" class="active">Cơ bản</button><button data-rank-difficulty="intermediate">Trung cấp</button><button data-rank-difficulty="advanced">Nâng cao</button><button data-rank-difficulty="all">Tổng</button></div><div id="pgBoardScroll"><ol id="pgBoardList"></ol></div></section>'+
 '<section id="pgProgressPanel" class="avp-native-panel"><div class="avp-native-section-head"><div><small>TIẾN ĐỘ CỦA BẠN</small><h3>Hồ sơ thực hành</h3></div><strong id="pgProgressPercent">0%</strong></div><div class="avp-native-progress"><i id="pgProgressBar"></i></div><div class="avp-native-progress-stats"><div>Đã hoàn thành<strong id="pgProgressDone">0/0</strong></div><div>Điểm trung bình<strong id="pgProgressAvg">0</strong></div><div>Cơ bản<strong id="pgProgressBasic">0/0</strong></div><div>Trung cấp<strong id="pgProgressIntermediate">0/0</strong></div><div>Nâng cao<strong id="pgProgressAdvanced">0/0</strong></div></div></section>'+
 '<section id="pgResult" class="avp-native-dialog" hidden><div class="avp-native-dialog-card"><button id="pgResultClose" type="button">×</button><h3 id="pgResultTitle"></h3><div id="pgResultBody"></div></div></section>'+
 '<section id="pgSubmitModal" class="avp-native-dialog" hidden><div class="avp-native-dialog-card"><button id="pgSubmitClose" type="button">×</button><h3 id="pgSubmitTitle">Xác nhận nộp bài</h3><p id="pgSubmitFileName"></p><p>Mỗi bài chỉ được nộp chính thức một lần. Hãy kiểm tra file trước khi tiếp tục.</p><div class="avp-native-dialog-actions"><button id="pgSubmitCancel" type="button">Kiểm tra lại</button><button id="pgSubmitConfirm" type="button">Nộp chính thức</button></div></div></section>'+
 '<section id="pgAppealModal" class="avp-native-dialog" hidden><div class="avp-native-dialog-card"><button id="pgAppealClose" type="button">×</button><h3 id="pgAppealTitle">Báo cáo chấm sai</h3><p id="pgAppealLesson"></p><textarea id="pgAppealReason" placeholder="Mô tả điểm cần kiểm tra"></textarea><label><input id="pgAppealKeepPublic" type="checkbox"> Giữ kết quả công khai</label><div class="avp-native-dialog-actions"><button id="pgAppealCancel" type="button">Hủy</button><button id="pgAppealSend" type="button">Gửi yêu cầu</button></div></div></section>'+
 '<section id="pgPublishModal" class="avp-native-dialog" hidden><div class="avp-native-dialog-card"><button id="pgPublishClose" type="button">×</button><h3 id="pgPublishTitle">Chia sẻ thành tích</h3><p id="pgPublishText"></p><strong id="pgPublishScore"></strong><div class="avp-native-dialog-actions"><button id="pgPublishPrivate" type="button">Giữ riêng tư</button><button id="pgPublishYes" type="button">Công khai lên bảng xếp hạng</button></div><button id="pgHideFromBoard" type="button">Không hiển thị trên bảng xếp hạng</button></div></section>'+
 '</section>';
}
function injectGraderStyles(){
 if(document.getElementById('avpNativeGraderStyles'))return;
 const st=document.createElement('style');st.id='avpNativeGraderStyles';st.textContent=`
#avpPracticeApp .avp-native-grader{display:grid;gap:14px;color:#eaf8fc}
#avpPracticeApp .avp-native-grader-intro{padding:18px 16px 10px}
#avpPracticeApp .avp-native-kicker,#avpPracticeApp .avp-native-section-head small{font-size:10px;font-weight:900;letter-spacing:1.5px;color:#79e6f7}
#avpPracticeApp .avp-native-grader h2{font-size:25px;margin:7px 0;color:#f4fcff}
#avpPracticeApp .avp-native-grader p{color:#b8d8e2;line-height:1.6;font-size:13px}
#avpPracticeApp .avp-native-panel{padding:16px;border:1px solid #35a8c766;border-radius:18px;background:linear-gradient(145deg,#07516a,#043b54);box-shadow:0 10px 26px #001d2b55}
#avpPracticeApp .avp-native-section-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
#avpPracticeApp .avp-native-section-head h3{margin:4px 0;color:#f3fcff;font-size:18px}
#avpPracticeApp .avp-native-section-head>span,#avpPracticeApp #pgEngineSummary{color:#9dd6e2;font-size:11px}
#avpPracticeApp .avp-native-topic-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#avpPracticeApp .pg-iphone-folder{min-height:116px;padding:14px 11px;border:1px solid #48b5d0;border-radius:15px;background:linear-gradient(145deg,#0a6b87,#06435e);color:#f0fbff;text-align:left;display:flex;flex-direction:column;gap:7px}
#avpPracticeApp .pg-iphone-folder.active{outline:2px solid #8beaff;background:#0b7897}
#avpPracticeApp .pg-iphone-folder-icon{font-size:24px;color:#8cecff}
#avpPracticeApp .pg-iphone-folder strong{font-size:13px}
#avpPracticeApp .pg-iphone-folder small{font-size:11px;color:#b9e4ed}
#avpPracticeApp .avp-native-back,#avpPracticeApp .avp-native-section-head button{border:1px solid #54bad2;border-radius:99px;background:#075a75;color:#eafaff;padding:9px 13px;font-weight:700}
#avpPracticeApp .avp-native-filters{display:grid;gap:9px}
#avpPracticeApp .avp-native-levels{display:flex;gap:7px;overflow:auto;padding:2px 0 8px}
#avpPracticeApp .avp-native-levels button{flex:none;border:1px solid #4ba7bf;border-radius:99px;background:#06445d;color:#c8e8ef;padding:8px 12px}
#avpPracticeApp .avp-native-levels button.active{background:#0b7897;color:#fff;border-color:#83e8f8}
#avpPracticeApp .pg-card{background:#f7fcfe!important;border-color:#9ad9e7!important;color:#163e4c!important}
#avpPracticeApp .pg-card h3{color:#123d4d!important}
#avpPracticeApp .pg-card p,#avpPracticeApp .pg-card-foot{color:#56717a!important}
#avpPracticeApp .pg-card-btn{border-radius:10px!important}
#avpPracticeApp #pgBoardList{list-style:none;margin:0;padding:0;display:grid;gap:8px}
#avpPracticeApp .pg-board-row{display:grid;grid-template-columns:28px minmax(0,1fr) auto;gap:8px;padding:12px;border:1px solid #50a9bd;border-radius:12px;background:#06445d;color:#eafaff}
#avpPracticeApp .pg-board-meta{grid-column:2/-1;color:#b5dce5;font-size:11px}
#avpPracticeApp .pg-board-score{color:#9ceafa;font-weight:900}
#avpPracticeApp .pg-star-btn{border:1px solid #e8c66d;border-radius:99px;background:#fff6da;color:#9a5b00;padding:5px 9px}
#avpPracticeApp .avp-native-progress{height:9px;border-radius:99px;background:#0a3043;overflow:hidden}
#avpPracticeApp .avp-native-progress i{display:block;width:0;height:100%;background:#69d8ec}
#avpPracticeApp .avp-native-progress-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
#avpPracticeApp .avp-native-progress-stats div{padding:12px;border:1px solid #4ba7bf;border-radius:12px;color:#c6e5ec;font-size:11px}
#avpPracticeApp .avp-native-progress-stats strong{display:block;margin-top:5px;color:#fff;font-size:19px}
#avpPracticeApp .avp-native-section-head>strong{font-size:23px;color:#8beaff}
#avpPracticeApp .avp-native-dialog[hidden]{display:none!important}
#avpPracticeApp .avp-native-dialog{position:relative;margin-top:10px;padding:14px;border:1px solid #4dbbd3;border-radius:16px;background:#052d42;color:#effbff}
#avpPracticeApp .avp-native-dialog-card{position:relative}
#avpPracticeApp .avp-native-dialog-card>button:first-child{float:right;border:0;background:transparent;color:#fff;font-size:22px}
#avpPracticeApp .avp-native-dialog textarea{width:100%;min-height:90px;border-radius:10px;padding:10px}
#avpPracticeApp .avp-native-dialog-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
#avpPracticeApp .avp-native-dialog-actions button{padding:10px 13px;border:1px solid #60c7dc;border-radius:10px;background:#08718e;color:white}
@media(max-width:480px){#avpPracticeApp .avp-native-panel{padding:12px}#avpPracticeApp .avp-native-topic-grid{gap:7px}}
#avpPracticeApp #pgTopicTabs{display:none!important}
#avpPracticeApp .avp-native-grader{gap:12px}
#avpPracticeApp .avp-native-panel{border-color:#ffffff22;background:linear-gradient(145deg,#103c59,#092b43);box-shadow:0 8px 22px #001b2b55}
#avpPracticeApp .avp-native-section-head h3{color:#f3fbff}
#avpPracticeApp .avp-native-lesson-list>.pg-card{background:linear-gradient(145deg,#123f5c,#0c3049)!important;border:1px solid #3c8eae!important;border-radius:15px!important;color:#f2f9fc!important;box-shadow:0 6px 18px #001c2b55!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-index{background:#0b7897;color:#e8fbff}
#avpPracticeApp .avp-native-lesson-list .pg-card-topic{color:#82d8ec}
#avpPracticeApp .avp-native-lesson-list .pg-card h3{color:#f2fbff!important}
#avpPracticeApp .avp-native-lesson-list .pg-card p{color:#c0dce6!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-rules span{background:#0a2b42;border:1px solid #285b73;color:#c8e4ed}
#avpPracticeApp .avp-native-lesson-list .pg-card-foot{color:#a8cbd7!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-status.open{background:#0c604f;color:#b8f5df}
#avpPracticeApp .avp-native-lesson-list .pg-card-status.done{background:#214f77;color:#d4edff}
#avpPracticeApp .avp-native-lesson-list .pg-card-status.soon{background:#354b59;color:#d1dfe5}
#avpPracticeApp .avp-native-lesson-list .pg-card-btn{border:1px solid #398cac!important;border-radius:10px!important;background:#0b5876!important;color:#e9f9ff!important;min-height:40px}
#avpPracticeApp .avp-native-lesson-list .pg-card-btn.submit{background:#087b70!important;border-color:#42c4ad!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-btn.visibility{background:#164d68!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-score{background:#0b2d44;border-color:#35758f}
#avpPracticeApp .avp-native-lesson-list .pg-card-score small{color:#a8cbd7}
#avpPracticeApp .avp-native-lesson-list .pg-card-score strong{color:#8de8f5}
/* Shared library component contract: grader folders and rows use the same visual primitives as every other flow. */
#avpPracticeApp .avp-native-topic-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
#avpPracticeApp .avp-native-topic-grid .avp-knowledge-category{min-width:0;min-height:112px;text-align:left;border:1px solid #ffffff24;border-radius:13px;background:linear-gradient(145deg,#0c3024,#092219);color:#effff5;padding:13px;display:flex;flex-direction:column;gap:7px}
#avpPracticeApp .avp-native-topic-grid .avp-knowledge-category .ico{font-size:19px;color:#83eab0}
#avpPracticeApp .avp-native-topic-grid .avp-knowledge-category strong{font-size:12px;line-height:1.35}
#avpPracticeApp .avp-native-topic-grid .avp-knowledge-category small{font-size:9px;color:#8fb6a0;line-height:1.45}
#avpPracticeApp .avp-native-topic-grid .avp-knowledge-category em{margin-top:auto;font-style:normal;font-size:9px;color:#77dba4}
#avpPracticeApp .avp-native-lesson-list>.avp-knowledge-topic.pg-card{display:grid!important;grid-template-columns:32px minmax(0,1fr)!important;align-items:start!important;gap:10px!important;width:100%!important;box-sizing:border-box!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-copy{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:8px!important;width:100%;min-width:0}
#avpPracticeApp .avp-native-lesson-list .pg-card-badges{display:flex!important;align-items:center!important;justify-content:flex-start!important;gap:7px!important;flex-wrap:wrap!important;width:100%}
#avpPracticeApp .avp-native-lesson-list .pg-card-status{display:inline-flex!important;align-items:center!important;justify-content:center!important;flex:0 0 auto!important;width:auto!important;max-width:100%!important;padding:4px 9px!important;border-radius:99px!important;white-space:nowrap!important;font-size:10px!important;line-height:1.3!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-rules{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important;width:100%!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-rules span{display:flex!important;align-items:center!important;min-width:0!important;min-height:34px!important;white-space:normal!important;overflow-wrap:anywhere!important;word-break:normal!important;line-height:1.4!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-actions{display:flex!important;flex-wrap:wrap!important;gap:7px!important;width:100%!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-actions>*{flex:0 1 auto!important;min-width:0!important}
#avpPracticeApp #pgBoardSection{margin-top:14px}
@media(max-width:480px){#avpPracticeApp .avp-native-lesson-list .pg-card-rules{grid-template-columns:repeat(2,minmax(0,1fr))!important}#avpPracticeApp .avp-native-lesson-list .pg-card-rules span{font-size:10px!important;padding:7px!important}}
#avpPracticeApp .avp-native-lesson-list{display:grid;grid-template-columns:minmax(0,1fr);gap:7px;width:100%;min-width:0}
#avpPracticeApp .avp-native-lesson-list>.avp-knowledge-topic.pg-card{position:relative!important;inset:auto!important;transform:none!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;min-height:0!important;margin:0!important;padding:12px!important;box-sizing:border-box!important;display:flex!important;align-items:flex-start!important;gap:10px!important;border:1px solid #ffffff18!important;border-radius:13px!important;background:linear-gradient(145deg,#0c3024,#092219)!important;color:#effff5!important;box-shadow:none!important;opacity:1!important;visibility:visible!important;text-align:left}
#avpPracticeApp .avp-native-lesson-list .pg-card>.num{width:30px;height:30px;display:grid;place-items:center;flex:none;border-radius:9px;background:#104b34;color:#9cf1bd;font-size:10px;font-weight:800}
#avpPracticeApp .avp-native-lesson-list .pg-card-copy{display:grid;gap:6px;min-width:0;flex:1}
#avpPracticeApp .avp-native-lesson-list .pg-card-copy>strong{font-size:13px;line-height:1.4;color:#effff5}
#avpPracticeApp .avp-native-lesson-list .pg-card-copy>small{font-size:9px;color:#8fb6a0;line-height:1.45}
#avpPracticeApp .avp-native-lesson-list .pg-card-copy>p{font-size:11px;color:#d0e7d8;line-height:1.6;overflow-wrap:anywhere}
#avpPracticeApp .avp-native-lesson-list .pg-card-badges{display:flex;gap:6px;flex-wrap:wrap}
#avpPracticeApp .avp-native-lesson-list .pg-card-rules{display:flex;flex-wrap:wrap;gap:5px}
#avpPracticeApp .avp-native-lesson-list .pg-card-rules span{font-size:9px;padding:4px 7px;border-radius:7px;background:#ffffff08;border:1px solid #ffffff18;color:#cde6d6}
#avpPracticeApp .avp-native-lesson-list .pg-card-score{padding:8px;border:1px solid #ffffff20;border-radius:9px;background:#ffffff08}
#avpPracticeApp .avp-native-lesson-list .pg-card-actions{display:flex;flex-wrap:wrap;gap:6px}
#avpPracticeApp .avp-native-lesson-list .pg-card-btn{min-height:34px;padding:7px 10px;border:1px solid #ffffff22;border-radius:9px;background:#104b34;color:#effff5;font-size:10px}
#avpPracticeApp .avp-native-lesson-list .pg-card-foot{font-size:9px;color:#8fb6a0;line-height:1.5}
#avpPracticeApp .avp-native-lesson-list .pg-file-submit{position:relative;display:inline-flex;align-items:center;justify-content:center}
#avpPracticeApp .avp-native-lesson-list .pg-file-submit input{position:absolute;inset:0;width:100%;height:100%;opacity:0}
#avpPracticeApp .avp-native-grader .avp-native-panel{border:1px solid #ffffff18;border-radius:16px;background:linear-gradient(145deg,#0c3024,#092219);box-shadow:none}
@media(max-width:480px){#avpPracticeApp .avp-native-lesson-list>.avp-knowledge-topic.pg-card{padding:10px!important}#avpPracticeApp .avp-native-lesson-list .pg-card-copy{gap:5px}}
#avpPracticeApp .avp-native-lesson-list{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;width:100%;min-width:0}
#avpPracticeApp .avp-native-lesson-list>.pg-card{position:relative!important;inset:auto!important;transform:none!important;left:auto!important;top:auto!important;width:100%!important;min-width:0!important;max-width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;margin:0!important;padding:15px!important;overflow:visible!important;box-sizing:border-box!important;opacity:1!important;visibility:visible!important}
#avpPracticeApp .avp-native-lesson-list .pg-card-main{display:flex!important;gap:10px;min-width:0}
#avpPracticeApp .avp-native-lesson-list .pg-card-copy{min-width:0;overflow-wrap:anywhere}
#avpPracticeApp .avp-native-lesson-list .pg-card h3{font-size:16px;line-height:1.35;overflow-wrap:anywhere}
#avpPracticeApp .avp-native-lesson-list .pg-card p{font-size:13px;overflow-wrap:anywhere}
#avpPracticeApp .avp-native-lesson-list .pg-card-rules{grid-template-columns:repeat(2,minmax(0,1fr))}
#avpPracticeApp .avp-native-lesson-list .pg-card-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
#avpPracticeApp .avp-native-lesson-list .pg-card-btn{min-width:0;white-space:normal;overflow-wrap:anywhere}
#avpPracticeApp .avp-native-lesson-list .pg-file-submit{display:flex;align-items:center;justify-content:center;position:relative;min-height:40px}
#avpPracticeApp .avp-native-lesson-list .pg-file-submit input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
#avpPracticeApp .avp-native-lesson-list .pg-card-foot{overflow-wrap:anywhere}
#avpPracticeApp .avp-roll-hint{margin:10px 2px 0;color:#9bcbd8;font-size:11px}
@media(max-width:480px){
 #avpPracticeApp .avp-native-lesson-list>.pg-card{padding:13px!important}
 #avpPracticeApp .avp-native-lesson-list .pg-card-main{display:block!important}
 #avpPracticeApp .avp-native-lesson-list .pg-card-rules{grid-template-columns:minmax(0,1fr)}
 #avpPracticeApp .avp-native-lesson-list .pg-card-actions{grid-template-columns:repeat(2,minmax(0,1fr))}
}
`;document.head.appendChild(st);
}
async function loadScriptOnce(src,key){
 const existing=document.querySelector('script[data-avp-dynamic="'+key+'"]');
 if(existing){
  if(existing.dataset.loaded==="1")return;
  await new Promise((resolve,reject)=>{existing.addEventListener('load',resolve,{once:true});existing.addEventListener('error',()=>reject(Error('Không tải được '+src)),{once:true})});
  return;
 }
 await new Promise((resolve,reject)=>{
  const el=document.createElement('script');el.src=src;el.dataset.avpDynamic=key;
  el.onload=()=>{el.dataset.loaded="1";resolve()};
  el.onerror=()=>reject(Error('Không tải được '+src));
  document.body.appendChild(el);
 });
}
async function mountNativeGrader(){
 const host=$('avpGraderMount');if(!host||graderLoading)return;
 graderLoading=true;
 try{
  injectGraderStyles();
  host.innerHTML=graderShell();
  await loadScriptOnce('practice-roll.js?v=20260901-rollfix3','grader-roll');
  const loaded=!!document.querySelector('script[data-avp-dynamic="grader-engine"]');
  await loadScriptOnce('practice-grader.js?v=20261030-folders1','grader-engine');
  if(loaded)window.AVPPracticeGraderInit?.();
  graderReady=true;
 }catch(e){host.innerHTML='<p class="avp-knowledge-empty">'+esc(e.message||e)+'</p>'}
 finally{graderLoading=false}
}
function render(){if(state.view==='groups')groupsView();else if(state.view==='list')listView();else if(state.view==='detail')detailView()}
async function openFlow(f){state.flow=f;state.group='';state.current='';state.query='';show();app.hidden=false;grid.hidden=true;back.hidden=false;if(f==='grader'){state.view='grader';header('Bài tập tự chấm','Thư viện chủ đề và bài tập');app.innerHTML='<div id="avpGraderMount"></div>';await mountNativeGrader();return}app.innerHTML='<div class="avp-knowledge-empty">Đang tải nội dung thực hành…</div>';try{if(f==='tiktok')await loadRpc('tiktok','tiktok_catalog_v1');if(f==='youtube')await loadRpc('youtube','youtube_projects_public');if(f==='homework')await loadRpc('homework','homework_public_v1');view('groups')}catch(e){app.innerHTML='<div class="avp-knowledge-empty">Không tải được dữ liệu: '+esc(e.message||e)+'<p>Dữ liệu sẽ được tải lại khi bạn thử lại.</p><button type="button" class="avp-knowledge-back" id="practiceRetry">Thử lại</button></div>';$('practiceRetry')?.addEventListener('click',()=>openFlow(f))}}
grid.addEventListener('click',e=>{const b=e.target.closest('[data-practice-flow]');if(b)openFlow(b.dataset.practiceFlow)});
back.addEventListener('click',backOne);close.addEventListener('click',hide);trigger?.addEventListener('click',show);
overlay.addEventListener('click',e=>{if(e.target===overlay)hide()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!overlay.hidden){e.preventDefault();hide()}});
root();
const launch=new URLSearchParams(location.search),launchFlow=launch.get('openPracticeFlow'),launchItem=launch.get('openPracticeItem');
if(launchFlow&&flowNames[launchFlow])openFlow(launchFlow).then(()=>{for(const g of groups()){const found=arr(g.items).find(x=>String(x.id||x.lessonKey||x.slug||x.title)===String(launchItem));if(found){state.group=g.id;state.current=launchItem;view('detail');break}}});
window.addEventListener('avp:content-state-ready',()=>{if(state.view==='detail')detailView()});
})();