/* Light of the Sun — unified desktop cursor and shared screen wake lock. */
(() => {
  'use strict';
  if (window.slSunPresenceInstalled) return;
  window.slSunPresenceInstalled = true;
  const keepAwake = document.currentScript?.dataset.sunKeepAwake !== 'false';
  const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const desktop = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  // Shared title motion is a separate, original enhancement on landing pages only.
  if (/^\/(?:light-of-the-sun|sunlight-driving|sunlight-writers|sunlight-culinary|extreme-sport|charity-for-animals|sunlight-languages|sunlight-elegance-etiquette|sunlight-lifehack|sunlight-holidays|sunlight|sun-pixel|sunlight-points)(?:\/index\.html|\/)?$/.test(location.pathname) ||
      /^(?:\/light-of-the-sun\/education\.html|\/sunlight-driving\/tuning\.html)$/.test(location.pathname)) {
    const titleRipple=document.createElement('script');
    titleRipple.src='https://oleksandryurevych.github.io/sunlight-points/title-hover-ripple.js?v=3';
    titleRipple.async=true;
    (document.head||document.documentElement).append(titleRipple);
  }

  // A compact directional ray, backed by a tiny sun; hotspot is the ray tip.
  const cursor = (accent, bright) => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">' +
      '<defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.55"/></filter></defs>' +
      '<g stroke="' + accent + '" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".93" filter="url(#g)" stroke-width="3.2">' +
      '<path d="M3 2L17 13L11.5 13.5L8 19Z"/><circle cx="20" cy="20" r="3.5" transform="translate(-4 0)"/><path transform="translate(-4 0)" d="M20 14V15.5M20 24.5V26M14 20H15.5M24.5 20H26M15.8 15.8L16.9 16.9M23.1 23.1L24.2 24.2M24.2 15.8L23.1 16.9M16.9 23.1L15.8 24.2"/>' +
      '</g><path d="M3 2L17 13L11.5 13.5L8 19Z" fill="' + bright + '" stroke="#17121e" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<path d="M3 2L17 13L11.5 13.5L8 19Z" fill="none" stroke="' + accent + '" stroke-width=".85" stroke-linejoin="round"/>' +
      '<g stroke="#17121e" stroke-width="2.1" stroke-linecap="round"><path transform="translate(-4 0)" d="M20 14V15.5M20 24.5V26M14 20H15.5M24.5 20H26M15.8 15.8L16.9 16.9M23.1 23.1L24.2 24.2M24.2 15.8L23.1 16.9M16.9 23.1L15.8 24.2"/></g>' +
      '<g stroke="' + accent + '" stroke-width="1.2" stroke-linecap="round"><path transform="translate(-4 0)" d="M20 14V15.5M20 24.5V26M14 20H15.5M24.5 20H26M15.8 15.8L16.9 16.9M23.1 23.1L24.2 24.2M24.2 15.8L23.1 16.9M16.9 23.1L15.8 24.2"/></g>' +
      '<circle cx="20" cy="20" r="3.3" transform="translate(-4 0)" fill="' + bright + '" stroke="' + accent + '" stroke-width="1.1"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") 3 2, auto';
  };
  const gold = cursor('#ffca47', '#fff1b0');
  const blue = cursor('#36c8ff', '#d5f8ff');
  // All variants use the same upper-left hotspot.
  const motifs = [
    '<path d="M20 11C15 17 11 19 13 23Q15 27 19 23L17 28H24L22 23Q27 27 29 22C30 18 24 15 20 11Z" fill="#17121e"/><circle cx="20" cy="8" r="3" fill="#ffe1b0"/><path d="M16 6L16 2L20 5L24 2L24 6Z" fill="#ffcf52"/>',
    '<g fill="#16121e"><ellipse cx="21" cy="23" rx="5" ry="6"/><circle cx="21" cy="16" r="3"/></g><path d="M17 18L12 14L10 17M16 21L10 20L8 23M17 24L12 27L11 30M25 18L29 14L31 17M26 21L30 20L31 23M25 24L29 27L30 30" fill="none" stroke-width="1.6"/>',
    '<path d="M3 2L16 10L12 14Z" fill="#e8f4ff"/><path d="M12 14L17 19" stroke="#70472d" stroke-width="4"/><circle cx="23" cy="13" r="5" fill="#64b94e"/><path d="M18 18L13 19L15 25L20 22L20 29H27L27 22L30 25L31 19L27 17Z" fill="#64b94e"/><path d="M20 25H27V29H20Z" fill="#7047ad"/>',
    '<circle cx="20" cy="20" r="8" fill="#e9a523"/><text x="20" y="24" text-anchor="middle" font-size="13" font-family="Arial" font-weight="bold" fill="white" stroke="none">₿</text><path d="M29 10V29" stroke="#48ef86"/><rect x="27" y="15" width="4" height="9" fill="#48ef86" stroke="none"/>',
    '<path d="M3 2L21 9L20 14L13 12L11 16L7 14L9 10L3 6Z" fill="#aebdca"/><circle cx="20" cy="13" r="5" fill="#63758a"/><path d="M22 16L28 23L24 29L17 20Z" fill="#815332"/>'
  ];
  function themed(i, accent, bright) {
    if (!i) return cursor(accent, bright);
    const arrow = (i === 3 || i === 5) ? '' : '<path d="M3 2L15 10L10 12L8 17Z" fill="' + bright + '"/>';
    const art = arrow + motifs[i-1];
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><defs><filter id="gl"><feGaussianBlur stdDeviation="1.3"/></filter></defs><g stroke="' + accent + '" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.5" filter="url(#gl)">' + art + '</g><g stroke="' + accent + '" stroke-linejoin="round" stroke-linecap="round" stroke-width=".8">' + art + '</g></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") 3 2, auto';
  }
  const variants = Array.from({length:6}, (_,i) => [themed(i,'#ffca47','#fff1b0'),themed(i,'#36c8ff','#d5f8ff')]);
  const style = document.createElement('style');
  style.id = 'sl-solar-cursor';
  style.textContent = `
    @media (any-hover: hover) and (any-pointer: fine) {
      :root { --sl-solar-cursor: ${gold}; }
      :where(html,body,body *):not(:where(
        input:not([type]),input:is([type="text"],[type="search"],[type="email"],[type="password"],[type="tel"],[type="url"],[type="number"]),
        textarea,[contenteditable="true"],[contenteditable="true"] *,canvas,[draggable="true"],[draggable="true"] *,
        [data-sl-native-cursor],[data-sl-native-cursor] *,[style*="cursor:grab"],[style*="cursor: grab"],
        [style*="cursor:grabbing"],[style*="cursor: grabbing"],[style*="cursor:crosshair"],[style*="cursor: crosshair"],
        [style*="cursor:resize"],[style*="-resize"],.leaflet-container,.leaflet-container *,[class*="mapboxgl-"],[class*="maplibregl-"]
      )) { cursor: var(--sl-solar-cursor, auto) !important; }
      :where(input:not([type]),input:is([type="text"],[type="search"],[type="email"],[type="password"],[type="tel"],[type="url"],[type="number"]),textarea,[contenteditable="true"],[contenteditable="true"] *) { cursor: text !important; }
      :where(button:disabled,input:disabled,select:disabled,[aria-disabled="true"]) { cursor: not-allowed !important; }
    }`;
  (document.head || root).append(style);
  let phase = false, timer = null, lastScroll = -Infinity;
  window.addEventListener('scroll', () => { lastScroll = performance.now(); }, {passive:true, capture:true});
  window.addEventListener('wheel', () => { lastScroll = performance.now(); }, {passive:true, capture:true});
  function stopPhase() {
    if (timer !== null) clearInterval(timer);
    timer = null;
  }
  function syncCursor() {
    stopPhase();
    phase = false;
    let variant = 0, ticks = 0;
    root.style.setProperty('--sl-solar-cursor', gold);
    if (finePointer.matches && !reducedMotion.matches && document.visibilityState === 'visible') {
      timer = setInterval(() => {
        if (performance.now() - lastScroll < 1500) return;
        phase = !phase;
        if (++ticks % 30 === 0) variant = (variant + 1 + Math.floor(Math.random() * 5)) % 6;
        root.style.setProperty('--sl-solar-cursor', variants[variant][phase ? 1 : 0]);
      }, 2000);
    }
  }
  const listenMedia = (query, fn) => {
    if (query.addEventListener) query.addEventListener('change', fn);
    else query.addListener?.(fn);
  };
  listenMedia(finePointer, syncCursor);
  listenMedia(reducedMotion, syncCursor);
  document.addEventListener('visibilitychange', syncCursor);
  window.addEventListener('pagehide', stopPhase);
  window.addEventListener('pageshow', syncCursor);
  syncCursor();


  // Lightweight golden stardust: desktop mouse/pen only; decorative, never interactive.
  (() => {
    const colors = ['#fff5bf','#ffe48b','#ffc84b','#eaa32d'];
    const particles = [];
    const maxParticles = 145;
    let canvas = null, ctx = null, frame = 0, last = null, lastEmit = -Infinity, width = 0, height = 0;
    const allowed = () => finePointer.matches && !reducedMotion.matches && document.visibilityState === 'visible';
    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth; height = window.innerHeight;
      const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
      canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
      canvas.style.width = width+'px'; canvas.style.height = height+'px';
      ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function create() {
      if (canvas) return !!ctx;
      canvas = document.createElement('canvas');
      canvas.id = 'sl-solar-gold-dust'; canvas.setAttribute('aria-hidden','true');
      canvas.style.cssText = 'position:fixed;inset:0;display:block;pointer-events:none!important;z-index:2147481000;contain:strict;user-select:none;touch-action:none;';
      ctx = canvas.getContext('2d', {alpha:true});
      if (!ctx) { canvas = null; return false; }
      document.body.append(canvas); resize(); return true;
    }
    function clear() {
      if (frame) cancelAnimationFrame(frame); frame=0; particles.length=0; last=null; lastEmit=-Infinity;
      if (ctx) ctx.clearRect(0,0,width,height);
    }
    function spawn(x,y,dx,dy,now) {
      const n = 3 + Math.floor(Math.random()*3);
      for (let i=0;i<n;i++) {
        const angle=Math.random()*Math.PI*2, radius=2+Math.random()*7;
        const star=Math.random()<.25;
        particles.push({x:x+Math.cos(angle)*radius,y:y+Math.sin(angle)*radius,
          vx:-dx*.52+(Math.random()-.5)*21,vy:-dy*.52+(Math.random()-.5)*18+5,
          born:now,life:390+Math.random()*380,r:star?1.7+Math.random()*1.5:.65+Math.random()*1.3,
          star,color:colors[Math.floor(Math.random()*colors.length)],tw:Math.random()*7,angle});
      }
      if(particles.length>maxParticles)particles.splice(0,particles.length-maxParticles);
    }
    function paint(now) {
      frame=0;if(!allowed()){clear();return}
      ctx.clearRect(0,0,width,height);
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i],age=now-p.born,t=age/p.life;
        if(t>=1){particles.splice(i,1);continue}
        const sec=age/1000,x=p.x+p.vx*sec,y=p.y+p.vy*sec+9*sec*sec;
        const twinkle=.76+.24*Math.sin(p.tw+age/48);
        const a=Math.pow(1-t,1.5)*twinkle,r=p.r*(.85+.15*(1-t));
        ctx.globalAlpha=a*.18;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(x,y,r*2.15,0,Math.PI*2);ctx.fill();
        ctx.globalAlpha=a;ctx.fillStyle=p.color;ctx.beginPath();
        if(p.star){
          const q=r*1.85;
          ctx.moveTo(x,y-q);ctx.lineTo(x+r*.31,y-r*.31);ctx.lineTo(x+q,y);
          ctx.lineTo(x+r*.31,y+r*.31);ctx.lineTo(x,y+q);ctx.lineTo(x-r*.31,y+r*.31);
          ctx.lineTo(x-q,y);ctx.lineTo(x-r*.31,y-r*.31);ctx.closePath();
        }else ctx.arc(x,y,r,0,Math.PI*2);
        ctx.fill();
        if(p.star){ctx.globalAlpha=a*.92;ctx.fillStyle='#fffce7';ctx.beginPath();ctx.arc(x,y,Math.max(.5,r*.39),0,Math.PI*2);ctx.fill()}
      }
      ctx.globalAlpha=1;
      if(particles.length)frame=requestAnimationFrame(paint);
    }
    function move(e) {
      if(!allowed()||e.pointerType==='touch'||e.buttons||!e.isTrusted)return;
      const target=e.target;
      if(target instanceof Element&&target.closest('input,textarea,[contenteditable="true"],canvas,[data-sl-native-cursor],.leaflet-container,[class*="mapboxgl-"],[class*="maplibregl-"]')){last=null;return}
      const now=performance.now(),x=e.clientX,y=e.clientY;
      if(last===null){last={x,y};return}
      const dx=x-last.x,dy=y-last.y,d=Math.hypot(dx,dy);
      if(d<3||now-lastEmit<16)return;
      if(!create())return;
      // Interpolate at most three samples so fast movement leaves a continuous fine dust trail.
      const steps=Math.min(3,Math.max(1,Math.floor(d/13)));
      for(let i=1;i<=steps;i++)spawn(last.x+dx*i/steps,last.y+dy*i/steps,Math.max(-95,Math.min(95,dx*2)),Math.max(-95,Math.min(95,dy*2)),now);
      last={x,y};lastEmit=now;if(!frame)frame=requestAnimationFrame(paint)
    }
    window.addEventListener('pointermove',move,{passive:true});
    window.addEventListener('resize',resize,{passive:true});
    window.addEventListener('blur',clear);window.addEventListener('pagehide',clear);
    document.addEventListener('visibilitychange',()=>{if(!allowed())clear()});
    document.addEventListener('pointerleave',()=>{last=null});
    listenMedia(finePointer,()=>{if(!allowed())clear()});
    listenMedia(reducedMotion,()=>{if(!allowed())clear()});
  })();

  // All participating pages use Wake Lock on a visible desktop page.
  // No hidden audio/video, simulated input, or artificial OS activity.
  if (!keepAwake || !navigator.wakeLock?.request || !window.isSecureContext) return;
  let lock = null, requesting = false, lastAttempt = -Infinity, generation = 0;
  let pageActive = true;
  function eligible() {
    return pageActive && desktop.matches && document.visibilityState === 'visible';
  }
  async function acquire(force = false) {
    if (!eligible() || requesting || (lock && !lock.released)) return;
    if (!force && Date.now() - lastAttempt < 15000) return;
    lastAttempt = Date.now();
    requesting = true;
    const attempt = generation;
    try {
      const granted = await navigator.wakeLock.request('screen');
      if (!eligible() || attempt !== generation) {
        await granted.release().catch(() => {});
        return;
      }
      lock = granted;
      granted.addEventListener('release', () => { if (lock === granted) lock = null; }, {once: true});
    } catch (_) {
      // Browser/OS may deny or revoke a lock (battery saver, policies, inactive tab).
    } finally { requesting = false; }
  }
  function release() {
    generation++;
    const current = lock;
    lock = null;
    if (current && !current.released) current.release().catch(() => {});
  }
  function syncWake() { if (eligible()) acquire(true); else release(); }
  document.addEventListener('visibilitychange', syncWake);
  window.addEventListener('pagehide', () => { pageActive = false; release(); });
  window.addEventListener('pageshow', () => { pageActive = true; syncWake(); });
  window.addEventListener('focus', () => acquire());
  document.addEventListener('pointerdown', () => acquire(), {passive: true});
  document.addEventListener('keydown', () => acquire(), {passive: true});
  listenMedia(desktop, syncWake);
  setInterval(() => acquire(), 15000);
  acquire(true);
})();

/* Language presentation: opt-in only for verified native language selects. */
(()=>{'use strict';const s=document.currentScript;if(!s)return;const p=location.pathname.split('/').filter(Boolean),root=p[0],file=p[1]||'index.html';let selectors='',hide='';const subjects=new Set(["education.html","courses.html","mathematics.html","recode.html","physics.html","chemistry.html","biology.html","geography.html","astronomy.html","informatics.html","history.html","logic.html","anatomy.html","ecology.html","geometry.html","literature.html","music.html","art.html","technology.html","economics.html","psychology.html","philosophy.html","law.html","physical-education.html","health.html","drawing.html","geology.html","meteorology.html","archaeology.html","sociology.html","statistics.html","architecture.html","safety.html","genetics.html","microbiology.html","paleontology.html","neurobiology.html","oceanology.html","volcanology.html","botany.html","entomology.html","zoology.html","mycology.html"]);
if(root==='light-of-the-sun'&&subjects.has(file)&&file!=='education.html'&&file!=='recode.html'){selectors='select#lang,select#course-lang,select#language';if(file==='education.html')hide='#language-flag';}
else if(root==='charity-for-animals')selectors='select#language';
else if(root==='sunlight-holidays')selectors='select#lang';
else if(root==='sunlight-writers')selectors='select#audio-locale';
else if(root==='sunlight-driving')selectors='select#sd-course-language';
if(!selectors)return;const e=document.createElement('script');e.src=new URL('language-full-picker.js?v=20261228-neutral-ru',s.src).href;e.defer=true;e.dataset.selectors=selectors;if(hide)e.dataset.hide=hide;document.head.append(e);
})();

/* Refresh controls: audited route adapters and guarded active sessions. */
(()=>{'use strict';const s=document.currentScript;if(!s||document.querySelector('script[src*="project-refresh-state.js"]'))return;const e=document.createElement('script');e.src=new URL('project-refresh-state.js?v=compact-20261228b',s.src).href;e.defer=true;document.head.append(e)})();

/* Shared bottom knowledge stream: independently updated content manifest. */
(()=>{'use strict';const base=document.currentScript;if(!base||window.SLKnowledgeStreamLoader||document.querySelector('script[src*="knowledge-stream-loader.js"]'))return;const e=document.createElement('script');e.src=new URL('knowledge-stream-loader.js?v=d5e3511',base.src).href;e.defer=true;document.head.append(e)})();


/* Optional voice/text assistant shortcut for project pages without the analytics/consent module. */
(()=>{
 'use strict';
 if(location.origin!=='https://oleksandryurevych.github.io'||/\/light-of-the-sun\/smart-home(?:\.html)?\/?$|\/sunlight-points\/chat(?:\.html)?\/?$/i.test(location.pathname)||/(?:access_token|refresh_token|id_token|code=|email=)/i.test(location.hash))return;
 const words={"uk":["Sun Асистент","Відкриваю асистента…","Не вдалося відкрити асистента. Спробуйте знову."],"pl":["Asystent Sun","Otwieranie asystenta…","Nie udało się otworzyć asystenta. Spróbuj ponownie."],"ar":["مساعد Sun","جارٍ فتح المساعد…","تعذر فتح المساعد. حاول مرة أخرى."],"en":["Sun Assistant","Opening assistant…","Could not load assistant. Try again."],"ka":["Sun ასისტენტი","ასისტენტი იხსნება…","ასისტენტის გახსნა ვერ მოხერხდა. სცადეთ ხელახლა."],"hy":["Sun օգնական","Օգնականը բացվում է…","Չհաջողվեց բացել օգնականը։ Կրկին փորձեք։"],"ro":["Asistentul Sun","Se deschide asistentul…","Asistentul nu s-a putut deschide. Încearcă din nou."],"ru":["Sun Ассистент","Открываю ассистента…","Не удалось открыть ассистента. Попробуйте снова."],"de":["Sun-Assistent","Assistent wird geöffnet…","Assistent konnte nicht geöffnet werden. Erneut versuchen."],"fr":["Assistant Sun","Ouverture de l’assistant…","Impossible d’ouvrir l’assistant. Réessayez."],"es":["Asistente Sun","Abriendo asistente…","No se pudo abrir el asistente. Inténtalo otra vez."],"it":["Assistente Sun","Apertura dell’assistente…","Impossibile aprire l’assistente. Riprova."],"pt":["Assistente Sun","A abrir assistente…","Não foi possível abrir o assistente. Tente novamente."],"nl":["Sun-assistent","Assistent openen…","Assistent kon niet worden geopend. Probeer opnieuw."],"tr":["Sun Asistanı","Asistan açılıyor…","Asistan açılamadı. Tekrar deneyin."],"el":["Βοηθός Sun","Άνοιγμα βοηθού…","Αδυναμία ανοίγματος του βοηθού. Δοκιμάστε ξανά."],"cs":["Asistent Sun","Otevírání asistenta…","Asistenta se nepodařilo otevřít. Zkuste to znovu."],"sk":["Asistent Sun","Otváranie asistenta…","Asistenta sa nepodarilo otvoriť. Skúste znova."],"hu":["Sun asszisztens","Az asszisztens megnyitása…","Az asszisztens nem nyitható meg. Próbáld újra."],"bg":["Sun асистент","Отваряне на асистента…","Асистентът не можа да се отвори. Опитайте отново."],"sr":["Sun асистент","Отварање асистента…","Асистент није могао да се отвори. Покушајте поново."],"hr":["Sun asistent","Otvaranje asistenta…","Asistent se nije mogao otvoriti. Pokušajte ponovno."],"sv":["Sun-assistenten","Öppnar assistenten…","Det gick inte att öppna assistenten. Försök igen."],"no":["Sun-assistenten","Åpner assistenten…","Kunne ikke åpne assistenten. Prøv igjen."],"da":["Sun-assistenten","Åbner assistenten…","Assistenten kunne ikke åbnes. Prøv igen."],"fi":["Sun-avustaja","Avustajaa avataan…","Avustajaa ei voitu avata. Yritä uudelleen."],"lt":["Sun asistentas","Asistentas atidaromas…","Nepavyko atidaryti asistento. Bandykite dar kartą."],"lv":["Sun asistents","Tiek atvērts asistents…","Neizdevās atvērt asistentu. Mēģiniet vēlreiz."],"et":["Sun-assistent","Assistendi avamine…","Assistenti ei saanud avada. Proovi uuesti."],"zh":["Sun 助手","正在打开助手…","无法打开助手，请重试。"],"ja":["Sun アシスタント","アシスタントを開いています…","アシスタントを開けませんでした。もう一度お試しください。"],"ko":["Sun 어시스턴트","어시스턴트를 여는 중…","어시스턴트를 열 수 없습니다. 다시 시도하세요."],"hi":["Sun सहायक","सहायक खुल रहा है…","सहायक को नहीं खोल सके। फिर प्रयास करें।"],"bn":["Sun সহকারী","সহকারী খোলা হচ্ছে…","সহকারী খোলা যায়নি। আবার চেষ্টা করুন।"],"ur":["Sun معاون","معاون کھل رہا ہے…","معاون نہیں کھل سکا۔ دوبارہ کوشش کریں۔"],"id":["Asisten Sun","Membuka asisten…","Asisten tidak dapat dibuka. Coba lagi."],"vi":["Trợ lý Sun","Đang mở trợ lý…","Không thể mở trợ lý. Hãy thử lại."],"th":["ผู้ช่วย Sun","กำลังเปิดผู้ช่วย…","เปิดผู้ช่วยไม่ได้ โปรดลองอีกครั้ง"],"tl":["Sun Assistant","Binubuksan ang assistant…","Hindi mabuksan ang assistant. Subukan muli."],"sw":["Msaidizi wa Sun","Msaidizi anafunguliwa…","Imeshindikana kufungua msaidizi. Jaribu tena."],"he":["עוזר Sun","פותח את העוזר…","לא ניתן היה לפתוח את העוזר. נסו שוב."],"fa":["دستیار Sun","در حال باز کردن دستیار…","دستیار باز نشد. دوباره تلاش کنید."],"az":["Sun köməkçisi","Köməkçi açılır…","Köməkçi açıla bilmədi. Yenidən cəhd edin."],"kk":["Sun көмекшісі","Көмекші ашылуда…","Көмекші ашылмады. Қайта көріңіз."]};
 function t(){const l=String(window.SLGlobalLanguage?.get?.()||document.documentElement.lang||navigator.language||'en').toLowerCase().split('-')[0];return words[({ua:'uk',fil:'tl',nb:'no',iw:'he'})[l]||l]||words.en;}
 function attachBeeAura(bee){
    let pulseTimer=null;
    const clearPulse=()=>{if(pulseTimer!==null){clearTimeout(pulseTimer);pulseTimer=null;}bee.removeAttribute('data-sl-bee-pulse');};
    const clearAura=()=>{clearPulse();bee.removeAttribute('data-sl-bee-active');};
    window.addEventListener('sl-site-assistant-aura',e=>{
      if(document.visibilityState!=='visible'||e.detail?.active!==true){clearAura();return;}
      bee.setAttribute('data-sl-bee-active','true');
      const pulse=e.detail.pulse;if(pulse!=='heard'&&pulse!=='greeting')return;
      clearPulse();void bee.offsetWidth;bee.setAttribute('data-sl-bee-pulse',pulse);
      pulseTimer=setTimeout(clearPulse,pulse==='greeting'?1150:650);
    });
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')clearAura();});
    window.addEventListener('pagehide',clearAura);
  }
 function pendingAssistantHandoff(){
    if(window.SLSiteAssistantHandoffLoading)return false;
    try{
      const key='sl-site-assistant-nav-handoff-v1',x=JSON.parse(sessionStorage.getItem(key)||'null'),now=Date.now();
      if(!x)return false;
      if(x.version!==1||x.origin!==location.origin||x.path!==location.pathname||x.search!==location.search||!Number.isFinite(x.expires)||x.expires<now||x.expires>now+20000||document.visibilityState!=='visible'||x.prefs?.allow!==true||x.prefs?.hands!==true||x.prefs?.closed!==true){sessionStorage.removeItem(key);return false;}
      window.SLSiteAssistantHandoffLoading=true;return true;
    }catch(_){return false;}
  }
 function mount(){
  if(!document.body||document.getElementById('sl-site-assistant-launcher')||document.querySelector('script[src*="site-analytics.js"]'))return;
  const host=document.createElement('div');host.id='sl-site-assistant-launcher';host.style.cssText='position:fixed;right:max(12px,env(safe-area-inset-right));bottom:max(74px,calc(env(safe-area-inset-bottom) + 62px));z-index:2147483645;max-width:calc(100vw - 24px);';
  const shadow=host.attachShadow({mode:'open'}),style=document.createElement('style'),btn=document.createElement('button'),status=document.createElement('span');
  style.textContent=':host{font:16px/1.25 system-ui,sans-serif;color:#fff}button{font:inherit;display:grid;place-items:center;border-radius:50%;width:49px;height:49px;min-width:44px;min-height:44px;padding:2px;cursor:pointer;background:#14212de6;color:#fff;border:1.5px solid #e5c36f;box-shadow:0 3px 14px #0008}button[data-sl-bee-active="true"]{border-color:#fff0ae;box-shadow:0 0 0 2px #ffe6a366,0 0 15px 5px #ffd36a99,0 0 27px 8px #d99d324d}button[data-sl-bee-active="true"][data-sl-bee-pulse="heard"]{animation:sl-bee-heard .65s ease-out 1}button[data-sl-bee-active="true"][data-sl-bee-pulse="greeting"]{animation:sl-bee-greeting 1.15s ease-out 1}@keyframes sl-bee-heard{0%{box-shadow:0 0 0 3px #ffecaeaa,0 0 22px 7px #ffd36acc,0 0 34px 10px #f2ae3266}100%{box-shadow:0 0 0 2px #ffe6a366,0 0 15px 5px #ffd36a99,0 0 27px 8px #d99d324d}}@keyframes sl-bee-greeting{0%,24%{box-shadow:0 0 0 4px #fff0bdbb,0 0 28px 10px #ffdc76ee,0 0 43px 13px #ffc34daa}100%{box-shadow:0 0 0 2px #ffe6a366,0 0 15px 5px #ffd36a99,0 0 27px 8px #d99d324d}}@media(prefers-reduced-motion:reduce){button[data-sl-bee-active="true"][data-sl-bee-pulse]{animation:none!important;box-shadow:0 0 0 3px #ffecae99,0 0 20px 7px #ffd36acc,0 0 32px 9px #f2ae3266}button[data-sl-bee-active="true"][data-sl-bee-pulse="greeting"]{box-shadow:0 0 0 4px #fff0bdaa,0 0 26px 9px #ffdc76dd,0 0 40px 12px #ffc34d88}}button img{display:block;width:43px;height:43px;object-fit:contain;filter:drop-shadow(0 1px 2px #0008);transition:transform .18s}button:hover img{transform:translateY(-2px) rotate(-6deg)}@media(prefers-reduced-motion:reduce){button img{transition:none}button:hover img{transform:none}}button:focus-visible{outline:3px solid #ffd36a;outline-offset:3px}span[role=status]{display:block;background:#14212d;color:#fff;border-radius:6px;max-width:220px;font-size:13px;overflow-wrap:anywhere}span:empty{display:none}';
  btn.type='button';btn.setAttribute('aria-label',t()[0]);btn.title=t()[0];const avatar=document.createElement('img');avatar.src='https://oleksandryurevych.github.io/sunlight-points/assistant-bee.svg?v=1';avatar.alt='';avatar.setAttribute('aria-hidden','true');btn.append(avatar);status.setAttribute('role','status');
  let pending=null;
  const launch=(resume=false)=>{
   const deliver=()=>resume===true?window.SLSiteAssistant.resumeHandoff?.():window.SLSiteAssistant.open();
   if(window.SLSiteAssistant?.open){deliver();return;}
   status.textContent=t()[1];
   if(!pending)pending=new Promise((resolve,reject)=>{
    const script=document.createElement('script');script.async=true;script.src='https://oleksandryurevych.github.io/sunlight-points/assistant-sitewide.js?v=20270101-autosave1-cataloguev5-bottomsave-nav2-voice1-mic1-handoff1-aura1-closed2-minimize1-localeunion-knowledge44';
    script.onload=()=>typeof window.SLSiteAssistant?.open==='function'?resolve():reject(new Error('Assistant unavailable'));
    script.onerror=()=>{script.remove();reject(new Error('Assistant load failed'));};document.head.append(script);
   }).catch(e=>{pending=null;throw e;});
   pending.then(()=>{status.textContent='';deliver();}).catch(()=>{status.textContent=t()[2];if(resume===true)try{sessionStorage.removeItem('sl-site-assistant-nav-handoff-v1')}catch(_){}});
  };
  btn.onclick=()=>launch(false);attachBeeAura(btn);
  shadow.append(style,btn,status);document.body.append(host);
  if(pendingAssistantHandoff())launch(true);
  if(typeof MutationObserver!=='undefined')new MutationObserver(()=>{btn.setAttribute('aria-label',t()[0]);btn.title=t()[0];}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
