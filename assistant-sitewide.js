/* Light of the Sun — opt-in site assistant; loaded only by explicit user action. */
(() => {
  'use strict';
  if (window.SLSiteAssistant) return;
  const CORE = 'https://oleksandryurevych.github.io/light-of-the-sun/project-assistant-core.js?v=20270101-v1';
  const LANG = {uk:'uk-UA', en:'en-US', ru:'ru-RU'};
  const strings = {
    en:{save:'Save settings',saved:'Settings saved on this device.',saveFailed:'Settings could not be saved. Browser storage may be unavailable.',saveHint:'Saving preferences never turns on your microphone. Press Start listening yourself.',title:'Sun Assistant',close:'Close assistant',lang:'Assistant language',privacy:'Voice is optional. Your browser may send speech to its speech-recognition provider. Light of the Sun does not save microphone recordings or your questions. Listening stops when this panel closes or the page is hidden.',query:'Your question about the project',hint:'Try: animal shelters in Zambia, or open Lifehack.',ask:'Ask',start:'Start listening',stop:'Stop listening',ready:'Microphone off. Ask by typing or choose Start listening.',listening:'Listening — microphone active',starting:'Starting microphone…',stopped:'Microphone off.',hidden:'Microphone stopped because the page was hidden. Start again to listen.',hands:'Continue listening while this panel is open',speak:'Read answers aloud',voice:'Voice (available device voices)',automatic:'Automatic matching voice',sample:'Preview voice',sampleText:'Hello! I am the Sun Assistant. How can I help?',rate:'Speaking speed',unsupported:'Speech recognition is unavailable in this browser. You can still type a question.',loading:'Searching the project…',error:'The assistant could not load an answer. Please try again.',empty:'Please enter a question.',sources:'Sources and project links',speakLinks:'Links are available in the answer.',voiceError:'Microphone unavailable or permission denied. Type instead or try again.',waiting:'Processing question — microphone paused.',answer:'Assistant answer',enable:'Allow listening on this page',speechUnavailable:'Voice playback unavailable. All answers appear as text.'},
    uk:{save:'Зберегти налаштування',saved:'Налаштування збережено на цьому пристрої.',saveFailed:'Не вдалося зберегти налаштування. Сховище браузера може бути недоступне.',saveHint:'Збереження налаштувань не вмикає мікрофон. Щоб слухати, натисніть «Увімкнути мікрофон».',title:'Sun Асистент',close:'Закрити асистента',lang:'Мова асистента',privacy:'Голосове керування необов’язкове. Браузер може передавати мовлення своєму сервісу розпізнавання. Light of the Sun не зберігає записи мікрофона чи запитання. Прослуховування припиняється після закриття панелі або приховування сторінки.',query:'Ваше запитання про проєкт',hint:'Наприклад: притулки для тварин у Замбії, або відкрий Lifehack.',ask:'Запитати',start:'Увімкнути мікрофон',stop:'Вимкнути мікрофон',ready:'Мікрофон вимкнено. Напишіть запитання або увімкніть мікрофон.',listening:'Слухаю — мікрофон увімкнено',starting:'Увімкнення мікрофона…',stopped:'Мікрофон вимкнено.',hidden:'Мікрофон вимкнено, бо сторінку приховано. Увімкніть його знову, якщо потрібно.',hands:'Продовжувати слухати, поки панель відкрита',speak:'Озвучувати відповіді',voice:'Голос (доступні голоси пристрою)',automatic:'Автоматичний голос відповідної мови',sample:'Прослухати голос',sampleText:'Вітаю! Я Sun Асистент. Чим допомогти?',rate:'Швидкість мовлення',unsupported:'Розпізнавання мовлення недоступне в цьому браузері. Ви можете написати запитання.',loading:'Шукаю в матеріалах проєкту…',error:'Не вдалося завантажити відповідь. Спробуйте ще раз.',empty:'Введіть запитання.',sources:'Джерела й посилання проєкту',speakLinks:'Посилання доступні у відповіді.',voiceError:'Мікрофон недоступний або дозвіл не надано. Напишіть запитання чи спробуйте знову.',waiting:'Опрацьовую запитання — мікрофон призупинено.',answer:'Відповідь асистента',enable:'Дозволити прослуховування на цій сторінці',speechUnavailable:'Озвучення недоступне. Відповіді відображаються текстом.'},
    ru:{save:'Сохранить настройки',saved:'Настройки сохранены на этом устройстве.',saveFailed:'Не удалось сохранить настройки. Хранилище браузера может быть недоступно.',saveHint:'Сохранение настроек не включает микрофон. Чтобы слушать, нажмите «Включить микрофон».',title:'Sun Ассистент',close:'Закрыть ассистента',lang:'Язык ассистента',privacy:'Голосовое управление необязательно. Браузер может передавать речь своему сервису распознавания. Light of the Sun не хранит записи микрофона или вопросы. Прослушивание прекращается при закрытии панели или скрытии страницы.',query:'Ваш вопрос о проекте',hint:'Например: приюты для животных в Замбии, или открой Lifehack.',ask:'Спросить',start:'Включить микрофон',stop:'Выключить микрофон',ready:'Микрофон выключен. Напишите вопрос или включите микрофон.',listening:'Слушаю — микрофон включён',starting:'Включение микрофона…',stopped:'Микрофон выключен.',hidden:'Микрофон отключён, поскольку страница скрыта. Включите снова при необходимости.',hands:'Продолжать слушать, пока панель открыта',speak:'Озвучивать ответы',voice:'Голос (доступные голоса устройства)',automatic:'Автоматический голос подходящего языка',sample:'Прослушать голос',sampleText:'Привет! Я Sun Ассистент. Чем помочь?',rate:'Скорость речи',unsupported:'Распознавание речи недоступно в этом браузере. Вы можете написать вопрос.',loading:'Ищу в материалах проекта…',error:'Не удалось загрузить ответ. Попробуйте ещё раз.',empty:'Введите вопрос.',sources:'Источники и ссылки проекта',speakLinks:'Ссылки доступны в ответе.',voiceError:'Микрофон недоступен или нет разрешения. Напишите вопрос либо повторите попытку.',waiting:'Обрабатываю вопрос — микрофон приостановлен.',answer:'Ответ ассистента',enable:'Разрешить прослушивание на этой странице',speechUnavailable:'Озвучивание недоступно. Ответы отображаются текстом.'}
  };
  const pref='sl-site-assistant-preferences-v1';
  function readPrefs(){try{const value=JSON.parse(localStorage.getItem(pref)||'{}');return value&&typeof value==='object'&&!Array.isArray(value)?value:{}}catch(_){return {}}}
  let saved=readPrefs();
  const normalize=v=>String(v||'').toLowerCase().split('-')[0].replace(/^ua$/,'uk');
  const initial=()=>[saved.lang,window.SLGlobalLanguage?.get?.(),document.documentElement.lang,navigator.language,'en'].map(normalize).find(l=>strings[l])||'en';
  let lang=initial(), text=strings[lang], voiceURI=typeof saved.voice==='string'?saved.voice:'', speed=Math.max(.75,Math.min(1.25,Number(saved.rate)||1));
  function store(explicit=false){const next={lang,voice:voiceURI,rate:speed};for(const k of ['allow','hands','speak'])if(typeof saved[k]==='boolean')next[k]=saved[k];if(explicit&&ui){next.allow=!!ui.allow.checked;next.hands=!!ui.hands.checked;next.speak=!!ui.speak.checked;}try{localStorage.setItem(pref,JSON.stringify(next));saved=next;return true}catch(_){return false}}
  let root, panel, ui, previousFocus, corePromise, serial=0, request=0, voiceSession=false, recognition=null, speechBusy=false, busy=false, isOpen=false;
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
  function update(){
    if(!ui)return;
    ui.start.disabled=!isOpen||!Recognition||!ui.allow.checked||voiceSession||busy||speechBusy||document.visibilityState==='hidden';
    ui.stop.disabled=!voiceSession&&!recognition;
    ui.allow.disabled=!Recognition||!!recognition;
    ui.ask.disabled=busy;
    ui.sample.disabled=!synthesis||busy;
    if(ui.stop.disabled)ui.stop.setAttribute('aria-disabled','true');else ui.stop.removeAttribute('aria-disabled');
    ui.start.setAttribute('aria-pressed',String(!!recognition));
    // Visible red indicator whenever start is pending or browser speech is active.
    ui.indicator.classList.toggle('active',!!recognition);
    if(!Recognition)ui.start.title=text.unsupported;
  }
  function stopSpeech(){
    speechBusy=false;
    if(synthesis)try{synthesis.cancel();}catch(_){}
  }
  function stopMic(reason='stopped'){
    voiceSession=false;serial++;
    const r=recognition;recognition=null;
    if(r){r.onend=null;r.onresult=null;r.onerror=null;r.onstart=null;try{r.abort();}catch(_){}}
    status(reason); update();
  }
  function stopAll(reason='stopped'){
    ++request;busy=false;stopMic(reason);stopSpeech();
    if(ui)ui.form.removeAttribute('aria-busy');update();
  }
  function voices(){
    if(!ui||!synthesis)return [];
    let arr=[];try{arr=synthesis.getVoices().filter(v=>normalize(v.lang)===lang);}catch(_){}
    return arr.sort((a,b)=>Number(!!b.localService)-Number(!!a.localService)||Number(/natural|neural|enhanced/i.test(b.name))-Number(/natural|neural|enhanced/i.test(a.name))||Number(!!b.default)-Number(!!a.default));
  }
  function refreshVoices(){
    if(!ui)return;
    ui.voice.replaceChildren(el('option',{value:'',text:text.automatic}));
    for(const v of voices()){
      const item=el('option',{value:v.voiceURI,text:v.name+' · '+v.lang});ui.voice.append(item);
    }
    ui.voice.value=Array.from(ui.voice.options).some(v=>v.value===voiceURI)?voiceURI:'';
  }
  function speak(value,callback=()=>{}){
    if(!synthesis||!window.SpeechSynthesisUtterance){callback();return;}
    stopSpeech();
    const u=new SpeechSynthesisUtterance(String(value||'').slice(0,1800));
    u.lang=LANG[lang];u.rate=speed;
    const arr=voices(),choice=arr.find(v=>v.voiceURI===ui.voice.value)||arr[0];if(choice)u.voice=choice;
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
    if(!voiceSession||!isOpen||document.visibilityState==='hidden'||!ui.hands.checked||!ui.allow.checked||busy||speechBusy||recognition)return;
    beginRecognition(false);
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
      if(n!==request||!isOpen)return;
      spoken=render(answer);
    }catch(_){if(n===request&&isOpen)ui.result.textContent=text.error;}
    finally{
      if(n===request&&isOpen){
        busy=false;ui.form.removeAttribute('aria-busy');status('stopped');update();
        if(spoken&&ui.speak.checked&&synthesis){
          speak(spoken,()=>{if(n===request&&isOpen)resume();});
        }else resume();
      }
    }
  }
  function beginRecognition(gesture){
    if(!isOpen||!Recognition||!ui.allow.checked||document.visibilityState==='hidden'||busy||speechBusy||recognition)return;
    if(!gesture&&!voiceSession)return;
    const id=++serial; let r;
    try{r=new Recognition();}catch(_){voiceSession=false;status('voiceError');update();return;}
    recognition=r;r.lang=LANG[lang];r.continuous=false;r.interimResults=false;r.maxAlternatives=1;
    let received=false;
    r.onstart=()=>{if(id!==serial)return;status('listening');update();};
    r.onresult=e=>{
      if(id!==serial||received)return;
      const result=e.results?.[e.resultIndex||0];const q=String(result?.[0]?.transcript||'').trim().slice(0,400);
      if(!q)return;
      received=true;ui.input.value=q;if(!ui.hands.checked)voiceSession=false;
      ask(q,true);
    };
    r.onerror=()=>{if(id!==serial)return;stopMic('voiceError');};
    r.onend=()=>{
      if(id!==serial)return;
      recognition=null;
      // No retry loop on silence or provider failure: require another deliberate Start gesture.
      if(!received){voiceSession=false;status('stopped');}
      update();
    };
    status('starting');update();
    try{r.start();}catch(_){recognition=null;voiceSession=false;status('voiceError');update();}
  }
  function labels(){
    text=strings[lang];if(!ui)return;
    panel.setAttribute('lang',lang);ui.title.textContent=text.title;ui.close.textContent=text.close;ui.close.setAttribute('aria-label',text.close);
    ui.disclosure.textContent=text.privacy;ui.langLabel.textContent=text.lang;ui.inputLabel.textContent=text.query;ui.input.placeholder=text.hint;ui.ask.textContent=text.ask;
    ui.allowText.textContent=text.enable;ui.handsText.textContent=text.hands;ui.speakText.textContent=text.speak;ui.start.textContent=text.start;ui.stop.textContent=text.stop;ui.voiceLabel.textContent=text.voice;ui.sample.textContent=text.sample;ui.rateLabel.textContent=text.rate;ui.save.textContent=text.save;ui.saveHint.textContent=text.saveHint;ui.saveStatus.textContent='';
    ui.result.setAttribute('aria-label',text.answer);refreshVoices();status(Recognition?'ready':'unsupported');update();
  }
  function mount(){
    const host=el('div',{id:'sl-site-assistant-panel'},document.body);
    host.style.cssText='position:fixed;right:max(10px,env(safe-area-inset-right));bottom:max(10px,env(safe-area-inset-bottom));z-index:2147483647;width:min(420px,calc(100vw - 20px));max-height:calc(100dvh - 20px);';
    root=host.attachShadow({mode:'open'});
    const style=el('style',{},root);
    style.textContent=':host{display:block;color:#f9f6ef;font:16px/1.5 system-ui,sans-serif}*{box-sizing:border-box}section{background:#14212d;border:2px solid #e5c36f;border-radius:14px;box-shadow:0 8px 32px #000b;padding:14px;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow:auto}section[hidden]{display:none!important}h2,h3,h4{margin:4px 0 8px;line-height:1.25}h2{font-size:22px}p{margin:6px 0 9px;overflow-wrap:anywhere}.small{font-size:14px;color:#efeee7}.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.row>*{flex:1}button,a,textarea,select,input{font:inherit}button,select,textarea{border:1px solid #bcc7d2;color:#fff;background:#24384a;border-radius:8px;min-height:44px;padding:8px;max-width:100%}button{cursor:pointer}.save-settings{width:100%;margin:8px 0 0;background:#f3d68a;color:#192531;border-color:#f3d68a;font-weight:750}.save-settings:hover{background:#ffe6a1}.save-status{font-size:14px;color:#ffe6a1}.save-status:empty{display:none}button:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible,textarea:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #ffd36a;outline-offset:3px}textarea,select{width:100%;display:block}textarea{min-height:74px;resize:vertical}label{display:block;margin:8px 0;cursor:pointer}label.check{display:flex;min-height:44px;gap:10px;align-items:center}input[type=checkbox]{width:22px;height:22px;flex:none;accent-color:#ffe08a}input[type=range]{width:100%;min-height:40px;accent-color:#ffe08a}a{color:#ffe08a;text-decoration:underline;display:inline-block;overflow-wrap:anywhere}a:visited{color:#e5d8ff}.mic-status{border:1px solid #7890a4;padding:8px;border-radius:8px;display:flex;gap:8px;align-items:center}.dot{display:inline-block;width:13px;height:13px;border:2px solid #d0d8e1;border-radius:50%;flex:none}.dot.active{background:#ff5454;border-color:#fff}#answer{margin-top:10px;border-top:1px solid #8ba2b9;padding:8px 0}ul{padding-left:22px;margin:6px 0}li{margin-bottom:8px}details{margin-top:8px}summary{cursor:pointer;min-height:44px;padding:8px 0}';
    panel=el('section',{role:'region','aria-labelledby':'sl-a-title',hidden:'',lang},root);
    const header=el('div',{class:'row'},panel);
    const title=el('h2',{id:'sl-a-title'},header),close=el('button',{type:'button'},header);
    const disclosure=el('p',{class:'small'},panel);
    const langLabel=el('label',{for:'sl-a-lang'},panel), langSelect=el('select',{id:'sl-a-lang'},panel);
    for(const [v,label] of [['uk','Українська'],['en','English'],['ru','Русский']])el('option',{value:v,text:label},langSelect);
    langSelect.value=lang;
    const saveBtn=el('button',{type:'button',id:'sl-a-save',class:'save-settings'},panel);
    const saveHint=el('p',{class:'small',id:'sl-a-save-hint'},panel);
    saveBtn.setAttribute('aria-describedby','sl-a-save-hint');
    const saveStatus=el('p',{role:'status','aria-live':'polite',class:'save-status'},panel);
    const form=el('form',{},panel),inputLabel=el('label',{for:'sl-a-query'},form),input=el('textarea',{id:'sl-a-query',maxlength:'400',autocomplete:'off'},form),askBtn=el('button',{type:'submit'},form);
    const allowLabel=el('label',{class:'check'},panel),allow=el('input',{type:'checkbox'},allowLabel),allowText=el('span',{},allowLabel);
    const handsLabel=el('label',{class:'check'},panel),hands=el('input',{type:'checkbox'},handsLabel),handsText=el('span',{},handsLabel);
    const buttons=el('div',{class:'row'},panel),start=el('button',{type:'button'},buttons),stop=el('button',{type:'button'},buttons);
    const statusBox=el('div',{class:'mic-status'},panel),indicator=el('span',{class:'dot','aria-hidden':'true'},statusBox),micStatus=el('span',{role:'status','aria-live':'polite','aria-atomic':'true'},statusBox);
    const speakLabel=el('label',{class:'check'},panel),read=el('input',{type:'checkbox'},speakLabel),speakText=el('span',{},speakLabel);
    const voiceLabel=el('label',{for:'sl-a-voice'},panel),voice=el('select',{id:'sl-a-voice'},panel),rateLabel=el('label',{for:'sl-a-rate'},panel),rate=el('input',{id:'sl-a-rate',type:'range',min:'.75',max:'1.25',step:'.05',value:speed},panel),sample=el('button',{type:'button'},panel);
    const result=el('div',{id:'answer','aria-live':'polite','aria-atomic':'true',role:'region',tabindex:'0'},panel);
    ui={title,close,disclosure,langLabel,langSelect,form,inputLabel,input,ask:askBtn,allow,allowText,hands,handsText,start,stop,indicator,micStatus,speak:read,speakText,voiceLabel,voice,rateLabel,rate,sample,result,save:saveBtn,saveHint,saveStatus};
    close.onclick=closePanel;
    const markDirty=()=>{saveStatus.textContent='';};
    saveBtn.onclick=()=>{saveStatus.textContent=store(true)?text.saved:text.saveFailed;};
    form.onsubmit=e=>{e.preventDefault();stopMic();stopSpeech();ask(input.value);};
    allow.onchange=()=>{markDirty();if(!allow.checked)stopMic();update();};
    hands.onchange=()=>{markDirty();if(!hands.checked)voiceSession=false;update();};
    start.onclick=()=>{if(!allow.checked)return;if(typeof saved.speak!=='boolean')read.checked=!!synthesis;voiceSession=true;beginRecognition(true);};
    stop.onclick=()=>{stopMic();stopSpeech();update();};
    langSelect.onchange=()=>{stopAll();lang=langSelect.value;text=strings[lang];voiceURI='';input.value='';result.replaceChildren();store();labels();};
    voice.onchange=()=>{markDirty();voiceURI=voice.value;store();};
    rate.oninput=()=>{markDirty();speed=Number(rate.value);store();};
    sample.onclick=()=>{stopMic();speak(text.sampleText);};
    read.onchange=()=>{markDirty();if(!read.checked)stopSpeech();update();};
    if(!synthesis){read.disabled=true;voice.disabled=true;sample.disabled=true;rate.disabled=true;el('p',{class:'small',text:text.speechUnavailable},panel);}
    if(!Recognition){allow.disabled=true;hands.disabled=true;}
    if(synthesis?.addEventListener)synthesis.addEventListener('voiceschanged',refreshVoices);
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closePanel();}});
    labels();
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){stopAll('hidden');if(ui)ui.allow.checked=false;}update();});
    window.addEventListener('pagehide',()=>stopAll('hidden'));
  }
  function closePanel(){
    if(!ui||!isOpen)return;stopAll();isOpen=false;ui.allow.checked=false;ui.hands.checked=false;ui.input.value='';ui.result.replaceChildren();panel.hidden=true;update();try{previousFocus?.focus();}catch(_){}
  }
  function open(){
    if(!ui)mount(); if(isOpen){ui.input.focus();return;}
    previousFocus=document.activeElement?.shadowRoot?.activeElement||document.activeElement;
    const fresh=readPrefs();if(strings[normalize(fresh.lang)]){saved=fresh;lang=normalize(fresh.lang);voiceURI=typeof saved.voice==='string'?saved.voice:'';speed=Math.max(.75,Math.min(1.25,Number(saved.rate)||1));}ui.langSelect.value=lang;ui.rate.value=String(speed);
    isOpen=true;panel.hidden=false;ui.allow.checked=!!Recognition&&saved.allow===true;ui.hands.checked=!!Recognition&&saved.hands===true;ui.speak.checked=!!synthesis&&saved.speak===true;labels();ui.input.focus();
  }
  window.SLSiteAssistant={open,close:closePanel};
})();