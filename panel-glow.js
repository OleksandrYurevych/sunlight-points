(()=>{'use strict';if(window.slPanelGlow)return;window.slPanelGlow=true;
const script=document.currentScript,roots=script?.dataset.panels||'header,.topbar,.topnav,.account-bar,.gem-toolbar,.account-controls,.header-actions';
const selector='button,select,a[href],[role="button"],.lp-server-points,.sport-balance,[data-sl-glow],span[aria-label][style*="border:"]';
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let active=null,timer=null,queue=[],index=0;
function visible(el){if(!el.isConnected||el.disabled||el.getAttribute('aria-disabled')==='true'||el.closest('[hidden],[inert],dialog,[aria-hidden="true"]'))return false;const s=getComputedStyle(el),r=el.getBoundingClientRect();return s.display!=='none'&&s.visibility==='visible'&&Number(s.opacity)>0&&r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth}
function targets(){const all=new Set();for(const root of document.querySelectorAll(roots)){if(root.matches(selector))all.add(root);for(const el of root.querySelectorAll(selector))all.add(el)}return [...all].filter(el=>visible(el)&&!el.closest('.promo,.hero-art,.art-menu,.drive-choice-menu')&&!([...all].some(parent=>parent!==el&&parent.contains(el)&&parent.matches('button,a[href],[role="button"]')))).sort((a,b)=>{const x=a.getBoundingClientRect(),y=b.getBoundingClientRect();return Math.abs(x.top-y.top)>Math.min(x.height,y.height)*.6?x.top-y.top:(document.documentElement.dir==='rtl'?y.right-x.right:x.left-y.left)})}
function rgb(value){const m=String(value).match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/);if(!m||Number(m[4]??1)<.15)return null;return m.slice(1,4).map(Number)}
function color(el,s){const shadow=String(s.boxShadow||'').match(/rgba?\([^)]*\)/g)||[];const candidates=[s.borderTopColor,s.color,s.backgroundColor,...shadow].map(rgb).filter(Boolean);const chosen=candidates.find(c=>Math.max(...c)-Math.min(...c)>24&&Math.max(...c)>100)||candidates.find(c=>Math.max(...c)>100)||[215,179,101];return chosen.map(n=>Math.round(n))}
function cancel(){clearTimeout(timer);timer=null;try{active?.cancel()}catch{}active=null;queue=[];index=0}
function schedule(ms){clearTimeout(timer);timer=setTimeout(tick,ms)}
function tick(){if(document.hidden||reduced.matches){cancel();return}if(document.querySelector('dialog[open]')){schedule(1400);return}if(index>=queue.length){queue=targets();index=0;if(!queue.length){schedule(1800);return}}
const el=queue[index++];if(!visible(el)||el.matches(':focus-visible')||typeof el.animate!=='function'){schedule(index>=queue.length?1800:120);return}
const s=getComputedStyle(el),c=color(el,s),base=s.boxShadow==='none'?'':s.boxShadow+', ',glow=(a,b)=>base+'0 0 4px rgba('+c.join(',')+','+a+'), 0 0 13px rgba('+c.join(',')+','+b+')';
try{active=el.animate([{boxShadow:s.boxShadow,offset:0},{boxShadow:glow(.85,.6),offset:.42},{boxShadow:s.boxShadow,offset:1}],{duration:720,easing:'ease-in-out',fill:'none'});active.onfinish=()=>{active=null};}catch{}
schedule(index>=queue.length?2300:900)}
function restart(){cancel();if(!document.hidden&&!reduced.matches)schedule(1400)}
document.addEventListener('visibilitychange',restart);if(reduced.addEventListener)reduced.addEventListener('change',restart);else reduced.addListener?.(restart);window.addEventListener('pagehide',cancel);window.addEventListener('pageshow',restart);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',restart,{once:true});else restart();
})();