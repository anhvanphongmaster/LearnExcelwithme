/* AVP Product Research Survey V1 — homepage only */
(() => {
  'use strict';
  const PAGE = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (PAGE !== '' && PAGE !== 'index.html') return;

  const DONE_KEY = 'avp_research_survey_done_v1';
  const VISITOR_KEY = 'avp_research_survey_visitor_v1';
  const $ = id => document.getElementById(id);

  function safeGet(key) { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (_) {} }
  function uuid() {
    try { if (crypto.randomUUID) return crypto.randomUUID(); } catch (_) {}
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
      const r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  }
  function visitorId() {
    let id = safeGet(VISITOR_KEY);
    if (!id) { id = uuid(); safeSet(VISITOR_KEY, id); }
    return id;
  }
  function unlockPage() {
    document.body.classList.remove('avp-survey-open');
    document.documentElement.classList.remove('avp-survey-open');
  }
  function closeSurvey() {
    const root = $('avpResearchSurvey');
    if (root) root.hidden = true;
    unlockPage();
    try { sessionStorage.setItem('avp_research_survey_dismissed_v1', '1'); } catch (_) {}
  }
  function showDone() {
    const root = $('avpResearchSurvey');
    const form = $('avpResearchSurveyForm');
    const success = $('avpResearchSurveySuccess');
    if (form) form.hidden = true;
    if (success) success.hidden = false;
    const close = $('avpResearchSurveyClose');
    if (close) close.setAttribute('aria-label', 'Đóng thông báo hoàn tất');
  }
  function status(message, isError) {
    const el = $('avpResearchSurveyStatus');
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('error', !!isError);
  }
  async function waitForClient() {
    for (let i = 0; i < 80; i += 1) {
      const client = window.avpSupabase || window.supabaseClient;
      if (client?.from) return client;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    return window.avpSupabase || window.supabaseClient || null;
  }
  function init() {
    const root = $('avpResearchSurvey');
    const form = $('avpResearchSurveyForm');
    if (!root || !form) return;
    if (safeGet(DONE_KEY) === '1') { root.hidden = true; return; }
    try { if (sessionStorage.getItem('avp_research_survey_dismissed_v1') === '1') return; } catch (_) {}
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.setAttribute('aria-labelledby', 'avpResearchSurveyTitle');
    const head = root.querySelector('.avp-research-head');
    if (head && !$('avpResearchSurveyClose')) {
      const close = document.createElement('button');
      close.type = 'button';
      close.id = 'avpResearchSurveyClose';
      close.className = 'avp-research-close';
      close.setAttribute('aria-label', 'Đóng khảo sát');
      close.textContent = '×';
      head.appendChild(close);
      close.addEventListener('click', closeSurvey);
    }
    root.hidden = false;
    document.body.classList.add('avp-survey-open');
    document.documentElement.classList.add('avp-survey-open');
    root.addEventListener('click', event => { if (event.target === root) closeSurvey(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !root.hidden) closeSurvey();
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const submit = form.querySelector('[type="submit"]');
      if (submit?.disabled) return;
      const data = new FormData(form);
      const payload = {
        visitor_id: visitorId(),
        occupation: String(data.get('occupation') || ''),
        problem_category: String(data.get('problem_category') || ''),
        frequency: String(data.get('frequency') || ''),
        current_method: String(data.get('current_method') || ''),
        impact: String(data.get('impact') || ''),
        pay_intent: String(data.get('pay_intent') || ''),
        problem_detail: String(data.get('problem_detail') || '').trim(),
        source_path: String(location.pathname || '/').slice(0, 240)
      };
      if (submit) { submit.disabled = true; submit.textContent = 'Đang gửi…'; }
      status('Đang gửi câu trả lời…', false);
      try {
        const client = await waitForClient();
        if (!client?.from) throw new Error('Kết nối dữ liệu chưa sẵn sàng. Hãy thử lại sau ít phút.');
        const { error } = await client.from('avp_research_survey_responses').insert(payload);
        if (error) {
          if (error.code === '23505') {
            safeSet(DONE_KEY, '1');
            showDone();
            return;
          }
          throw error;
        }
        safeSet(DONE_KEY, '1');
        showDone();
      } catch (error) {
        console.error('[AVP Research Survey]', error);
        status(error?.message || 'Chưa gửi được. Vui lòng thử lại.', true);
        if (submit) { submit.disabled = false; submit.textContent = 'Gửi câu trả lời'; }
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
