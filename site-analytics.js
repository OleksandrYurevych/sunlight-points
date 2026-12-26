/* Light of the Sun: optional, non-advertising Google Analytics. */
(function () {
  'use strict';
  if (window.sunlightAnalytics) return;
  const id = 'G-T6NQLGBV0C', key = 'sunlight.analytics.consent.v1';
  const notice = 'https://oleksandryurevych.github.io/sunlight-points/analytics-privacy.html';
  let choice = '';
  try { choice = localStorage.getItem(key) || ''; } catch (_) {}
  let started = false;
  const settingsPage = /\/sunlight-points\/analytics-privacy\.html$/.test(location.pathname);
  window['ga-disable-' + id] = true;
  const words = {
    en:['Optional analytics','Allow usage statistics via Google Analytics? No advertising tracking. The site works without consent.','Allow analytics','Decline','Privacy details','Analytics settings'],
    ru:['Аналитика сайта','Разрешить статистику посещений через Google Analytics? Без рекламного отслеживания. Сайт работает и без согласия.','Разрешить','Отказаться','Конфиденциальность','Настройки аналитики'],
    uk:['Аналітика сайту','Дозволити статистику відвідувань через Google Analytics? Без рекламного відстеження. Сайт працює і без згоди.','Дозволити','Відхилити','Конфіденційність','Налаштування аналітики'],
    ro:['Analiza site-ului','Permiți statistici de vizitare prin Google Analytics? Fără urmărire publicitară. Site-ul funcționează și fără acord.','Permite','Refuză','Confidențialitate','Setări analiză'],
    pl:['Analityka witryny','Zezwolić na statystyki odwiedzin przez Google Analytics? Bez śledzenia reklamowego. Witryna działa bez zgody.','Zezwól','Odrzuć','Prywatność','Ustawienia analityki'],
    de:['Website-Analyse','Besuchsstatistik über Google Analytics erlauben? Kein Werbetracking. Die Website funktioniert ohne Zustimmung.','Erlauben','Ablehnen','Datenschutz','Analyse-Einstellungen'],
    fr:['Statistiques du site','Autoriser les statistiques de visite via Google Analytics ? Aucun suivi publicitaire. Le site fonctionne sans consentement.','Autoriser','Refuser','Confidentialité','Paramètres statistiques'],
    it:['Analisi del sito','Consentire statistiche tramite Google Analytics? Nessun tracciamento pubblicitario. Il sito funziona senza consenso.','Consenti','Rifiuta','Privacy','Impostazioni analisi'],
    es:['Analítica del sitio','¿Permitir estadísticas de visitas mediante Google Analytics? Sin seguimiento publicitario. El sitio funciona sin consentimiento.','Permitir','Rechazar','Privacidad','Ajustes de analítica'],
    tr:['Site analizi','Google Analytics ziyaret istatistiklerine izin verilsin mi? Reklam takibi yoktur. Site izin olmadan çalışır.','İzin ver','Reddet','Gizlilik','Analiz ayarları']
  };
  function language() { const l=(document.documentElement.lang || navigator.language || 'en').toLowerCase().split('-')[0]; return words[l] || words.en; }
  function start() {
    if (settingsPage || started || choice !== 'yes') return;
    // Avoid analytics on pages with query parameters or fragments that could contain credentials.
    if (location.search || /(?:access_token|refresh_token|id_token|code=|email=)/i.test(location.hash)) return;
    started = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag = window.gtag || gtag;
    gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',id,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:'',page_title:location.pathname});
    gtag('event','page_view',{page_location:location.origin+location.pathname,page_referrer:'',page_title:location.pathname});
    const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);
  }
  function save(v) { choice=v;try{localStorage.setItem(key,v);}catch(_){} }
  function decline() {
    save('no');window['ga-disable-'+id]=true;
    if(started && typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    for(const raw of document.cookie.split(';')){const n=raw.split('=')[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const domain of ['', '; domain='+location.hostname, '; domain=.'+location.hostname])document.cookie=n+'=; Max-Age=0; path=/'+domain+'; SameSite=Lax; Secure';}}
  }
  function mount() {
    if(!document.body)return;
    const host=document.createElement('div');host.id='sunlight-analytics-consent';host.style.cssText='position:fixed;left:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483646;max-width:calc(100vw - 24px);';
    if(settingsPage) host.style.cssText='position:static;margin:20px 0;max-width:100%;';
    const root=host.attachShadow({mode:'open'});
    const style=document.createElement('style');style.textContent=':host{font:14px/1.45 system-ui,sans-serif;color:#f8efd9}*{box-sizing:border-box}section{width:min(360px,calc(100vw - 24px));background:#14202c;border:1px solid #d9b86b;border-radius:12px;padding:14px;box-shadow:0 4px 22px #0007}strong{font-size:15px}p{margin:7px 0 10px}button,a{font:inherit;color:inherit}button{cursor:pointer;background:#243344;border:1px solid #a9b1bc;border-radius:7px;padding:7px 10px}button:focus-visible,a:focus-visible{outline:2px solid #ffd36a;outline-offset:2px}.actions{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}a{color:#f8d180}#settings{background:#14202c;font-size:12px;opacity:.92} [hidden]{display:none!important}@media(max-width:520px){:host{font:13px/1.28 system-ui,sans-serif}section{padding:9px 10px;border-radius:10px}strong{font-size:14px}p{margin:4px 0 6px}.actions{gap:6px;margin:4px 0 3px}.actions button{flex:1 1 115px;min-height:40px;padding:5px 7px;text-align:center}a{font-size:12px}}';
    root.appendChild(style);
    const panel=document.createElement('section');panel.setAttribute('role','region');
    const title=document.createElement('strong'), p=document.createElement('p'), actions=document.createElement('div'), yes=document.createElement('button'), no=document.createElement('button'), link=document.createElement('a');
    actions.className='actions';yes.type=no.type='button';link.href=notice;link.target='_blank';link.rel='noopener noreferrer';
    actions.append(yes,no);panel.append(title,p,actions,link);root.append(panel);
    function labels(){const t=language();[title,p,yes,no,link].forEach((e,i)=>e.textContent=t[i]);panel.setAttribute('aria-label',t[0]);}
    function show(open){labels();host.hidden=!settingsPage&&!open;if(host.hidden){host.style.setProperty('display','none','important');}else{host.style.removeProperty('display');}panel.hidden=!settingsPage&&!open;yes.disabled=settingsPage&&choice==='yes';no.disabled=settingsPage&&choice==='no';}
    yes.onclick=()=>{const was=started;save('yes');if(was){location.reload();return;}start();show(false);};
    no.onclick=()=>{decline();show(false);};
    (settingsPage&&document.getElementById('sunlight-analytics-settings')||document.body).appendChild(host);show(choice!=='yes'&&choice!=='no');
    if(!settingsPage){const footer=document.querySelector('footer');if(footer&&!footer.querySelector('a[href*="privacy.html"]')){const a=document.createElement('a');a.href=notice;a.textContent=language()[5];a.style.cssText='font-size:.8em;margin-inline:8px;';footer.appendChild(a);}}
    window.addEventListener('storage',e=>{if(e.key!==key)return;choice=e.newValue||'';if(choice==='no'){decline();}else if(choice==='yes'){if(started&&window['ga-disable-'+id]){location.reload();return;}start();}show(choice!=='yes'&&choice!=='no');});
    if(typeof MutationObserver!=='undefined')new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.sunlightAnalytics={open:()=>show(true)};
    start();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();