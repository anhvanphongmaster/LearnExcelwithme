/* AVP Product Research Survey — Admin module */
(() => {
  'use strict';
  if (!/(?:^|\/)admin\.html(?:$|[?#])/i.test(location.pathname + location.search)) return;
  const $ = id => document.getElementById(id);
  let rows = [];
  let loaded = false;
  let loading = false;
  let notificationClient = null;
  let notificationTimer = null;
  let notificationChannel = null;
  let lastSurveyId = null;
  let unreadNotifications = 0;
  let notificationStarted = false;
  let realtimeConnected = false;
  let notificationPolling = false;
  const seenSurveyIds = new Set();
  const SURVEY_LAST_SEEN_KEY = 'avp_admin_survey_last_seen_id_v1';
  const labels = {
    occupation:{office:'Văn phòng / hành chính',factory:'Sản xuất / nhà máy',quality:'QC / QA / kỹ thuật',business:'Kinh doanh / chủ shop',student:'Sinh viên / học viên',other:'Khác'},
    problem_category:{excel_data:'Nhập liệu / xử lý Excel',reporting:'Báo cáo / tổng hợp',task_tracking:'Theo dõi công việc / tiến độ',sales_inventory:'Đơn hàng / tồn kho / khách hàng',quality_process:'Lỗi / chất lượng / quy trình',personal_admin:'Thủ tục / giấy tờ cá nhân',other:'Khác'},
    frequency:{daily:'Hàng ngày',several_weekly:'Vài lần mỗi tuần',weekly:'Hàng tuần',occasional:'Thỉnh thoảng'},
    current_method:{excel:'Excel',sheets:'Google Sheets',paper:'Giấy tờ / ghi chép',software:'Phần mềm chuyên dụng',ai:'ChatGPT / AI',mixed:'Kết hợp nhiều công cụ',other:'Cách khác'},
    impact:{time:'Mất nhiều thời gian',errors:'Dễ sai sót',money:'Mất tiền / cơ hội',stress:'Chậm trễ / áp lực',minor:'Ảnh hưởng nhỏ'},
    pay_intent:{yes:'Sẵn sàng trả phí nếu hiệu quả',free_then_paid:'Dùng thử miễn phí rồi cân nhắc',free_only:'Chỉ dùng nếu miễn phí',company_pays:'Công ty chi trả',unsure:'Chưa xác định'}
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const label = (key, value) => labels[key]?.[value] || value || '—';
  const fmtDate = value => { try { return new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short'}).format(new Date(value)); } catch (_) { return '—'; } };
  async function waitForClient() {
    for (let i=0;i<100;i+=1) {
      const client=window.avpSupabase||window.supabaseClient;
      if(client?.from) return client;
      await new Promise(resolve=>setTimeout(resolve,100));
    }
    return window.avpSupabase||window.supabaseClient||null;
  }
  function filteredRows() {
    const role=$('avpSurveyAdminRole')?.value||'';
    const search=($('avpSurveyAdminSearch')?.value||'').trim().toLocaleLowerCase('vi');
    return rows.filter(r=>{
      if(role && r.occupation!==role) return false;
      if(!search) return true;
      return [r.problem_detail,label('problem_category',r.problem_category),label('occupation',r.occupation)].join(' ').toLocaleLowerCase('vi').includes(search);
    });
  }
  function render() {
    const body=$('avpSurveyAdminBody');
    if(!body) return;
    const visible=filteredRows();
    const count=$('avpSurveyAdminShown');
    if(count) count.textContent=visible.length.toLocaleString('vi-VN');
    const pay=rows.filter(r=>['yes','free_then_paid','company_pays'].includes(r.pay_intent)).length;
    const topProblem=new Map();
    rows.forEach(r=>topProblem.set(r.problem_category,(topProblem.get(r.problem_category)||0)+1));
    const top=[...topProblem.entries()].sort((a,b)=>b[1]-a[1])[0];
    const kpi=(id,value)=>{const el=$(id);if(el)el.textContent=String(value)};
    kpi('avpSurveyAdminTotal',rows.length.toLocaleString('vi-VN'));
    kpi('avpSurveyAdminPay',rows.length?Math.round(pay/rows.length*100)+'%':'—');
    kpi('avpSurveyAdminTop',top?label('problem_category',top[0]):'—');
    if(!visible.length){body.innerHTML='<tr><td colspan="8" class="avp-survey-admin-empty">Chưa có phản hồi phù hợp.</td></tr>';return;}
    body.innerHTML=visible.map(r=>`<tr>
      <td>${esc(fmtDate(r.created_at))}</td>
      <td>${esc(label('occupation',r.occupation))}</td>
      <td>${esc(label('problem_category',r.problem_category))}</td>
      <td>${esc(label('frequency',r.frequency))}</td>
      <td>${esc(label('current_method',r.current_method))}</td>
      <td>${esc(label('impact',r.impact))}</td>
      <td>${esc(label('pay_intent',r.pay_intent))}</td>
      <td class="detail">${esc(r.problem_detail)}</td>
    </tr>`).join('');
  }
  async function load(force=false) {
    if(loading || (loaded && !force)) { render(); return; }
    const body=$('avpSurveyAdminBody'),notice=$('avpSurveyAdminNotice');
    if(!body) return;
    loading=true;
    body.innerHTML='<tr><td colspan="8" class="avp-survey-admin-empty">Đang tải dữ liệu khảo sát…</td></tr>';
    if(notice) notice.hidden=true;
    try {
      const client=await waitForClient();
      if(!client?.from) throw new Error('Supabase chưa sẵn sàng.');
      const {data,error}=await client.from('avp_research_survey_responses')
        .select('id,occupation,problem_category,frequency,current_method,impact,pay_intent,problem_detail,source_path,created_at')
        .order('created_at',{ascending:false}).limit(1000);
      if(error) throw error;
      rows=Array.isArray(data)?data:[];
      loaded=true;
      render();
      const note=$('avpSurveyAdminCountNote');
      if(note) note.textContent='Đang hiển thị tối đa 1.000 phản hồi mới nhất. Dữ liệu được đọc trực tiếp từ Supabase.';
    } catch(error) {
      console.error('[AVP Survey Admin]',error);
      body.innerHTML='<tr><td colspan="8" class="avp-survey-admin-empty">Không tải được dữ liệu. Kiểm tra quyền Admin, RLS và kết nối Supabase.</td></tr>';
      if(notice){notice.hidden=false;notice.textContent=error?.message||'Không tải được dữ liệu khảo sát.';}
    } finally { loading=false; }
  }
  function exportCsv() {
    const visible=filteredRows();
    if(!visible.length){alert('Không có dữ liệu để xuất.');return;}
    const headers=['Thời gian','Nghề nghiệp','Vấn đề','Tần suất','Cách xử lý hiện tại','Ảnh hưởng','Sẵn sàng trả phí','Mô tả'];
    const keys=['created_at','occupation','problem_category','frequency','current_method','impact','pay_intent','problem_detail'];
    const csv=[headers,...visible.map(r=>keys.map((key,i)=>{
      let value=r[key]??'';
      if(key==='created_at') value=fmtDate(value);
      if(labels[key]) value=label(key,value);
      return '"'+String(value).replace(/"/g,'""')+'"';
    }))].map(row=>row.join(',')).join('\r\n');
    const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8;'});
    const url=URL.createObjectURL(blob),a=document.createElement('a');
    a.href=url;a.download='AVP-Research-Survey.csv';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
  }
  function setRealtimeStatus(text, mode='pending') {
    const el = $('avpSurveyRealtimeStatus');
    if (!el) return;
    el.textContent = 'Thông báo: ' + text;
    el.dataset.state = mode;
  }
  function setUnread(value) {
    unreadNotifications = Math.max(0, Number(value) || 0);
    const badge = $('avpSurveyAdminBadge');
    if (badge) {
      badge.textContent = unreadNotifications > 99 ? '99+' : String(unreadNotifications);
      badge.hidden = unreadNotifications === 0;
    }
  }
  function currentSurveySectionOpen() {
    const section = document.querySelector('[data-admin-section="survey"]');
    return !!section && !section.hidden && getComputedStyle(section).display !== 'none';
  }
  function getLastSeenSurveyId() {
    try {
      const value = localStorage.getItem(SURVEY_LAST_SEEN_KEY);
      return value === null ? null : (Number(value) || 0);
    } catch (_) { return null; }
  }
  function markSurveyRead() {
    if (lastSurveyId === null) return;
    try { localStorage.setItem(SURVEY_LAST_SEEN_KEY, String(lastSurveyId)); } catch (_) {}
    setUnread(0);
  }
  function showSurveyNotice(newRows) {
    const unique = newRows.filter(row => {
      const id = String(row?.id ?? '');
      if (!id || seenSurveyIds.has(id)) return false;
      seenSurveyIds.add(id);
      return true;
    });
    if (!unique.length) return;
    const count = unique.length;
    const first = unique[0] || {};
    const message = count === 1
      ? 'Có một phản hồi khảo sát AVP mới.'
      : 'Có ' + count + ' phản hồi khảo sát AVP mới.';
    setUnread(unreadNotifications + count);
    let toast = $('avpSurveyNotificationToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'avpSurveyNotificationToast';
      toast.className = 'avp-survey-notification-toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.innerHTML = '<div class="avp-survey-notification-card"><strong>Khảo sát mới</strong><span>' + esc(message) + '</span><button type="button" id="avpSurveyNotificationOpen">Xem phản hồi</button><button type="button" class="close" aria-label="Đóng thông báo">×</button></div>';
    toast.classList.add('is-visible');
    toast.onclick = event => { if (event.target === toast) toast.classList.remove('is-visible'); };
    $('avpSurveyNotificationOpen')?.addEventListener('click', () => {
      document.querySelector('[data-admin-view="survey"]')?.click();
      toast.classList.remove('is-visible');
    }, { once: true });
    toast.querySelector('.close')?.addEventListener('click', () => toast.classList.remove('is-visible'), { once: true });
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        const browserNotice = new Notification('AVP · Có khảo sát mới', {
          body: count === 1 ? (first.problem_detail || message).slice(0, 140) : message,
          tag: 'avp-survey-' + String(first.id || Date.now()),
          icon: 'favicon.ico'
        });
        browserNotice.onclick = () => {
          window.focus();
          document.querySelector('[data-admin-view="survey"]')?.click();
          browserNotice.close();
        };
      } catch (error) { console.warn('[AVP Survey Notification API]', error); }
    }
  }
  async function pollNewSurveys() {
    if (!notificationClient || document.visibilityState === 'hidden' || notificationPolling) return;
    notificationPolling = true;
    try {
      let query = notificationClient.from('avp_research_survey_responses')
        .select('id,created_at,problem_detail')
        .order('id', { ascending: true }).limit(100);
      if (lastSurveyId !== null) query = query.gt('id', lastSurveyId);
      const { data, error } = await query;
      if (error) throw error;
      const fresh = Array.isArray(data) ? data : [];
      if (fresh.length) {
        lastSurveyId = fresh[fresh.length - 1].id;
        if (currentSurveySectionOpen()) {
          markSurveyRead();
        } else {
          showSurveyNotice(fresh);
        }
      }
    } catch (error) {
      console.warn('[AVP Survey Notifications] Poll fallback failed:', error);
    } finally {
      notificationPolling = false;
    }
  }
  function startSurveyFallbackPolling() {
    if (notificationTimer) return;
    notificationTimer = window.setInterval(pollNewSurveys, 20000);
    pollNewSurveys();
  }
  async function startNotifications() {
    if (notificationStarted) return;
    notificationStarted = true;
    notificationClient = await waitForClient();
    if (!notificationClient?.from) {
      setRealtimeStatus('chưa kết nối được Supabase', 'error');
      notificationStarted = false;
      return;
    }
    setRealtimeStatus('đang kết nối…', 'pending');
    try {
      const { data: latestRow, error: latestError } = await notificationClient.from('avp_research_survey_responses')
        .select('id').order('id', { ascending: false }).limit(1).maybeSingle();
      if (latestError) throw latestError;
      const latestId = latestRow?.id ?? 0;
      const lastSeenId = getLastSeenSurveyId();
      lastSurveyId = latestId;
      if (lastSeenId === null) {
        try { localStorage.setItem(SURVEY_LAST_SEEN_KEY, String(latestId)); } catch (_) {}
      } else if (Number(latestId) > lastSeenId) {
        const { data: unseenRows, error: unseenError } = await notificationClient.from('avp_research_survey_responses')
          .select('id,created_at,problem_detail').gt('id', lastSeenId).order('id', { ascending: true }).limit(100);
        if (unseenError) throw unseenError;
        const unseen = Array.isArray(unseenRows) ? unseenRows : [];
        if (unseen.length) {
          if (currentSurveySectionOpen()) {
            markSurveyRead();
            load(true);
          } else {
            showSurveyNotice(unseen);
          }
        }
      }
    } catch (error) {
      console.warn('[AVP Survey Notifications] Cannot establish initial cursor:', error);
      setRealtimeStatus('không đọc được dữ liệu khảo sát', 'error');
      notificationStarted = false;
      return;
    }
    const permissionButton = $('avpSurveyNotificationPermission');
    const updatePermissionButton = () => {
      if (!permissionButton) return;
      if (!('Notification' in window)) {
        permissionButton.textContent = 'Thông báo trong Admin';
        permissionButton.disabled = true;
        permissionButton.title = 'Trình duyệt này không hỗ trợ thông báo trình duyệt.';
      } else if (Notification.permission === 'granted') {
        permissionButton.textContent = '✓ Đã bật thông báo';
        permissionButton.disabled = true;
      } else if (Notification.permission === 'denied') {
        permissionButton.textContent = 'Thông báo bị chặn';
        permissionButton.disabled = true;
        permissionButton.title = 'Hãy cấp quyền thông báo cho website trong cài đặt trình duyệt.';
      }
    };
    updatePermissionButton();
    permissionButton?.addEventListener('click', async () => {
      if (!('Notification' in window)) return;
      try { await Notification.requestPermission(); } catch (_) {}
      updatePermissionButton();
    });

    // Same pattern as Admin Chat: Realtime first, polling only as a fallback.
    try {
      if (notificationChannel) await notificationClient.removeChannel(notificationChannel);
      notificationChannel = notificationClient.channel('avp-survey-admin-live')
        .on('postgres_changes', {
          event: 'INSERT',
          schema: 'public',
          table: 'avp_research_survey_responses'
        }, payload => {
          const row = payload?.new || {};
          if (row.id === undefined || row.id === null) return;
          if (lastSurveyId === null || Number(row.id) > Number(lastSurveyId)) lastSurveyId = row.id;
          if (currentSurveySectionOpen()) {
            markSurveyRead();
            load(true);
          } else {
            showSurveyNotice([row]);
          }
        })
        .subscribe(status => {
          if (status === 'SUBSCRIBED') {
            realtimeConnected = true;
            setRealtimeStatus('Realtime hoạt động · kiểm tra dự phòng mỗi 20 giây', 'ok');
            // Keep a lightweight polling safety net even while Realtime is subscribed.
            // This prevents missed notifications if a mobile browser drops a change event.
            startSurveyFallbackPolling();
            // Catch inserts that occurred between the initial snapshot and subscription.
            pollNewSurveys();
            return;
          }
          if (['CHANNEL_ERROR', 'TIMED_OUT', 'CLOSED'].includes(status)) {
            realtimeConnected = false;
            setRealtimeStatus('đang dùng kết nối dự phòng', 'warn');
            startSurveyFallbackPolling();
          }
        });
      window.setTimeout(() => {
        if (!realtimeConnected) {
          setRealtimeStatus('đang dùng kết nối dự phòng', 'warn');
          startSurveyFallbackPolling();
        }
      }, 8000);
    } catch (error) {
      console.warn('[AVP Survey Notifications] Realtime unavailable; using polling:', error);
      setRealtimeStatus('đang dùng kết nối dự phòng', 'warn');
      startSurveyFallbackPolling();
    }
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') pollNewSurveys();
    });
    window.addEventListener('focus', pollNewSurveys);
  }
  window.addEventListener('avp:admin-ready', startNotifications);
  // Defensive startup: if the admin-ready event fired before this module attached,
  // start once the authenticated dashboard is already visible.
  const startIfAdminAlreadyReady = () => {
    const dashboard = $('adminDashboard');
    if (dashboard && !dashboard.hidden) startNotifications();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => window.setTimeout(startIfAdminAlreadyReady, 0), { once: true });
  } else {
    window.setTimeout(startIfAdminAlreadyReady, 0);
  }
  window.addEventListener('avp:admin-survey-open', () => {
    markSurveyRead();
    load(true);
  });
  document.addEventListener('click',event=>{
    if(event.target.closest('#avpSurveyAdminReload')) load(true);
    if(event.target.closest('#avpSurveyAdminExport')) exportCsv();
    if(event.target.closest('[data-admin-view="survey"]')) setTimeout(()=>{markSurveyRead();load(true);},80);
  });
  $('avpSurveyAdminRole')?.addEventListener('change',render);
  $('avpSurveyAdminSearch')?.addEventListener('input',render);
  document.addEventListener('DOMContentLoaded',()=>{
    setTimeout(()=>{
      const section=document.querySelector('[data-admin-section="survey"]');
      if(section && !section.hidden && getComputedStyle(section).display!=='none') load();
    },1200);
  });
})();
