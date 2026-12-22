/* Light of the Sun — unified desktop cursor and optional homepage screen wake lock. */
(() => {
  'use strict';
  if (window.slSunPresenceInstalled) return;
  window.slSunPresenceInstalled = true;
  const keepAwake = document.currentScript?.dataset.sunKeepAwake === 'true';
  const finePointer = matchMedia('(any-hover: hover) and (any-pointer: fine)');
  const desktop = matchMedia('(hover: hover) and (pointer: fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  // A compact directional ray, backed by a tiny sun; hotspot is the ray tip.
  const cursor = (accent, bright) => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28">' +
      '<defs><filter id="g" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.55"/></filter></defs>' +
      '<g stroke="' + accent + '" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".93" filter="url(#g)" stroke-width="3.2">' +
      '<path d="M3 2L17 13L11.5 13.5L8 19Z"/><circle cx="20" cy="20" r="3.5"/><path d="M20 14V15.5M20 24.5V26M14 20H15.5M24.5 20H26M15.8 15.8L16.9 16.9M23.1 23.1L24.2 24.2M24.2 15.8L23.1 16.9M16.9 23.1L15.8 24.2"/>' +
      '</g><path d="M3 2L17 13L11.5 13.5L8 19Z" fill="' + bright + '" stroke="#17121e" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<path d="M3 2L17 13L11.5 13.5L8 19Z" fill="none" stroke="' + accent + '" stroke-width=".85" stroke-linejoin="round"/>' +
      '<g stroke="#17121e" stroke-width="2.1" stroke-linecap="round"><path d="M20 14V15.5M20 24.5V26M14 20H15.5M24.5 20H26M15.8 15.8L16.9 16.9M23.1 23.1L24.2 24.2M24.2 15.8L23.1 16.9M16.9 23.1L15.8 24.2"/></g>' +
      '<g stroke="' + accent + '" stroke-width="1.2" stroke-linecap="round"><path d="M20 14V15.5M20 24.5V26M14 20H15.5M24.5 20H26M15.8 15.8L16.9 16.9M23.1 23.1L24.2 24.2M24.2 15.8L23.1 16.9M16.9 23.1L15.8 24.2"/></g>' +
      '<circle cx="20" cy="20" r="3.3" fill="' + bright + '" stroke="' + accent + '" stroke-width="1.1"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '") 3 2, auto';
  };
  const gold = cursor('#ffca47', '#fff1b0');
  const blue = cursor('#36c8ff', '#d5f8ff');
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
  let phase = false, timer = null;
  function stopPhase() {
    if (timer !== null) clearInterval(timer);
    timer = null;
  }
  function syncCursor() {
    stopPhase();
    phase = false;
    root.style.setProperty('--sl-solar-cursor', gold);
    if (finePointer.matches && !reducedMotion.matches && document.visibilityState === 'visible') {
      timer = setInterval(() => {
        phase = !phase;
        root.style.setProperty('--sl-solar-cursor', phase ? blue : gold);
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

  // Only the designated main portal uses Wake Lock, only on a visible desktop page.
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
  acquire(true);
})();
