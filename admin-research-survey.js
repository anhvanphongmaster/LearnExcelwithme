/* AVP Product Research Survey — Admin module */
(() => {
  'use strict';
  if (!/(?:^|\/)admin\.html(?:$|[?#])/i.test(location.pathname + location.search)) return;
  const $ = id => document.getElementById(id);
  let rows = [];
  let loaded = false;
  let loading = false;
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
  window.addEventListener('avp:admin-survey-open',()=>load());
  document.addEventListener('click',event=>{
    if(event.target.closest('#avpSurveyAdminReload')) load(true);
    if(event.target.closest('#avpSurveyAdminExport')) exportCsv();
    if(event.target.closest('[data-admin-view="survey"]')) setTimeout(()=>load(),80);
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
