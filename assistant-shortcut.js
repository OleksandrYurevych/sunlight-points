/* Optional voice/text assistant shortcut for project pages without the analytics/consent module. */
(()=>{
 'use strict';
 if(location.origin!=='https://oleksandryurevych.github.io'||/\/light-of-the-sun\/smart-home(?:\.html)?\/?$|\/sunlight-points\/chat(?:\.html)?\/?$/i.test(location.pathname)||/(?:access_token|refresh_token|id_token|code=|email=)/i.test(location.hash))return;
 const words={en:['Sun Assistant','Opening assistant…','Could not load assistant. Try again.'],uk:['Sun Асистент','Відкриваю асистента…','Не вдалося відкрити асистента. Спробуйте знову.'],ru:['Sun Ассистент','Открываю ассистента…','Не удалось открыть ассистента. Попробуйте снова.']};
 function t(){const l=String(window.SLGlobalLanguage?.get?.()||document.documentElement.lang||navigator.language||'en').toLowerCase().split('-')[0];return words[l==='ua'?'uk':l]||words.en;}
 function mount(){
  if(!document.body||document.getElementById('sl-site-assistant-launcher')||document.querySelector('script[src*="site-analytics.js"]'))return;
  const host=document.createElement('div');host.id='sl-site-assistant-launcher';host.style.cssText='position:fixed;right:max(12px,env(safe-area-inset-right));bottom:max(74px,calc(env(safe-area-inset-bottom) + 62px));z-index:2147483645;max-width:calc(100vw - 24px);';
  const shadow=host.attachShadow({mode:'open'}),style=document.createElement('style'),btn=document.createElement('button'),status=document.createElement('span');
  style.textContent=':host{font:16px/1.25 system-ui,sans-serif;color:#fff}button{font:inherit;font-weight:600;border-radius:999px;min-height:44px;max-width:100%;padding:9px 12px;cursor:pointer;background:#14212d;color:#fff;border:2px solid #e5c36f;box-shadow:0 4px 15px #0007}button:focus-visible{outline:3px solid #ffd36a;outline-offset:3px}span[role=status]{display:block;background:#14212d;color:#fff;border-radius:6px;max-width:220px;font-size:13px;overflow-wrap:anywhere}span:empty{display:none}';
  btn.type='button';btn.textContent=t()[0];status.setAttribute('role','status');
  let pending=null;
  btn.onclick=()=>{
   if(window.SLSiteAssistant?.open){window.SLSiteAssistant.open();return;}
   status.textContent=t()[1];
   if(!pending)pending=new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.async=true;script.src='https://oleksandryurevych.github.io/sunlight-points/assistant-sitewide.js?v=20270101-v1';
    script.onload=()=>typeof window.SLSiteAssistant?.open==='function'?resolve():reject(new Error('Assistant unavailable'));
    script.onerror=()=>{script.remove();reject(new Error('Assistant load failed'));};document.head.append(script);
   }).catch(e=>{pending=null;throw e;});
   pending.then(()=>{status.textContent='';window.SLSiteAssistant.open();}).catch(()=>{status.textContent=t()[2];});
  };
  shadow.append(style,btn,status);document.body.append(host);
  if(typeof MutationObserver!=='undefined')new MutationObserver(()=>{btn.textContent=t()[0];}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
