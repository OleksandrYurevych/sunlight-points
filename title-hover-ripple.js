/* Light of the Sun — original, desktop-only title ripple. */
(() => {
  'use strict';
  if (window.slTitleRippleInstalled) return;
  window.slTitleRippleInstalled = true;
  const path = location.pathname.replace(/\/index\.html$/,'/').replace(/\/$/,'');
  const selectors = {
    '/light-of-the-sun':'#home-brand',
    '/light-of-the-sun/education.html':'#heading',
    '/sunlight-driving':'.sl-weather-brandline [data-sl-weather-title]>span:first-child, .sd-cockpit-name:not([hidden])',
    '/sunlight-driving/tuning.html':'h1[data-t="0"]',
    '/sunlight-writers':'main>h1',
    '/sunlight-culinary':'section.hero>h1',
    '/extreme-sport':'.es-live-brand__title, .es-live-brand__name',
    '/charity-for-animals':'.heroCopy>h1',
    '/sunlight-languages':'h1 [data-sl-weather-title]>span:first-child, #sl-mode-title',
    '/sunlight-elegance-etiquette':'h1',
    '/sunlight-lifehack':'h1',
    '/sunlight-holidays':'h1#title',
    '/sunlight':'h1 [data-sl-weather-title]>span:first-child',
    '/sun-pixel':'h1.game-brand',
    '/sunlight-points':'h1 [data-sl-weather-title]>span:first-child, .subbrand'
  };
  const selector = selectors[path];
  if (!selector) return;
  const fine=matchMedia('(hover: hover) and (pointer: fine)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const style=document.createElement('style');
  style.textContent=`
    .sl-title-ripple-overlay {position:fixed!important;inset:0!important;pointer-events:none!important;z-index:20!important;overflow:visible!important}
    .sl-title-ripple-overlay * {pointer-events:none!important}
    .sl-title-ripple-piece {position:absolute!important;inset:0!important;pointer-events:none!important;transition:transform 230ms cubic-bezier(.18,.8,.23,1),filter 260ms ease;will-change:transform}
    .sl-title-ripple-source {opacity:0!important}
    .sl-title-ripple-soft {transition:translate 240ms cubic-bezier(.22,.85,.3,1),scale 240ms cubic-bezier(.22,.85,.3,1),filter 240ms ease!important;translate:0 -3px;scale:1.018;filter:drop-shadow(0 0 7px #ffbe4270)}
    @media (prefers-reduced-motion:reduce),(hover:none),(pointer:coarse){.sl-title-ripple-overlay{display:none!important}.sl-title-ripple-source{opacity:1!important}.sl-title-ripple-soft{translate:none!important;scale:none!important;filter:none!important}}
  `;
  (document.head||document.documentElement).append(style);
  let active=null, frame=0, last=null;
  const allowed=()=>fine.matches&&!reduced.matches;
  const interactive='a,button,input,select,textarea,[role="button"],[contenteditable],svg,canvas';
  const complex=/[\u0590-\u0dff\u0e00-\u0fff\u1000-\u109f\u1780-\u17ff\u1800-\u18af\u200c\u200d\ufb1d-\ufeff]/u;
  function end(){
    if(!active)return;
    const a=active;active=null;a.observer?.disconnect();a.source.classList.remove('sl-title-ripple-source','sl-title-ripple-soft');a.overlay?.remove();
  }
  // Clone the native typographic box and clip copies to the browser's grapheme
  // bounds. Keep the real title, kerning, wrapping and semantics intact.
  function cloneBox(source,rect) {
    const clone=source.cloneNode(false);clone.removeAttribute('id');clone.removeAttribute('class');clone.removeAttribute('style');
    for(const attr of Array.from(clone.attributes)) clone.removeAttribute(attr.name);
    clone.textContent=source.textContent;
    const computed=getComputedStyle(source);
    for(const name of computed) clone.style.setProperty(name,computed.getPropertyValue(name),'important');
    const overrides={position:'absolute',display:'block',boxSizing:'border-box',margin:'0',inset:'auto',top:rect.top+'px',left:rect.left+'px',width:rect.width+'px',height:rect.height+'px',maxWidth:'none',minWidth:'0',maxHeight:'none',minHeight:'0',pointerEvents:'none',transform:'none',translate:'none',scale:'none',rotate:'none',opacity:'1',animation:'none',transition:'none',visibility:'visible',overflow:'visible',zIndex:'auto'};
    for(const [name,value] of Object.entries(overrides))clone.style.setProperty(name.replace(/[A-Z]/g,m=>'-'+m.toLowerCase()),value,'important');
    clone.setAttribute('aria-hidden','true');
    return clone;
  }
  function ranges(node,units){
    const range=document.createRange();
    const results=units.map(u=>{range.setStart(node,u.index);range.setEnd(node,u.index+u.segment.length);const r=range.getBoundingClientRect();return {x:r.left,y:r.top,w:r.width,h:r.height};});
    range.detach?.();return results;
  }
  function begin(source,rect){
    const a={source,rect,pieces:[]};active=a;
    a.observer=new MutationObserver(end);a.observer.observe(source,{characterData:true,childList:true,subtree:true});
    const plain=source.childNodes.length===1&&source.firstChild.nodeType===Node.TEXT_NODE;
    const t=source.textContent.trim();const computed=getComputedStyle(source);
    if(!plain||!t||t.length>180||complex.test(t)||computed.direction==='rtl'||typeof Intl.Segmenter!=='function'||computed.transform!=='none'||source.matches('a,button')||source.querySelector(interactive)){
      if(!source.querySelector(interactive)&&!source.matches('a,button'))source.classList.add('sl-title-ripple-soft');return;
    }
    const units=Array.from(new Intl.Segmenter(document.documentElement.lang||'en',{granularity:'grapheme'}).segment(source.firstChild.data));
    const visible=ranges(source.firstChild,units);
    if(visible.filter((r,i)=>r.w>0&&r.h>0&&/\S/u.test(units[i].segment)).length>65){source.classList.add('sl-title-ripple-soft');return;}
    const overlay=document.createElement('div');overlay.className='sl-title-ripple-overlay';overlay.setAttribute('aria-hidden','true');overlay.inert=true;
    document.body.append(overlay);a.overlay=overlay;
    const clone=cloneBox(source,rect);overlay.append(clone);
    const copy=ranges(clone.firstChild,units);
    if(visible.some((r,i)=>r.w>0&&Math.abs(copy[i].x-r.x)>1.5||r.h>0&&Math.abs(copy[i].y-r.y)>1.5)){overlay.remove();a.overlay=null;source.classList.add('sl-title-ripple-soft');return;}
    clone.remove();
    const w=document.documentElement.clientWidth,h=document.documentElement.clientHeight;
    for(const [i,r] of visible.entries()){
      if(r.w<.5||r.h<.5||!(/\S/u.test(units[i].segment)))continue;
      const piece=document.createElement('div');piece.className='sl-title-ripple-piece';
      const top=Math.max(0,r.y-10),bottom=Math.max(0,h-r.y-r.h-10),left=Math.max(0,r.x-.2),right=Math.max(0,w-r.x-r.w-.2);
      const clipped=clone.cloneNode(true);
      // Clip the copy, then move the containing layer so the mask moves with it.
      clipped.style.setProperty('clip-path',`inset(${top-rect.top}px ${rect.left+rect.width-(w-right)}px ${rect.top+rect.height-(h-bottom)}px ${left-rect.left}px)`,'important');
      piece.style.transformOrigin=`${r.x+r.w/2}px ${r.y+r.h/2}px`;
      piece.append(clipped);overlay.append(piece);
      a.pieces.push({el:piece,x:r.x+r.w/2,y:r.y+r.h/2});
    }
    if(a.pieces.length===0){end();return;}
    source.classList.add('sl-title-ripple-source');
  }
  function update(){
    frame=0;if(!last||!allowed()){end();return;}
    const {x,y,target}=last;
    if(target?.closest?.(interactive)){end();return;}
    const candidates=Array.from(document.querySelectorAll(selector));
    const source=candidates.find(el=>{
      const s=getComputedStyle(el),r=(active?.source===el?active.rect:el.getBoundingClientRect());
      return r.width>8&&r.height>8&&s.display!=='none'&&s.visibility==='visible'&&x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;
    });
    if(!source){end();return;}
    if(active?.source!==source){end();begin(source,source.getBoundingClientRect());}
    if(!active)return;
    const radius=Math.min(110,Math.max(50,parseFloat(getComputedStyle(source).fontSize)*2.4));
    for(const p of active.pieces){
      const dist=Math.hypot(x-p.x,(y-p.y)*.8);
      const f=Math.exp(-Math.pow(dist/(radius*.62),2));
      const lift=-Math.min(7.2,parseFloat(getComputedStyle(source).fontSize)*.12)*f;
      p.el.style.transform=`translateY(${lift.toFixed(2)}px) scale(${(1+.065*f).toFixed(3)})`;
      p.el.style.filter=f>.12?`drop-shadow(0 0 ${(4.5*f).toFixed(2)}px rgba(255,189,67,${(.58*f).toFixed(2)}))`:'none';
    }
  }
  document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!allowed()){end();return;}
    last={x:e.clientX,y:e.clientY,target:e.target};if(!frame)frame=requestAnimationFrame(update);
  },{passive:true});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget){last=null;end();}});
  window.addEventListener('scroll',end,{passive:true,capture:true});
  window.addEventListener('resize',end,{passive:true});
  window.addEventListener('blur',end);
  document.addEventListener('visibilitychange',end);
  fine.addEventListener?.('change',end);reduced.addEventListener?.('change',end);
})();
