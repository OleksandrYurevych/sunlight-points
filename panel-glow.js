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

/* Shared Gold Titanium skin. Existing controls, visibility, events and data stay untouched. */
(()=>{'use strict';if(window.slTitaniumPanelV1)return;window.slTitaniumPanelV1=true;
const script=document.currentScript, configured=script?.dataset.panels||'header,.topbar,.topnav,.account-bar,.gem-toolbar,.account-controls,.header-actions';
const style=document.createElement('style');style.id='sl-titanium-panel-v1';style.textContent=`
.sl-titanium-panel{isolation:isolate;background:linear-gradient(145deg,#1b201e 0%,#081321 32%,#0a1219 78%,#202017 100%)!important;border:1px solid #92723b99!important;border-radius:14px!important;box-shadow:inset 0 0 12px #e7bb4f13,0 5px 16px #0005!important;box-sizing:border-box;max-width:100%}
.sl-titanium-panel.sl-titanium-static{position:relative}
.sl-titanium-panel>.sl-titanium-ecg{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden;border-radius:inherit;max-width:none!important;min-width:0!important;margin:0!important;padding:0!important;background-repeat:repeat-x;background-size:136px 48px;background-position:0 center;opacity:.6;filter:drop-shadow(0 0 3px #ffd84dcc) drop-shadow(0 0 7px #ffd84d55);animation:slTitaniumEcg 0.8s linear infinite}
.sl-titanium-panel :is(button,select,a[href],[role="button"]):not(.points):not(.logo):not(.sl-titanium-points):not([hidden]){border-radius:999px}
.sl-titanium-panel :is(button,select,a[href],[role="button"]):focus-visible{outline:2px solid #ffe4a0;outline-offset:2px}
.sl-titanium-points:not([hidden]),.sl-titanium-panel #walletOpen:not([hidden]){box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:7px;border:1px solid #d9ac50!important;border-radius:999px!important;background:#171811!important;color:#efd28d!important;padding:5px 10px!important;min-height:42px;white-space:nowrap;vertical-align:middle}
.sl-titanium-points[data-sl-sp-display]:not([hidden]){font-size:0!important;line-height:1!important}
.sl-titanium-points[data-sl-sp-display]>*{font-size:0!important}
.sl-titanium-points[data-sl-sp-display]::before{content:'☀';flex:0 0 30px;display:inline-grid;place-items:center;width:30px;height:30px;border:1px solid #eebd5a;border-radius:50%;background:radial-gradient(circle,#fff0a0,#d88b10);color:#fff9c2;box-shadow:0 0 10px #e6a63288;font:25px/1 system-ui,sans-serif;animation:slTitaniumCoin 7s linear infinite;pointer-events:none}
.sl-titanium-points[data-sl-sp-display]::after{content:attr(data-sl-sp-display);padding-top:13px;min-width:78px;background-image:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2284%22%20height%3D%2213%22%20viewBox%3D%220%200%2084%2013%22%3E%3Ctext%20x%3D%2242%22%20y%3D%2210%22%20text-anchor%3D%22middle%22%20font-family%3D%22system-ui%2Csans-serif%22%20font-size%3D%2210%22%20fill%3D%22%23eeeeee%22%3ESunlight%20Points%3C%2Ftext%3E%3C%2Fsvg%3E");background-repeat:no-repeat;background-position:center top;background-size:78px 13px;white-space:nowrap;text-align:center;color:#ffd36b;font:700 16px/1.2 system-ui,sans-serif;pointer-events:none}
.sl-titanium-panel #walletOpen .sunCoin{display:inline-grid;place-items:center;width:30px;height:30px;flex:0 0 30px;border:1px solid #eebd5a;border-radius:50%;background:radial-gradient(circle,#fff0a0,#d88b10);color:#fff9c2;box-shadow:0 0 10px #e6a63288;font-size:25px;animation:slTitaniumCoin 7s linear infinite}
.sl-titanium-panel #walletOpen small{display:block;color:#eee;font:400 10px/1.2 system-ui,sans-serif}
.sl-titanium-panel #walletOpen strong{display:block;color:#ffd36b;font:700 16px/1.2 system-ui,sans-serif}
@keyframes slTitaniumEcg{from{background-position:0 center}to{background-position:136px center}}
@keyframes slTitaniumCoin{to{transform:rotate(360deg)}}
@media(max-width:820px),(max-width:1100px) and (pointer:coarse){.sl-titanium-panel{max-width:100%;min-width:0}.sl-titanium-panel>.sl-titanium-ecg{opacity:.32}.sl-titanium-points:not([hidden]),.sl-titanium-panel #walletOpen:not([hidden]){gap:5px;padding:4px 7px!important;min-height:38px}.sl-titanium-points[data-sl-sp-display]::before,.sl-titanium-panel #walletOpen .sunCoin{width:25px;height:25px;flex-basis:25px;font-size:20px}.sl-titanium-points[data-sl-sp-display]::after{font-size:13px;min-width:72px;background-size:72px 12px;padding-top:12px}}
@media(prefers-reduced-motion:reduce){.sl-titanium-panel>.sl-titanium-ecg,.sl-titanium-points[data-sl-sp-display]::before,.sl-titanium-panel #walletOpen .sunCoin{animation:none!important}}

/* Unified compact rotating balance, without a second text layer or caption. */
html body :is(#lp-shared-notice#lp-shared-notice .lp-server-points,#sport-balance#sport-balance,a#spBalance#spBalance).sl-titanium-points[data-sl-sp-display]:not([hidden]){font-size:0!important;line-height:1!important;gap:6px;flex-wrap:nowrap;white-space:nowrap!important;flex-shrink:0;direction:ltr}
html body :is(#lp-shared-notice#lp-shared-notice .lp-server-points,#sport-balance#sport-balance,a#spBalance#spBalance).sl-titanium-points[data-sl-sp-display]>*{font-size:0!important;line-height:0!important}
html body :is(#lp-shared-notice#lp-shared-notice .lp-server-points,#sport-balance#sport-balance,a#spBalance#spBalance).sl-titanium-points[data-sl-sp-display]::after{background:none!important;padding:0!important;min-width:0!important;white-space:nowrap!important}
html body #walletOpen .sunCoin{flex-shrink:0}
html body #walletOpen>span>small{display:none!important}
:is(#server-total,#server-balances .balance>strong,#ud-sp,#ud-project-balances>strong,#flow-lottery-balance,#el-sp-balance,#el-mini-sp,#pm-source-value,#pm-market-value,#walletAmount)::before{content:'☀';display:inline-grid;place-items:center;vertical-align:middle;margin-inline-end:6px;width:1.25em;height:1.25em;border:1px solid #eebd5a;border-radius:50%;background:radial-gradient(circle,#fff0a0,#d88b10);color:#fff9c2;box-shadow:0 0 8px #e6a63288;font:700 1em/1 system-ui,sans-serif;animation:slTitaniumCoin 7s linear infinite;pointer-events:none}
@media(prefers-reduced-motion:reduce){:is(#server-total,#server-balances .balance>strong,#ud-sp,#ud-project-balances>strong,#flow-lottery-balance,#el-sp-balance,#el-mini-sp,#pm-source-value,#pm-market-value,#walletAmount)::before{animation:none!important}}
`;document.head.append(style);
const d='M0 24 H12 Q18 14 24 24 H42 L47 27 53 4 59 36 65 22 72 24 H83 Q94 8 106 24 H136';
const tile='<svg xmlns="http://www.w3.org/2000/svg" width="136" height="48" viewBox="0 0 136 48"><path d="'+d+'" fill="none" stroke="#ffd84d" stroke-opacity=".30" stroke-width="7" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="#fff27a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>';
const image='url("data:image/svg+xml,'+encodeURIComponent(tile)+'")';
function skin(root){if(!root||root.matches('a,button,select,span,svg')||root.closest('dialog,.promo,.hero-art')||root.classList.contains('sl-titanium-panel'))return;
if(getComputedStyle(root).position==='static')root.classList.add('sl-titanium-static');root.classList.add('sl-titanium-panel');
if(root.matches('.account-bar')&&(root.querySelector('.sport-adrenaline-ecg')||document.querySelector('script[src*="sport-adrenaline-ecg.js"]')))return;
const line=document.createElement('div');line.className='sl-titanium-ecg';line.setAttribute('aria-hidden','true');line.style.backgroundImage=image;root.prepend(line)}
function scan(){const panels=new Set();for(const e of document.querySelectorAll(configured)){if(e.matches('header')){const inner=e.querySelector('.account-controls,.header-actions,.gem-toolbar,.account-bar,.top');if(inner){panels.add(inner);continue}if(!e.querySelector('button,select,a[href]'))continue;if(e.querySelector('h1')&&!e.querySelector('select'))continue}if(e.matches('.sl-weather-brandline,[data-sl-weather-title],#sl-official-telegram'))continue;if(e.matches('header,.topbar,.topnav,.account-bar,.gem-toolbar,.account-controls,.header-actions,.top'))panels.add(e)}
for(const e of document.querySelectorAll('.account-bar,.account-controls,.header-actions,.gem-toolbar,.topbar,.topnav'))if(![...panels].some(p=>p!==e&&p.contains(e)))panels.add(e);
for(const e of panels)if(![...panels].some(p=>p!==e&&p.contains(e)))skin(e);
for(const e of document.querySelectorAll('.lp-server-points,.sport-balance,a#spBalance')){if(!e.closest('dialog')&&(e.closest('.sl-titanium-panel')||e.closest('#lp-shared-notice')||e.matches('a#spBalance'))){const val=e.textContent.replace(/^[☀☼✦\s\uFE0F]+/u,'').trim();if(!val)continue;if(e.getAttribute('data-sl-sp-display')!==val)e.setAttribute('data-sl-sp-display',val);e.classList.add('sl-titanium-points')}}
}
let pending=false;function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;scan()})}
function start(){scan();new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true,characterData:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
