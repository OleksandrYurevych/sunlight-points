/* Sun Chat private project knowledge assistant. No chat RPC, no query storage. */
(() => {
  'use strict';
  const CORE='https://oleksandryurevych.github.io/light-of-the-sun/project-assistant-core.js?v=20270101-v1';
  const GUIDE='https://oleksandryurevych.github.io/light-of-the-sun/smart-home.html';
  // Private label, prompt, ask, loading, unavailable, help, close, sources, guide.
  const words={
    en:['Private · only you','Ask about Light of the Sun…','Ask','Searching project materials…','Project search is unavailable right now. Try again.','Ask about Lifehack, animals, courses or project sections.','Close','Sources','Open project assistant'],
    uk:['Приватно · тільки ви','Запитайте про Light of the Sun…','Запитати','Шукаю матеріали проєкту…','Пошук у проєкті зараз недоступний. Спробуйте ще раз.','Запитайте про Lifehack, тварин, курси або рубрики проєкту.','Закрити','Джерела','Відкрити помічника проєкту'],
    ru:['Лично · только вы','Спросите о Light of the Sun…','Спросить','Ищу материалы проекта…','Поиск по проекту сейчас недоступен. Попробуйте снова.','Спросите о Lifehack, животных, курсах или разделах проекта.','Закрыть','Источники','Открыть помощника проекта'],
    pl:['Prywatnie · tylko Ty','Zapytaj o Light of the Sun…','Zapytaj','Szukam materiałów projektu…','Wyszukiwanie jest teraz niedostępne. Spróbuj ponownie.','Zapytaj o Lifehack, zwierzęta, kursy lub sekcje projektu.','Zamknij','Źródła','Otwórz asystenta projektu'],
    ro:['Privat · doar tu','Întreabă despre Light of the Sun…','Întreabă','Caut materiale ale proiectului…','Căutarea în proiect nu este disponibilă acum. Încearcă din nou.','Întreabă despre Lifehack, animale, cursuri sau secțiunile proiectului.','Închide','Surse','Deschide asistentul proiectului'],
    de:['Privat · nur für dich','Frage zu Light of the Sun…','Fragen','Suche Projektmaterialien…','Die Projektsuche ist gerade nicht verfügbar. Versuche es erneut.','Frage nach Lifehack, Tieren, Kursen oder Projektbereichen.','Schließen','Quellen','Projektassistent öffnen'],
    fr:['Privé · vous seul','Posez une question sur Light of the Sun…','Demander','Recherche dans le projet…','La recherche est momentanément indisponible. Réessayez.','Posez une question sur Lifehack, les animaux, les cours ou les rubriques du projet.','Fermer','Sources','Ouvrir l’assistant du projet'],
    es:['Privado · solo tú','Pregunta sobre Light of the Sun…','Preguntar','Buscando materiales del proyecto…','La búsqueda no está disponible ahora. Inténtalo de nuevo.','Pregunta por Lifehack, animales, cursos o secciones del proyecto.','Cerrar','Fuentes','Abrir el asistente del proyecto'],
    it:['Privato · solo tu','Chiedi di Light of the Sun…','Chiedi','Cerco nei materiali del progetto…','La ricerca non è disponibile al momento. Riprova.','Chiedi di Lifehack, animali, corsi o sezioni del progetto.','Chiudi','Fonti','Apri l’assistente del progetto'],
    pt:['Privado · só você','Pergunte sobre Light of the Sun…','Perguntar','Buscando materiais do projeto…','A busca está indisponível agora. Tente novamente.','Pergunte sobre Lifehack, animais, cursos ou secções do projeto.','Fechar','Fontes','Abrir o assistente do projeto'],
    ar:['خاص · أنت فقط','اسأل عن Light of the Sun…','اسأل','جارٍ البحث في مواد المشروع…','البحث غير متاح الآن. حاول مرة أخرى.','اسأل عن Lifehack أو الحيوانات أو الدورات أو أقسام المشروع.','إغلاق','المصادر','افتح مساعد المشروع'],
    tr:['Özel · yalnızca sen','Light of the Sun hakkında sor…','Sor','Proje kaynakları aranıyor…','Proje araması şu anda kullanılamıyor. Tekrar dene.','Lifehack, hayvanlar, kurslar veya proje bölümleri hakkında sor.','Kapat','Kaynaklar','Proje asistanını aç'],
    hy:['Անձնական · միայն դուք','Հարցրեք Light of the Sun-ի մասին…','Հարցնել','Որոնում եմ նախագծի նյութերը…','Որոնումն այժմ հասանելի չէ։ Կրկին փորձեք։','Հարցրեք Lifehack-ի, կենդանիների, դասընթացների կամ բաժինների մասին։','Փակել','Աղբյուրներ','Բացել նախագծի օգնականը'],
    ka:['პირადი · მხოლოდ თქვენ','იკითხეთ Light of the Sun-ის შესახებ…','კითხვა','პროექტის მასალების ძიება…','ძიება ამჟამად მიუწვდომელია. სცადეთ ხელახლა.','იკითხეთ Lifehack-ის, ცხოველების, კურსების ან პროექტის სექციების შესახებ.','დახურვა','წყაროები','პროექტის ასისტენტის გახსნა'],
    zh:['私密 · 仅自己可见','询问有关 Light of the Sun 的问题…','提问','正在搜索项目资料…','项目搜索暂不可用，请重试。','询问 Lifehack、动物、课程或项目栏目。','关闭','来源','打开项目助手'],
    ja:['非公開 · あなただけ','Light of the Sun について質問…','質問','プロジェクト資料を検索中…','検索は現在利用できません。もう一度お試しください。','Lifehack、動物、コース、プロジェクトの各セクションについて質問してください。','閉じる','出典','プロジェクトアシスタントを開く'],
    ko:['비공개 · 나만 보기','Light of the Sun에 관해 질문하기…','질문','프로젝트 자료 검색 중…','현재 프로젝트 검색을 사용할 수 없습니다. 다시 시도하세요.','Lifehack, 동물, 강좌 또는 프로젝트 섹션에 대해 질문하세요.','닫기','출처','프로젝트 도우미 열기'],
    hi:['निजी · सिर्फ़ आप','Light of the Sun के बारे में पूछें…','पूछें','प्रोजेक्ट सामग्री खोजी जा रही है…','खोज अभी उपलब्ध नहीं है। फिर प्रयास करें।','Lifehack, जानवरों, पाठ्यक्रमों या प्रोजेक्ट अनुभागों के बारे में पूछें।','बंद करें','स्रोत','प्रोजेक्ट सहायक खोलें'],
    bn:['ব্যক্তিগত · শুধু আপনি','Light of the Sun সম্পর্কে জিজ্ঞাসা করুন…','জিজ্ঞাসা','প্রকল্পের উপকরণ খোঁজা হচ্ছে…','এখন অনুসন্ধান উপলব্ধ নয়। আবার চেষ্টা করুন।','Lifehack, প্রাণী, কোর্স বা প্রকল্পের বিভাগ সম্পর্কে জিজ্ঞাসা করুন।','বন্ধ করুন','উৎস','প্রকল্প সহকারী খুলুন'],
    id:['Pribadi · hanya Anda','Tanya tentang Light of the Sun…','Tanya','Mencari materi proyek…','Pencarian belum tersedia. Coba lagi.','Tanya tentang Lifehack, hewan, kursus, atau bagian proyek.','Tutup','Sumber','Buka asisten proyek'],
    ms:['Peribadi · anda sahaja','Tanya tentang Light of the Sun…','Tanya','Mencari bahan projek…','Carian tidak tersedia sekarang. Cuba lagi.','Tanya tentang Lifehack, haiwan, kursus atau bahagian projek.','Tutup','Sumber','Buka pembantu projek'],
    fil:['Pribado · ikaw lang','Magtanong tungkol sa Light of the Sun…','Magtanong','Hinahanap ang mga materyales ng proyekto…','Hindi magagamit ngayon ang paghahanap. Subukan muli.','Magtanong tungkol sa Lifehack, mga hayop, kurso o seksiyon ng proyekto.','Isara','Mga sanggunian','Buksan ang assistant ng proyekto'],
    vi:['Riêng tư · chỉ bạn','Hỏi về Light of the Sun…','Hỏi','Đang tìm tài liệu dự án…','Tìm kiếm hiện không khả dụng. Hãy thử lại.','Hỏi về Lifehack, động vật, khóa học hoặc các mục dự án.','Đóng','Nguồn','Mở trợ lý dự án'],
    th:['ส่วนตัว · เฉพาะคุณ','ถามเกี่ยวกับ Light of the Sun…','ถาม','กำลังค้นหาเนื้อหาโครงการ…','ไม่สามารถค้นหาได้ในขณะนี้ โปรดลองอีกครั้ง','ถามเกี่ยวกับ Lifehack สัตว์ หลักสูตร หรือหมวดหมู่โครงการ','ปิด','แหล่งข้อมูล','เปิดผู้ช่วยโครงการ'],
    he:['פרטי · רק לך','שאלות על Light of the Sun…','שאלה','מחפש בחומרי הפרויקט…','החיפוש אינו זמין כרגע. נסו שוב.','אפשר לשאול על Lifehack, בעלי חיים, קורסים או מדורי הפרויקט.','סגור','מקורות','פתח את עוזר הפרויקט'],
    fa:['خصوصی · فقط شما','درباره Light of the Sun بپرسید…','پرسش','در حال جستجوی مطالب پروژه…','جستجو اکنون در دسترس نیست. دوباره تلاش کنید.','درباره Lifehack، حیوانات، دوره‌ها یا بخش‌های پروژه بپرسید.','بستن','منابع','باز کردن دستیار پروژه'],
    ur:['نجی · صرف آپ','Light of the Sun کے بارے میں پوچھیں…','پوچھیں','پروجیکٹ کے مواد میں تلاش جاری ہے…','تلاش فی الحال دستیاب نہیں۔ دوبارہ کوشش کریں۔','Lifehack، جانوروں، کورسز یا پروجیکٹ کے حصوں کے بارے میں پوچھیں۔','بند کریں','ذرائع','پروجیکٹ اسسٹنٹ کھولیں'],
    nl:['Privé · alleen jij','Vraag over Light of the Sun…','Vragen','Projectmateriaal zoeken…','Zoeken is momenteel niet beschikbaar. Probeer opnieuw.','Vraag naar Lifehack, dieren, cursussen of projectonderdelen.','Sluiten','Bronnen','Projectassistent openen'],
    sv:['Privat · bara du','Fråga om Light of the Sun…','Fråga','Söker i projektmaterial…','Sökningen är inte tillgänglig just nu. Försök igen.','Fråga om Lifehack, djur, kurser eller projektavsnitt.','Stäng','Källor','Öppna projektassistenten'],
    no:['Privat · bare du','Spør om Light of the Sun…','Spør','Søker i prosjektmateriell…','Søket er ikke tilgjengelig akkurat nå. Prøv igjen.','Spør om Lifehack, dyr, kurs eller prosjektdeler.','Lukk','Kilder','Åpne prosjektassistenten'],
    da:['Privat · kun dig','Spørg om Light of the Sun…','Spørg','Søger i projektmateriale…','Søgningen er ikke tilgængelig nu. Prøv igen.','Spørg om Lifehack, dyr, kurser eller projektafsnit.','Luk','Kilder','Åbn projektassistenten'],
    fi:['Yksityinen · vain sinä','Kysy Light of the Sunista…','Kysy','Etsitään projektin materiaalia…','Haku ei ole nyt käytettävissä. Yritä uudelleen.','Kysy Lifehackista, eläimistä, kursseista tai projektin osioista.','Sulje','Lähteet','Avaa projektiavustaja'],
    el:['Ιδιωτικό · μόνο εσείς','Ρωτήστε για το Light of the Sun…','Ρωτήστε','Αναζήτηση στο υλικό του έργου…','Η αναζήτηση δεν είναι διαθέσιμη τώρα. Δοκιμάστε ξανά.','Ρωτήστε για Lifehack, ζώα, μαθήματα ή ενότητες του έργου.','Κλείσιμο','Πηγές','Άνοιγμα βοηθού έργου'],
    cs:['Soukromé · jen vy','Zeptejte se na Light of the Sun…','Zeptat se','Hledám materiály projektu…','Vyhledávání nyní není dostupné. Zkuste to znovu.','Zeptejte se na Lifehack, zvířata, kurzy nebo sekce projektu.','Zavřít','Zdroje','Otevřít asistenta projektu'],
    sk:['Súkromné · iba vy','Opýtajte sa na Light of the Sun…','Opýtať sa','Hľadám materiály projektu…','Vyhľadávanie teraz nie je dostupné. Skúste znova.','Opýtajte sa na Lifehack, zvieratá, kurzy alebo časti projektu.','Zavrieť','Zdroje','Otvoriť asistenta projektu'],
    hu:['Privát · csak Ön','Kérdezzen a Light of the Sunról…','Kérdezés','Keresés a projekt anyagaiban…','A keresés jelenleg nem elérhető. Próbálja újra.','Kérdezzen a Lifehackről, állatokról, kurzusokról vagy a projekt részeiről.','Bezárás','Források','Projektasszisztens megnyitása'],
    bg:['Лично · само вие','Попитайте за Light of the Sun…','Попитай','Търсене в материалите на проекта…','Търсенето не е достъпно в момента. Опитайте отново.','Попитайте за Lifehack, животни, курсове или раздели на проекта.','Затвори','Източници','Отвори помощника на проекта'],
    sr:['Приватно · само ви','Питајте о Light of the Sun…','Питај','Претраживање материјала пројекта…','Претрага тренутно није доступна. Покушајте поново.','Питајте о Lifehack-у, животињама, курсевима или одељцима пројекта.','Затвори','Извори','Отвори помоћника пројекта'],
    az:['Şəxsi · yalnız siz','Light of the Sun haqqında soruşun…','Soruş','Layihə materialları axtarılır…','Axtarış hazırda mümkün deyil. Yenidən cəhd edin.','Lifehack, heyvanlar, kurslar və ya layihə bölmələri haqqında soruşun.','Bağla','Mənbələr','Layihə köməkçisini aç'],
    sw:['Faragha · wewe pekee','Uliza kuhusu Light of the Sun…','Uliza','Inatafuta nyenzo za mradi…','Utafutaji haupatikani sasa. Jaribu tena.','Uliza kuhusu Lifehack, wanyama, kozi au sehemu za mradi.','Funga','Vyanzo','Fungua msaidizi wa mradi']
  };
  const locale=()=>{let l=(document.documentElement.lang||'en').toLowerCase().split('-')[0];return l==='nb'||l==='nn'?'no':Object.hasOwn(words,l)?l:'en'};
  const copy=()=>words[locale()];
  const make=(t,text)=>{const e=document.createElement(t);if(text!==undefined)e.textContent=text;return e};
  function parseCommand(raw) {
    const m=String(raw||'').trim().match(/^(?:@sun\s*assistant|\/help|\/assistant)(?=$|[\s:,.!?—–-])[\s:,.!?—–-]*/iu);
    return m===null?null:String(raw||'').trim().slice(m[0].length).trim();
  }
  function safeLink(raw) {
    try {const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&u.href.length<=2048?u.href:null;}
    catch{return null;}
  }
  function addLink(parent,url,label) {
    const clean=safeLink(url);if(!clean||typeof label!=='string'||!label.trim())return false;
    const a=make('a',label.trim().slice(0,240));a.href=clean;a.target='_blank';a.rel='noopener noreferrer';a.referrerPolicy='no-referrer';a.dir='auto';
    parent.append(a);return true;
  }
  let coreLoading=null;
  function core() {
    if(window.SLProjectAssistant&&typeof window.SLProjectAssistant.answer==='function')return Promise.resolve(window.SLProjectAssistant);
    if(coreLoading)return coreLoading;
    coreLoading=new Promise((resolve,reject)=>{
      const s=make('script');s.src=CORE;s.async=true;s.referrerPolicy='no-referrer';
      let done=false;
      const finish=ok=>{if(done)return;done=true;clearTimeout(timer);s.onload=null;s.onerror=null;
        if(ok&&typeof window.SLProjectAssistant?.answer==='function')resolve(window.SLProjectAssistant);
        else{s.remove();reject(new Error('Project assistant unavailable'));}
      };
      const timer=setTimeout(()=>finish(false),12000);s.onload=()=>finish(true);s.onerror=()=>finish(false);document.head.append(s);
    }).catch(e=>{coreLoading=null;throw e;});
    return coreLoading;
  }
  function queryWithDeadline(api,q,l) {
    let timer;
    return Promise.race([Promise.resolve().then(()=>api.answer(q,l)),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Search timeout')),16000)})]).finally(()=>clearTimeout(timer));
  }
  function mount(){
    const chat=document.getElementById('chat'),composer=document.getElementById('composer'),publicInput=document.getElementById('text');
    if(!chat||!composer||!publicInput||document.getElementById('sl-chat-project-helper'))return;
    const style=make('style');style.textContent=
      '#sl-chat-project-helper{display:flex;align-items:center;justify-content:flex-end;gap:5px 9px;flex-wrap:wrap;flex:none;min-width:0;padding:0 2px;margin:0;font-size:11px;color:#dfc28a}'+
      '#sl-chat-project-helper[hidden]{display:none!important}'+
      '#sl-chat-project-helper button{flex:0 1 auto;width:auto;min-width:0;max-width:100%;min-height:36px;padding:4px 9px;margin:0;color:#ffdf98;border:1px solid #c5a470;border-radius:9px;background:linear-gradient(145deg,#403421,#252120);font:700 12px/1.2 system-ui}'+
      '#sl-chat-project-helper small{font:600 10px/1.2 system-ui;overflow-wrap:anywhere;text-align:end}'+
      '#sl-chat-project-dialog:not([open]){display:none!important}'+
      '#sl-chat-project-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(520px,calc(100vw - 20px));max-width:calc(100vw - 20px);max-height:85vh;max-height:85dvh;overflow:auto;overscroll-behavior:contain;padding:14px;border:1px solid #c9a76c;border-radius:16px;background:#211e1a;color:#ffe9ba;box-shadow:0 12px 55px #0009;font:14px/1.45 system-ui;text-align:start;overflow-wrap:anywhere;z-index:1000}'+
      '#sl-chat-project-dialog::backdrop{background:#0008}'+
      '#sl-chat-project-dialog header{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 5px}'+
      '#sl-chat-project-dialog header strong{font-size:16px;color:#ffe1a2}'+
      '#sl-chat-project-dialog button{min-height:44px;width:auto;max-width:100%;padding:7px 12px;margin:0;border:1px solid #ad894b;border-radius:9px;background:#3a3021;color:#ffe1a2;font:650 13px/1.2 system-ui}'+
      '#sl-chat-project-dialog button:disabled{opacity:.55}'+
      '#sl-chat-project-dialog .sl-pa-close{font-size:22px;min-width:44px;padding:0}'+
      '#sl-chat-project-dialog form{display:flex;gap:6px;align-items:center;margin:12px 0 8px;min-width:0;flex-wrap:wrap}'+
      '#sl-chat-project-dialog input{flex:1 1 180px;box-sizing:border-box;min-width:0;max-width:100%;min-height:44px;margin:0;padding:8px;border:1px solid #ad894b;border-radius:8px;background:#171719;color:#fff2d8;font:16px/1.3 system-ui}'+
      '#sl-chat-project-dialog output{display:block;margin:8px 0 0;white-space:normal}'+
      '#sl-chat-project-dialog output p{margin:5px 0;white-space:pre-wrap;overflow-wrap:anywhere}'+
      '#sl-chat-project-dialog output a{display:block;max-width:100%;margin:6px 0;color:#ffdf91;text-decoration:underline;overflow-wrap:anywhere}'+
      '#sl-chat-project-dialog output strong{display:block;margin:8px 0 2px;color:#ffdf91}'+
      '@media(max-width:480px){#sl-chat-project-helper{gap:3px;justify-content:space-between}#sl-chat-project-helper button{min-height:44px}#sl-chat-project-helper small{flex:1 1 100px;text-align:end}#sl-chat-project-dialog{padding:10px}}';
    document.head.append(style);
    const strip=make('div');strip.id='sl-chat-project-helper';
    const trigger=make('button','☀ Sun Assistant');trigger.type='button';trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-controls','sl-chat-project-dialog');trigger.setAttribute('aria-expanded','false');
    const hint=make('small');strip.append(trigger,hint);
    composer.before(strip);
    const dialog=make('dialog');dialog.id='sl-chat-project-dialog';dialog.setAttribute('aria-labelledby','sl-chat-project-title');
    const head=make('header'),title=make('strong','☀ Sun Assistant');title.id='sl-chat-project-title';
    const x=make('button','×');x.className='sl-pa-close';x.type='button';head.append(title,x);
    const privacy=make('small');privacy.id='sl-chat-project-privacy';
    const form=make('form'),input=make('input');input.type='text';input.autocomplete='off';input.maxLength=1500;input.dir='auto';input.setAttribute('aria-describedby',privacy.id);
    const submit=make('button');submit.type='submit';form.append(input,submit);
    const out=make('output');out.setAttribute('aria-live','polite');out.setAttribute('aria-atomic','true');out.dir='auto';dialog.append(head,privacy,form,out);document.body.append(dialog);
    let sequence=0,inFlight=false;
    const blocked=()=>chat.hidden||chat.classList.contains('sl-drawing-open');
    const setBusy=value=>{inFlight=value;submit.disabled=value;out.setAttribute('aria-busy',String(value));};
    function translate(){
      const t=copy();hint.textContent='🔒 '+t[0]+' · /help · @Sun Assistant';trigger.title='Sun Assistant · '+t[0];trigger.setAttribute('aria-label',trigger.title);
      x.title=t[6];x.setAttribute('aria-label',t[6]);privacy.textContent='🔒 '+t[0];input.placeholder=t[1];input.setAttribute('aria-label',t[1]);submit.textContent=t[2];
      dialog.lang=locale();dialog.dir=['ar','he','fa','ur'].includes(locale())?'rtl':'ltr';
    }
    function guide(){
      out.replaceChildren(make('p',copy()[5]));addLink(out,GUIDE+'?lang='+encodeURIComponent(locale()),copy()[8]);
    }
    function fallback(){
      out.replaceChildren(make('p',copy()[4]),make('p',copy()[5]));addLink(out,GUIDE+'?lang='+encodeURIComponent(locale()),copy()[8]);
    }
    function reset(){
      ++sequence;input.value='';out.replaceChildren();setBusy(false);trigger.setAttribute('aria-expanded','false');
    }
    function close(focus=false) {
      reset();
      if(dialog.open){if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');}
      if(focus&&!blocked())trigger.focus();
    }
    function open(){
      if(blocked())return false;
      translate();
      if(!dialog.open){guide();if(typeof dialog.showModal==='function'){try{dialog.showModal()}catch{dialog.setAttribute('open','')}}else dialog.setAttribute('open','');}
      trigger.setAttribute('aria-expanded','true');
      input.focus();
      return true;
    }
    async function ask(query){
      const q=String(query||'').trim().slice(0,1500);
      if(!q||!dialog.open||blocked()||inFlight)return;
      const id=++sequence,l=locale();setBusy(true);out.replaceChildren(make('p',copy()[3]));input.value=q;
      try{
        const a=await core();
        if(id!==sequence||!dialog.open||blocked())return;
        const result=await queryWithDeadline(a,q,l);
        if(id!==sequence||!dialog.open||blocked())return;
        if(!result||typeof result.text!=='string'){fallback();return;}
        out.replaceChildren();
        if(typeof result.title==='string'&&result.title.trim())out.append(make('strong',result.title.slice(0,500)));
        out.append(make('p',result.text.slice(0,8000)));
        const sources=make('div');const seen=new Set();
        for(const item of Array.isArray(result.links)?result.links.slice(0,8):[]){
          if(!item)continue;
          const href=safeLink(item.url);if(!href||seen.has(href))continue;
          if(addLink(sources,href,item.label))seen.add(href);
        }
        if(seen.size)out.append(make('strong',copy()[7]),sources);
        else if(result.kind==='unknown')addLink(out,GUIDE+'?lang='+encodeURIComponent(l),copy()[8]);
        if(typeof result.locale==='string'&&/^[a-z]{2,3}(?:-[a-zA-Z0-9]{2,8}){0,3}$/.test(result.locale))out.lang=result.locale;
        else out.lang=l;
      }catch(e){if(id===sequence&&dialog.open&&!blocked())fallback();}
      finally{if(id===sequence)setBusy(false);}
    }
    function handlePublic(e){
      const q=parseCommand(publicInput.value);
      if(q===null)return;
      // Assistant commands NEVER reach the public RPC, including on network failure.
      e.preventDefault();e.stopImmediatePropagation();
      if(blocked()||inFlight||!open())return;
      publicInput.value='';if(q)void ask(q);
    }
    composer.addEventListener('submit',handlePublic,true);
    trigger.addEventListener('click',()=>open());
    x.addEventListener('click',()=>close(true));
    dialog.addEventListener('cancel',e=>{e.preventDefault();close(true)});
    dialog.addEventListener('close',()=>{if(!dialog.open)reset()});
    form.addEventListener('submit',e=>{e.preventDefault();if(!inFlight)void ask(input.value)});
    let previous=publicInput.getAttribute('aria-describedby')||'';
    publicInput.setAttribute('aria-describedby',[previous,hint.id='sl-chat-project-hint'].filter(Boolean).join(' '));
    const sync=()=>{strip.hidden=blocked();if(strip.hidden&&dialog.open)close();};
    new MutationObserver(sync).observe(chat,{attributes:true,attributeFilter:['hidden','class']});
    new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.addEventListener('pagehide',()=>close());translate();sync();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();