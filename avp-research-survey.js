/* AVP Product Research Survey V3 — one-question-at-a-time experience */
(() => {
  'use strict';
  const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (PAGE !== '' && PAGE !== 'index.html') return;
  const DONE_KEY='avp_research_survey_done_v1', VISITOR_KEY='avp_research_survey_visitor_v1';
  const $=id=>document.getElementById(id);
  const safeGet=k=>{try{return localStorage.getItem(k)}catch(_){return null}};
  const safeSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(_){}};
  function uuid(){try{if(crypto.randomUUID)return crypto.randomUUID()}catch(_){}return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?(r&3|8):r).toString(16)})}
  function visitorId(){let id=safeGet(VISITOR_KEY);if(!id){id=uuid();safeSet(VISITOR_KEY,id)}return id}
  function unlockPage(){document.body.classList.remove('avp-survey-open');document.documentElement.classList.remove('avp-survey-open')}
  function closeSurvey(){const root=$('avpResearchSurvey');if(root)root.hidden=true;unlockPage();try{sessionStorage.setItem('avp_research_survey_dismissed_v1','1')}catch(_){}}
  function showDone(){const form=$('avpResearchSurveyForm'),success=$('avpResearchSurveySuccess');if(form)form.hidden=true;if(success)success.hidden=false;const close=$('avpResearchSurveyClose');if(close)close.setAttribute('aria-label','Đóng thông báo hoàn tất')}
  function openSurvey(){const root=$('avpResearchSurvey');if(!root)return;root.hidden=false;document.body.classList.add('avp-survey-open');document.documentElement.classList.add('avp-survey-open');try{sessionStorage.removeItem('avp_research_survey_dismissed_v1')}catch(_){}if(safeGet(DONE_KEY)==='1')showDone()}
  function status(message,isError){const el=$('avpResearchSurveyStatus');if(!el)return;el.textContent=message||'';el.classList.toggle('error',!!isError)}
  async function waitForClient(){for(let i=0;i<80;i++){const c=window.avpSupabase||window.supabaseClient;if(c?.from)return c;await new Promise(r=>setTimeout(r,100))}return window.avpSupabase||window.supabaseClient||null}
  function init(){
    const root=$('avpResearchSurvey'),form=$('avpResearchSurveyForm');if(!root||!form)return;
    $('avpSidebarOpenSurvey')?.addEventListener('click',openSurvey);
    if(safeGet(DONE_KEY)==='1'){root.hidden=true;return}
    try{if(sessionStorage.getItem('avp_research_survey_dismissed_v1')==='1')return}catch(_){}
    root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','avpResearchSurveyTitle');
    const head=root.querySelector('.avp-research-head');
    let closeButton=$('avpResearchSurveyClose');if(!closeButton&&head){closeButton=document.createElement('button');closeButton.type='button';closeButton.id='avpResearchSurveyClose';closeButton.className='avp-research-close';closeButton.textContent='×';head.appendChild(closeButton)}if(closeButton){closeButton.setAttribute('aria-label','Đóng khảo sát');closeButton.addEventListener('click',closeSurvey)}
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
    root.hidden=false;document.body.classList.add('avp-survey-open');document.documentElement.classList.add('avp-survey-open');
    root.addEventListener('click',e=>{if(e.target===root)closeSurvey()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!root.hidden)closeSurvey()});
    form.addEventListener('submit',async event=>{
      event.preventDefault();if(current!==steps.length-1||!valid())return;
      const submit=form.querySelector('[type="submit"]');if(submit?.disabled)return;
      const data=new FormData(form);
      const payload={visitor_id:visitorId(),occupation:String(data.get('occupation')||''),problem_category:String(data.get('problem_category')||''),frequency:String(data.get('frequency')||''),current_method:String(data.get('current_method')||''),impact:String(data.get('impact')||''),pay_intent:String(data.get('pay_intent')||''),problem_detail:String(data.get('problem_detail')||'').trim(),source_path:String(location.pathname||'/').slice(0,240)};
      if(submit){submit.disabled=true;submit.textContent='Đang gửi…'}status('Đang gửi câu trả lời…',false);
      try{const client=await waitForClient();if(!client?.from)throw new Error('Kết nối dữ liệu chưa sẵn sàng. Hãy thử lại sau ít phút.');const{error}=await client.from('avp_research_survey_responses').insert(payload);if(error){if(error.code==='23505'){safeSet(DONE_KEY,'1');showDone();return}throw error}safeSet(DONE_KEY,'1');showDone()}
      catch(error){console.error('[AVP Research Survey]',error);status(error?.message||'Chưa gửi được. Vui lòng thử lại.',true);if(submit){submit.disabled=false;submit.textContent='Gửi câu trả lời'}}
    });
  }
  window.AVPResearchSurvey={open:openSurvey};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();