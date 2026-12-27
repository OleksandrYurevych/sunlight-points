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
if(!selectors)return;const e=document.createElement('script');e.src=new URL('language-full-picker.js?v=058a30b',s.src).href;e.defer=true;e.dataset.selectors=selectors;if(hide)e.dataset.hide=hide;document.head.append(e);
})();

/* Refresh controls: audited route adapters and guarded active sessions. */
(()=>{'use strict';const s=document.currentScript;if(!s||document.querySelector('script[src*="project-refresh-state.js"]'))return;const e=document.createElement('script');e.src=new URL('project-refresh-state.js?v=c6ab622',s.src).href;e.defer=true;document.head.append(e)})();

/* Bottom learning stream: providers are lazy and loaded before the ticker. */
(()=>{'use strict';const base=document.currentScript;if(!base)return;
function inject(path,options={}){return new Promise(resolve=>{const e=document.createElement('script');e.src=new URL(path,base.src).href;e.defer=true;for(const[k,v]of Object.entries(options))e.dataset[k]=v;e.addEventListener('load',resolve,{once:true});e.addEventListener('error',resolve,{once:true});document.head.append(e)})}
function addTicker(){if(window.SLKnowledgeTicker||document.querySelector('script[src*="project-knowledge-ticker.js"]'))return;inject('project-knowledge-ticker.js?v=55fb0ac')}
function ready(){const deps=[];if(!window.slWeatherTickerSnapshot)deps.push(inject('weather-widget.js?v=866d92a',{tickerOnly:'1'}));if(!window.slKnowledgeFxSnapshot)deps.push(inject('knowledge-fx.js?v=619d8fa'));if(!window.SLKnowledgeExtraFacts)deps.push(inject('knowledge-extra-facts.js?v=bacd054'));if(!window.slKnowledgeCryptoSnapshot)deps.push(inject('knowledge-crypto.js?v=46439c1'));Promise.all(deps).then(addTicker)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready()
})();
