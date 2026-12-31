(()=>{'use strict';
function init(){
const bar=document.querySelector('main>header');if(!bar||bar.querySelector('.sun-chat-ecg'))return;
const style=document.createElement('style');style.textContent=`
main>header.sun-chat-ecg-ready{position:relative;isolation:isolate}
main>header>.sun-chat-ecg{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;border-radius:inherit;background-repeat:repeat-x;background-size:136px 48px;background-position:0 center;filter:drop-shadow(0 0 3px rgba(255,216,77,.8)) drop-shadow(0 0 7px rgba(255,216,77,.35));animation:sunChatEcgTravel .48s linear infinite}
main>header.sun-chat-ecg-ready>button,main>header.sun-chat-ecg-ready>select{background-color:rgba(35,33,30,.62)}
main>header.sun-chat-ecg-ready>button:hover:not(:disabled){background-color:rgba(52,43,32,.84)}
@keyframes sunChatEcgTravel{from{background-position:0 center}to{background-position:136px center}}
@media(prefers-reduced-motion:reduce){main>header>.sun-chat-ecg{animation:none}}
`;document.head.append(style);
const line=document.createElement('div');line.className='sun-chat-ecg';line.setAttribute('aria-hidden','true');const d='M0 24 H12 Q18 14 24 24 H42 L47 27 53 4 59 36 65 22 72 24 H83 Q94 8 106 24 H136';const tile='<svg xmlns="http://www.w3.org/2000/svg" width="136" height="48" viewBox="0 0 136 48"><path d="'+d+'" fill="none" stroke="#ffd84d" stroke-opacity=".30" stroke-width="7" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="#fff27a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>';line.style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(tile)+'")';bar.prepend(line);bar.classList.add('sun-chat-ecg-ready');
function measure(){const r=line.getBoundingClientRect();if(!r.width)return;const regions=[];for(const e of bar.children){if(e===line||e.hidden||getComputedStyle(e).display==='none'||['absolute','fixed'].includes(getComputedStyle(e).position))continue;const els=e.classList.contains('sun-brand')?[...e.children]:[e];for(const child of els){const b=child.getBoundingClientRect();if(b.width&&b.height)regions.push([Math.max(0,b.left-r.left-4),Math.min(r.width,b.right-r.left+4)])}}regions.sort((a,b)=>a[0]-b[0]);const merged=[];for(const pair of regions){if(pair[1]<=pair[0])continue;const last=merged[merged.length-1];if(last&&pair[0]<=last[1]+20)last[1]=Math.max(last[1],pair[1]);else merged.push(pair)}const stops=[];const stop=(alpha,x)=>'rgba(0,0,0,'+alpha+') '+(Math.max(0,Math.min(r.width,x))/r.width*100).toFixed(3)+'%';for(const [a,b] of merged){if(a>0)stops.push(stop(1,a-10));stops.push(stop(.38,a),stop(.38,b));if(b<r.width)stops.push(stop(1,b+10))}const mask=stops.length?'linear-gradient(to right,'+stops.join(',')+')':'none';line.style.maskImage=mask;line.style.webkitMaskImage=mask}
if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(measure);ro.observe(bar);const seen=new WeakSet();function watch(){for(const e of bar.children){if(e===line)continue;for(const el of [e,...(e.classList.contains('sun-brand')?e.children:[])])if(!seen.has(el)){seen.add(el);ro.observe(el)}}measure()}new MutationObserver(watch).observe(bar,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});watch()}else window.addEventListener('resize',measure);measure();
}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();

/* Mobile identity lives in the main chat header, not in a separate toolbar row. */
(()=>{'use strict';
function initIdentity(){
 const header=document.querySelector('main>header'),chat=document.getElementById('chat'),identity=chat?.querySelector('.chat-identity'),me=document.getElementById('me'),support=document.getElementById('chat-support'),auth=document.getElementById('chat-auth');
 if(!header||!chat||!identity||!me||!support||!auth)return;
 const anchor=document.createComment('chat identity original position'),mq=matchMedia('(max-width:760px), (max-width:1024px) and (orientation:landscape) and (max-height:500px)');identity.before(anchor);
 const css=document.createElement('style');css.id='sl-chat-mobile-identity-v2';css.textContent=`
 @media(max-width:760px),(max-width:1024px) and (orientation:landscape) and (max-height:500px){
 main>header.sl-compact-chat-header.sl-chat-identity-shown{gap:4px 5px!important;padding:6px 7px!important}
 main>header.sl-compact-chat-header.sl-chat-identity-shown>.sun-brand{font-size:clamp(16px,4.3vw,20px)!important;gap:4px!important;flex:0 1 auto!important}
 main>header.sl-compact-chat-header.sl-chat-identity-shown>.sun-brand .brand-sun{width:25px!important;height:25px!important}
 main>header.sl-compact-chat-header>.chat-identity{order:-2;display:flex!important;align-items:center;justify-content:center;gap:5px;flex:0 1 auto!important;min-width:0;max-width:100%;margin:0!important;flex-wrap:wrap}
 main>header.sl-compact-chat-header>.chat-identity #me{display:inline-flex;align-items:center;justify-content:center;gap:3px;flex:0 1 auto!important;flex-wrap:wrap;min-width:0;max-width:100%;margin:0!important;padding:2px 0;font:750 12px/1.32 system-ui,sans-serif;color:#ffe1a0;overflow-wrap:anywhere;cursor:pointer}
 main>header.sl-compact-chat-header>.chat-identity #me:focus-visible{outline:2px solid #ffdfa0;outline-offset:3px;border-radius:5px}
 main>header.sl-compact-chat-header>.chat-identity #me .sl-chat-display-badge{font-size:8px!important;line-height:1.2!important;padding:2px 3px!important;margin:0!important}
 main>header.sl-compact-chat-header>.chat-identity #chat-support{display:inline-flex;align-items:center;justify-content:center;max-width:min(94px,100%);min-height:44px;padding:4px 7px;border:1px solid #b99955;border-radius:7px;background:#262319;color:#ffe1a0;text-decoration:none;font:750 10px/1.2 system-ui;white-space:normal;overflow-wrap:anywhere;text-align:center;touch-action:manipulation}
 main>header.sl-compact-chat-header.sl-chat-identity-shown #chat-auth [data-lp-status]{display:none!important}
 #chat>.bar:first-child{display:flex!important;justify-content:center!important;align-items:center!important;flex-wrap:wrap!important;gap:4px!important;padding:1px 0!important;margin:0!important;min-height:0!important;overflow:visible}
 #chat>.bar:first-child::-webkit-scrollbar{display:none}
 #chat>.bar:first-child :is(#chat-notifications,#chat-holidays,#chat-weather,#chat-wisdom,#chat-sun-pixel,#edit){box-sizing:border-box!important;width:44px!important;height:44px!important;min-width:44px!important;max-width:44px!important;min-height:44px!important;max-height:44px!important;flex:0 0 44px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:0!important;border-radius:13px!important;padding:0!important;margin:0!important;font-size:18px!important;line-height:1!important;touch-action:manipulation}
 #chat>.bar:first-child #chat-sun-pixel svg{width:23px!important;height:23px!important}
 #chat>.bar:first-child #edit{font-size:0!important}
 #chat>.bar:first-child :is(button,a)[hidden]{display:none!important}
 #chat>.bar:first-child #marriage-leave{flex:0 0 auto!important;max-width:105px!important;min-height:44px!important;font-size:10px!important;padding:4px 6px!important}
 }
 `;document.head.append(css);
 function openCabinet(){if(!mq.matches||identity.parentElement!==header)return;const badge=auth.querySelector('[data-lp-status]');if(badge)badge.click();else document.getElementById('edit')?.click()}
 me.addEventListener('click',openCabinet);me.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&identity.parentElement===header){e.preventDefault();openCabinet()}});
 function sync(){const show=mq.matches&&!chat.hidden;if(show){if(identity.parentElement!==header)header.append(identity);header.classList.add('sl-chat-identity-shown');me.setAttribute('role','button');me.tabIndex=0;}else{header.classList.remove('sl-chat-identity-shown');if(identity.parentElement===header)anchor.after(identity);me.removeAttribute('role');me.removeAttribute('tabindex');}}
 new MutationObserver(sync).observe(chat,{attributes:true,attributeFilter:['hidden']});if(mq.addEventListener)mq.addEventListener('change',sync);else mq.addListener(sync);sync();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initIdentity,{once:true});else initIdentity();
})();
