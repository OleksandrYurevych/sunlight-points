/* Light of the Sun — original desktop motion: solar atmosphere and title response. */
(() => {
  'use strict';
  if (window.slTitleRippleInstalled) return;
  window.slTitleRippleInstalled = true;
  const path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/$/, '');
  const selectors = {
    '/light-of-the-sun': '#home-brand',
    '/light-of-the-sun/education.html': '#heading',
    '/sunlight-driving': '.sl-weather-brandline [data-sl-weather-title]>span:first-child, .sd-cockpit-name:not([hidden])',
    '/sunlight-driving/tuning.html': 'h1[data-t="0"]',
    '/sunlight-writers': 'main>h1',
    '/sunlight-culinary': 'section.hero>h1',
    '/extreme-sport': '.es-live-brand__title, .es-live-brand__name',
    '/charity-for-animals': '.heroCopy>h1',
    '/sunlight-languages': 'h1 [data-sl-weather-title]>span:first-child, #sl-mode-title',
    '/sunlight-elegance-etiquette': 'h1',
    '/sunlight-lifehack': 'h1',
    '/sunlight-holidays': 'h1#title',
    '/sunlight': 'h1 [data-sl-weather-title]>span:first-child',
    '/sun-pixel': 'h1.game-brand',
    '/sunlight-points': 'h1 [data-sl-weather-title]>span:first-child, .subbrand'
  };
  // Some legacy covers have the title painted into the artwork instead of rendered
  // as live HTML. Give the visible title region its own particle corona without
  // shifting or distorting the underlying cover art or its interactive hotspots.
  const artAnchors = {
    '/sunlight-elegance-etiquette': {selector:'#cover img.banner',x:.24,y:.18,w:.52,h:.21},
    '/sunlight-lifehack': {selector:'#exact-art',x:.31,y:.125,w:.38,h:.185}
  };
  const selector = selectors[path];
  if (!selector) return;
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const supported = () => fine.matches && !reduced.matches && !document.hidden;
  const interactive = 'a,button,input,select,textarea,summary,[role="button"],[role="link"],[contenteditable],[draggable="true"],[data-sl-native-cursor],canvas,iframe,.leaflet-container,[class*="mapboxgl-"],[class*="maplibregl-"]';
  const blocked = '[role="dialog"],dialog[open],[aria-modal="true"]';
  const style = document.createElement('style');
  style.id = 'sl-solar-atmosphere-style';
  style.textContent = `
    #sl-solar-atmosphere { position:fixed!important; inset:0!important; overflow:hidden!important; pointer-events:none!important; z-index:24!important; contain:strict; isolation:isolate; }
    #sl-solar-atmosphere *,#sl-solar-atmosphere *::before,#sl-solar-atmosphere *::after { pointer-events:none!important; }
    .sl-solar-halo {position:absolute!important; width:150px!important;height:150px!important;left:0!important;top:0!important;opacity:0; border-radius:50%; background:radial-gradient(circle,rgba(255,212,122,.22),rgba(255,182,51,.09) 28%,transparent 70%);transition:opacity 280ms ease;will-change:transform,opacity;}
    .sl-solar-halo::after {content:"";position:absolute;inset:45px;border:1px solid rgba(255,215,132,.32);border-radius:50%;box-shadow:0 0 12px rgba(255,190,64,.22);}
    .sl-solar-halo[data-near="true"] {background:radial-gradient(circle,rgba(255,212,122,.30),rgba(255,182,51,.13) 32%,transparent 70%);}
    .sl-solar-field { position:absolute!important;left:0!important;top:0!important;opacity:0;transition:opacity 260ms ease;pointer-events:none!important; }
    .sl-solar-spark {position:absolute!important;left:0!important;top:0!important;width:4px!important;height:4px!important;border-radius:50%;background:#ffedb8;box-shadow:0 0 6px 2px rgba(255,186,59,.52);opacity:0;will-change:transform,opacity;}
    .sl-solar-title {translate:var(--sl-solar-x,0px) var(--sl-solar-y,0px)!important;scale:var(--sl-solar-scale,1)!important;transition:translate 230ms cubic-bezier(.2,.75,.25,1),scale 230ms cubic-bezier(.2,.75,.25,1),filter 240ms ease!important;}
    .sl-solar-title[data-sl-solar-near="true"] {filter:drop-shadow(0 0 8px rgba(255,187,65,.65))!important;}
    @media (prefers-reduced-motion:reduce),(hover:none),(pointer:coarse) {
      #sl-solar-atmosphere{display:none!important}
      .sl-solar-title{translate:none!important;scale:none!important;filter:none!important;transition:none!important}
    }
  `;
  (document.head||document.documentElement).append(style);
  let layer=null,halo=null,field=null,fieldCtx=null, sparks=[],slot=0,active=null,frame=0,last=null,idle=0,previous=null;
  let candidates=null,checkedAt=0,lastEmission=-Infinity;
  const resetTitle = () => {
    if (!active) return;
    const e=active.source; active=null;
    e.removeAttribute('data-sl-solar-near');
    e.style.removeProperty('--sl-solar-x');
    e.style.removeProperty('--sl-solar-y');
    e.style.removeProperty('--sl-solar-scale');
    setTimeout(()=>{ if(active?.source!==e)e.classList.remove('sl-solar-title'); },260);
  };
  function fade() {
    last=null;previous=null;resetTitle();
    if(halo) halo.style.opacity='0';
    if(field) field.style.opacity='0';
    if(frame) cancelAnimationFrame(frame);frame=0;
  }
  function reset() {
    clearTimeout(idle);fade();candidates=null;
    if(halo) halo.removeAttribute('data-near');
    for (const s of sparks) s.animation?.cancel();
    if(layer) layer.remove();
    layer=halo=field=fieldCtx=null;sparks=[];slot=0;lastEmission=-Infinity;
  }
  function ensureLayer() {
    if(layer) return true;
    if(!document.body || !supported()) return false;
    layer=document.createElement('div');layer.id='sl-solar-atmosphere';layer.setAttribute('aria-hidden','true');layer.inert=true;
    field=document.createElement('canvas');field.className='sl-solar-field';fieldCtx=field.getContext('2d');layer.append(field);
    halo=document.createElement('div');halo.className='sl-solar-halo';layer.append(halo);
    for(let i=0;i<14;i++){const el=document.createElement('i');el.className='sl-solar-spark';layer.append(el);sparks.push({el,animation:null});}
    document.body.append(layer);return true;
  }
  function eligibleTitle(e) {
    if(!e.isConnected || e.matches(interactive) || e.querySelector(interactive) || e.closest(blocked))return false;
    if(!e.textContent.trim() || e.textContent.length>220)return false;
    const css=getComputedStyle(e);
    return css.display!=='none'&&css.visibility==='visible'&&css.opacity!=='0';
  }
  function nearest(x,y,now) {
    if(!candidates || now-checkedAt>300){
      candidates=Array.from(document.querySelectorAll(selector)).filter(eligibleTitle);
      checkedAt=now;
    }
    let winner=null,best=Infinity;
    for(const source of candidates){
      if(!source.isConnected)continue;
      const rect=active?.source===source?active.rect:source.getBoundingClientRect();
      if(rect.width<6||rect.height<6||rect.bottom<0||rect.top>innerHeight)continue;
      const dx=Math.max(rect.left-x,0,x-rect.right),dy=Math.max(rect.top-y,0,y-rect.bottom);
      const d=Math.hypot(dx,dy);
      if(d<best&&d<=90){best=d;winner={source,rect,dist:d};}
    }
    if(!winner&&artAnchors[path]){
      const a=artAnchors[path],source=document.querySelector(a.selector);
      const image=source?.getBoundingClientRect();
      if(image&&image.width>100&&image.height>100){
        const rect={left:image.left+image.width*a.x,top:image.top+image.height*a.y,width:image.width*a.w,height:image.height*a.h};
        rect.right=rect.left+rect.width;rect.bottom=rect.top+rect.height;
        const dist=Math.hypot(Math.max(rect.left-x,0,x-rect.right),Math.max(rect.top-y,0,y-rect.bottom));
        if(dist<=90)winner={source,rect,dist,artwork:true};
      }
    }
    return winner;
  }
  function moveTitle(hit,x,y) {
    if(!hit||hit.artwork){resetTitle();return;}
    if(active?.source!==hit.source){resetTitle();active=hit;hit.source.classList.add('sl-solar-title');}
    const rect=active.rect;
    const power=Math.max(0,1-hit.dist/90);
    const dx=Math.max(-1,Math.min(1,(x-(rect.left+rect.width/2))/Math.max(50,rect.width/2)));
    const dy=Math.max(-1,Math.min(1,(y-(rect.top+rect.height/2))/Math.max(35,rect.height/2)));
    const e=active.source;
    e.style.setProperty('--sl-solar-x',(dx*5*power).toFixed(2)+'px');
    e.style.setProperty('--sl-solar-y',((-3.5+dy*3.5)*power).toFixed(2)+'px');
    e.style.setProperty('--sl-solar-scale',(1+.025*power).toFixed(3));
    e.setAttribute('data-sl-solar-near','true');
  }
  // A small solar corona of original golden motes. Its particles gently scatter
  // around the mouse and title edge; the field has no autonomous frame loop.
  const motes=Array.from({length:64},(_,i)=>({
    a:i*2.3999632297,r:.88+(i%9)/35,size:.75+(i%5)*.31,alpha:.24+(i%7)*.055
  }));
  function drawField(hit,x,y,now) {
    if(!fieldCtx||!field)return;
    if(!hit){field.style.opacity='0';return;}
    const r=hit.rect,w=Math.min(innerWidth,Math.max(220,Math.min(980,r.width+150))),h=Math.min(innerHeight,Math.max(145,Math.min(340,r.height+140)));
    const left=Math.round(Math.min(innerWidth-w,Math.max(0,r.left+(r.width-w)/2)));
    const top=Math.round(Math.min(innerHeight-h,Math.max(0,r.top+(r.height-h)/2)));
    const dpr=Math.min(1.5,window.devicePixelRatio||1);
    if(field.width!==Math.round(w*dpr)||field.height!==Math.round(h*dpr)){
      field.width=Math.round(w*dpr);field.height=Math.round(h*dpr);
      field.style.width=w+'px';field.style.height=h+'px';
    }
    field.style.transform='translate3d('+left+'px,'+top+'px,0)';
    const ctx=fieldCtx;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const cx=r.left+r.width/2-left,cy=r.top+r.height/2-top;
    for(const m of motes){
      const a=m.a+Math.sin(now*.001+m.a)*.07;
      let px=cx+Math.cos(a)*(w*.43)*m.r,py=cy+Math.sin(a)*(h*.38)*m.r;
      const dx=px-(x-left),dy=py-(y-top),d=Math.hypot(dx,dy)||1;
      if(d<112){const push=(1-d/112)*29;px+=dx/d*push;py+=dy/d*push;}
      // Leave the letters themselves clear, and draw stronger light outside.
      const overlaps=px+left>r.left&&px+left<r.right&&py+top>r.top&&py+top<r.bottom;
      ctx.globalAlpha=m.alpha*(overlaps?.34:1);ctx.fillStyle='#ffcf75';
      ctx.beginPath();ctx.arc(px,py,m.size,0,Math.PI*2);ctx.fill();
    }
    ctx.globalAlpha=1;field.style.opacity='.88';
  }
  function emit(x,y,dx,dy,near,now) {
    if(!sparks.length || now-lastEmission<(near?50:75))return;
    if(previous&&Math.hypot(dx,dy)<3)return;
    lastEmission=now;
    if(!sparks[0].el.animate)return;
    const count=near?2:1;
    for(let i=0;i<count;i++){
      const s=sparks[slot++%sparks.length];s.animation?.cancel();
      const a=Math.random()*Math.PI*2, radius=10+Math.random()*13;
      const sx=x+Math.cos(a)*radius,sy=y+Math.sin(a)*radius;
      const ex=sx+Math.cos(a)*(near?48:33)-Math.max(-14,Math.min(14,dx));
      const ey=sy+Math.sin(a)*(near?48:33)-12-Math.max(-14,Math.min(14,dy));
      s.animation=s.el.animate([
        {transform:'translate3d('+sx+'px,'+sy+'px,0) scale(.65)',opacity:.0},
        {transform:'translate3d('+(sx+(ex-sx)*.22)+'px,'+(sy+(ey-sy)*.22)+'px,0) scale(1)',opacity:near?.68:.43,offset:.18},
        {transform:'translate3d('+ex+'px,'+ey+'px,0) scale(.2)',opacity:0}
      ],{duration:near?650:550,easing:'cubic-bezier(.18,.55,.3,1)',fill:'none'});
    }
  }
  function update(now){
    frame=0;
    if(!last||!supported()){reset();return;}
    const {x,y,target}=last;
    if(target?.closest?.(interactive+','+blocked)||Array.from(document.querySelectorAll('dialog[open],[aria-modal="true"]')).some(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden')){fade();return;}
    if(!ensureLayer())return;
    const hit=nearest(x,y,now);
    moveTitle(hit,x,y);
    drawField(hit,x,y,now);
    halo.style.transform='translate3d('+(x-75)+'px,'+(y-75)+'px,0)';
    halo.style.opacity=hit?'.8':'.52';halo.dataset.near=String(Boolean(hit));
    emit(x,y,x-(previous?.x??x),y-(previous?.y??y),!!hit,now);
    previous={x,y};
  }
  document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!supported()||e.buttons){reset();return;}
    last={x:e.clientX,y:e.clientY,target:e.target};
    if(!frame)frame=requestAnimationFrame(update);
    clearTimeout(idle);idle=setTimeout(fade,440);
  },{passive:true});
  document.addEventListener('pointerout',e=>{if(!e.relatedTarget)reset();});
  document.addEventListener('pointerdown',reset,{passive:true});
  document.addEventListener('keydown',reset,{passive:true});
  window.addEventListener('scroll',reset,{passive:true,capture:true});
  window.addEventListener('resize',reset,{passive:true});
  window.addEventListener('blur',reset);
  window.addEventListener('pagehide',reset);
  document.addEventListener('visibilitychange',reset);
  fine.addEventListener?.('change',reset);reduced.addEventListener?.('change',reset);
})();
