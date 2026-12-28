/* Light of the Sun: shared, non-destructive page refresh. */
(() => {
  'use strict';
  if (window.SLProjectRefresh) return;
  const d=document,w=window;
  const app=location.pathname.split('/').filter(Boolean)[0]||'';
  const key='sl.project.refresh.v1:'+location.pathname+location.search;
  const id='sl-project-refresh-button';
  const labels={en:'Refresh',uk:'Оновити',ru:'Обновить',pl:'Odśwież',ro:'Reîmprospătează',de:'Aktualisieren',fr:'Actualiser',es:'Actualizar',it:'Aggiorna',pt:'Atualizar',nl:'Vernieuwen',sv:'Uppdatera',no:'Oppdater',da:'Opdater',fi:'Päivitä',cs:'Obnovit',sk:'Obnoviť',hu:'Frissítés',bg:'Обнови',el:'Ανανέωση',tr:'Yenile',ar:'تحديث',he:'רענון',ka:'განახლება',hy:'Թարմացնել',az:'Yenilə',kk:'Жаңарту',uz:'Yangilash',zh:'刷新',ja:'更新',ko:'새로고침',hi:'रीफ़्रेश',id:'Segarkan',hr:'Osvježi',sr:'Освежи',sl:'Osveži',mk:'Освежи',sq:'Rifresko',lt:'Atnaujinti',lv:'Atsvaidzināt',et:'Värskenda',th:'รีเฟรช',vi:'Làm mới',fa:'تازه‌سازی',bn:'রিফ্রেশ',ur:'تازہ کریں',fil:'I-refresh',sw:'Onyesha upya'};
  const guardText={"en":"Refresh paused to keep this activity or unsaved input safe. Finish or save it first.","uk":"Оновлення призупинено, щоб не втратити поточне завдання або незбережені дані. Спочатку завершіть або збережіть їх.","ru":"Обновление приостановлено, чтобы не потерять текущее занятие или несохранённые данные. Сначала завершите или сохраните их.","ka":"განახლება შეჩერებულია მიმდინარე დავალებისა და შეუნახავი მონაცემების დასაცავად. ჯერ დაასრულეთ ან შეინახეთ.","ar":"تم إيقاف التحديث مؤقتًا لحماية النشاط الحالي أو البيانات غير المحفوظة. أكمله أو احفظه أولًا.","hy":"Թարմացումը դադարեցված է ընթացիկ առաջադրանքը կամ չպահված տվյալները պաշտպանելու համար։ Նախ ավարտեք կամ պահպանեք դրանք։","pl":"Odświeżanie wstrzymano, aby zachować bieżące zadanie lub niezapisane dane. Najpierw je zakończ lub zapisz.","ro":"Actualizarea a fost oprită pentru a proteja activitatea curentă sau datele nesalvate. Finalizează sau salvează mai întâi.","de":"Die Aktualisierung wurde angehalten, um die aktuelle Aufgabe oder ungespeicherte Eingaben zu schützen. Bitte zuerst abschließen oder speichern.","fr":"L’actualisation est suspendue pour protéger l’activité en cours ou les données non enregistrées. Terminez ou enregistrez d’abord.","es":"Se ha pausado la actualización para proteger la actividad actual o los datos sin guardar. Termina o guarda primero.","it":"Aggiornamento sospeso per proteggere l’attività in corso o i dati non salvati. Completa o salva prima.","pt":"A atualização foi pausada para proteger a atividade atual ou os dados não guardados. Conclua ou guarde primeiro.","nl":"Vernieuwen is gepauzeerd om je huidige activiteit of niet-opgeslagen gegevens te beschermen. Rond eerst af of sla op.","sv":"Uppdateringen har pausats för att skydda aktuell aktivitet eller osparade uppgifter. Slutför eller spara först.","no":"Oppdateringen er satt på pause for å beskytte den aktive oppgaven eller ulagrede data. Fullfør eller lagre først.","da":"Opdateringen er sat på pause for at beskytte den aktuelle opgave eller ikke-gemte data. Afslut eller gem først.","fi":"Päivitys keskeytettiin nykyisen tehtävän tai tallentamattomien tietojen suojaamiseksi. Viimeistele tai tallenna ensin.","cs":"Obnovení bylo pozastaveno kvůli ochraně aktuální úlohy nebo neuložených údajů. Nejprve ji dokončete nebo uložte.","sk":"Obnovenie bolo pozastavené, aby sa zachovala aktuálna úloha alebo neuložené údaje. Najprv ich dokončite alebo uložte.","hu":"A frissítés szünetel az aktuális feladat vagy mentetlen adatok védelmében. Előbb fejezze be vagy mentse el.","bg":"Обновяването е спряно, за да се запази текущата задача или незаписаните данни. Първо завършете или запазете.","el":"Η ανανέωση τέθηκε σε παύση για την προστασία της τρέχουσας δραστηριότητας ή μη αποθηκευμένων δεδομένων. Ολοκληρώστε ή αποθηκεύστε πρώτα.","tr":"Geçerli etkinliği veya kaydedilmemiş verileri korumak için yenileme duraklatıldı. Önce tamamlayın veya kaydedin.","he":"הרענון הושהה כדי להגן על הפעילות הנוכחית או על מידע שלא נשמר. יש לסיים או לשמור תחילה.","fa":"برای حفظ فعالیت فعلی یا داده‌های ذخیره‌نشده، تازه‌سازی متوقف شد. ابتدا آن را کامل یا ذخیره کنید.","az":"Cari tapşırığı və ya saxlanmamış məlumatları qorumaq üçün yeniləmə dayandırılıb. Əvvəlcə tamamlayın və ya saxlayın.","kk":"Ағымдағы тапсырманы немесе сақталмаған деректерді қорғау үшін жаңарту кідіртілді. Алдымен аяқтаңыз немесе сақтаңыз.","zh":"为保护当前任务或未保存的内容，刷新已暂停。请先完成或保存。","ja":"進行中の課題や未保存の入力を保護するため、更新を一時停止しました。先に完了または保存してください。","ko":"현재 학습 활동 또는 저장하지 않은 내용을 보호하기 위해 새로고침을 일시 중지했습니다. 먼저 완료하거나 저장하세요.","hi":"वर्तमान गतिविधि या बिना सहेजे गए डेटा की सुरक्षा के लिए रीफ़्रेश रोक दिया गया है। पहले पूरा करें या सहेजें।","bn":"বর্তমান কাজ বা অসংরক্ষিত তথ্য রক্ষা করতে রিফ্রেশ থামানো হয়েছে। আগে সম্পন্ন বা সংরক্ষণ করুন।","ur":"موجودہ سرگرمی یا غیر محفوظ شدہ معلومات کی حفاظت کے لیے ریفریش روک دیا گیا ہے۔ پہلے مکمل کریں یا محفوظ کریں۔","id":"Penyegaran dijeda untuk melindungi aktivitas saat ini atau data yang belum disimpan. Selesaikan atau simpan dahulu.","vi":"Đã tạm dừng làm mới để bảo vệ hoạt động hiện tại hoặc dữ liệu chưa lưu. Hãy hoàn thành hoặc lưu trước.","th":"หยุดรีเฟรชชั่วคราวเพื่อป้องกันงานปัจจุบันหรือข้อมูลที่ยังไม่ได้บันทึก โปรดทำให้เสร็จหรือบันทึกก่อน","fil":"Pansamantalang itinigil ang pag-refresh upang maprotektahan ang kasalukuyang gawain o hindi pa nai-save na datos. Tapusin o i-save muna.","sw":"Kuonyesha upya kumesitishwa ili kulinda zoezi la sasa au taarifa ambazo hazijahifadhiwa. Kamilisha au hifadhi kwanza.","sr":"Освежавање је паузирано да би се заштитила текућа активност или несачувани подаци. Прво завршите или сачувајте."};
  const lang=()=>String(w.SunlightLanguage?.get?.()||d.documentElement.lang||'en').toLowerCase().split('-')[0].replace(/^ua$/,'uk').replace(/^nb$/,'no');
  const selectors={'light-of-the-sun':location.pathname.endsWith('/education.html')?'.language-panel':location.pathname.endsWith('/list.html')?'.toolbar':location.pathname.endsWith('/courses.html')?'main > nav':' .home-project-heading','sunlight-driving':'.gem-toolbar','sunlight-languages':'.header-actions','sunlight-elegance-etiquette':'.topnav > div','charity-for-animals':'.topbar','extreme-sport':'.account-bar','sunlight-culinary':'header .culinary-back-group','sunlight-lifehack':'.lp-toolbar','sunlight':'header .sl-project-home-row','sunlight-holidays':'header','sunlight-writers':'main > nav','sun-pixel':'.account-header','sunlight-certificates':'header > div'};
  const safeNavigation={
    'sunlight-elegance-etiquette':[['#etiquette-curriculum','#academy-choices button[aria-controls="etiquette-curriculum"]'],['#sunlight-modeling-entry','#academy-choices button[aria-controls="sunlight-modeling-entry"]']],
    'sunlight-driving':[['#sd-safety-article','#sd-safety-toggle'],['#sd-blog-panel','#sd-blog-toggle'],['#sd-projects-panel','#sd-projects-toggle'],['#home','#sd-education-toggle']],
    'light-of-the-sun':location.pathname.endsWith('/education.html')?[['#education-tables','#mode-tables'],['#education-teachers','#mode-teachers'],['#education-science','#mode-science']]:[],
  };
  const visible=e=>!!(e&&!e.closest('[hidden],.hidden,[inert]')&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
  const allowlistedSelector=()=> (safeNavigation[app]||[]).find(([panel,control])=>visible(d.querySelector(panel))&&d.querySelector(control))?.[1]||null;
  // Languages uses an in-memory menu, but the course/lesson entrance is explicit and its progress is stored by the application. 
  const languageTrail={direction:null,course:null,lesson:null};
  const languageCourses=new Set(['starter','foundation','A1','A2','B1','B2']);
  function languageDirection(){
    const source=d.getElementById('source'),target=d.getElementById('target');
    if(source&&target)return [source.value,target.value].join('>');
    return languageTrail.direction;
  }
  if(app==='sunlight-languages')d.addEventListener('click',e=>{
    const b=e.target.closest?.('button');if(!b||b.disabled)return;
    if(b.id==='start'){languageTrail.direction=languageDirection();languageTrail.course=null;languageTrail.lesson=null;}
    else if(b.dataset.course&&languageCourses.has(b.dataset.course)){languageTrail.course=b.dataset.course;languageTrail.lesson=null;}
    else if(b.dataset.courseLesson&&Number.isInteger(+b.dataset.courseLesson)){languageTrail.lesson=+b.dataset.courseLesson;}
  },true);
  function languageSnapshot(){
    if(app!=='sunlight-languages')return null;
    const direction=languageDirection();
    if(!direction||!/^[-a-zA-Z]{2,12}>[-a-zA-Z]{2,12}$/.test(direction))return null;
    if(visible(d.getElementById('source')))return {direction,page:'start'};
    if(d.querySelector('.course-grid'))return {direction,page:'catalog'};
    if(languageCourses.has(languageTrail.course)&&d.querySelector('[data-course-lesson]'))return {direction,page:'course',course:languageTrail.course};
    if(languageCourses.has(languageTrail.course)&&Number.isInteger(languageTrail.lesson)&&languageTrail.lesson>=0&&visible(d.getElementById('play'))&&d.querySelector('.wordrow'))return {direction,page:'reading',course:languageTrail.course,lesson:languageTrail.lesson};
    return null;
  }
  function restoreLanguage(l,done){
    if(!l||app!=='sunlight-languages'||l.page==='start'){done();return;}
    if(!['catalog','course','reading'].includes(l.page)||(l.page!=='catalog'&&!languageCourses.has(l.course))){done();return;}
    // Wait for initial language/account hydration and only enter the same language direction.
    let attempts=0;
    function enter(){
      const source=d.getElementById('source'),target=d.getElementById('target'),start=d.getElementById('start');
      if(!source||!target||!start){if(++attempts<10)setTimeout(enter,250);else done();return;}
      if([source.value,target.value].join('>')!==l.direction){if(++attempts<10)setTimeout(enter,250);else done();return;}
      start.click();
      if(l.page==='catalog'){done();return;}
      const course=d.querySelector('[data-course="'+l.course+'"]');
      if(!course||course.disabled){done();return;}
      course.click();
      if(l.page==='reading'&&Number.isInteger(l.lesson)&&l.lesson>=0&&l.lesson<20000){
        const lesson=d.querySelector('[data-course-lesson="'+l.lesson+'"]');
        if(lesson&&!lesson.disabled)lesson.click();
      }
      done();
    }
    setTimeout(enter,600);
  }
  const detailRoot=()=> app==='sunlight-elegance-etiquette'?d.querySelector('#etiquette-modules'):app==='light-of-the-sun'&&location.pathname.endsWith('/education.html')?d.querySelector('main'):null;
  const details=()=>Array.from(detailRoot()?.querySelectorAll('details')||[]).filter(e=>!e.closest('dialog'));
  // Record only UI position. Never capture passwords, forms, balances, answers, tokens or account details.
  const dirty=new Set();let animalQuizTouched=false;
  if(app==='charity-for-animals')d.addEventListener('click',e=>{if(e.target.closest?.('#animalQuiz'))animalQuizTouched=true;},true);
  d.addEventListener('input',e=>{let t=e.target;if(t instanceof Element&&t.matches('textarea,input:not([type=button]):not([type=submit]):not([type=reset]):not([type=range]):not([type=search]):not([type=hidden])'))dirty.add(t);},true);
  d.addEventListener('reset',e=>{for(const t of dirty)if(e.target.contains(t))dirty.delete(t);},true);
  function blocked(){
    if(d.querySelector('dialog[open]'))return true;
    if(app==='light-of-the-sun'){const choice=d.getElementById('choice'),status=d.getElementById('status');if(visible(choice)&&choice.value!==''&&!status?.textContent?.trim())return true;}
    if(typeof w.SLLedgerRefreshSafe==='function'&&!w.SLLedgerRefreshSafe())return true;
    if([...dirty].some(t=>t.isConnected&&visible(t)&&!['ledgerYear','reportMonth'].includes(t.id)&&(t.type==='checkbox'||t.type==='radio'?t.checked!==t.defaultChecked:t.value!==t.defaultValue&&t.value!=='')))return true;
    // These applications currently keep the exact exercise/question/game session in JS memory.
    if(app==='sunlight-driving'&&visible(d.getElementById('lesson')))return true;
    if(app==='sunlight-languages'&&visible(d.getElementById('back'))&&!languageSnapshot())return true;
    if(app==='charity-for-animals'&&animalQuizTouched&&visible(d.getElementById('animalQuiz')))return true;
    if(app==='sun-pixel'&&d.querySelector('canvas')&&visible(d.querySelector('canvas')))return true;
    if(app==='sunlight-points'&&visible(d.getElementById('back')))return true;
    return false;
  }
  function warn(){
    let n=d.getElementById('sl-project-refresh-notice');
    if(!n){n=d.createElement('div');n.id='sl-project-refresh-notice';n.setAttribute('role','status');n.style.cssText='position:fixed;bottom:18px;left:50%;transform:translateX(-50%);z-index:2147483000;max-width:min(90vw,460px);border:1px solid #cfaa56;border-radius:10px;background:#20242d;color:#fff;padding:12px 15px;text-align:center;font:600 14px/1.4 system-ui;box-shadow:0 4px 18px #0008;pointer-events:none';d.body.append(n);}
    n.textContent=guardText[lang()]||guardText.en;clearTimeout(n._hide);n._hide=setTimeout(()=>n.remove(),5500);
  }
  function refresh(){
    if(blocked()){warn();return false;}
    try{
      const list=details(),nav=allowlistedSelector(),state={at:Date.now(),hash:location.hash,x:w.scrollX,y:w.scrollY,nav,language:languageSnapshot(),detailCount:list.length,open:list.flatMap((e,i)=>e.open?[i]:[])};
      // Storage unavailable: native route/scroll may not restore; do not discard a known in-memory view.
      sessionStorage.setItem(key,JSON.stringify(state));
    }catch(e){warn();return false;}
    location.reload();return true;
  }
  function restore(){
    let s=null;
    try{s=JSON.parse(sessionStorage.getItem(key)||'null');sessionStorage.removeItem(key);}catch{}
    if(!s||!Number.isFinite(s.at)||Date.now()-s.at>120000||s.hash!==location.hash)return;
    if(s.nav&&(safeNavigation[app]||[]).some(([panel,button])=>button===s.nav&&!visible(d.querySelector(panel)))){
      // Only explicit, audited read-only navigation handlers. Never click an answer, order, purchase or completion button.
      d.querySelector(s.nav)?.click();
    }
    const finish=()=>{const list=details();
    if(list.length===s.detailCount&&Array.isArray(s.open)){
      const indexes=new Set(s.open.filter(Number.isInteger));
      list.forEach((e,i)=>{if(e.open!==indexes.has(i))e.open=indexes.has(i);});
    }
    if(Number.isFinite(s.x)&&Number.isFinite(s.y)){
      const position=()=>w.scrollTo({left:s.x,top:s.y,behavior:'instant'});
      requestAnimationFrame(position);setTimeout(position,180);
    }};
    if(s.language)restoreLanguage(s.language,finish);else finish();
  }
  /* Keep the same refresh safety/state logic; only the placement and presentation change. */
  const langControls={
    'light-of-the-sun':location.pathname.endsWith('/education.html')?['.language-control']:['#home-language','.language-control','#lang','#language','#language-toggle','.language-picker'],
    'sunlight-driving':['.language-wrap','#language-toggle','#language','#lang'],
    'sunlight-languages':['#interface-language','#ui-language','#uiLang','#ui-lang','#interfaceLang','.interface-language-picker','#source'],
    'sunlight-elegance-etiquette':['#etiquette-language','#lang'],
    'charity-for-animals':['#language'],
    'extreme-sport':['#home-language','#lang'],
    'sunlight-culinary':['.language-picker','#lang'],
    'sunlight-lifehack':['#lifehack-language'],
    'sunlight-holidays':['#lang'],
    'sunlight-writers':['.writers-language','#audio-locale'],
    'sun-pixel':['#lang'],
    'sunlight-certificates':['#lang'],
    'sunlight-points':['#lang','#sp-language','#language']
  };
  function languageAnchor(){
    const candidates=[...(langControls[app]||[]),'.edu-flag-picker','.language-control','.language-picker','.language-wrap','.writers-language','details#home-language','select#lang','select#language','select#home-language','select#locale','button#language-toggle','button#lang'];
    for(const selector of candidates)for(const e of d.querySelectorAll(selector))if(visible(e)&&!e.closest('dialog,[role="dialog"],.audio-form')&&e.id!==id)return e;
    return null;
  }
  function styles(){
    if(d.getElementById('sl-compact-refresh-style'))return;
    const st=d.createElement('style');st.id='sl-compact-refresh-style';st.textContent=
      '.sl-refresh-lang-group{display:inline-flex!important;align-items:center!important;justify-content:center;flex-flow:row nowrap!important;gap:6px!important;min-width:0!important;max-width:100%!important;box-sizing:border-box!important;vertical-align:middle}.sl-refresh-lang-group>:not(.sl-project-refresh){min-width:0;max-width:100%;flex-shrink:1}.sl-refresh-lang-group>select{max-width:calc(100% - 42px)!important}.sl-refresh-lang-group>.language-picker,.sl-refresh-lang-group>.edu-flag-picker{min-width:0;flex:1 1 auto}.sl-refresh-lang-group.sl-writers-lang-group{position:sticky;top:6px;z-index:120;width:max-content;margin:0 0 10px auto}.sl-writers-lang-group>.writers-language{margin:0!important;position:relative!important;top:auto!important;min-width:0}[dir=rtl] .sl-writers-lang-group{margin:0 auto 10px 0}.sl-project-refresh:focus-visible,.sl-refresh-native:focus-visible{outline:2px solid #ffe2a3!important;outline-offset:2px}.sl-refresh-native{flex:0 0 auto!important}.sl-refresh-lang-group>.sl-project-refresh,.sl-refresh-lang-group>.sl-refresh-native{order:99!important}';
    d.head.append(st);
  }
  function position(b){
    const a=languageAnchor();if(!a||a===b||!a.parentElement)return false;
    if(a.closest('.home-project-heading')&&a.id==='home-language'){if(a.nextElementSibling!==b)a.after(b);return true;}
    if(a.matches('.language-control,.language-wrap')){
      a.classList.add('sl-refresh-lang-group');
      if(b.parentElement!==a||a.lastElementChild!==b)a.append(b);
      return true;
    }
    if(a.parentElement.classList.contains('sl-refresh-lang-group')){
      if(b.parentElement!==a.parentElement||a.parentElement.lastElementChild!==b)a.parentElement.append(b);
      return true;
    }
    const pair=d.createElement(a.matches('select,button')?'span':'div');pair.className='sl-refresh-lang-group';
    if(a.matches('.writers-language'))pair.classList.add('sl-writers-lang-group');
    a.before(pair);pair.append(a,b);return true;
  }
  function mount(){
    if(!d.body)return;
    styles();
    // Finance already has a project-specific refresh handler. Preserve it and move only the existing icon.
    const native=d.querySelector('#sp-page-refresh,#sf-page-refresh');
    if(native){native.classList.add('sl-refresh-native');position(native);return;}
    if(app==='sunlight-points'&&/^\/sunlight-points\/(?:index\.html)?$/.test(location.pathname))return;
    let b=d.getElementById(id);
    if(b){position(b);return;}
    const parent=d.querySelector(selectors[app]||'header')||d.querySelector('.lp-toolbar,main > nav,main > header,header')||d.querySelector('main');
    if(!parent)return;
    b=d.createElement('button');b.id=id;b.type='button';b.className='sl-project-refresh';
    b.style.cssText='display:inline-grid!important;place-items:center!important;flex:0 0 36px!important;width:36px!important;min-width:36px!important;max-width:36px!important;height:36px!important;min-height:36px!important;min-block-size:36px!important;padding:0!important;gap:0!important;box-sizing:border-box;border:1px solid #c5a24e;border-radius:9px;color:inherit;background:transparent;font:700 23px/1 system-ui;cursor:pointer;white-space:nowrap;vertical-align:middle;touch-action:manipulation';
    const icon=d.createElement('span');icon.textContent='↻';icon.setAttribute('aria-hidden','true');icon.style.cssText='display:block;font:700 23px/1 system-ui!important;pointer-events:none;';b.append(icon);
    const sync=()=>{const t=labels[lang()]||labels.en;b.title=t;b.setAttribute('aria-label',t)};
    sync();new MutationObserver(sync).observe(d.documentElement,{attributes:true,attributeFilter:['lang']});
    d.addEventListener('change',()=>setTimeout(sync,0));b.addEventListener('click',refresh);
    if(!position(b))parent.append(b);
  }
  w.SLProjectRefresh={refresh,mount,version:4};
  const boot=()=>{mount();restore();[150,500,1500,3200].forEach(ms=>setTimeout(mount,ms));d.addEventListener('click',()=>setTimeout(mount,100),true);d.addEventListener('change',()=>setTimeout(mount,100),true);};
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();