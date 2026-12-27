/* Synced virtual paper account snapshots. No participant wallet or real exchange endpoints. */
(function(){
'use strict';
const PORTFOLIOS=['SP_MV','USD'];
function mount(client,{getSnapshot,applyRemote,getProfile,onStatus}={}){
 if(!client?.rpc)return {setProfile(){},setActive(){},markChanged(){},status(){return 'local';}};
 let profile=null,epoch=0,active=false;const slots=new Map();let retryTimer=null;
 const metaKey=(id,p)=>'sun-paper-cloud-meta-v1:'+id+':'+p;
 const backupKey=(id,p)=>'sun-paper-cloud-conflict-v1:'+id+':'+p;
 function readMeta(id,p){try{return JSON.parse(localStorage.getItem(metaKey(id,p))||'null')||{revision:0,dirty:false}}catch{return {revision:0,dirty:false}}}
 function writeMeta(p,slot){if(!profile)return;try{localStorage.setItem(metaKey(profile,p),JSON.stringify({revision:slot.revision,dirty:slot.dirty}));}catch{}}
 function backup(p,state,why){if(!profile||!state)return;try{localStorage.setItem(backupKey(profile,p),JSON.stringify({at:Date.now(),why,state}));}catch{}}
 function notify(p,status){const slot=slots.get(p);if(!slot)return;slot.status=status;onStatus?.(p,status);}
 function valid(p){return PORTFOLIOS.includes(p)&&!!profile&&(!getProfile||getProfile()===profile);}
 function payload(r){if(r?.error)throw Error(r.error.message||'Cloud sync error');const d=r?.data;return Array.isArray(d)?d[0]:d;}
 function slotFor(p){const s=slots.get(p);if(!s)throw Error('portfolio');return s}
 const revision=d=>Number.isSafeInteger(Number(d?.revision))&&Number(d.revision)>=0?Number(d.revision):null;
 function apply(p,slot,d){const rev=revision(d);if(rev===null||!d?.state||typeof d.state!=='object')throw Error('Invalid cloud state');slot.revision=rev;slot.dirty=false;slot.loaded=true;writeMeta(p,slot);applyRemote?.(p,d.state);}
 async function pull(p,initial=false){
  if(!valid(p))return;const e=epoch,slot=slotFor(p);if(slot.busy)return;slot.busy=true;if(initial)notify(p,'loading');
  try{if(active)payload(await client.rpc('sunpaper_practice_touch',{p_portfolio:p}));if(e!==epoch||!valid(p))return;const d=payload(await client.rpc('sunpaper_practice_get',{p_portfolio:p}));if(e!==epoch||!valid(p))return;const rev=revision(d);if(rev===null)throw Error('Invalid revision');
   if(d.exists){if(slot.dirty&&slot.revision===rev){slot.loaded=true;notify(p,'pending');}else if(slot.dirty&&slot.revision!==rev){backup(p,getSnapshot?.(p),'revision-conflict');apply(p,slot,d);notify(p,'conflict');}else if(!slot.loaded||rev!==slot.revision){if(!slot.loaded&&slot.revision===0)backup(p,getSnapshot?.(p),'first-cloud-read');apply(p,slot,d);notify(p,'synced');}else notify(p,'synced');}
   else{slot.loaded=true;slot.revision=0;slot.dirty=true;writeMeta(p,slot);notify(p,'pending');}
  }catch{if(e===epoch){slot.loaded=slot.loaded||false;notify(p,'offline');}}finally{if(e===epoch){slot.busy=false;if(slot.loaded&&slot.dirty)queue(p,250);}}
 }
 async function save(p){
  if(!valid(p))return;const e=epoch,slot=slotFor(p);if(slot.busy||!slot.dirty)return;if(!slot.loaded){await pull(p,true);return;}
  const snapshot=getSnapshot?.(p);if(!snapshot)return;delete snapshot.workerCursor;const generation=slot.generation,rev=slot.revision;slot.busy=true;notify(p,'pending');
  try{if(active)payload(await client.rpc('sunpaper_practice_touch',{p_portfolio:p}));if(e!==epoch||!valid(p))return;const d=payload(await client.rpc('sunpaper_practice_save',{p_portfolio:p,p_expected_revision:rev,p_state:snapshot}));if(e!==epoch||!valid(p))return;
   if(d?.conflict){backup(p,getSnapshot?.(p),'revision-conflict');if(d.exists&&d.state){apply(p,slot,d);notify(p,'conflict');}else{slot.revision=0;slot.loaded=true;slot.dirty=true;writeMeta(p,slot);notify(p,'pending');}}
   else if(d?.ok){const v=revision(d);if(v===null)throw Error('Invalid revision');slot.revision=v;slot.loaded=true;slot.dirty=slot.generation!==generation;writeMeta(p,slot);notify(p,slot.dirty?'pending':'synced');}
   else throw Error('Save not confirmed');
  }catch{if(e===epoch){notify(p,'offline');writeMeta(p,slot);}}
  finally{if(e===epoch){slot.busy=false;if(slot.dirty&&slot.status!=='offline')queue(p,400);}}
 }
 function queue(p,delay=500){if(!valid(p))return;const slot=slotFor(p);clearTimeout(slot.timer);slot.timer=setTimeout(()=>save(p),delay);}
 function setProfile(id){if(id===profile&&slots.size)return;epoch++;for(const s of slots.values())clearTimeout(s.timer);slots.clear();profile=id||null;for(const p of PORTFOLIOS){const m=readMeta(profile,p);slots.set(p,{revision:Number.isSafeInteger(m.revision)?m.revision:0,dirty:!!m.dirty,generation:0,loaded:false,busy:false,timer:null,status:profile?'loading':'local'});notify(p,profile?'loading':'local');}if(profile&&active)for(const p of PORTFOLIOS)pull(p,true);}
 function markChanged(p){if(!valid(p))return;const slot=slotFor(p);slot.dirty=true;slot.generation++;writeMeta(p,slot);notify(p,'pending');queue(p,0)}
 function setActive(v){active=!!v;if(active&&profile)for(const p of PORTFOLIOS){const slot=slotFor(p);if(!slot.loaded)pull(p,true);else if(slot.dirty)queue(p,0);else pull(p);}}
 retryTimer=setInterval(()=>{if(!profile||!active||document.hidden)return;for(const p of PORTFOLIOS){const slot=slotFor(p);if(slot.dirty)queue(p,0);else pull(p);}},15000);
 return {setProfile,setActive,markChanged,status:p=>slots.get(p)?.status||'local'};
}
window.SunPaperCloud=Object.freeze({mount});
})();