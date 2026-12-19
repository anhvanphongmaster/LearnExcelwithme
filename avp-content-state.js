/* AVP User Content Engine v1
 * One source for learning progress and saved items across all content libraries.
 * Cloud rows are isolated by Supabase Auth + RLS; local cache is account-scoped.
 */
(function(){
 'use strict';
 const TABLE='avp_user_content_state', LEGACY_SAVED='avp_saved_content_v1';
 const LEGACY_PROGRESS='avp_excel_knowledge_progress_v2';
 const cachePrefix='avp_content_state_cache_v1:';
 let rows=new Map(), userId=null, ready=false, initPromise=null, writeQueue=Promise.resolve();
 const esc=s=>String(s??'');
 const clone=v=>JSON.parse(JSON.stringify(v));
 function cacheKey(){return cachePrefix+(userId||'guest')}
 function readCache(){try{const a=JSON.parse(localStorage.getItem(cacheKey())||'[]');rows=new Map((Array.isArray(a)?a:[]).filter(x=>x&&x.content_id).map(x=>[x.content_id,x]));}catch(e){rows=new Map()}}
 function writeCache(){try{localStorage.setItem(cacheKey(),JSON.stringify([...rows.values()]))}catch(e){console.warn('AVP content cache unavailable',e)}}
 function fromSavedItem(x){return {content_id:String(x.id),content_type:x.type||'knowledge',title:esc(x.title),description:esc(x.description),target_url:esc(x.url),is_completed:false,is_saved:true,completed_at:null,saved_at:new Date().toISOString(),updated_at:new Date().toISOString()}}
 function mergeRows(local,cloud){const m=new Map();[...(cloud||[]),...(local||[])].forEach(x=>{if(!x||!x.content_id)return;const p=m.get(x.content_id);if(!p||Date.parse(x.updated_at||0)>=Date.parse(p.updated_at||0))m.set(x.content_id,x)});return [...m.values()]}
 async function init(){
  if(initPromise)return initPromise;
  initPromise=(async()=>{
   const deadline=Date.now()+9000;while(!window.avpSupabase&&Date.now()<deadline)await new Promise(r=>setTimeout(r,60));
   const sb=window.avpSupabase;
   if(sb){try{const {data}=await sb.auth.getSession();userId=data?.session?.user?.id||null}catch(e){}}
   readCache();
   // One-time compatibility import for this signed-in browser.
   if(userId){
    const legacyDone=(()=>{try{return JSON.parse(localStorage.getItem(LEGACY_PROGRESS)||'{}').completed||[]}catch(e){return []}})();
    legacyDone.forEach(id=>{const key='knowledge-'+id,old=rows.get(key)||{};rows.set(key,{...old,content_id:key,content_type:'knowledge',title:old.title||'',description:old.description||'Kiến thức Excel',target_url:old.target_url||'excel-knowledge-library.html?open='+encodeURIComponent(id),is_completed:true,completed_at:old.completed_at||new Date().toISOString(),updated_at:new Date().toISOString()})});
    try{const saved=JSON.parse(localStorage.getItem(LEGACY_SAVED)||'[]');if(Array.isArray(saved))saved.filter(x=>x&&x.id&&x.type).forEach(x=>{const old=rows.get(String(x.id))||{};rows.set(String(x.id),{...old,...fromSavedItem(x),is_completed:!!old.is_completed,completed_at:old.completed_at||null})})}catch(e){}
   }
   if(userId&&sb){
    try{
     const {data,error}=await sb.from(TABLE).select('*');if(error)throw error;
     const merged=mergeRows([...rows.values()],data||[]);rows=new Map(merged.map(x=>[x.content_id,x]));
     writeCache();
     // Upload local-only or newer state after cloud hydration.
     const cloud=new Map((data||[]).map(x=>[x.content_id,x]));
     for(const x of merged){const c=cloud.get(x.content_id);if(!c||Date.parse(x.updated_at||0)>Date.parse(c.updated_at||0))queueUpsert(x)}
    }catch(e){console.warn('AVP content cloud load failed; using local cache',e)}
   }
   ready=true;writeCache();window.dispatchEvent(new CustomEvent('avp:content-state-ready'));return api;
  })();
  return initPromise;
 }
 function queueUpsert(row){
  if(!userId||!window.avpSupabase)return;
  const payload={...row,user_id:userId,updated_at:new Date().toISOString()};
  writeQueue=writeQueue.then(async()=>{const {error}=await window.avpSupabase.from(TABLE).upsert(payload,{onConflict:'user_id,content_id'});if(error)throw error;}).catch(e=>{console.warn('AVP content state sync failed',e);window.dispatchEvent(new CustomEvent('avp:content-state-error',{detail:{message:e.message||'Sync failed'}}));});
 }
 function get(id){return rows.get(String(id))||null}
 function completedIds(type){return [...rows.values()].filter(x=>x.is_completed&&(!type||x.content_type===type)).map(x=>x.content_id)}
 function savedItems(type){return [...rows.values()].filter(x=>x.is_saved&&(!type||x.content_type===type)).map(x=>({id:x.content_id,type:x.content_type,title:x.title,description:x.description,url:x.target_url,sourceId:x.content_id.replace(/^knowledge-/,'')}))}
 function setState(id,meta,patch){
  const key=String(id),old=rows.get(key)||{content_id:key,content_type:meta.type||'knowledge',title:esc(meta.title),description:esc(meta.description),target_url:esc(meta.url),is_completed:false,is_saved:false,completed_at:null,saved_at:null};
  const next={...old,...patch,content_id:key,content_type:meta.type||old.content_type||'knowledge',title:esc(meta.title??old.title),description:esc(meta.description??old.description),target_url:esc(meta.url??old.target_url),updated_at:new Date().toISOString()};
  if(!next.is_completed&&!next.is_saved){rows.delete(key);writeCache();if(userId&&window.avpSupabase){writeQueue=writeQueue.then(async()=>{const {error}=await window.avpSupabase.from(TABLE).delete().eq('content_id',key);if(error)throw error}).catch(e=>console.warn('AVP content state delete failed',e));}return null}
  rows.set(key,next);writeCache();queueUpsert(next);window.dispatchEvent(new CustomEvent('avp:content-state-change',{detail:{content_id:key,row:clone(next)}}));return clone(next);
 }
 function setCompleted(id,meta,value){const old=get(id)||{};return setState(id,meta,{is_completed:!!value,completed_at:value?(old.completed_at||new Date().toISOString()):null})}
 function setSaved(id,meta,value){const old=get(id)||{};return setState(id,meta,{is_saved:!!value,saved_at:value?(old.saved_at||new Date().toISOString()):null})}
 const api={init,get,completedIds,savedItems,setCompleted,setSaved,isReady:()=>ready,getUserId:()=>userId,flush:()=>writeQueue};
 window.AVPContentState=api;
 init();
})();