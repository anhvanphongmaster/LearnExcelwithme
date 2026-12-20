/* AVP Product Research Survey V3 — one-question-at-a-time experience */
(() => {
  'use strict';
  const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (PAGE !== '' && PAGE !== 'index.html') return;
  const $=id=>document.getElementById(id);
  function uuid(){try{if(crypto.randomUUID)return crypto.randomUUID()}catch(_){}return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?(r&3|8):r).toString(16)})}
  function unlockPage(){document.body.classList.remove('avp-survey-open');document.documentElement.classList.remove('avp-survey-open')}
  let activeUserId=null;
  const dismissedKey=uid=>'avp_research_survey_dismissed_user_v1:'+String(uid||'');
  function wasDismissed(uid){try{return !!uid&&localStorage.getItem(dismissedKey(uid))==='1'}catch(_){return false}}
  function closeSurvey(){const root=$('avpResearchSurvey');if(root)root.hidden=true;unlockPage();if(activeUserId){try{localStorage.setItem(dismissedKey(activeUserId),'1')}catch(_){}waitForClient().then(client=>client?.rpc?.('avp_research_survey_dismiss')).catch(()=>{});}}
  function showDone(){const form=$('avpResearchSurveyForm'),success=$('avpResearchSurveySuccess');if(form)form.hidden=true;if(success)success.hidden=false;const close=$('avpResearchSurveyClose');if(close)close.setAttribute('aria-label','Đóng thông báo hoàn tất')}
  async function openSurvey({manual=false}={}){
    const root=$('avpResearchSurvey');if(!root)return;
    // Do not expose the modal until the signed-in account has been checked.
    root.hidden=true;unlockPage();
    const client=await waitForClient();
    if(!client?.auth?.getUser){if(manual){root.hidden=false;document.body.classList.add('avp-survey-open');document.documentElement.classList.add('avp-survey-open');status('Không thể xác minh tài khoản. Vui lòng tải lại trang.',true)}return}
    try{
      const {data:{user},error:userError}=await client.auth.getUser();if(userError)throw userError;
      if(!user){if(manual){root.hidden=false;document.body.classList.add('avp-survey-open');document.documentElement.classList.add('avp-survey-open');$('avpResearchSurveyForm').hidden=true;status('Vui lòng đăng nhập tài khoản AVP để tham gia khảo sát.',true)}return}
      activeUserId=user.id;
      const {data,error}=await client.rpc('avp_research_survey_status');if(error)throw error;
      if(data?.has_submission){root.hidden=true;unlockPage();return}
      // A dismissed invitation is stored server-side per account, so it stays dismissed across devices.
      // The sidebar action remains available for a deliberate manual reopen.
      if(!manual&&(data?.has_dismissed||wasDismissed(user.id)))return;
      root.hidden=false;document.body.classList.add('avp-survey-open');document.documentElement.classList.add('avp-survey-open');
      $('avpResearchSurveyForm').hidden=false;$('avpResearchSurveySuccess').hidden=true;status('',false);
    }catch(e){
      root.hidden=true;unlockPage();
      if(manual){root.hidden=false;document.body.classList.add('avp-survey-open');document.documentElement.classList.add('avp-survey-open');status(e.message||'Không kiểm tra được trạng thái khảo sát.',true)}
    }
  }
  function status(message,isError){const el=$('avpResearchSurveyStatus');if(!el)return;el.textContent=message||'';el.classList.toggle('error',!!isError)}
  async function waitForClient(){for(let i=0;i<80;i++){const c=window.avpSupabase||window.supabaseClient;if(c?.from)return c;await new Promise(r=>setTimeout(r,100))}return window.avpSupabase||window.supabaseClient||null}
  function init(){
    const root=$('avpResearchSurvey'),form=$('avpResearchSurveyForm');if(!root||!form)return;
    $('avpSidebarOpenSurvey')?.addEventListener('click',()=>openSurvey({manual:true}));
    root.hidden=true;
    root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','avpResearchSurveyTitle');
    const head=root.querySelector('.avp-research-head');
    let closeButton=$('avpResearchSurveyClose');if(!closeButton&&head){closeButton=document.createElement('button');closeButton.type='button';closeButton.id='avpResearchSurveyClose';closeButton.className='avp-research-close';closeButton.textContent='×';head.appendChild(closeButton)}
    if(closeButton&&!closeButton.dataset.bound){closeButton.setAttribute('aria-label','Đóng khảo sát');closeButton.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();closeSurvey()});closeButton.dataset.bound='1'}
    if(!root.dataset.dismissBound){root.addEventListener('click',event=>{if(event.target===root)closeSurvey()});root.dataset.dismissBound='1'}
    if(!document.documentElement.dataset.surveyEscapeBound){document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!root.hidden)closeSurvey()});document.documentElement.dataset.surveyEscapeBound='1'}
    const fields=[...form.querySelectorAll('.avp-research-field')],grid=form.querySelector('.avp-research-grid');
    if(!fields.length||!grid)return;
    const progress=document.createElement('div');progress.className='avp-wizard-progress';progress.innerHTML='<div class="avp-wizard-progress-top"><span class="avp-wizard-step-label">CÂU HỎI 01 / 07</span><span class="avp-wizard-percent">14%</span></div><div class="avp-wizard-track"><i></i></div>';
    form.insertBefore(progress,grid);
    const steps=[];
    fields.forEach((field,index)=>{
      const step=document.createElement('section');step.className='avp-wizard-step';step.setAttribute('aria-label','Câu hỏi '+(index+1));
      const label=field.querySelector('span');if(label){const h=document.createElement('h3');h.className='avp-wizard-question';h.textContent=label.textContent;step.appendChild(h);label.hidden=true}
      const select=field.querySelector('select');
      if(select){
        const choices=document.createElement('div');choices.className='avp-wizard-choices';
        [...select.options].filter(o=>o.value).forEach((option,n)=>{
          const button=document.createElement('button');button.type='button';button.className='avp-wizard-choice';button.innerHTML='<span class="avp-wizard-choice-mark">'+String(n+1).padStart(2,'0')+'</span><span class="avp-wizard-choice-text"></span><span class="avp-wizard-check">✓</span>';
          button.querySelector('.avp-wizard-choice-text').textContent=option.textContent;
          button.addEventListener('click',()=>{select.value=option.value;choices.querySelectorAll('.avp-wizard-choice').forEach(x=>x.classList.remove('is-selected'));button.classList.add('is-selected');status('',false)});
          choices.appendChild(button)
        });
        select.removeAttribute('required');select.tabIndex=-1;select.setAttribute('aria-hidden','true');select.classList.add('avp-wizard-native');step.appendChild(choices);step.appendChild(select);
      }else{
        const area=field.querySelector('textarea');if(area){area.placeholder='Hãy mô tả tình huống thực tế… Điều gì xảy ra, bạn mất bao lâu và điều gì khiến bạn thấy phiền nhất?';step.appendChild(area);const hint=field.querySelector('small');if(hint)step.appendChild(hint)}
      }
      field.replaceWith(step);steps.push({step,field,select,choices:step.querySelector('.avp-wizard-choices')});
    });
    const footer=form.querySelector('.avp-research-footer'),submit=form.querySelector('.avp-research-submit');
    const nav=document.createElement('div');nav.className='avp-wizard-nav';nav.innerHTML='<button type="button" class="avp-wizard-back" disabled>← Quay lại</button><button type="button" class="avp-wizard-next">Tiếp tục <span>→</span></button>';
    if(footer)form.insertBefore(nav,footer);
    if(submit){submit.innerHTML='Gửi câu trả lời <span aria-hidden="true">→</span>';submit.classList.add('avp-wizard-final-submit');submit.hidden=true}
    let current=0;
    function render(){
      steps.forEach((s,i)=>{s.step.hidden=i!==current});
      const pct=Math.round((current+1)/steps.length*100);
      progress.querySelector('.avp-wizard-step-label').textContent='CÂU HỎI '+String(current+1).padStart(2,'0')+' / '+String(steps.length).padStart(2,'0');
      progress.querySelector('.avp-wizard-percent').textContent=pct+'%';
      progress.querySelector('.avp-wizard-track i').style.width=pct+'%';
      nav.querySelector('.avp-wizard-back').disabled=current===0;
      const last=current===steps.length-1;nav.querySelector('.avp-wizard-next').hidden=last;if(submit)submit.hidden=!last;
      const shell=root.querySelector('.avp-research-shell');if(shell)shell.scrollTo({top:0,behavior:'smooth'});
    }
    function valid(){const s=steps[current];if(s.select&&!s.select.value){status('Hãy chọn một phương án để tiếp tục.',true);return false}const area=s.step.querySelector('textarea');if(area&&!area.checkValidity()){area.reportValidity();return false}status('',false);return true}
    nav.querySelector('.avp-wizard-next').addEventListener('click',()=>{if(!valid())return;if(current<steps.length-1){current++;render()}});
    nav.querySelector('.avp-wizard-back').addEventListener('click',()=>{if(current>0){current--;render()}});
    render();
    root.hidden=true;
    form.addEventListener('submit',async event=>{
      event.preventDefault();if(current!==steps.length-1||!valid())return;
      const submit=form.querySelector('[type="submit"]');if(submit?.disabled)return;
      const data=new FormData(form);
      const payload={visitor_id:uuid(),user_id:null,occupation:String(data.get('occupation')||''),problem_category:String(data.get('problem_category')||''),frequency:String(data.get('frequency')||''),current_method:String(data.get('current_method')||''),impact:String(data.get('impact')||''),pay_intent:String(data.get('pay_intent')||''),problem_detail:String(data.get('problem_detail')||'').trim(),source_path:String(location.pathname||'/').slice(0,240)};
      if(submit){submit.disabled=true;submit.textContent='Đang gửi…'}status('Đang gửi câu trả lời…',false);
      try{const client=await waitForClient();if(!client?.from||!client?.auth?.getUser)throw new Error('Kết nối dữ liệu chưa sẵn sàng. Hãy thử lại sau ít phút.');const {data:{user},error:userError}=await client.auth.getUser();if(userError)throw userError;if(!user)throw new Error('Vui lòng đăng nhập tài khoản AVP để gửi khảo sát.');payload.user_id=user.id;const{error}=await client.from('avp_research_survey_responses').insert(payload);if(error){if(error.code==='23505'){showDone();return}throw error}showDone()}
      catch(error){console.error('[AVP Research Survey]',error);status(error?.message||'Chưa gửi được. Vui lòng thử lại.',true);if(submit){submit.disabled=false;submit.textContent='Gửi câu trả lời'}}
    });
    openSurvey({manual:false});
  }
  window.AVPResearchSurvey={open:()=>openSurvey({manual:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();