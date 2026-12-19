/* AVP first-visit onboarding flow */
(function(){
  const KEY='avp_onboarding_v1';
  const questions=[
    {title:'Bạn đến LearnExcelwithme để làm gì?',desc:'Chọn mục tiêu chính của bạn.',options:['Giải quyết vấn đề Excel đang gặp','Tìm và sử dụng file Excel có sẵn','Học Excel từ cơ bản đến nâng cao','Tạo báo cáo và tự động hóa công việc']},
    {title:'Trình độ Excel hiện tại của bạn?',desc:'Chọn mức gần nhất với khả năng hiện tại.',options:['Mới bắt đầu, chưa biết nhiều','Biết các thao tác cơ bản','Sử dụng khá thành thạo','Nâng cao, thường xuyên xử lý dữ liệu']},
    {title:'Bạn thường sử dụng Excel cho công việc gì?',desc:'Chọn lĩnh vực gần nhất với công việc của bạn.',options:['Hành chính – Văn phòng','Kế toán – Tài chính','Kho – Sản xuất – QC','Bán hàng – Kinh doanh','Học tập – Cá nhân','Lĩnh vực khác']},
    {title:'Bạn muốn cải thiện kỹ năng nào nhất?',desc:'Chọn kỹ năng bạn muốn ưu tiên.',options:['Hàm và công thức Excel','PivotTable và phân tích dữ liệu','Power Query và tự động hóa','Dashboard và báo cáo','Xử lý lỗi và tối ưu file']},
    {title:'Bạn muốn học theo cách nào?',desc:'Chọn cách học phù hợp nhất với bạn.',options:['Hướng dẫn từng bước cho người mới','Học qua tình huống thực tế','Tải file mẫu và thực hành','Học qua bài tập và kiểm tra']}
  ];
  let state={step:0,answers:[]};
  try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(saved&&Array.isArray(saved.answers))state.answers=saved.answers.slice(0,5)}catch(e){}
  function save(){try{localStorage.setItem(KEY,JSON.stringify({answers:state.answers,completed:state.completed||false,updatedAt:new Date().toISOString()}))}catch(e){}}
  function mount(){
    if(document.getElementById('avpOnboarding'))return;
    const root=document.createElement('div');root.id='avpOnboarding';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Thiết lập trải nghiệm LearnExcelwithme');
    root.innerHTML='<main class="avp-ob-frame"><header class="avp-ob-top"><div class="avp-ob-brand">Learn<span>Excel</span>withme</div><div class="avp-ob-step" id="avpObStep">BƯỚC 1 / 5</div></header><div><div class="avp-ob-progress"><i id="avpObProgress"></i></div><section class="avp-ob-content" id="avpObContent"></section></div><footer class="avp-ob-footer" id="avpObFooter"><button class="avp-ob-btn avp-ob-back" id="avpObBack" type="button">Quay lại</button><button class="avp-ob-btn avp-ob-next" id="avpObNext" type="button" disabled>Tiếp theo <span aria-hidden="true">→</span></button></footer></main>';
    document.body.prepend(root);
    root.querySelector('#avpObBack').addEventListener('click',()=>{if(state.step>0){state.step--;render()}});
    root.querySelector('#avpObNext').addEventListener('click',()=>{if(!state.answers[state.step])return;if(state.step<questions.length-1){state.step++;render()}else{save();showAuth()}});
    render();
    root.classList.add('is-visible');document.documentElement.classList.add('avp-onboarding-active');
  }
  function render(){
    const q=questions[state.step],content=document.getElementById('avpObContent');
    document.getElementById('avpObStep').textContent='BƯỚC '+(state.step+1)+' / '+questions.length;
    document.getElementById('avpObProgress').style.width=((state.step+1)/questions.length*100)+'%';
    content.innerHTML='<div class="avp-ob-kicker">TÌM HIỂU NHU CẦU CỦA BẠN</div><h1 class="avp-ob-title"></h1><p class="avp-ob-desc"></p><div class="avp-ob-options" role="group"></div>';
    content.querySelector('.avp-ob-title').textContent=q.title;content.querySelector('.avp-ob-desc').textContent=q.desc;
    const list=content.querySelector('.avp-ob-options');
    q.options.forEach((label,i)=>{const b=document.createElement('button');b.type='button';b.className='avp-ob-option';b.setAttribute('aria-pressed',String(state.answers[state.step]===label));const t=document.createElement('span');t.textContent=label;const mark=document.createElement('b');mark.textContent='✓';b.append(t,mark);b.addEventListener('click',()=>{state.answers[state.step]=label;save();render()});list.appendChild(b)});
    document.getElementById('avpObBack').disabled=state.step===0;
    document.getElementById('avpObNext').disabled=!state.answers[state.step];
    document.getElementById('avpObNext').innerHTML=state.step===questions.length-1?'Hoàn tất <span aria-hidden="true">→</span>':'Tiếp theo <span aria-hidden="true">→</span>';
  }
  function showAuth(){
    const content=document.getElementById('avpObContent'),footer=document.getElementById('avpObFooter');
    document.getElementById('avpObStep').textContent='HOÀN TẤT THIẾT LẬP';
    document.getElementById('avpObProgress').style.width='100%';
    content.innerHTML='<div class="avp-ob-auth"><div class="avp-ob-kicker">SẴN SÀNG BẮT ĐẦU</div><h1 class="avp-ob-title">Tạo không gian Excel của riêng bạn</h1><p class="avp-ob-desc">Đăng ký hoặc đăng nhập để lưu lựa chọn, tiến độ học tập và các nội dung bạn quan tâm.</p><div class="avp-ob-auth-actions"><a class="avp-ob-signup" href="auth.html?tab=signup&next=index.html">Tạo tài khoản miễn phí</a><a class="avp-ob-login" href="auth.html?tab=login&next=index.html">Tôi đã có tài khoản · Đăng nhập</a></div><p class="avp-ob-note">Thông tin lựa chọn được lưu trên thiết bị này để tiếp tục thiết lập.</p></div>';
    footer.style.display='none';state.completed=false;save();\n    content.querySelectorAll('a[href^="auth.html"]').forEach(link=>link.addEventListener('click',()=>{try{sessionStorage.setItem('avp_onboarding_auth_handoff','1')}catch(e){}}));
  }
  function start(){let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}');if(sessionStorage.getItem('avp_onboarding_auth_handoff')==='1'){saved.completed=true;localStorage.setItem(KEY,JSON.stringify(saved));sessionStorage.removeItem('avp_onboarding_auth_handoff')}}catch(e){}if(saved.completed)return;mount()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();