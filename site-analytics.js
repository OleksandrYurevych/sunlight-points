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
  // Existing consent is reused; never load the analytics tag on first visit without opt-in.
  const words = {
  "en": [
    "Cookies & privacy",
    "Essential browser storage keeps your language, settings and session. Optional Google Analytics helps us understand visits. No advertising tracking.",
    "Allow analytics",
    "Use essential only",
    "Privacy details",
    "Cookies & privacy settings"
  ],
  "ru": [
    "Файлы cookie и конфиденциальность",
    "Необходимое хранилище браузера сохраняет язык, настройки и сеанс. Необязательный Google Analytics помогает понять посещаемость. Без рекламного отслеживания.",
    "Разрешить аналитику",
    "Только необходимое",
    "Подробнее о конфиденциальности",
    "Настройки cookie и конфиденциальности"
  ],
  "uk": [
    "Файли cookie та конфіденційність",
    "Необхідне сховище браузера зберігає мову, налаштування та сеанс. Необов’язковий Google Analytics допомагає зрозуміти відвідуваність. Без рекламного відстеження.",
    "Дозволити аналітику",
    "Лише необхідне",
    "Докладніше про конфіденційність",
    "Налаштування cookie та конфіденційності"
  ],
  "pl": [
    "Pliki cookie i prywatność",
    "Niezbędna pamięć przeglądarki zachowuje język, ustawienia i sesję. Opcjonalny Google Analytics pomaga analizować odwiedziny. Bez śledzenia reklamowego.",
    "Zezwól na analitykę",
    "Tylko niezbędne",
    "Informacje o prywatności",
    "Ustawienia cookie i prywatności"
  ],
  "ro": [
    "Cookie-uri și confidențialitate",
    "Stocarea esențială în browser păstrează limba, setările și sesiunea. Google Analytics opțional ne ajută să înțelegem vizitele. Fără urmărire publicitară.",
    "Permite analiza",
    "Doar cele esențiale",
    "Detalii despre confidențialitate",
    "Setări cookie și confidențialitate"
  ],
  "de": [
    "Cookies & Datenschutz",
    "Notwendiger Browserspeicher erhält Sprache, Einstellungen und Sitzung. Optionales Google Analytics hilft uns, Besuche zu verstehen. Kein Werbetracking.",
    "Analyse erlauben",
    "Nur notwendige",
    "Datenschutzdetails",
    "Cookie- und Datenschutzeinstellungen"
  ],
  "fr": [
    "Cookies et confidentialité",
    "Le stockage essentiel du navigateur conserve la langue, les réglages et la session. Google Analytics, facultatif, nous aide à comprendre les visites. Sans suivi publicitaire.",
    "Autoriser les statistiques",
    "Essentiels uniquement",
    "Détails de confidentialité",
    "Paramètres de cookies et de confidentialité"
  ],
  "es": [
    "Cookies y privacidad",
    "El almacenamiento esencial del navegador conserva el idioma, los ajustes y la sesión. Google Analytics es opcional y nos ayuda a comprender las visitas. Sin seguimiento publicitario.",
    "Permitir análisis",
    "Solo esenciales",
    "Detalles de privacidad",
    "Ajustes de cookies y privacidad"
  ],
  "it": [
    "Cookie e privacy",
    "La memoria essenziale del browser conserva lingua, impostazioni e sessione. Google Analytics è facoltativo e ci aiuta a capire le visite. Nessun tracciamento pubblicitario.",
    "Consenti analisi",
    "Solo essenziali",
    "Dettagli sulla privacy",
    "Impostazioni cookie e privacy"
  ],
  "pt": [
    "Cookies e privacidade",
    "O armazenamento essencial do navegador mantém o idioma, as definições e a sessão. O Google Analytics é opcional e ajuda-nos a compreender as visitas. Sem rastreio publicitário.",
    "Permitir análise",
    "Apenas essenciais",
    "Detalhes de privacidade",
    "Definições de cookies e privacidade"
  ],
  "tr": [
    "Çerezler ve gizlilik",
    "Gerekli tarayıcı depolaması dili, ayarları ve oturumu korur. İsteğe bağlı Google Analytics ziyaretleri anlamamıza yardımcı olur. Reklam takibi yoktur.",
    "Analize izin ver",
    "Yalnızca gerekli olanlar",
    "Gizlilik ayrıntıları",
    "Çerez ve gizlilik ayarları"
  ],
  "el": [
    "Cookies και απόρρητο",
    "Η απαραίτητη αποθήκευση του προγράμματος περιήγησης διατηρεί τη γλώσσα, τις ρυθμίσεις και τη συνεδρία. Το προαιρετικό Google Analytics βοηθά στην κατανόηση των επισκέψεων. Χωρίς διαφημιστική παρακολούθηση.",
    "Να επιτρέπεται η ανάλυση",
    "Μόνο απαραίτητα",
    "Πληροφορίες απορρήτου",
    "Ρυθμίσεις cookies και απορρήτου"
  ],
  "ar": [
    "ملفات تعريف الارتباط والخصوصية",
    "يحتفظ التخزين الأساسي في المتصفح باللغة والإعدادات والجلسة. تساعدنا Google Analytics الاختيارية على فهم الزيارات. لا يوجد تتبع إعلاني.",
    "السماح بالتحليلات",
    "الضرورية فقط",
    "تفاصيل الخصوصية",
    "إعدادات ملفات الارتباط والخصوصية"
  ],
  "he": [
    "עוגיות ופרטיות",
    "אחסון חיוני בדפדפן שומר על השפה, ההגדרות וההתחברות. Google Analytics הוא אופציונלי ועוזר לנו להבין ביקורים. ללא מעקב פרסומי.",
    "אישור ניתוח נתונים",
    "חיוניים בלבד",
    "פרטי פרטיות",
    "הגדרות עוגיות ופרטיות"
  ],
  "ka": [
    "ქუქი-ფაილები და კონფიდენციალურობა",
    "ბრაუზერის აუცილებელი საცავი ინახავს ენას, პარამეტრებსა და სესიას. არჩევითი Google Analytics გვეხმარება ვიზიტების გაანალიზებაში. სარეკლამო თვალთვალის გარეშე.",
    "ანალიტიკის დაშვება",
    "მხოლოდ აუცილებელი",
    "კონფიდენციალურობის დეტალები",
    "ქუქი-ფაილებისა და კონფიდენციალურობის პარამეტრები"
  ],
  "hy": [
    "Քուքիներ և գաղտնիություն",
    "Զննարկիչի անհրաժեշտ պահոցը պահպանում է լեզուն, կարգավորումները և աշխատաշրջանը։ Ընտրովի Google Analytics-ը օգնում է հասկանալ այցելությունները։ Առանց գովազդային հետևման։",
    "Թույլատրել վերլուծությունը",
    "Միայն անհրաժեշտը",
    "Գաղտնիության մանրամասներ",
    "Քուքիների և գաղտնիության կարգավորումներ"
  ],
  "az": [
    "Kukilər və məxfilik",
    "Zəruri brauzer yaddaşı dili, parametrləri və sessiyanı saxlayır. İstəyə bağlı Google Analytics ziyarətləri anlamağa kömək edir. Reklam izləməsi yoxdur.",
    "Analitikaya icazə ver",
    "Yalnız zəruri olanlar",
    "Məxfilik təfərrüatları",
    "Kuki və məxfilik parametrləri"
  ],
  "kk": [
    "Cookie файлдары және құпиялылық",
    "Браузердің қажетті жады тіл, баптаулар мен сессияны сақтайды. Қосымша Google Analytics кіру статистикасын түсінуге көмектеседі. Жарнамалық бақылау жоқ.",
    "Аналитикаға рұқсат беру",
    "Тек қажеттілері",
    "Құпиялылық туралы мәліметтер",
    "Cookie және құпиялылық баптаулары"
  ],
  "uz": [
    "Cookie fayllari va maxfiylik",
    "Brauzerning zarur xotirasi til, sozlamalar va seansni saqlaydi. Ixtiyoriy Google Analytics tashriflarni tushunishga yordam beradi. Reklama kuzatuvi yo‘q.",
    "Tahlilga ruxsat berish",
    "Faqat zarurlari",
    "Maxfiylik tafsilotlari",
    "Cookie va maxfiylik sozlamalari"
  ],
  "nl": [
    "Cookies en privacy",
    "Essentiële browseropslag bewaart taal, instellingen en sessie. Optionele Google Analytics helpt ons bezoeken te begrijpen. Geen advertentietracking.",
    "Analyse toestaan",
    "Alleen essentieel",
    "Privacygegevens",
    "Cookie- en privacyinstellingen"
  ],
  "sv": [
    "Cookies och integritet",
    "Nödvändig webbläsarlagring sparar språk, inställningar och session. Frivillig Google Analytics hjälper oss att förstå besök. Ingen annonsspårning.",
    "Tillåt analys",
    "Endast nödvändiga",
    "Integritetsinformation",
    "Cookie- och integritetsinställningar"
  ],
  "nb": [
    "Informasjonskapsler og personvern",
    "Nødvendig nettleserlagring beholder språk, innstillinger og økt. Valgfri Google Analytics hjelper oss å forstå besøk. Ingen annonsesporing.",
    "Tillat analyse",
    "Kun nødvendige",
    "Personverninformasjon",
    "Innstillinger for informasjonskapsler og personvern"
  ],
  "da": [
    "Cookies og privatliv",
    "Nødvendig browserlagring bevarer sprog, indstillinger og session. Valgfri Google Analytics hjælper os med at forstå besøg. Ingen reklamesporing.",
    "Tillad analyse",
    "Kun nødvendige",
    "Oplysninger om privatliv",
    "Cookie- og privatlivsindstillinger"
  ],
  "fi": [
    "Evästeet ja tietosuoja",
    "Välttämätön selaintallennus säilyttää kielen, asetukset ja istunnon. Valinnainen Google Analytics auttaa ymmärtämään käyntejä. Ei mainosseurantaa.",
    "Salli analytiikka",
    "Vain välttämättömät",
    "Tietosuojatiedot",
    "Eväste- ja tietosuoja-asetukset"
  ],
  "et": [
    "Küpsised ja privaatsus",
    "Vajalik brauserisalvestus säilitab keele, seaded ja seansi. Valikuline Google Analytics aitab mõista külastusi. Reklaamijälgimist ei ole.",
    "Luba analüütika",
    "Ainult vajalikud",
    "Privaatsusteave",
    "Küpsiste ja privaatsuse seaded"
  ],
  "lv": [
    "Sīkdatnes un privātums",
    "Nepieciešamā pārlūka krātuve saglabā valodu, iestatījumus un sesiju. Izvēles Google Analytics palīdz izprast apmeklējumus. Bez reklāmu izsekošanas.",
    "Atļaut analītiku",
    "Tikai nepieciešamās",
    "Privātuma informācija",
    "Sīkdatņu un privātuma iestatījumi"
  ],
  "lt": [
    "Slapukai ir privatumas",
    "Būtinoji naršyklės saugykla išsaugo kalbą, nustatymus ir seansą. Pasirenkama Google Analytics padeda suprasti apsilankymus. Be reklaminio stebėjimo.",
    "Leisti analizę",
    "Tik būtini",
    "Privatumo informacija",
    "Slapukų ir privatumo nustatymai"
  ],
  "cs": [
    "Soubory cookie a soukromí",
    "Nezbytné úložiště prohlížeče uchovává jazyk, nastavení a relaci. Volitelná služba Google Analytics pomáhá porozumět návštěvám. Bez reklamního sledování.",
    "Povolit analytiku",
    "Pouze nezbytné",
    "Informace o soukromí",
    "Nastavení cookies a soukromí"
  ],
  "sk": [
    "Súbory cookie a súkromie",
    "Nevyhnutné úložisko prehliadača uchováva jazyk, nastavenia a reláciu. Voliteľná služba Google Analytics pomáha pochopiť návštevy. Bez reklamného sledovania.",
    "Povoliť analytiku",
    "Iba nevyhnutné",
    "Informácie o súkromí",
    "Nastavenia cookies a súkromia"
  ],
  "hu": [
    "Sütik és adatvédelem",
    "A szükséges böngészőtárhely megőrzi a nyelvet, beállításokat és munkamenetet. Az opcionális Google Analytics segít a látogatások megértésében. Nincs hirdetési követés.",
    "Elemzés engedélyezése",
    "Csak szükségesek",
    "Adatvédelmi tájékoztató",
    "Süti- és adatvédelmi beállítások"
  ],
  "bg": [
    "Бисквитки и поверителност",
    "Необходимото хранилище на браузъра запазва езика, настройките и сесията. Незадължителният Google Analytics помага да разберем посещенията. Без рекламно проследяване.",
    "Разрешаване на анализи",
    "Само необходимите",
    "Информация за поверителността",
    "Настройки за бисквитки и поверителност"
  ],
  "hr": [
    "Kolačići i privatnost",
    "Nužna pohrana preglednika čuva jezik, postavke i sesiju. Neobavezni Google Analytics pomaže nam razumjeti posjete. Bez praćenja za oglašavanje.",
    "Dopusti analitiku",
    "Samo nužni",
    "Informacije o privatnosti",
    "Postavke kolačića i privatnosti"
  ],
  "sr": [
    "Колачићи и приватност",
    "Неопходно складиште прегледача чува језик, подешавања и сесију. Опциони Google Analytics помаже да разумемо посете. Без праћења за оглашавање.",
    "Дозволи аналитику",
    "Само неопходни",
    "Информације о приватности",
    "Подешавања колачића и приватности"
  ],
  "sl": [
    "Piškotki in zasebnost",
    "Nujna shramba brskalnika ohranja jezik, nastavitve in sejo. Izbirni Google Analytics nam pomaga razumeti obiske. Brez oglaševalskega sledenja.",
    "Dovoli analitiko",
    "Samo nujni",
    "Podrobnosti o zasebnosti",
    "Nastavitve piškotkov in zasebnosti"
  ],
  "mk": [
    "Колачиња и приватност",
    "Неопходното складиште на прелистувачот ги чува јазикот, поставките и сесијата. Опционалниот Google Analytics ни помага да ги разбереме посетите. Без рекламно следење.",
    "Дозволи аналитика",
    "Само неопходните",
    "Информации за приватност",
    "Поставки за колачиња и приватност"
  ],
  "sq": [
    "Cookies dhe privatësia",
    "Ruajtja thelbësore në shfletues mban gjuhën, cilësimet dhe sesionin. Google Analytics opsional na ndihmon të kuptojmë vizitat. Pa gjurmim reklamash.",
    "Lejo analitikën",
    "Vetëm të domosdoshmet",
    "Detajet e privatësisë",
    "Cilësimet e cookies dhe privatësisë"
  ],
  "zh": [
    "Cookie 与隐私",
    "必要的浏览器存储会保留语言、设置和会话。可选的 Google Analytics 帮助我们了解访问情况。不进行广告跟踪。",
    "允许分析",
    "仅必要项目",
    "隐私详细信息",
    "Cookie 和隐私设置"
  ],
  "ja": [
    "Cookie とプライバシー",
    "必要なブラウザーの保存機能は言語、設定、セッションを保持します。任意の Google Analytics は訪問状況の把握に役立ちます。広告追跡は行いません。",
    "アクセス解析を許可",
    "必要なもののみ",
    "プライバシーの詳細",
    "Cookie とプライバシーの設定"
  ],
  "ko": [
    "쿠키 및 개인정보 보호",
    "필수 브라우저 저장소는 언어, 설정, 세션을 유지합니다. 선택 사항인 Google Analytics는 방문 현황을 파악하는 데 도움이 됩니다. 광고 추적은 하지 않습니다.",
    "분석 허용",
    "필수 항목만",
    "개인정보 보호 세부 정보",
    "쿠키 및 개인정보 보호 설정"
  ],
  "hi": [
    "कुकीज़ और गोपनीयता",
    "ज़रूरी ब्राउज़र स्टोरेज भाषा, सेटिंग्स और सत्र को बनाए रखता है। वैकल्पिक Google Analytics हमें विज़िट समझने में मदद करता है। विज्ञापन ट्रैकिंग नहीं होती।",
    "विश्लेषण की अनुमति दें",
    "केवल ज़रूरी",
    "गोपनीयता की जानकारी",
    "कुकीज़ और गोपनीयता सेटिंग्स"
  ],
  "id": [
    "Cookie dan privasi",
    "Penyimpanan browser yang diperlukan menyimpan bahasa, pengaturan, dan sesi. Google Analytics bersifat opsional dan membantu kami memahami kunjungan. Tanpa pelacakan iklan.",
    "Izinkan analitik",
    "Hanya yang diperlukan",
    "Rincian privasi",
    "Pengaturan cookie dan privasi"
  ],
  "vi": [
    "Cookie và quyền riêng tư",
    "Bộ nhớ thiết yếu của trình duyệt giữ ngôn ngữ, cài đặt và phiên đăng nhập. Google Analytics tùy chọn giúp chúng tôi hiểu lượt truy cập. Không theo dõi quảng cáo.",
    "Cho phép phân tích",
    "Chỉ mục thiết yếu",
    "Chi tiết quyền riêng tư",
    "Cài đặt cookie và quyền riêng tư"
  ],
  "th": [
    "คุกกี้และความเป็นส่วนตัว",
    "พื้นที่จัดเก็บข้อมูลที่จำเป็นของเบราว์เซอร์จะเก็บภาษา การตั้งค่า และเซสชันไว้ Google Analytics ซึ่งเป็นทางเลือกช่วยให้เราเข้าใจการเข้าชม ไม่มีการติดตามเพื่อโฆษณา",
    "อนุญาตการวิเคราะห์",
    "เฉพาะที่จำเป็น",
    "รายละเอียดความเป็นส่วนตัว",
    "การตั้งค่าคุกกี้และความเป็นส่วนตัว"
  ]
};
  function language() { let saved='';if(settingsPage)try{saved=localStorage.getItem('sl-global-interface-language-v1')||'';}catch(_){}const raw=(saved || document.documentElement.lang || window.SLGlobalLanguage?.get?.() || navigator.language || 'en').toLowerCase().split('-')[0]; const l=({ua:'uk',no:'nb'})[raw]||raw; return words[l] || words.en; }
  function start() {
    if (settingsPage || choice !== 'yes') return;
    // Avoid analytics on pages with query parameters or fragments that could contain credentials.
    if (location.search || /(?:access_token|refresh_token|id_token|code=|email=)/i.test(location.hash)) return;
    if(started){if(window['ga-disable-'+id]&&typeof window.gtag==='function'){window['ga-disable-'+id]=false;window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});}return;}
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
  function stop() {
    window['ga-disable-'+id]=true;
    if(started && typeof window.gtag==='function')window.gtag('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    try{for(const raw of document.cookie.split(';')){const n=raw.split('=')[0].trim();if(/^_ga(?:_|$)/.test(n)){for(const domain of ['', '; domain='+location.hostname, '; domain=.'+location.hostname])document.cookie=n+'=; Max-Age=0; path=/'+domain+'; SameSite=Lax; Secure';}}}catch(_){}
  }
  function decline(){save('no');stop();}
  function mount() {
    if(!document.body||document.getElementById('sunlight-analytics-consent'))return;
    const host=document.createElement('div');host.id='sunlight-analytics-consent';host.style.cssText='position:fixed;left:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483646;max-width:calc(100vw - 24px);';
    if(settingsPage) host.style.cssText='position:static;margin:20px 0;max-width:100%;';
    const root=host.attachShadow({mode:'open'});
    const style=document.createElement('style');style.textContent=':host{font:14px/1.45 system-ui,sans-serif;color:#f8efd9}*{box-sizing:border-box}section{width:min(360px,calc(100vw - 24px));background:#14202c;border:1px solid #d9b86b;border-radius:12px;padding:14px;box-shadow:0 4px 22px #0007}strong{font-size:15px}p{margin:7px 0 10px}button,a{font:inherit;color:inherit}#settings{max-width:min(240px,calc(100vw - 24px));white-space:normal;line-height:1.2}button{cursor:pointer;background:#243344;border:1px solid #a9b1bc;border-radius:7px;padding:7px 10px;min-height:40px}button[aria-pressed="true"]{outline:2px solid #d9b86b;outline-offset:1px}button:focus-visible,a:focus-visible{outline:2px solid #ffd36a;outline-offset:2px}.actions{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.actions button{flex:1 1 135px;min-height:44px;text-align:center}a{color:#f8d180}#settings{background:#14202c;font-size:12px;opacity:.92} [hidden]{display:none!important}@media(max-width:520px){:host{font:13px/1.28 system-ui,sans-serif}section{padding:9px 10px;border-radius:10px}strong{font-size:14px}p{margin:4px 0 6px}.actions{gap:6px;margin:4px 0 3px}.actions button{flex:1 1 115px;min-height:40px;padding:5px 7px;text-align:center}a{font-size:12px}}';
    root.appendChild(style);
    const panel=document.createElement('section');panel.setAttribute('role','region');
    const settings=document.createElement('button');settings.type='button';settings.id='settings';settings.setAttribute('aria-expanded','false');
    const title=document.createElement('strong'), p=document.createElement('p'), actions=document.createElement('div'), yes=document.createElement('button'), no=document.createElement('button'), link=document.createElement('a');
    actions.className='actions';yes.type=no.type='button';link.href=notice;link.target='_blank';link.rel='noopener noreferrer';
    actions.append(yes,no);panel.append(title,p,actions,link);root.append(panel,settings);
    let footerLink=null;function labels(){const t=language();[title,p,yes,no,link,settings].forEach((e,i)=>e.textContent=t[i]);if(footerLink)footerLink.textContent=t[5];panel.setAttribute('aria-label',t[0]);}
    function show(open){labels();panel.hidden=!settingsPage&&!open;settings.hidden=settingsPage||!!footerLink||open;host.hidden=panel.hidden&&settings.hidden;if(host.hidden)host.style.setProperty('display','none','important');else host.style.removeProperty('display');settings.setAttribute('aria-expanded',String(!panel.hidden));yes.setAttribute('aria-pressed',String(choice==='yes'));no.setAttribute('aria-pressed',String(choice==='no'));}
    yes.onclick=()=>{save('yes');start();show(false);};
    no.onclick=()=>{decline();show(false);};settings.onclick=()=>show(true);
    (settingsPage&&document.getElementById('sunlight-analytics-settings')||document.body).appendChild(host);show(choice!=='yes'&&choice!=='no');
    if(!settingsPage){const footer=document.querySelector('footer');if(footer){footerLink=footer.querySelector('a[href*="analytics-privacy.html"]');if(!footerLink){footerLink=document.createElement('a');footerLink.href=notice;footerLink.style.cssText='font-size:.8em;margin-inline:8px;';footer.appendChild(footerLink);}footerLink.addEventListener('click',e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();show(true);}});show(choice!=='yes'&&choice!=='no');}}
    window.addEventListener('storage',e=>{if(e.key!==key)return;choice=e.newValue||'';if(choice==='yes'){start();}else stop();show(choice!=='yes'&&choice!=='no');});
    if(typeof MutationObserver!=='undefined')new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.sunlightAnalytics={open:()=>show(true)};
    start();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();