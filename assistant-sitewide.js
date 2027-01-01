/* Light of the Sun — opt-in site assistant; loaded only by explicit user action. */
(() => {
  'use strict';
  if (window.SLSiteAssistant) return;
  const CORE = 'https://oleksandryurevych.github.io/light-of-the-sun/project-assistant-core.js?v=20270101-v5-catalogue197-complete-nav3-localeunion';
  const BEE='https://oleksandryurevych.github.io/sunlight-points/assistant-bee.svg?v=1';
  const LOCALES='https://oleksandryurevych.github.io/sunlight-points/assistant-sitewide-locales.js?v=20270101-autosave-listening-minimize1-localeunion';
  const ACCOUNT_KEY='sl_site_assistant_preferences_v2';
  const LANG = {uk:'uk-UA', en:'en-US', ru:'ru-RU'};
  const strings = {
    en:{save:'Save settings',saved:'Settings saved on this device.',saveFailed:'Settings could not be saved. Browser storage may be unavailable.',saveHint:'Saving preferences never turns on your microphone. Press Start listening yourself.',title:'Sun Assistant',close:'Minimize',lang:'Assistant language',privacy:'Voice is optional. Your browser may send speech to its speech-recognition provider. Light of the Sun does not save microphone recordings or your questions. Listening stops when this panel closes or the page is hidden.',query:'Your question about the project',hint:'Try: animal shelters in Zambia, or open Lifehack.',ask:'Ask',start:'Start listening',stop:'Stop listening',ready:'Microphone off. Ask by typing or choose Start listening.',listening:'Listening — microphone active',starting:'Starting microphone…',stopped:'Microphone off.',hidden:'Microphone stopped because the page was hidden. Start again to listen.',hands:'Continue listening while this panel is open',speak:'Read answers aloud',voice:'Voice (available device voices)',automatic:'Automatic matching voice',sample:'Preview voice',sampleText:'Hello! I am the Sun Assistant. How can I help?',rate:'Speaking speed',unsupported:'Speech recognition is unavailable in this browser. You can still type a question.',loading:'Searching the project…',error:'The assistant could not load an answer. Please try again.',empty:'Please enter a question.',sources:'Sources and project links',speakLinks:'Links are available in the answer.',voiceError:'Microphone unavailable or permission denied. Type instead or try again.',waiting:'Processing question — microphone paused.',answer:'Assistant answer',enable:'Allow listening on this page',speechUnavailable:'Voice playback unavailable. All answers appear as text.'},
    uk:{save:'Зберегти налаштування',saved:'Налаштування збережено на цьому пристрої.',saveFailed:'Не вдалося зберегти налаштування. Сховище браузера може бути недоступне.',saveHint:'Збереження налаштувань не вмикає мікрофон. Щоб слухати, натисніть «Увімкнути мікрофон».',title:'Sun Асистент',close:'Згорнути',lang:'Мова асистента',privacy:'Голосове керування необов’язкове. Браузер може передавати мовлення своєму сервісу розпізнавання. Light of the Sun не зберігає записи мікрофона чи запитання. Прослуховування припиняється після закриття панелі або приховування сторінки.',query:'Ваше запитання про проєкт',hint:'Наприклад: притулки для тварин у Замбії, або відкрий Lifehack.',ask:'Запитати',start:'Увімкнути мікрофон',stop:'Вимкнути мікрофон',ready:'Мікрофон вимкнено. Напишіть запитання або увімкніть мікрофон.',listening:'Слухаю — мікрофон увімкнено',starting:'Увімкнення мікрофона…',stopped:'Мікрофон вимкнено.',hidden:'Мікрофон вимкнено, бо сторінку приховано. Увімкніть його знову, якщо потрібно.',hands:'Продовжувати слухати, поки панель відкрита',speak:'Озвучувати відповіді',voice:'Голос (доступні голоси пристрою)',automatic:'Автоматичний голос відповідної мови',sample:'Прослухати голос',sampleText:'Вітаю! Я Sun Асистент. Чим допомогти?',rate:'Швидкість мовлення',unsupported:'Розпізнавання мовлення недоступне в цьому браузері. Ви можете написати запитання.',loading:'Шукаю в матеріалах проєкту…',error:'Не вдалося завантажити відповідь. Спробуйте ще раз.',empty:'Введіть запитання.',sources:'Джерела й посилання проєкту',speakLinks:'Посилання доступні у відповіді.',voiceError:'Мікрофон недоступний або дозвіл не надано. Напишіть запитання чи спробуйте знову.',waiting:'Опрацьовую запитання — мікрофон призупинено.',answer:'Відповідь асистента',enable:'Дозволити прослуховування на цій сторінці',speechUnavailable:'Озвучення недоступне. Відповіді відображаються текстом.'},
    ru:{save:'Сохранить настройки',saved:'Настройки сохранены на этом устройстве.',saveFailed:'Не удалось сохранить настройки. Хранилище браузера может быть недоступно.',saveHint:'Сохранение настроек не включает микрофон. Чтобы слушать, нажмите «Включить микрофон».',title:'Sun Ассистент',close:'Свернуть',lang:'Язык ассистента',privacy:'Голосовое управление необязательно. Браузер может передавать речь своему сервису распознавания. Light of the Sun не хранит записи микрофона или вопросы. Прослушивание прекращается при закрытии панели или скрытии страницы.',query:'Ваш вопрос о проекте',hint:'Например: приюты для животных в Замбии, или открой Lifehack.',ask:'Спросить',start:'Включить микрофон',stop:'Выключить микрофон',ready:'Микрофон выключен. Напишите вопрос или включите микрофон.',listening:'Слушаю — микрофон включён',starting:'Включение микрофона…',stopped:'Микрофон выключен.',hidden:'Микрофон отключён, поскольку страница скрыта. Включите снова при необходимости.',hands:'Продолжать слушать, пока панель открыта',speak:'Озвучивать ответы',voice:'Голос (доступные голоса устройства)',automatic:'Автоматический голос подходящего языка',sample:'Прослушать голос',sampleText:'Привет! Я Sun Ассистент. Чем помочь?',rate:'Скорость речи',unsupported:'Распознавание речи недоступно в этом браузере. Вы можете написать вопрос.',loading:'Ищу в материалах проекта…',error:'Не удалось загрузить ответ. Попробуйте ещё раз.',empty:'Введите вопрос.',sources:'Источники и ссылки проекта',speakLinks:'Ссылки доступны в ответе.',voiceError:'Микрофон недоступен или нет разрешения. Напишите вопрос либо повторите попытку.',waiting:'Обрабатываю вопрос — микрофон приостановлен.',answer:'Ответ ассистента',enable:'Разрешить прослушивание на этой странице',speechUnavailable:'Озвучивание недоступно. Ответы отображаются текстом.'}
  };
  const extra={en:{accountSaved:'Settings saved to your account and this device.',syncFailed:'Saved on this device; account sync unavailable. Try again.',saving:'Saving settings…',accountLogin:'Sign in to your Light of the Sun account to sync settings across devices.',opening:'Opening section…'},uk:{accountSaved:'Налаштування збережено в акаунті та на пристрої.',syncFailed:'Збережено на пристрої; синхронізація акаунта недоступна. Спробуйте ще раз.',saving:'Зберігаю налаштування…',accountLogin:'Увійдіть в акаунт Світла Сонця для синхронізації налаштувань між пристроями.',opening:'Відкриваю рубрику…'},ru:{accountSaved:'Настройки сохранены в аккаунте и на устройстве.',syncFailed:'Сохранено на устройстве; синхронизация аккаунта недоступна. Попробуйте снова.',saving:'Сохраняю настройки…',accountLogin:'Войдите в аккаунт Света Солнца для синхронизации настроек между устройствами.',opening:'Открываю раздел…'}};
  for(const [k,v] of Object.entries(extra))Object.assign(strings[k],v);
  for(const [k,v] of Object.entries({"en":{"privacy":"Voice is optional. Your browser may send speech to its speech-recognition provider. Light of the Sun does not save microphone recordings or your questions. Listening continues after the panel closes only with separate consent. It always stops when the page is hidden or closed.","saveHint":"Saving preferences never turns on your microphone. Press Start listening yourself on each device. Changes are also saved when the panel closes.","closed":"Continue listening after closing the panel (this page only)"},"uk":{"privacy":"Голосове керування необов’язкове. Браузер може передавати мовлення своєму сервісу розпізнавання. Light of the Sun не зберігає записи мікрофона чи запитання. Після закриття панелі слухання продовжується лише за окремою згодою. Завжди припиняється, коли сторінка прихована або закрита.","saveHint":"Збереження налаштувань не вмикає мікрофон. Натисніть «Увімкнути мікрофон» самостійно на кожному пристрої. Зміни також зберігаються при закритті панелі.","closed":"Продовжувати слухати після закриття панелі (лише на цій сторінці)"},"ru":{"privacy":"Голосовое управление необязательно. Браузер может передавать речь своему сервису распознавания. Light of the Sun не хранит записи микрофона или вопросы. После закрытия панели прослушивание продолжается только с отдельного согласия. Оно всегда прекращается при скрытии или закрытии страницы.","saveHint":"Сохранение настроек не включает микрофон. Нажмите «Включить микрофон» самостоятельно на каждом устройстве. Изменения также сохраняются при закрытии панели.","closed":"Продолжать слушать после закрытия панели (только на этой странице)"}}))Object.assign(strings[k],v);
  const languageNames={uk:'Українська',en:'English',ru:'Русский'};let localePromise=null;
  function loadLocales(){if(localePromise)return localePromise;localePromise=new Promise(resolve=>{const finish=()=>{const p=window.SLSiteAssistantLocales;if(p&&p.strings&&p.localeCodes&&p.names){Object.assign(strings,p.strings);Object.assign(LANG,p.localeCodes);Object.assign(languageNames,p.names);}resolve();};if(window.SLSiteAssistantLocales){finish();return}const script=document.createElement('script');script.src=LOCALES;script.async=true;script.onload=finish;script.onerror=finish;document.head.append(script)});return localePromise;}
  const pref='sl-site-assistant-preferences-v1';
  function prefKey(id){return typeof id==='string'&&/^[0-9a-f-]{36}$/i.test(id)?pref+':'+id:pref}
  function sanitize(value){const a=value&&typeof value==='object'&&!Array.isArray(value)?value:{};const out={};if(strings[normalize(a.lang)])out.lang=normalize(a.lang);if(typeof a.voice==='string')out.voice=a.voice.slice(0,256);if(Number.isFinite(Number(a.rate)))out.rate=Math.max(.75,Math.min(1.25,Number(a.rate)));for(const k of ['allow','hands','closed','speak'])if(typeof a[k]==='boolean')out[k]=a[k];if(out.closed&&!out.hands)out.closed=false;return out;}
  function readPrefs(id=null){try{return JSON.parse(localStorage.getItem(prefKey(id))||'{}')||{}}catch(_){return {}}}
  let saved=readPrefs();
  const normalize=v=>{const x=String(v||'').toLowerCase().split('-')[0];return ({ua:'uk',fil:'tl',nb:'no',iw:'he'})[x]||x;};
  const initial=()=>[saved.lang,window.SLGlobalLanguage?.get?.(),document.documentElement.lang,navigator.language,'en'].map(normalize).find(l=>strings[l])||'en';
  let lang=initial(), text=strings[lang], voiceURI=typeof saved.voice==='string'?saved.voice:'', speed=Math.max(.75,Math.min(1.25,Number(saved.rate)||1));
  let activeAccount=null, accountClient=null, accountGeneration=0, editVersion=0, saving=false, prefsDirty=false, saveTicket=0, saveChain=Promise.resolve();
  const SUPA_URL='https://dodueoapkduhgwtuanrq.supabase.co', SUPA_KEY='sb_publishable_lzA5o1eHgEETOHnxuTFAsw_zymDAsip';
  function payload(explicit=false){const next={lang,voice:voiceURI,rate:speed};for(const k of ['allow','hands','closed','speak'])if(typeof saved[k]==='boolean')next[k]=saved[k];if(explicit&&ui){next.allow=!!ui.allow.checked;next.hands=!!ui.hands.checked;next.closed=!!ui.closed.checked&&next.hands;next.speak=!!ui.speak.checked;}return sanitize(next);}
  function writeLocal(value,id=activeAccount){saved=sanitize(value);try{localStorage.setItem(prefKey(id),JSON.stringify(saved));return true}catch(_){return false}}
  function store(explicit=false){return writeLocal(payload(explicit))}
  let sdkPromise=null;
  async function clientForSettings(){if(window.slCourseAccountClient?.auth?.getUser)return window.slCourseAccountClient;if(accountClient)return accountClient;if(!window.supabase?.createClient){if(!sdkPromise)sdkPromise=new Promise(resolve=>{const script=document.createElement('script');script.async=true;script.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';script.onload=()=>resolve();script.onerror=()=>resolve();document.head.append(script);});await sdkPromise;}if(window.slCourseAccountClient?.auth?.getUser)return window.slCourseAccountClient;if(!accountClient&&window.supabase?.createClient)accountClient=window.supabase.createClient(SUPA_URL,SUPA_KEY,{auth:{persistSession:true,autoRefreshToken:false,detectSessionInUrl:false,flowType:'pkce'}});return accountClient;}
  async function verifiedAccount(){const client=await clientForSettings();if(!client)return {client:null,user:null};const session=await client.auth.getSession();if(session?.error)throw session.error;if(!session?.data?.session?.user||session.data.session.user.is_anonymous)return {client,user:null};const result=await client.auth.getUser();if(result.error)throw result.error;const user=result.data?.user;if(!user||user.is_anonymous||user.id!==session.data.session.user.id)throw new Error('Account changed');return {client,user};}
  function applyPrefs(value){const next=sanitize(value);if(next.lang)lang=next.lang;voiceURI=typeof next.voice==='string'?next.voice:'';speed=next.rate||1;saved=next;ui.langSelect.value=lang;ui.rate.value=String(speed);ui.allow.checked=!!Recognition&&next.allow===true;ui.hands.checked=!!Recognition&&next.hands===true;ui.closed.checked=!!Recognition&&next.hands===true&&next.closed===true;ui.speak.checked=!!synthesis&&next.speak===true;text=strings[lang];labels();}
  async function restoreAccount(){const generation=++accountGeneration,version=editVersion;try{await saveChain;if(!isOpen||generation!==accountGeneration||version!==editVersion)return;const {user}=await verifiedAccount();if(!isOpen||generation!==accountGeneration||version!==editVersion||busy||recognition||voiceSession)return;if(!user){activeAccount=null;return;}activeAccount=user.id;const data=user.user_metadata?.[ACCOUNT_KEY];if(data&&typeof data==='object'){const next=sanitize(data);applyPrefs(next);writeLocal(next,user.id);}else{const next=sanitize(readPrefs(user.id));if(Object.keys(next).length)applyPrefs(next);}}catch(_){/* locally saved preferences still work; no automatic microphone action */}}
  // Capture the visible controls before closePanel clears them. Queue saves so a
  // quick edit + close during an earlier network request cannot lose the latest preferences.
  function saveSettings(){
    const next=payload(true),initialAccount=activeAccount,ticket=++saveTicket;
    ++editVersion;prefsDirty=false;saving=true;
    writeLocal(next,initialAccount);
    ui.save.disabled=ui.saveBottom.disabled=true;ui.saveStatus.textContent=ui.saveBottomStatus.textContent=text.saving||extra.en.saving;
    saveChain=saveChain.catch(()=>{}).then(async()=>{
      let resultKey='saved';
      try{
        const {client,user}=await verifiedAccount();
        if(user&&client){
          if(initialAccount&&initialAccount!==user.id)throw new Error('Account changed');
          const second=await client.auth.getSession();
          if(second?.data?.session?.user?.id!==user.id)throw new Error('Account changed');
          const result=await client.auth.updateUser({data:{[ACCOUNT_KEY]:next}});
          if(result.error||result.data?.user?.id!==user.id)throw result.error||new Error('Account verification failed');
          activeAccount=user.id;writeLocal(next,user.id);resultKey='accountSaved';
        }else{
          if(initialAccount)throw new Error('Account signed out');
          activeAccount=null;resultKey=writeLocal(next,null)?'saved':'saveFailed';
        }
      }catch(_){resultKey=writeLocal(next,initialAccount)?'syncFailed':'saveFailed';}
      finally{
        if(ticket===saveTicket){saving=false;ui.save.disabled=ui.saveBottom.disabled=false;ui.saveStatus.textContent=ui.saveBottomStatus.textContent=(text[resultKey]||extra.en[resultKey]||strings.en.saveFailed)+(resultKey==='saved'?' '+(text.accountLogin||extra.en.accountLogin):'');}
      }
    });
    return saveChain;
  }
  let root, panel, ui, previousFocus, corePromise, serial=0, request=0, voiceSession=false, recognition=null, speechBusy=false, busy=false, isOpen=false, listeningClosed=false;
  // A short, one-use permission-preserving handoff for a route that the user
  // actually requested by voice in this same visible tab. No audio or query is stored.
  const HANDOFF_KEY='sl-site-assistant-nav-handoff-v1', HANDOFF_TTL=20000;
  let handoffLeaving=false,handoffEpoch=0,handoffResumePromise=null,handoffSavedKey='',handoffManualPrefs=null;
  function clearHandoff(){
    handoffLeaving=false;handoffEpoch++;handoffManualPrefs=null;
    try{sessionStorage.removeItem(HANDOFF_KEY);}catch(_){}
  }
  function consentSaved(key){
    if(typeof key!=='string'||(key!==pref&&!new RegExp('^'+pref+':[0-9a-f-]{36}$','i').test(key)))return false;
    try{const savedValue=JSON.parse(localStorage.getItem(key)||'null');return savedValue?.allow===true&&savedValue?.hands===true&&savedValue?.closed===true;}catch(_){return false;}
  }
  function handoffTargetAllowed(url){
    return url.origin===location.origin&&location.origin==='https://oleksandryurevych.github.io'&&!/\/light-of-the-sun\/smart-home(?:\.html)?\/?$|\/sunlight-points\/chat(?:\.html)?\/?$/i.test(url.pathname)&&!url.hash;
  }
  function prepareHandoff(url,core,fromVoice){
    if(!fromVoice||!voiceSession||!Recognition||!canUsePanel()||document.visibilityState!=='visible'||!ui.allow.checked||!ui.hands.checked||!ui.closed.checked||!handoffTargetAllowed(url))return null;
    let known=false;try{known=core.menu(lang).some(r=>r.navigationAction!=='account-settings'&&new URL(r.url).href===url.href);}catch(_){}
    if(!known)return null;
    const key=[prefKey(activeAccount),handoffSavedKey].find(consentSaved);if(!key)return null;
    const now=Date.now();
    return {version:1,origin:location.origin,path:url.pathname,search:url.search,source:location.pathname,expires:now+HANDOFF_TTL,consentKey:key,prefs:payload(true)};
  }
  function takeHandoff(){
    let x;try{x=JSON.parse(sessionStorage.getItem(HANDOFF_KEY)||'null');sessionStorage.removeItem(HANDOFF_KEY);}catch(_){return null;}
    const now=Date.now();if(!x||x.version!==1||x.origin!==location.origin||x.path!==location.pathname||x.search!==location.search||!Number.isFinite(x.expires)||x.expires<now||x.expires>now+HANDOFF_TTL||document.visibilityState!=='visible'||!consentSaved(x.consentKey)||!x.prefs||x.prefs.allow!==true||x.prefs.hands!==true||x.prefs.closed!==true||!handoffTargetAllowed(new URL(location.href)))return null;
    return x;
  }
  function isSameTabNavigation(x){
    try{const r=new URL(document.referrer);return performance.getEntriesByType('navigation')[0]?.type==='navigate'&&r.origin===location.origin&&r.pathname===x.source;}catch(_){return false;}
  }
  function manualResumeStatus(){status(Recognition?(text.stopped||'')+' · '+text.start:'unsupported');update();}
  function resumeHandoff(){
    if(handoffResumePromise)return handoffResumePromise;
    const x=takeHandoff();if(!x)return Promise.resolve(false);
    const ticket=++handoffEpoch;
    handoffResumePromise=(async()=>{
      await loadLocales();
      if(ticket!==handoffEpoch||document.visibilityState!=='visible'||Date.now()>x.expires||!consentSaved(x.consentKey))return false;
      if(!ui)mount();
      // Keep the assistant minimized on navigation. Never focus or expand its panel automatically.
      if(!isOpen){listeningClosed=false;panel.hidden=true;prefsDirty=false;++accountGeneration;applyPrefs(x.prefs);}
      handoffSavedKey=x.consentKey;handoffManualPrefs=isOpen?null:x.prefs;
      manualResumeStatus();
      if(!Recognition||!isSameTabNavigation(x)||!navigator.permissions?.query)return true;
      let permission;try{permission=await navigator.permissions.query({name:'microphone'});}catch(_){return true;}
      if(permission?.state!=='granted'||ticket!==handoffEpoch||Date.now()>x.expires||document.visibilityState!=='visible'||!consentSaved(x.consentKey)||!ui.allow.checked||!ui.hands.checked||!ui.closed.checked||busy||speechBusy||voiceSession||recognition)return true;
      // Show the compact stop strip before starting. The full panel opens only on a user click.
      // Browsers rejecting continuation leave the bee launcher available for a manual Start.
      // The globe has its own voice search. Auto-resume only when its new coordination hook is ready and idle.
      if(/^\/sunlight\/?$/i.test(location.pathname)&&(!window.SLGlobeSpeechState||window.SLGlobeSpeechState.isActive()))return true;
      listeningClosed=!isOpen;voiceSession=true;claimSpeech();beginRecognition(false);update();
      if(!voiceSession&&!recognition)manualResumeStatus();else handoffManualPrefs=null;
      return true;
    })().catch(()=>false).finally(()=>{handoffResumePromise=null;});
    return handoffResumePromise;
  }
  function canUsePanel(){return isOpen||listeningClosed;}
  function claimSpeech(){try{window.dispatchEvent(new CustomEvent('sl-project-speech-claim',{detail:{owner:'site-assistant'}}));}catch(_){}}
  function yieldSpeech(e){if(e?.detail?.owner==='globe'&&(voiceSession||recognition||busy||speechBusy))stopAll();}
  let recognitionRetry=null, shortEnds=0;
  function clearRecognitionRetry(){if(recognitionRetry!==null){clearTimeout(recognitionRetry);recognitionRetry=null;}}
  function canContinueRecognition(){return voiceSession&&canUsePanel()&&document.visibilityState==='visible'&&ui.allow.checked&&ui.hands.checked&&(isOpen||ui.closed.checked);}
  function continueAfterSilence(startedAt){
    if(!canContinueRecognition()){stopMic();return;}
    // Normal idle expiry is not a permission failure. Halt on repeated rapid provider exits.
    shortEnds=Date.now()-startedAt<3000?shortEnds+1:0;
    if(shortEnds>2){stopMic('voiceError');return;}
    clearRecognitionRetry();status('starting');update();
    recognitionRetry=setTimeout(()=>{recognitionRetry=null;if(canContinueRecognition())resume();else stopMic();},700+shortEnds*500);
  }
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  const synthesis=window.speechSynthesis;
  function el(tag,opts={},parent){
    const node=document.createElement(tag);
    Object.entries(opts).forEach(([k,v])=>{if(k==='text')node.textContent=v;else if(k==='class')node.className=v;else if(k==='checked')node.checked=!!v;else node.setAttribute(k,String(v));});
    if(parent)parent.append(node);
    return node;
  }
  function localLabel(name,control,parent){
    const label=el('label',{},parent); label.append(control,el('span',{text:text[name]})); return label;
  }
  function status(key){if(ui)ui.micStatus.textContent=text[key]||key;}
  // The bee's glow is only a visual session indicator. No spoken text leaves this panel.
  let panelAuraTimer=null;
  function emitBeeAura(pulse=''){
    const active=!!(ui&&Recognition&&ui.allow.checked&&(voiceSession||recognition)&&canUsePanel()&&document.visibilityState==='visible');
    const avatar=ui?.avatar;
    if(avatar){
      const clearPulse=()=>{if(panelAuraTimer!==null){clearTimeout(panelAuraTimer);panelAuraTimer=null;}avatar.removeAttribute('data-sl-bee-pulse');};
      if(!active){clearPulse();avatar.removeAttribute('data-sl-bee-active');}
      else{
        avatar.setAttribute('data-sl-bee-active','true');
        if(pulse==='heard'||pulse==='greeting'){clearPulse();void avatar.offsetWidth;avatar.setAttribute('data-sl-bee-pulse',pulse);panelAuraTimer=setTimeout(clearPulse,pulse==='greeting'?1150:650);}
      }
    }
    try{window.dispatchEvent(new CustomEvent('sl-site-assistant-aura',{detail:{active,pulse:active?pulse:''}}));}catch(_){}
  }
  function greetingPulse(query){
    const phrase=String(query||'').normalize('NFKC').toLocaleLowerCase().replace(/[\p{P}\p{S}\s]+/gu,' ').trim();
    return /^(?:привіт|вітаю|доброго ранку|добрий день|добрий вечір|привет|здравствуй(?:те)?|доброе утро|добрый день|добрый вечер|hi|hello|hey|good morning|good afternoon|good evening)(?:\s+(?:сан|сун|сонце|солнце|sun|sun assistant|сан асистент|сан ассистент))?$/iu.test(phrase)?'greeting':'heard';
  }
  function update(){
    if(!ui)return;
    ui.start.disabled=!isOpen||!Recognition||!ui.allow.checked||voiceSession||busy||speechBusy||document.visibilityState==='hidden';
    ui.stop.disabled=!voiceSession&&!recognition;
    const micActive=!!(voiceSession||recognition), micBlocked=!isOpen||!Recognition||!ui.allow.checked||document.visibilityState==='hidden';
    ui.micToggle.checked=micActive;
    ui.micToggle.disabled=micBlocked||(!micActive&&(busy||speechBusy));
    ui.allow.disabled=!Recognition||!!recognition;
    ui.ask.disabled=busy;
    ui.sample.disabled=!synthesis||busy;
    if(ui.stop.disabled)ui.stop.setAttribute('aria-disabled','true');else ui.stop.removeAttribute('aria-disabled');
    ui.start.setAttribute('aria-pressed',String(!!recognition));
    // Visible red indicator whenever start is pending or browser speech is active.
    ui.indicator.classList.toggle('active',!!recognition);
    ui.closedBar.hidden=isOpen||!listeningClosed;
    ui.closedDot.classList.toggle('active',!!recognition);
    ui.closedStatus.textContent=ui.micStatus.textContent;
    ui.closed.disabled=!Recognition||!ui.allow.checked;
    if(!Recognition)ui.start.title=text.unsupported;
    emitBeeAura();
  }
  function stopSpeech(){
    speechBusy=false;
    if(synthesis)try{synthesis.cancel();}catch(_){}
  }
  function stopMic(reason='stopped',preserveHandoff=false){
    if(!preserveHandoff)clearHandoff();
    clearRecognitionRetry();shortEnds=0;voiceSession=false;listeningClosed=false;serial++;
    const r=recognition;recognition=null;
    if(r){r.onend=null;r.onresult=null;r.onerror=null;r.onstart=null;try{r.abort();}catch(_){}}
    status(reason); update();
  }
  function stopAll(reason='stopped',preserveHandoff=false){
    ++request;busy=false;stopMic(reason,preserveHandoff);stopSpeech();
    if(ui)ui.form.removeAttribute('aria-busy');update();
  }
  function voices(){
    if(!ui||!synthesis)return [];
    let arr=[];try{arr=synthesis.getVoices().filter(v=>normalize(v.lang)===lang);}catch(_){}
    return arr.sort((a,b)=>Number(!!b.localService)-Number(!!a.localService)||Number(/natural|neural|enhanced/i.test(b.name))-Number(/natural|neural|enhanced/i.test(a.name))||Number(!!b.default)-Number(!!a.default));
  }
  function preferredAutomaticVoice(arr){
    const native=arr.filter(v=>normalize(v.lang)===lang);
    if(lang==='ru')return native.find(v=>/^google\s+(?:русский|russian)$/iu.test(String(v.name||'').trim()))||null;
    if(lang==='uk')return native.find(v=>/natural|neural|enhanced|природн|нейрон|покращен/iu.test(String(v.name||'')))||native.find(v=>/^google\s+(?:українська(?: мова)?|ukrainian|украинский)$/iu.test(String(v.name||'').trim()))||null;
    return null;
  }
  function selectedVoice(arr,explicitVoiceURI){
    if(explicitVoiceURI){
      const explicit=arr.find(v=>v.voiceURI===explicitVoiceURI);
      if(explicit)return explicit;
      return arr[0]||null;
    }
    return preferredAutomaticVoice(arr)||arr[0]||null;
  }
  function refreshVoices(){
    if(!ui)return;
    const available=voices(), automatic=(!voiceURI||available.some(v=>v.voiceURI===voiceURI))?preferredAutomaticVoice(available):null;
    ui.voice.replaceChildren(el('option',{value:'',text:text.automatic+(automatic?' · '+automatic.name:'')}));
    for(const v of available){
      const item=el('option',{value:v.voiceURI,text:v.name+' · '+v.lang});ui.voice.append(item);
    }
    ui.voice.value=Array.from(ui.voice.options).some(v=>v.value===voiceURI)?voiceURI:'';
  }
  function speak(value,callback=()=>{}){
    if(!synthesis||!window.SpeechSynthesisUtterance){callback();return;}
    stopSpeech();
    const u=new SpeechSynthesisUtterance(String(value||'').slice(0,1800));
    u.lang=LANG[lang];u.rate=speed;
    const arr=voices(),choice=selectedVoice(arr,voiceURI);if(choice)u.voice=choice;
    speechBusy=true;update();
    let done=false;const finish=()=>{if(done)return;done=true;speechBusy=false;update();callback();};
    u.onend=finish;u.onerror=finish;
    try{synthesis.speak(u);}catch(_){finish();}
  }
  function loadCore(){
    if(window.SLProjectAssistant?.answer)return Promise.resolve(window.SLProjectAssistant);
    if(!corePromise)corePromise=new Promise((resolve,reject)=>{
      const s=el('script',{src:CORE,async:'true'});
      s.onload=()=>window.SLProjectAssistant?.answer?resolve(window.SLProjectAssistant):reject(new Error('Assistant missing'));
      s.onerror=()=>reject(new Error('Assistant unavailable'));
      (document.head||document.documentElement).append(s);
    }).catch(e=>{corePromise=null;throw e;});
    return corePromise;
  }
  function safeLink(value){
    try{if(typeof value!=='string'||!value.trim())return null;const u=new URL(value,location.origin);return u.protocol==='https:'&&!u.username&&!u.password?u.href:null;}catch(_){return null;}
  }
  function render(answer){
    ui.result.replaceChildren();
    el('h3',{text:String(answer?.title||text.answer).slice(0,180)},ui.result);
    el('p',{text:String(answer?.text||'').slice(0,4000)},ui.result);
    const links=Array.isArray(answer?.links)?answer.links.slice(0,12):[];
    const ul=el('ul');let count=0;
    for(const link of links){const href=safeLink(link?.url);if(!href)continue;const li=el('li',{},ul);el('a',{href,rel:'noopener noreferrer',target:'_blank',text:String(link.label||href).slice(0,240)},li);count++;}
    if(count){el('h4',{text:text.sources},ui.result);ui.result.append(ul);}
    return String(answer?.text||answer?.title||'')+(count?' '+text.speakLinks:'');
  }
  function resume(){
    if(!canContinueRecognition()||busy||speechBusy||recognition||recognitionRetry!==null)return;
    beginRecognition(false);
  }
  function explicitNavigation(answer,core,fromVoice){
    if(answer?.kind!=='route'||answer.navigate!==true)return false;
    if(answer.navigationAction==='account-settings'||answer.action==='accountSettings'){stopMic();stopSpeech();const target=[...document.querySelectorAll('button[data-lp-status]')].find(b=>!b.disabled&&b.getClientRects().length>0);if(target){closePanel();target.click();return true}ui.result.append(el('p',{text:text.accountLogin||extra.en.accountLogin}));return true}
    const url=safeLink(answer.links?.[0]?.url);if(!url)return false;const parsed=new URL(url);if(parsed.origin!=='https://oleksandryurevych.github.io')return false;
    const handoff=prepareHandoff(parsed,core,fromVoice);
    stopMic();stopSpeech();status(text.opening||extra.en.opening);
    if(handoff)try{sessionStorage.setItem(HANDOFF_KEY,JSON.stringify(handoff));handoffLeaving=true;}catch(_){}
    try{location.assign(parsed.href);}catch(e){clearHandoff();throw e;}
    return true;
  }
  async function ask(query,fromVoice=false){
    if(busy)return;
    query=String(query||'').trim().slice(0,400);
    if(!query){ui.result.textContent=text.empty;return;}
    // Never listen while an answer is generated or read back.
    if(recognition){
      const old=recognition;recognition=null;serial++;old.onend=null;old.onresult=null;old.onerror=null;try{old.abort();}catch(_){}
    }
    if(!fromVoice)voiceSession=false;
    busy=true;status(text.waiting);update();ui.form.setAttribute('aria-busy','true');ui.result.textContent=text.loading;
    const n=++request;let spoken='';
    try{
      const core=await loadCore();const answer=await core.answer(query,lang);
      if(n!==request||!canUsePanel())return;
      spoken=render(answer);if(answer?.locale&&core.lang?.(lang)!==core.lang?.(answer.locale))spoken='';if(explicitNavigation(answer,core,fromVoice)){spoken='';return;}
    }catch(_){if(n===request&&canUsePanel())ui.result.textContent=text.error;}
    finally{
      if(n===request){
        busy=false;ui.form.removeAttribute('aria-busy');status('stopped');update();
        if(canUsePanel()&&spoken&&ui.speak.checked&&synthesis){
          speak(spoken,()=>{if(n===request&&canUsePanel())resume();});
        }else resume();
      }
    }
  }
  function beginRecognition(gesture){
    if(!canUsePanel()||!Recognition||!ui.allow.checked||document.visibilityState==='hidden'||busy||speechBusy||recognition)return;
    if(!gesture&&!voiceSession)return;
    const id=++serial; let r;
    try{r=new Recognition();}catch(_){voiceSession=false;listeningClosed=false;status('voiceError');update();return;}
    recognition=r;r.lang=LANG[lang];r.continuous=!!ui.hands.checked;r.interimResults=false;r.maxAlternatives=1;
    let received=false,startedAt=null;
    r.onstart=()=>{if(id!==serial)return;startedAt=Date.now();status('listening');update();};
    r.onresult=e=>{
      if(id!==serial||received)return;
      const result=e.results?.[e.resultIndex||0];const q=String(result?.[0]?.transcript||'').trim().slice(0,400);
      if(!q)return;
      received=true;shortEnds=0;ui.input.value=q;emitBeeAura(greetingPulse(q));if(!ui.hands.checked)voiceSession=false;
      ask(q,true);
    };
    r.onerror=e=>{
      if(id!==serial)return;
      // Only restart after ordinary silence in a successfully started, still-consented session.
      // Permission errors, aborted capture, network faults and startup failures always stop.
      if(e?.error==='no-speech'&&startedAt!==null&&canContinueRecognition())return;
      stopMic('voiceError');
    };
    r.onend=()=>{
      if(id!==serial)return;
      recognition=null;
      if(!received&&startedAt!==null&&canContinueRecognition()){continueAfterSilence(startedAt);return;}
      if(!received){stopMic();return;}
      update();
    };
    status('starting');update();
    try{r.start();}catch(_){recognition=null;voiceSession=false;listeningClosed=false;status('voiceError');update();}
  }
  function labels(){
    text=strings[lang];if(!ui)return;
    panel.setAttribute('lang',lang);panel.setAttribute('dir',['ar','fa','he','ur'].includes(lang)?'rtl':'ltr');ui.title.textContent=text.title;ui.close.textContent=text.close;ui.close.setAttribute('aria-label',text.close);
    ui.disclosure.textContent=text.privacy;ui.langLabel.textContent=text.lang;ui.inputLabel.textContent=text.query;ui.input.placeholder=text.hint;ui.ask.textContent=text.ask;
    ui.allowText.textContent=text.enable;ui.handsText.textContent=text.hands;ui.closedText.textContent=text.closed;ui.closedOpen.textContent=text.title;ui.closedStop.textContent=text.stop;ui.speakText.textContent=text.speak;ui.start.textContent=text.start;ui.micToggleText.textContent=text.start;ui.stop.textContent=text.stop;ui.voiceLabel.textContent=text.voice;ui.sample.textContent=text.sample;ui.rateLabel.textContent=text.rate;ui.save.textContent=ui.saveBottom.textContent=text.save;ui.saveHint.textContent=text.saveHint;ui.saveStatus.textContent=ui.saveBottomStatus.textContent='';
    ui.result.setAttribute('aria-label',text.answer);refreshVoices();status(Recognition?'ready':'unsupported');update();
  }
  function mount(){
    const host=el('div',{id:'sl-site-assistant-panel'},document.body);
    host.style.cssText='position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));z-index:2147483647;width:min(420px,calc(100vw - 20px));max-height:calc(100dvh - 20px);';
    root=host.attachShadow({mode:'open'});
    const style=el('style',{},root);
    style.textContent=':host{display:block;color:#f9f6ef;font:16px/1.5 system-ui,sans-serif}*{box-sizing:border-box}section{background:#14212d;border:2px solid #e5c36f;border-radius:14px;box-shadow:0 8px 32px #000b;padding:14px;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow:auto}section[hidden]{display:none!important}h2,h3,h4{margin:4px 0 8px;line-height:1.25}h2{font-size:22px}p{margin:6px 0 9px;overflow-wrap:anywhere}.small{font-size:14px;color:#efeee7}.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center} .row>*{flex:1}.assistant-identity{display:flex;gap:6px;align-items:center;min-width:0} .assistant-avatar{width:48px;height:48px;object-fit:contain;flex:none}.assistant-avatar[data-sl-bee-active="true"]{filter:drop-shadow(0 0 7px #ffd36acc) drop-shadow(0 0 13px #e5a73588)}.assistant-avatar[data-sl-bee-active="true"][data-sl-bee-pulse="heard"]{animation:sl-panel-bee-heard .65s ease-out 1}.assistant-avatar[data-sl-bee-active="true"][data-sl-bee-pulse="greeting"]{animation:sl-panel-bee-greeting 1.15s ease-out 1}@keyframes sl-panel-bee-heard{0%{filter:drop-shadow(0 0 11px #ffdf84ee) drop-shadow(0 0 19px #e5ad48aa)}100%{filter:drop-shadow(0 0 7px #ffd36acc) drop-shadow(0 0 13px #e5a73588)}}@keyframes sl-panel-bee-greeting{0%,24%{filter:drop-shadow(0 0 15px #fff0acff) drop-shadow(0 0 28px #ffbd45dd)}100%{filter:drop-shadow(0 0 7px #ffd36acc) drop-shadow(0 0 13px #e5a73588)}}@media(prefers-reduced-motion:reduce){.assistant-avatar[data-sl-bee-active="true"][data-sl-bee-pulse]{animation:none!important;filter:drop-shadow(0 0 11px #ffdf84ee) drop-shadow(0 0 19px #e5ad48aa)}.assistant-avatar[data-sl-bee-active="true"][data-sl-bee-pulse="greeting"]{filter:drop-shadow(0 0 15px #fff0acff) drop-shadow(0 0 28px #ffbd45dd)}}.assistant-identity h2{font-size:clamp(16px,4vw,22px);margin:0;line-height:1.15;overflow-wrap:anywhere}button,a,textarea,select,input{font:inherit}button,select,textarea{border:1px solid #bcc7d2;color:#fff;background:#24384a;border-radius:8px;min-height:44px;padding:8px;max-width:100%}button{cursor:pointer}.save-settings{width:100%;margin:8px 0 0;background:#f3d68a;color:#192531;border-color:#f3d68a;font-weight:750}.save-settings:hover{background:#ffe6a1}.save-status{font-size:14px;color:#ffe6a1}.save-status:empty{display:none}button:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #ffd36a;outline-offset:3px}textarea,select{width:100%;display:block}textarea{min-height:74px;resize:vertical}label{display:block;margin:8px 0;cursor:pointer}label.check{display:flex;min-height:44px;gap:10px;align-items:center}input[type=checkbox]{width:22px;height:22px;flex:none;accent-color:#ffe08a}input[type=range]{width:100%;min-height:40px;accent-color:#ffe08a}a{color:#ffe08a;text-decoration:underline;display:inline-block;overflow-wrap:anywhere}a:visited{color:#e5d8ff}.mic-status{border:1px solid #7890a4;padding:8px;border-radius:8px;display:flex;gap:8px;align-items:center}.dot{display:inline-block;width:13px;height:13px;border:2px solid #d0d8e1;border-radius:50%;flex:none}.dot.active{background:#ff5454;border-color:#fff}#answer{margin-top:10px;border-top:1px solid #8ba2b9;padding:8px 0}ul{padding-left:22px;margin:6px 0}li{margin-bottom:8px}details{margin-top:8px}summary{cursor:pointer;min-height:44px;padding:8px 0}.closed-mic{margin:0 0 62px auto;max-width:100%;width:max-content;padding:7px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#14212d;color:#fff;border:2px solid #e5c36f;border-radius:14px;box-shadow:0 6px 15px #0008}.closed-mic[hidden]{display:none!important}.closed-mic button{min-height:44px;font-size:13px}.closed-mic .closed-status{font-size:13px;flex:1;min-width:76px;max-width:180px;overflow-wrap:anywhere}';
    panel=el('section',{role:'region','aria-labelledby':'sl-a-title',hidden:'',lang},root);
    const header=el('div',{class:'row'},panel);
    const identity=el('div',{class:'assistant-identity'},header);const avatar=el('img',{src:BEE,alt:'','aria-hidden':'true',class:'assistant-avatar'},identity);const title=el('h2',{id:'sl-a-title'},identity),close=el('button',{type:'button'},header);
    const disclosure=el('p',{class:'small'},panel);
    const langLabel=el('label',{for:'sl-a-lang'},panel), langSelect=el('select',{id:'sl-a-lang'},panel);
    for(const [v,label] of Object.entries(languageNames))if(strings[v])el('option',{value:v,text:label},langSelect);
    langSelect.value=lang;
    const saveBtn=el('button',{type:'button',id:'sl-a-save',class:'save-settings'},panel);
    const saveHint=el('p',{class:'small',id:'sl-a-save-hint'},panel);
    saveBtn.setAttribute('aria-describedby','sl-a-save-hint');
    const saveStatus=el('p',{role:'status','aria-live':'polite',class:'save-status'},panel);
    const form=el('form',{},panel),inputLabel=el('label',{for:'sl-a-query'},form),input=el('textarea',{id:'sl-a-query',maxlength:'400',autocomplete:'off'},form),askBtn=el('button',{type:'submit'},form);
    const allowLabel=el('label',{class:'check'},panel),allow=el('input',{type:'checkbox'},allowLabel),allowText=el('span',{},allowLabel);
    const handsLabel=el('label',{class:'check'},panel),hands=el('input',{type:'checkbox'},handsLabel),handsText=el('span',{},handsLabel);
    const closedLabel=el('label',{class:'check'},panel),closed=el('input',{type:'checkbox',id:'sl-a-listen-after-close'},closedLabel),closedText=el('span',{},closedLabel);
    const buttons=el('div',{class:'row'},panel),start=el('button',{type:'button'},buttons),stop=el('button',{type:'button'},buttons);
    const micToggleLabel=el('label',{class:'check',for:'sl-a-mic-toggle'},panel),micToggle=el('input',{type:'checkbox',id:'sl-a-mic-toggle'},micToggleLabel),micToggleText=el('span',{},micToggleLabel);
    const statusBox=el('div',{class:'mic-status'},panel),indicator=el('span',{class:'dot','aria-hidden':'true'},statusBox),micStatus=el('span',{role:'status','aria-live':'polite','aria-atomic':'true'},statusBox);
    const speakLabel=el('label',{class:'check'},panel),read=el('input',{type:'checkbox'},speakLabel),speakText=el('span',{},speakLabel);
    const voiceLabel=el('label',{for:'sl-a-voice'},panel),voice=el('select',{id:'sl-a-voice'},panel),rateLabel=el('label',{for:'sl-a-rate'},panel),rate=el('input',{id:'sl-a-rate',type:'range',min:'.75',max:'1.25',step:'.05',value:speed},panel),sample=el('button',{type:'button'},panel);
    const result=el('div',{id:'answer','aria-live':'polite','aria-atomic':'true',role:'region',tabindex:'0'},panel);
    const saveBottom=el('button',{type:'button',id:'sl-a-save-bottom',class:'save-settings'},panel),saveBottomStatus=el('p',{role:'status','aria-live':'polite',class:'save-status'},panel);saveBottom.setAttribute('aria-describedby','sl-a-save-hint');
    const closedBar=el('div',{class:'closed-mic',hidden:'',role:'region'},root),closedDot=el('span',{class:'dot','aria-hidden':'true'},closedBar),closedStatus=el('span',{class:'closed-status',role:'status','aria-live':'polite'},closedBar),closedOpen=el('button',{type:'button'},closedBar),closedStop=el('button',{type:'button'},closedBar);
    ui={avatar,title,close,disclosure,langLabel,langSelect,form,inputLabel,input,ask:askBtn,allow,allowText,hands,handsText,closed,closedText,closedBar,closedDot,closedStatus,closedOpen,closedStop,start,stop,micToggle,micToggleText,indicator,micStatus,speak:read,speakText,voiceLabel,voice,rateLabel,rate,sample,result,save:saveBtn,saveHint,saveStatus,saveBottom,saveBottomStatus};
    close.onclick=closePanel;closedOpen.onclick=open;closedStop.onclick=()=>stopAll();
    const markDirty=()=>{++editVersion;prefsDirty=true;saveStatus.textContent=saveBottomStatus.textContent='';};
    saveBtn.onclick=saveBottom.onclick=()=>saveSettings();
    form.onsubmit=e=>{e.preventDefault();++editVersion;stopMic();stopSpeech();ask(input.value);};
    allow.onchange=()=>{markDirty();if(!allow.checked)stopMic();update();};
    hands.onchange=()=>{markDirty();if(!hands.checked){closed.checked=false;stopAll();}update();};
    closed.onchange=()=>{markDirty();if(closed.checked)hands.checked=true;update();};
    const startListening=()=>{if(!isOpen||!Recognition||!allow.checked||document.visibilityState==='hidden'||voiceSession||recognition||busy||speechBusy){update();return;}markDirty();if(typeof saved.speak!=='boolean')read.checked=!!synthesis;shortEnds=0;voiceSession=true;claimSpeech();beginRecognition(true);update();};
    const stopListening=()=>stopAll();
    start.onclick=startListening;
    stop.onclick=stopListening;
    micToggle.onchange=()=>{if(micToggle.checked)startListening();else stopListening();};
    langSelect.onchange=()=>{markDirty();stopAll();lang=langSelect.value;text=strings[lang];voiceURI='';input.value='';result.replaceChildren();store();labels();};
    voice.onchange=()=>{markDirty();voiceURI=voice.value;store();};
    rate.oninput=()=>{markDirty();speed=Number(rate.value);store();};
    sample.onclick=()=>{stopMic();claimSpeech();speak(text.sampleText);};
    read.onchange=()=>{markDirty();if(!read.checked)stopSpeech();update();};
    if(!synthesis){read.disabled=true;voice.disabled=true;sample.disabled=true;rate.disabled=true;el('p',{class:'small',text:text.speechUnavailable},panel);}
    if(!Recognition){allow.disabled=true;hands.disabled=true;closed.disabled=true;}
    if(synthesis?.addEventListener)synthesis.addEventListener('voiceschanged',refreshVoices);
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closePanel();}});
    labels();
    window.addEventListener('sl-project-speech-claim',yieldSpeech);
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){stopAll('hidden',handoffLeaving);}update();});
    window.addEventListener('pagehide',()=>{if(isOpen&&prefsDirty)void saveSettings();stopAll('hidden',handoffLeaving);});
  }
  function closePanel(){
    if(!ui||!isOpen)return;++accountGeneration;if(prefsDirty)void saveSettings();
    const keep=!!Recognition&&ui.allow.checked&&ui.hands.checked&&ui.closed.checked&&voiceSession&&document.visibilityState!=='hidden';
    isOpen=false;listeningClosed=keep;panel.hidden=true;
    if(!keep){stopAll();ui.allow.checked=false;ui.hands.checked=false;ui.closed.checked=false;ui.input.value='';ui.result.replaceChildren();}
    update();try{if(keep)ui.closedStop.focus();else previousFocus?.focus();}catch(_){}
  }
  async function open(){
    if(isOpen){handoffManualPrefs=null;ui.input.focus();return;}if(listeningClosed&&ui){handoffManualPrefs=null;isOpen=true;listeningClosed=false;panel.hidden=false;update();ui.input.focus();return;}await loadLocales();if(isOpen){ui.input.focus();return;}if(!ui)mount();
    previousFocus=document.activeElement?.shadowRoot?.activeElement||document.activeElement;
    activeAccount=null;prefsDirty=false;const fresh=sanitize(handoffManualPrefs&&consentSaved(handoffSavedKey)?handoffManualPrefs:readPrefs());handoffManualPrefs=null;if(!fresh.lang)fresh.lang=initial();isOpen=true;panel.hidden=false;applyPrefs(fresh);ui.input.focus();void restoreAccount();
  }
  window.SLSiteAssistant={open,close:closePanel,resumeHandoff};
})();