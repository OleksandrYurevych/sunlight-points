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
  const homePage = /^\/light-of-the-sun\/?(?:index\.html)?$/.test(location.pathname);
  window['ga-disable-' + id] = true;
  // Existing consent is reused; never load the analytics tag on first visit without opt-in.
  const words = {
  "en": [
    "Cookies & privacy",
    "Essential browser storage keeps your language, settings and session. Optional Google Analytics helps us understand visits. No advertising tracking.",
    "Accept all",
    "Use essential only",
    "Privacy details",
    "Cookies & privacy settings",
    "Necessary — language, settings, session",
    "Optional analytics — Google Analytics"
  ],
  "ru": [
    "Файлы cookie и конфиденциальность",
    "Необходимое хранилище браузера сохраняет язык, настройки и сеанс. Необязательный Google Analytics помогает понять посещаемость. Без рекламного отслеживания.",
    "Принять всё",
    "Только необходимое",
    "Подробнее о конфиденциальности",
    "Настройки cookie и конфиденциальности",
    "Необходимые — язык, настройки, сеанс",
    "Необязательная статистика — Google Analytics"
  ],
  "uk": [
    "Файли cookie та конфіденційність",
    "Необхідне сховище браузера зберігає мову, налаштування та сеанс. Необов’язковий Google Analytics допомагає зрозуміти відвідуваність. Без рекламного відстеження.",
    "Прийняти все",
    "Лише необхідне",
    "Докладніше про конфіденційність",
    "Налаштування cookie та конфіденційності",
    "Необхідні — мова, налаштування, сеанс",
    "Необов’язкова статистика — Google Analytics"
  ],
  "pl": [
    "Pliki cookie i prywatność",
    "Niezbędna pamięć przeglądarki zachowuje język, ustawienia i sesję. Opcjonalny Google Analytics pomaga analizować odwiedziny. Bez śledzenia reklamowego.",
    "Zaakceptuj wszystkie",
    "Tylko niezbędne",
    "Informacje o prywatności",
    "Ustawienia cookie i prywatności",
    "Niezbędne — język, ustawienia, sesja",
    "Opcjonalna analityka — Google Analytics"
  ],
  "ro": [
    "Cookie-uri și confidențialitate",
    "Stocarea esențială în browser păstrează limba, setările și sesiunea. Google Analytics opțional ne ajută să înțelegem vizitele. Fără urmărire publicitară.",
    "Acceptă toate",
    "Doar cele esențiale",
    "Detalii despre confidențialitate",
    "Setări cookie și confidențialitate",
    "Esențiale — limbă, setări, sesiune",
    "Analiză opțională — Google Analytics"
  ],
  "de": [
    "Cookies & Datenschutz",
    "Notwendiger Browserspeicher erhält Sprache, Einstellungen und Sitzung. Optionales Google Analytics hilft uns, Besuche zu verstehen. Kein Werbetracking.",
    "Alle akzeptieren",
    "Nur notwendige",
    "Datenschutzdetails",
    "Cookie- und Datenschutzeinstellungen",
    "Notwendig — Sprache, Einstellungen, Sitzung",
    "Optionale Analyse — Google Analytics"
  ],
  "fr": [
    "Cookies et confidentialité",
    "Le stockage essentiel du navigateur conserve la langue, les réglages et la session. Google Analytics, facultatif, nous aide à comprendre les visites. Sans suivi publicitaire.",
    "Tout accepter",
    "Essentiels uniquement",
    "Détails de confidentialité",
    "Paramètres de cookies et de confidentialité",
    "Essentiels — langue, réglages, session",
    "Statistiques facultatives — Google Analytics"
  ],
  "es": [
    "Cookies y privacidad",
    "El almacenamiento esencial del navegador conserva el idioma, los ajustes y la sesión. Google Analytics es opcional y nos ayuda a comprender las visitas. Sin seguimiento publicitario.",
    "Aceptar todas",
    "Solo esenciales",
    "Detalles de privacidad",
    "Ajustes de cookies y privacidad",
    "Esenciales — idioma, ajustes, sesión",
    "Analítica opcional — Google Analytics"
  ],
  "it": [
    "Cookie e privacy",
    "La memoria essenziale del browser conserva lingua, impostazioni e sessione. Google Analytics è facoltativo e ci aiuta a capire le visite. Nessun tracciamento pubblicitario.",
    "Accetta tutti",
    "Solo essenziali",
    "Dettagli sulla privacy",
    "Impostazioni cookie e privacy",
    "Necessari — lingua, impostazioni, sessione",
    "Analisi facoltativa — Google Analytics"
  ],
  "pt": [
    "Cookies e privacidade",
    "O armazenamento essencial do navegador mantém o idioma, as definições e a sessão. O Google Analytics é opcional e ajuda-nos a compreender as visitas. Sem rastreio publicitário.",
    "Aceitar todos",
    "Apenas essenciais",
    "Detalhes de privacidade",
    "Definições de cookies e privacidade",
    "Essenciais — idioma, definições, sessão",
    "Análise opcional — Google Analytics"
  ],
  "tr": [
    "Çerezler ve gizlilik",
    "Gerekli tarayıcı depolaması dili, ayarları ve oturumu korur. İsteğe bağlı Google Analytics ziyaretleri anlamamıza yardımcı olur. Reklam takibi yoktur.",
    "Tümünü kabul et",
    "Yalnızca gerekli olanlar",
    "Gizlilik ayrıntıları",
    "Çerez ve gizlilik ayarları",
    "Gerekli — dil, ayarlar, oturum",
    "İsteğe bağlı analiz — Google Analytics"
  ],
  "el": [
    "Cookies και απόρρητο",
    "Η απαραίτητη αποθήκευση του προγράμματος περιήγησης διατηρεί τη γλώσσα, τις ρυθμίσεις και τη συνεδρία. Το προαιρετικό Google Analytics βοηθά στην κατανόηση των επισκέψεων. Χωρίς διαφημιστική παρακολούθηση.",
    "Αποδοχή όλων",
    "Μόνο απαραίτητα",
    "Πληροφορίες απορρήτου",
    "Ρυθμίσεις cookies και απορρήτου",
    "Απαραίτητα — γλώσσα, ρυθμίσεις, συνεδρία",
    "Προαιρετική ανάλυση — Google Analytics"
  ],
  "ar": [
    "ملفات تعريف الارتباط والخصوصية",
    "يحتفظ التخزين الأساسي في المتصفح باللغة والإعدادات والجلسة. تساعدنا Google Analytics الاختيارية على فهم الزيارات. لا يوجد تتبع إعلاني.",
    "قبول الكل",
    "الضرورية فقط",
    "تفاصيل الخصوصية",
    "إعدادات ملفات الارتباط والخصوصية",
    "ضرورية — اللغة والإعدادات والجلسة",
    "تحليلات اختيارية — Google Analytics"
  ],
  "he": [
    "עוגיות ופרטיות",
    "אחסון חיוני בדפדפן שומר על השפה, ההגדרות וההתחברות. Google Analytics הוא אופציונלי ועוזר לנו להבין ביקורים. ללא מעקב פרסומי.",
    "אישור הכול",
    "חיוניים בלבד",
    "פרטי פרטיות",
    "הגדרות עוגיות ופרטיות",
    "חיוניים — שפה, הגדרות והתחברות",
    "ניתוח אופציונלי — Google Analytics"
  ],
  "ka": [
    "ქუქი-ფაილები და კონფიდენციალურობა",
    "ბრაუზერის აუცილებელი საცავი ინახავს ენას, პარამეტრებსა და სესიას. არჩევითი Google Analytics გვეხმარება ვიზიტების გაანალიზებაში. სარეკლამო თვალთვალის გარეშე.",
    "ყველას მიღება",
    "მხოლოდ აუცილებელი",
    "კონფიდენციალურობის დეტალები",
    "ქუქი-ფაილებისა და კონფიდენციალურობის პარამეტრები",
    "აუცილებელი — ენა, პარამეტრები, სესია",
    "არჩევითი ანალიტიკა — Google Analytics"
  ],
  "hy": [
    "Քուքիներ և գաղտնիություն",
    "Զննարկիչի անհրաժեշտ պահոցը պահպանում է լեզուն, կարգավորումները և աշխատաշրջանը։ Ընտրովի Google Analytics-ը օգնում է հասկանալ այցելությունները։ Առանց գովազդային հետևման։",
    "Ընդունել բոլորը",
    "Միայն անհրաժեշտը",
    "Գաղտնիության մանրամասներ",
    "Քուքիների և գաղտնիության կարգավորումներ",
    "Անհրաժեշտ՝ լեզու, կարգավորումներ, աշխատաշրջան",
    "Ընտրովի վերլուծություն՝ Google Analytics"
  ],
  "az": [
    "Kukilər və məxfilik",
    "Zəruri brauzer yaddaşı dili, parametrləri və sessiyanı saxlayır. İstəyə bağlı Google Analytics ziyarətləri anlamağa kömək edir. Reklam izləməsi yoxdur.",
    "Hamısını qəbul et",
    "Yalnız zəruri olanlar",
    "Məxfilik təfərrüatları",
    "Kuki və məxfilik parametrləri",
    "Zəruri — dil, parametrlər, sessiya",
    "İstəyə bağlı analitika — Google Analytics"
  ],
  "kk": [
    "Cookie файлдары және құпиялылық",
    "Браузердің қажетті жады тіл, баптаулар мен сессияны сақтайды. Қосымша Google Analytics кіру статистикасын түсінуге көмектеседі. Жарнамалық бақылау жоқ.",
    "Барлығын қабылдау",
    "Тек қажеттілері",
    "Құпиялылық туралы мәліметтер",
    "Cookie және құпиялылық баптаулары",
    "Қажетті — тіл, баптаулар, сеанс",
    "Қосымша статистика — Google Analytics"
  ],
  "uz": [
    "Cookie fayllari va maxfiylik",
    "Brauzerning zarur xotirasi til, sozlamalar va seansni saqlaydi. Ixtiyoriy Google Analytics tashriflarni tushunishga yordam beradi. Reklama kuzatuvi yo‘q.",
    "Barchasini qabul qilish",
    "Faqat zarurlari",
    "Maxfiylik tafsilotlari",
    "Cookie va maxfiylik sozlamalari",
    "Zarur — til, sozlamalar, seans",
    "Ixtiyoriy tahlil — Google Analytics"
  ],
  "nl": [
    "Cookies en privacy",
    "Essentiële browseropslag bewaart taal, instellingen en sessie. Optionele Google Analytics helpt ons bezoeken te begrijpen. Geen advertentietracking.",
    "Alles accepteren",
    "Alleen essentieel",
    "Privacygegevens",
    "Cookie- en privacyinstellingen",
    "Noodzakelijk — taal, instellingen, sessie",
    "Optionele analyse — Google Analytics"
  ],
  "sv": [
    "Cookies och integritet",
    "Nödvändig webbläsarlagring sparar språk, inställningar och session. Frivillig Google Analytics hjälper oss att förstå besök. Ingen annonsspårning.",
    "Godkänn alla",
    "Endast nödvändiga",
    "Integritetsinformation",
    "Cookie- och integritetsinställningar",
    "Nödvändiga — språk, inställningar, session",
    "Valfri analys — Google Analytics"
  ],
  "nb": [
    "Informasjonskapsler og personvern",
    "Nødvendig nettleserlagring beholder språk, innstillinger og økt. Valgfri Google Analytics hjelper oss å forstå besøk. Ingen annonsesporing.",
    "Godta alle",
    "Kun nødvendige",
    "Personverninformasjon",
    "Innstillinger for informasjonskapsler og personvern",
    "Nødvendige — språk, innstillinger, økt",
    "Valgfri analyse — Google Analytics"
  ],
  "da": [
    "Cookies og privatliv",
    "Nødvendig browserlagring bevarer sprog, indstillinger og session. Valgfri Google Analytics hjælper os med at forstå besøg. Ingen reklamesporing.",
    "Acceptér alle",
    "Kun nødvendige",
    "Oplysninger om privatliv",
    "Cookie- og privatlivsindstillinger",
    "Nødvendige — sprog, indstillinger, session",
    "Valgfri analyse — Google Analytics"
  ],
  "fi": [
    "Evästeet ja tietosuoja",
    "Välttämätön selaintallennus säilyttää kielen, asetukset ja istunnon. Valinnainen Google Analytics auttaa ymmärtämään käyntejä. Ei mainosseurantaa.",
    "Hyväksy kaikki",
    "Vain välttämättömät",
    "Tietosuojatiedot",
    "Eväste- ja tietosuoja-asetukset",
    "Välttämättömät — kieli, asetukset, istunto",
    "Valinnainen analytiikka — Google Analytics"
  ],
  "et": [
    "Küpsised ja privaatsus",
    "Vajalik brauserisalvestus säilitab keele, seaded ja seansi. Valikuline Google Analytics aitab mõista külastusi. Reklaamijälgimist ei ole.",
    "Nõustu kõigiga",
    "Ainult vajalikud",
    "Privaatsusteave",
    "Küpsiste ja privaatsuse seaded",
    "Vajalikud — keel, seaded, seanss",
    "Valikuline analüütika — Google Analytics"
  ],
  "lv": [
    "Sīkdatnes un privātums",
    "Nepieciešamā pārlūka krātuve saglabā valodu, iestatījumus un sesiju. Izvēles Google Analytics palīdz izprast apmeklējumus. Bez reklāmu izsekošanas.",
    "Piekrist visiem",
    "Tikai nepieciešamās",
    "Privātuma informācija",
    "Sīkdatņu un privātuma iestatījumi",
    "Nepieciešamie — valoda, iestatījumi, sesija",
    "Izvēles analītika — Google Analytics"
  ],
  "lt": [
    "Slapukai ir privatumas",
    "Būtinoji naršyklės saugykla išsaugo kalbą, nustatymus ir seansą. Pasirenkama Google Analytics padeda suprasti apsilankymus. Be reklaminio stebėjimo.",
    "Priimti visus",
    "Tik būtini",
    "Privatumo informacija",
    "Slapukų ir privatumo nustatymai",
    "Būtini — kalba, nustatymai, seansas",
    "Pasirenkama analizė — Google Analytics"
  ],
  "cs": [
    "Soubory cookie a soukromí",
    "Nezbytné úložiště prohlížeče uchovává jazyk, nastavení a relaci. Volitelná služba Google Analytics pomáhá porozumět návštěvám. Bez reklamního sledování.",
    "Přijmout vše",
    "Pouze nezbytné",
    "Informace o soukromí",
    "Nastavení cookies a soukromí",
    "Nezbytné — jazyk, nastavení, relace",
    "Volitelná analytika — Google Analytics"
  ],
  "sk": [
    "Súbory cookie a súkromie",
    "Nevyhnutné úložisko prehliadača uchováva jazyk, nastavenia a reláciu. Voliteľná služba Google Analytics pomáha pochopiť návštevy. Bez reklamného sledovania.",
    "Prijať všetko",
    "Iba nevyhnutné",
    "Informácie o súkromí",
    "Nastavenia cookies a súkromia",
    "Nevyhnutné — jazyk, nastavenia, relácia",
    "Voliteľná analytika — Google Analytics"
  ],
  "hu": [
    "Sütik és adatvédelem",
    "A szükséges böngészőtárhely megőrzi a nyelvet, beállításokat és munkamenetet. Az opcionális Google Analytics segít a látogatások megértésében. Nincs hirdetési követés.",
    "Összes elfogadása",
    "Csak szükségesek",
    "Adatvédelmi tájékoztató",
    "Süti- és adatvédelmi beállítások",
    "Szükséges — nyelv, beállítások, munkamenet",
    "Opcionális elemzés — Google Analytics"
  ],
  "bg": [
    "Бисквитки и поверителност",
    "Необходимото хранилище на браузъра запазва езика, настройките и сесията. Незадължителният Google Analytics помага да разберем посещенията. Без рекламно проследяване.",
    "Приемане на всички",
    "Само необходимите",
    "Информация за поверителността",
    "Настройки за бисквитки и поверителност",
    "Необходими — език, настройки, сесия",
    "Незадължителна статистика — Google Analytics"
  ],
  "hr": [
    "Kolačići i privatnost",
    "Nužna pohrana preglednika čuva jezik, postavke i sesiju. Neobavezni Google Analytics pomaže nam razumjeti posjete. Bez praćenja za oglašavanje.",
    "Prihvati sve",
    "Samo nužni",
    "Informacije o privatnosti",
    "Postavke kolačića i privatnosti",
    "Nužni — jezik, postavke, sesija",
    "Neobavezna analitika — Google Analytics"
  ],
  "sr": [
    "Колачићи и приватност",
    "Неопходно складиште прегледача чува језик, подешавања и сесију. Опциони Google Analytics помаже да разумемо посете. Без праћења за оглашавање.",
    "Прихвати све",
    "Само неопходни",
    "Информације о приватности",
    "Подешавања колачића и приватности",
    "Неопходни — језик, подешавања, сесија",
    "Необавезна аналитика — Google Analytics"
  ],
  "sl": [
    "Piškotki in zasebnost",
    "Nujna shramba brskalnika ohranja jezik, nastavitve in sejo. Izbirni Google Analytics nam pomaga razumeti obiske. Brez oglaševalskega sledenja.",
    "Sprejmi vse",
    "Samo nujni",
    "Podrobnosti o zasebnosti",
    "Nastavitve piškotkov in zasebnosti",
    "Nujno — jezik, nastavitve, seja",
    "Izbirna analitika — Google Analytics"
  ],
  "mk": [
    "Колачиња и приватност",
    "Неопходното складиште на прелистувачот ги чува јазикот, поставките и сесијата. Опционалниот Google Analytics ни помага да ги разбереме посетите. Без рекламно следење.",
    "Прифати ги сите",
    "Само неопходните",
    "Информации за приватност",
    "Поставки за колачиња и приватност",
    "Неопходни — јазик, поставки, сесија",
    "Изборна аналитика — Google Analytics"
  ],
  "sq": [
    "Cookies dhe privatësia",
    "Ruajtja thelbësore në shfletues mban gjuhën, cilësimet dhe sesionin. Google Analytics opsional na ndihmon të kuptojmë vizitat. Pa gjurmim reklamash.",
    "Prano të gjitha",
    "Vetëm të domosdoshmet",
    "Detajet e privatësisë",
    "Cilësimet e cookies dhe privatësisë",
    "Të nevojshme — gjuha, cilësimet, sesioni",
    "Analitikë opsionale — Google Analytics"
  ],
  "zh": [
    "Cookie 与隐私",
    "必要的浏览器存储会保留语言、设置和会话。可选的 Google Analytics 帮助我们了解访问情况。不进行广告跟踪。",
    "全部接受",
    "仅必要项目",
    "隐私详细信息",
    "Cookie 和隐私设置",
    "必要设置 — 语言、偏好、会话",
    "可选分析 — Google Analytics"
  ],
  "ja": [
    "Cookie とプライバシー",
    "必要なブラウザーの保存機能は言語、設定、セッションを保持します。任意の Google Analytics は訪問状況の把握に役立ちます。広告追跡は行いません。",
    "すべて同意",
    "必要なもののみ",
    "プライバシーの詳細",
    "Cookie とプライバシーの設定",
    "必須 — 言語・設定・セッション",
    "任意の分析 — Google Analytics"
  ],
  "ko": [
    "쿠키 및 개인정보 보호",
    "필수 브라우저 저장소는 언어, 설정, 세션을 유지합니다. 선택 사항인 Google Analytics는 방문 현황을 파악하는 데 도움이 됩니다. 광고 추적은 하지 않습니다.",
    "모두 수락",
    "필수 항목만",
    "개인정보 보호 세부 정보",
    "쿠키 및 개인정보 보호 설정",
    "필수 — 언어, 설정, 세션",
    "선택적 분석 — Google Analytics"
  ],
  "hi": [
    "कुकीज़ और गोपनीयता",
    "ज़रूरी ब्राउज़र स्टोरेज भाषा, सेटिंग्स और सत्र को बनाए रखता है। वैकल्पिक Google Analytics हमें विज़िट समझने में मदद करता है। विज्ञापन ट्रैकिंग नहीं होती।",
    "सभी स्वीकार करें",
    "केवल ज़रूरी",
    "गोपनीयता की जानकारी",
    "कुकीज़ और गोपनीयता सेटिंग्स",
    "आवश्यक — भाषा, सेटिंग, सत्र",
    "वैकल्पिक आँकड़े — Google Analytics"
  ],
  "id": [
    "Cookie dan privasi",
    "Penyimpanan browser yang diperlukan menyimpan bahasa, pengaturan, dan sesi. Google Analytics bersifat opsional dan membantu kami memahami kunjungan. Tanpa pelacakan iklan.",
    "Terima semua",
    "Hanya yang diperlukan",
    "Rincian privasi",
    "Pengaturan cookie dan privasi",
    "Esensial — bahasa, pengaturan, sesi",
    "Analitik opsional — Google Analytics"
  ],
  "vi": [
    "Cookie và quyền riêng tư",
    "Bộ nhớ thiết yếu của trình duyệt giữ ngôn ngữ, cài đặt và phiên đăng nhập. Google Analytics tùy chọn giúp chúng tôi hiểu lượt truy cập. Không theo dõi quảng cáo.",
    "Chấp nhận tất cả",
    "Chỉ mục thiết yếu",
    "Chi tiết quyền riêng tư",
    "Cài đặt cookie và quyền riêng tư",
    "Thiết yếu — ngôn ngữ, cài đặt, phiên",
    "Phân tích tùy chọn — Google Analytics"
  ],
  "th": [
    "คุกกี้และความเป็นส่วนตัว",
    "พื้นที่จัดเก็บข้อมูลที่จำเป็นของเบราว์เซอร์จะเก็บภาษา การตั้งค่า และเซสชันไว้ Google Analytics ซึ่งเป็นทางเลือกช่วยให้เราเข้าใจการเข้าชม ไม่มีการติดตามเพื่อโฆษณา",
    "ยอมรับทั้งหมด",
    "เฉพาะที่จำเป็น",
    "รายละเอียดความเป็นส่วนตัว",
    "การตั้งค่าคุกกี้และความเป็นส่วนตัว",
    "จำเป็น — ภาษา การตั้งค่า เซสชัน",
    "การวิเคราะห์ทางเลือก — Google Analytics"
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

  // Assistant settings are independent of cookie/analytics consent. No extra request until explicit click.
  const assistantAvailable = location.origin === 'https://oleksandryurevych.github.io' &&
    !/\/light-of-the-sun\/smart-home(?:\.html)?\/?$|\/sunlight-points\/chat(?:\.html)?\/?$/i.test(location.pathname) &&
    !/(?:access_token|refresh_token|id_token|code=|email=)/i.test(location.hash);
  const assistantWords={"uk":["Sun Асистент","Окремо відкрити асистента","Необов’язкова голосова або текстова допомога. Мікрофон вимкнено, поки ви явно його не увімкнете; вибір cookie його не вмикає.","Не вдалося відкрити асистента. Спробуйте знову.","Відкриваю асистента…"],"pl":["Asystent Sun","Otwórz asystenta osobno","Opcjonalna pomoc głosowa lub tekstowa. Mikrofon pozostaje wyłączony, dopóki jawnie go nie włączysz; wybór plików cookie go nie aktywuje.","Nie udało się otworzyć asystenta. Spróbuj ponownie.","Otwieranie asystenta…"],"ar":["مساعد Sun","افتح المساعد بشكل منفصل","مساعدة صوتية أو نصية اختيارية. يظل الميكروفون مغلقًا إلى أن تشغّله صراحةً؛ ولا تؤدي خيارات ملفات تعريف الارتباط إلى تشغيله.","تعذر فتح المساعد. حاول مرة أخرى.","جارٍ فتح المساعد…"],"en":["Sun Assistant","Open assistant separately","Optional voice or text help. Microphone is off until you explicitly enable it; cookie choices never enable it.","Could not load assistant. Try again.","Opening assistant…"],"ka":["Sun ასისტენტი","ასისტენტის ცალკე გახსნა","ხმოვანი ან ტექსტური დახმარება არასავალდებულოა. მიკროფონი გამორთულია, სანამ თავად არ ჩართავთ; ქუქი-ფაილების არჩევა მას არ რთავს.","ასისტენტის გახსნა ვერ მოხერხდა. სცადეთ ხელახლა.","ასისტენტი იხსნება…"],"hy":["Sun օգնական","Առանձին բացել օգնականը","Ձայնային կամ տեքստային օգնությունն ընտրովի է։ Միկրոֆոնն անջատված է, մինչև ինքներդ միացնեք. քուքիների ընտրությունը չի միացնում այն։","Չհաջողվեց բացել օգնականը։ Կրկին փորձեք։","Օգնականը բացվում է…"],"ro":["Asistentul Sun","Deschide asistentul separat","Ajutor vocal sau text opțional. Microfonul rămâne oprit până când îl activezi explicit; alegerea modulelor cookie nu îl activează.","Asistentul nu s-a putut deschide. Încearcă din nou.","Se deschide asistentul…"],"ru":["Sun Ассистент","Отдельно открыть ассистента","Необязательная голосовая или текстовая помощь. Микрофон выключен, пока вы явно не включите его; выбор cookie его не включает.","Не удалось открыть ассистента. Попробуйте снова.","Открываю ассистента…"],"de":["Sun-Assistent","Assistent separat öffnen","Optionale Sprach- oder Texthilfe. Das Mikrofon bleibt aus, bis du es ausdrücklich aktivierst; Cookie-Einstellungen schalten es nicht ein.","Assistent konnte nicht geöffnet werden. Erneut versuchen.","Assistent wird geöffnet…"],"fr":["Assistant Sun","Ouvrir l’assistant séparément","Aide vocale ou textuelle facultative. Le microphone reste désactivé jusqu’à votre activation explicite ; le choix des cookies ne l’active pas.","Impossible d’ouvrir l’assistant. Réessayez.","Ouverture de l’assistant…"],"es":["Asistente Sun","Abrir asistente por separado","Ayuda de voz o texto opcional. El micrófono permanece apagado hasta que lo actives expresamente; las preferencias de cookies no lo activan.","No se pudo abrir el asistente. Inténtalo otra vez.","Abriendo asistente…"],"it":["Assistente Sun","Apri l’assistente separatamente","Assistenza vocale o testuale facoltativa. Il microfono resta spento finché non lo attivi esplicitamente; le preferenze sui cookie non lo attivano.","Impossibile aprire l’assistente. Riprova.","Apertura dell’assistente…"],"pt":["Assistente Sun","Abrir assistente separadamente","Ajuda por voz ou texto opcional. O microfone fica desativado até o ativar explicitamente; as preferências de cookies não o ativam.","Não foi possível abrir o assistente. Tente novamente.","A abrir assistente…"],"nl":["Sun-assistent","Assistent afzonderlijk openen","Optionele spraak- of teksthulp. De microfoon blijft uit totdat je deze expliciet inschakelt; cookievoorkeuren schakelen hem niet in.","Assistent kon niet worden geopend. Probeer opnieuw.","Assistent openen…"],"tr":["Sun Asistanı","Asistanı ayrı aç","İsteğe bağlı sesli veya yazılı yardım. Mikrofon açıkça etkinleştirene kadar kapalıdır; çerez tercihleri mikrofonu açmaz.","Asistan açılamadı. Tekrar deneyin.","Asistan açılıyor…"],"el":["Βοηθός Sun","Άνοιγμα βοηθού χωριστά","Προαιρετική φωνητική ή γραπτή βοήθεια. Το μικρόφωνο παραμένει απενεργοποιημένο έως ότου το ενεργοποιήσετε ρητά· οι επιλογές cookies δεν το ενεργοποιούν.","Αδυναμία ανοίγματος του βοηθού. Δοκιμάστε ξανά.","Άνοιγμα βοηθού…"],"cs":["Asistent Sun","Otevřít asistenta samostatně","Volitelná hlasová nebo textová pomoc. Mikrofon zůstává vypnutý, dokud jej výslovně nezapnete; volby cookies jej nezapínají.","Asistenta se nepodařilo otevřít. Zkuste to znovu.","Otevírání asistenta…"],"sk":["Asistent Sun","Otvoriť asistenta samostatne","Voliteľná hlasová alebo textová pomoc. Mikrofón zostáva vypnutý, kým ho výslovne nezapnete; voľby cookies ho nezapínajú.","Asistenta sa nepodarilo otvoriť. Skúste znova.","Otváranie asistenta…"],"hu":["Sun asszisztens","Asszisztens külön megnyitása","Választható hang- vagy szöveges segítség. A mikrofon kikapcsolva marad, amíg kifejezetten be nem kapcsolod; a sütibeállítások nem kapcsolják be.","Az asszisztens nem nyitható meg. Próbáld újra.","Az asszisztens megnyitása…"],"bg":["Sun асистент","Отвори асистента отделно","Незадължителна гласова или текстова помощ. Микрофонът остава изключен, докато изрично не го включите; изборът на бисквитки не го активира.","Асистентът не можа да се отвори. Опитайте отново.","Отваряне на асистента…"],"sr":["Sun асистент","Отвори асистента засебно","Опционална гласовна или текстуална помоћ. Микрофон остаје искључен док га изричито не укључите; избор колачића га не активира.","Асистент није могао да се отвори. Покушајте поново.","Отварање асистента…"],"hr":["Sun asistent","Otvori asistenta zasebno","Neobavezna glasovna ili tekstualna pomoć. Mikrofon je isključen dok ga izričito ne uključite; odabir kolačića ga ne uključuje.","Asistent se nije mogao otvoriti. Pokušajte ponovno.","Otvaranje asistenta…"],"sv":["Sun-assistenten","Öppna assistenten separat","Valfri röst- eller texthjälp. Mikrofonen är avstängd tills du uttryckligen aktiverar den; cookieval aktiverar den inte.","Det gick inte att öppna assistenten. Försök igen.","Öppnar assistenten…"],"no":["Sun-assistenten","Åpne assistenten separat","Valgfri tale- eller teksthjelp. Mikrofonen er av til du uttrykkelig aktiverer den; valg av informasjonskapsler aktiverer den ikke.","Kunne ikke åpne assistenten. Prøv igjen.","Åpner assistenten…"],"da":["Sun-assistenten","Åbn assistenten separat","Valgfri tale- eller teksthjælp. Mikrofonen er slået fra, indtil du udtrykkeligt aktiverer den; cookievalg aktiverer den ikke.","Assistenten kunne ikke åbnes. Prøv igen.","Åbner assistenten…"],"fi":["Sun-avustaja","Avaa avustaja erikseen","Valinnainen puhe- tai tekstiapu. Mikrofoni on pois päältä, kunnes otat sen nimenomaisesti käyttöön; evästevalinnat eivät käynnistä mikrofonia.","Avustajaa ei voitu avata. Yritä uudelleen.","Avustajaa avataan…"],"lt":["Sun asistentas","Atidaryti asistentą atskirai","Pasirenkama balso ar teksto pagalba. Mikrofonas išjungtas, kol patys jį aiškiai įjungsite; slapukų pasirinkimai jo neįjungia.","Nepavyko atidaryti asistento. Bandykite dar kartą.","Asistentas atidaromas…"],"lv":["Sun asistents","Atvērt asistentu atsevišķi","Izvēles balss vai teksta palīdzība. Mikrofons ir izslēgts, līdz jūs to nepārprotami ieslēdzat; sīkdatņu izvēle to neieslēdz.","Neizdevās atvērt asistentu. Mēģiniet vēlreiz.","Tiek atvērts asistents…"],"et":["Sun-assistent","Ava assistent eraldi","Valikuline hääle- või tekstiabi. Mikrofon on välja lülitatud, kuni selle ise selgelt sisse lülitad; küpsisevalikud mikrofoni ei aktiveeri.","Assistenti ei saanud avada. Proovi uuesti.","Assistendi avamine…"],"zh":["Sun 助手","单独打开助手","可选的语音或文字帮助。只有明确启用后麦克风才会打开；Cookie 设置不会启用麦克风。","无法打开助手，请重试。","正在打开助手…"],"ja":["Sun アシスタント","アシスタントを別途開く","音声またはテキストの支援は任意です。マイクは明示的に有効にするまでオフのままで、Cookie の選択では有効になりません。","アシスタントを開けませんでした。もう一度お試しください。","アシスタントを開いています…"],"ko":["Sun 어시스턴트","어시스턴트 별도로 열기","선택적인 음성 또는 텍스트 도움 기능입니다. 명시적으로 활성화하기 전에는 마이크가 꺼져 있으며 쿠키 선택으로 켜지지 않습니다.","어시스턴트를 열 수 없습니다. 다시 시도하세요.","어시스턴트를 여는 중…"],"hi":["Sun सहायक","सहायक अलग से खोलें","वैकल्पिक वॉइस या टेक्स्ट सहायता। माइक्रोफ़ोन तब तक बंद रहता है जब तक आप स्पष्ट रूप से उसे चालू न करें; कुकी विकल्प उसे चालू नहीं करते।","सहायक को नहीं खोल सके। फिर प्रयास करें।","सहायक खुल रहा है…"],"bn":["Sun সহকারী","সহকারী আলাদাভাবে খুলুন","ঐচ্ছিক ভয়েস বা টেক্সট সহায়তা। আপনি স্পষ্টভাবে চালু না করা পর্যন্ত মাইক্রোফোন বন্ধ থাকে; কুকির পছন্দ এটি চালু করে না।","সহকারী খোলা যায়নি। আবার চেষ্টা করুন।","সহকারী খোলা হচ্ছে…"],"ur":["Sun معاون","معاون کو الگ سے کھولیں","اختیاری صوتی یا تحریری مدد۔ مائیکروفون تب تک بند رہتا ہے جب تک آپ اسے واضح طور پر فعال نہ کریں؛ کوکیز کا انتخاب اسے فعال نہیں کرتا۔","معاون نہیں کھل سکا۔ دوبارہ کوشش کریں۔","معاون کھل رہا ہے…"],"id":["Asisten Sun","Buka asisten secara terpisah","Bantuan suara atau teks bersifat opsional. Mikrofon tetap mati sampai Anda mengaktifkannya secara eksplisit; pilihan kuki tidak mengaktifkannya.","Asisten tidak dapat dibuka. Coba lagi.","Membuka asisten…"],"vi":["Trợ lý Sun","Mở trợ lý riêng","Trợ giúp bằng giọng nói hoặc văn bản là tùy chọn. Micro vẫn tắt cho đến khi bạn chủ động bật; lựa chọn cookie không bật micro.","Không thể mở trợ lý. Hãy thử lại.","Đang mở trợ lý…"],"th":["ผู้ช่วย Sun","เปิดผู้ช่วยแยกต่างหาก","ความช่วยเหลือด้วยเสียงหรือข้อความเป็นทางเลือก ไมโครโฟนจะปิดจนกว่าคุณจะเปิดใช้งานอย่างชัดเจน การเลือกคุกกี้ไม่เปิดไมโครโฟน","เปิดผู้ช่วยไม่ได้ โปรดลองอีกครั้ง","กำลังเปิดผู้ช่วย…"],"tl":["Sun Assistant","Buksan nang hiwalay ang assistant","Opsiyonal ang tulong sa boses o teksto. Naka-off ang mikropono hanggang tahasan mo itong i-enable; hindi ito pinapagana ng mga pagpili sa cookie.","Hindi mabuksan ang assistant. Subukan muli.","Binubuksan ang assistant…"],"sw":["Msaidizi wa Sun","Fungua msaidizi kando","Usaidizi wa sauti au maandishi ni wa hiari. Maikrofoni imezimwa hadi uiwashe waziwazi; uchaguzi wa vidakuzi hauiwashi.","Imeshindikana kufungua msaidizi. Jaribu tena.","Msaidizi anafunguliwa…"],"he":["עוזר Sun","פתחו את העוזר בנפרד","עזרה קולית או כתובה היא אופציונלית. המיקרופון נשאר כבוי עד שתפעילו אותו במפורש; העדפות עוגיות אינן מפעילות אותו.","לא ניתן היה לפתוח את העוזר. נסו שוב.","פותח את העוזר…"],"fa":["دستیار Sun","دستیار را جداگانه باز کنید","کمک صوتی یا نوشتاری اختیاری است. میکروفون تا زمانی که صریحاً آن را روشن نکنید خاموش است؛ انتخاب کوکی‌ها آن را روشن نمی‌کند.","دستیار باز نشد. دوباره تلاش کنید.","در حال باز کردن دستیار…"],"az":["Sun köməkçisi","Köməkçini ayrıca aç","Səsli və ya mətn köməyi könüllüdür. Siz açıq şəkildə aktivləşdirənədək mikrofon söndürülür; kuki seçimləri onu işə salmır.","Köməkçi açıla bilmədi. Yenidən cəhd edin.","Köməkçi açılır…"],"kk":["Sun көмекшісі","Көмекшіні бөлек ашу","Дауыстық немесе мәтіндік көмек міндетті емес. Микрофонды өзіңіз анық қоспайынша ол өшірулі; cookie таңдауы оны қоспайды.","Көмекші ашылмады. Қайта көріңіз.","Көмекші ашылуда…"]};
  function assistantLabels(){
    const raw=String(window.SLGlobalLanguage?.get?.()||document.documentElement.lang||navigator.language||'en').toLowerCase().split('-')[0];
    return assistantWords[({ua:'uk',fil:'tl',nb:'no',iw:'he'})[raw]||raw]||assistantWords.en;
  }
  let assistantPromise=null,assistantLauncher=null,assistantError=null,assistantConsentStatus=null;
  function assistantStatus(value){for(const e of [assistantError,assistantConsentStatus])if(e)e.textContent=value;}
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
  function openAssistant(resume=false){
    if(!assistantAvailable)return;
    const deliver=()=>resume===true?window.SLSiteAssistant.resumeHandoff?.():window.SLSiteAssistant.open();
    if(window.SLSiteAssistant?.open){deliver();return;}
    assistantStatus(assistantLabels()[4]);
    if(!assistantPromise)assistantPromise=new Promise((resolve,reject)=>{
      const s=document.createElement('script');s.async=true;s.src='https://oleksandryurevych.github.io/sunlight-points/assistant-sitewide.js?v=20270101-autosave1-cataloguev5-bottomsave-nav2-voice1-mic1-handoff1-aura1-closed2-minimize1-localeunion-knowledge44';
      s.onload=()=>typeof window.SLSiteAssistant?.open==='function'?resolve():reject(new Error('Assistant unavailable'));
      s.onerror=()=>{s.remove();reject(new Error('Assistant load failed'));};
      document.head.append(s);
    }).catch(e=>{assistantPromise=null;throw e;});
    assistantPromise.then(()=>{assistantStatus('');deliver();}).catch(()=>{assistantStatus(assistantLabels()[3]);if(resume===true)try{sessionStorage.removeItem('sl-site-assistant-nav-handoff-v1')}catch(_){}});
  }
  function mountAssistantShortcut(){
    if(!assistantAvailable||settingsPage||assistantLauncher||!document.body)return;
    const h=document.createElement('div');h.id='sl-site-assistant-launcher';h.style.cssText='position:fixed;right:max(12px,env(safe-area-inset-right));bottom:max(74px,calc(env(safe-area-inset-bottom) + 62px));z-index:2147483645;max-width:calc(100vw - 24px);';
    const r=h.attachShadow({mode:'open'}),style=document.createElement('style');
    style.textContent=':host{font:16px/1.25 system-ui,sans-serif;color:#fff}button{font:inherit;display:grid;place-items:center;border-radius:50%;width:49px;height:49px;min-width:44px;min-height:44px;padding:2px;cursor:pointer;background:#14212de6;color:#fff;border:1.5px solid #e5c36f;box-shadow:0 3px 14px #0008}button[data-sl-bee-active="true"]{border-color:#fff0ae;box-shadow:0 0 0 2px #ffe6a366,0 0 15px 5px #ffd36a99,0 0 27px 8px #d99d324d}button[data-sl-bee-active="true"][data-sl-bee-pulse="heard"]{animation:sl-bee-heard .65s ease-out 1}button[data-sl-bee-active="true"][data-sl-bee-pulse="greeting"]{animation:sl-bee-greeting 1.15s ease-out 1}@keyframes sl-bee-heard{0%{box-shadow:0 0 0 3px #ffecaeaa,0 0 22px 7px #ffd36acc,0 0 34px 10px #f2ae3266}100%{box-shadow:0 0 0 2px #ffe6a366,0 0 15px 5px #ffd36a99,0 0 27px 8px #d99d324d}}@keyframes sl-bee-greeting{0%,24%{box-shadow:0 0 0 4px #fff0bdbb,0 0 28px 10px #ffdc76ee,0 0 43px 13px #ffc34daa}100%{box-shadow:0 0 0 2px #ffe6a366,0 0 15px 5px #ffd36a99,0 0 27px 8px #d99d324d}}@media(prefers-reduced-motion:reduce){button[data-sl-bee-active="true"][data-sl-bee-pulse]{animation:none!important;box-shadow:0 0 0 3px #ffecae99,0 0 20px 7px #ffd36acc,0 0 32px 9px #f2ae3266}button[data-sl-bee-active="true"][data-sl-bee-pulse="greeting"]{box-shadow:0 0 0 4px #fff0bdaa,0 0 26px 9px #ffdc76dd,0 0 40px 12px #ffc34d88}}button img{display:block;width:43px;height:43px;object-fit:contain;filter:drop-shadow(0 1px 2px #0008);transition:transform .18s}button:hover img{transform:translateY(-2px) rotate(-6deg)}@media(prefers-reduced-motion:reduce){button img{transition:none}button:hover img{transform:none}}button:focus-visible{outline:3px solid #ffd36a;outline-offset:3px}span[role=status]{display:block;background:#14212d;color:#fff;border-radius:6px;max-width:220px;font-size:13px;overflow-wrap:anywhere}span:empty{display:none}';
    assistantLauncher=document.createElement('button');assistantLauncher.type='button';assistantLauncher.setAttribute('aria-label',assistantLabels()[0]);assistantLauncher.title=assistantLabels()[0];const avatar=document.createElement('img');avatar.src='https://oleksandryurevych.github.io/sunlight-points/assistant-bee.svg?v=1';avatar.alt='';avatar.setAttribute('aria-hidden','true');assistantLauncher.append(avatar);
    assistantLauncher.onclick=openAssistant;attachBeeAura(assistantLauncher);
    assistantError=document.createElement('span');assistantError.setAttribute('role','status');
    r.append(style,assistantLauncher,assistantError);document.body.append(h);
  }

  function mount() {
    if(!document.body||document.getElementById('sunlight-analytics-consent'))return;
    const host=document.createElement('div');host.id='sunlight-analytics-consent';host.style.cssText='position:fixed;left:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:2147483646;max-width:calc(100vw - 24px);';
    if(settingsPage) host.style.cssText='position:static;margin:20px 0;max-width:100%;';
    const root=host.attachShadow({mode:'open'});
    const style=document.createElement('style');style.textContent=':host{font:14px/1.45 system-ui,sans-serif;color:#f8efd9}*{box-sizing:border-box}section{max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;width:min(360px,calc(100vw - 24px));background:#14202c;border:1px solid #d9b86b;border-radius:12px;padding:14px;box-shadow:0 4px 22px #0007}strong{font-size:15px}p{margin:7px 0 10px}.cookie-categories{list-style:none;margin:7px 0 9px;padding:0;display:grid;gap:5px}.cookie-categories li{display:block;padding:6px 8px;border:1px solid #a9b1bc55;background:#1c2b39;border-radius:7px;font-size:12px;line-height:1.35;overflow-wrap:anywhere}.cookie-categories li:first-child{border-inline-start:3px solid #9bd3ac}.cookie-categories li:last-child{border-inline-start:3px solid #d9b86b}button,a{font:inherit;color:inherit}#settings{max-width:min(240px,calc(100vw - 24px));white-space:normal;line-height:1.2}button{cursor:pointer;background:#243344;border:1px solid #a9b1bc;border-radius:7px;padding:7px 10px;min-height:40px}button[aria-pressed="true"]{outline:2px solid #d9b86b;outline-offset:1px}button:focus-visible,a:focus-visible{outline:2px solid #ffd36a;outline-offset:2px}.actions{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0}.actions button{flex:1 1 135px;min-height:44px;text-align:center}a{color:#f8d180}#settings{background:#14202c;font-size:12px;opacity:.92} [hidden]{display:none!important}@media(max-width:520px){:host{font:13px/1.28 system-ui,sans-serif}section{padding:9px 10px;border-radius:10px}strong{font-size:14px}p{margin:4px 0 6px}.actions{gap:6px;margin:4px 0 3px}.actions button{flex:1 1 115px;min-height:40px;padding:5px 7px;text-align:center}a{font-size:12px}}';
    root.appendChild(style);
    const panel=document.createElement('section');panel.setAttribute('role','region');
    const settings=document.createElement('button');settings.type='button';settings.id='settings';settings.setAttribute('aria-expanded','false');
    const title=document.createElement('strong'), p=document.createElement('p'), actions=document.createElement('div'), yes=document.createElement('button'), no=document.createElement('button'), link=document.createElement('a');
    actions.className='actions';yes.type=no.type='button';link.href=notice;link.target='_blank';link.rel='noopener noreferrer';
    const categoryList=document.createElement('ul'), essential=document.createElement('li'), optional=document.createElement('li');categoryList.className='cookie-categories';categoryList.append(essential,optional);actions.append(yes,no);panel.append(title,p,categoryList,actions,link);
    // Separate controls are not part of Accept all / Essential only.
    let assistantAction=null,assistantNotice=null;
    if(assistantAvailable){const block=document.createElement('div');block.className='assistant-choice';block.style.cssText='border-top:1px solid #a9b1bc80;margin-top:10px;padding-top:8px';assistantAction=document.createElement('button');assistantAction.type='button';assistantAction.onclick=openAssistant;assistantNotice=document.createElement('p');assistantNotice.style.cssText='font-size:12px;line-height:1.4;margin:6px 0';assistantConsentStatus=document.createElement('span');assistantConsentStatus.setAttribute('role','status');assistantConsentStatus.style.cssText='display:block;font-size:12px';block.append(assistantAction,assistantNotice,assistantConsentStatus);panel.append(block);}
    root.append(panel,settings);
    let footerLink=null;function labels(){const t=language();[title,p,yes,no,link,settings].forEach((e,i)=>e.textContent=t[i]);essential.textContent='✓ '+t[6];optional.textContent='◉ '+t[7];if(footerLink)footerLink.textContent=t[5];panel.setAttribute('aria-label',t[0]);if(assistantAction){const v=assistantLabels();assistantAction.textContent=v[1];assistantNotice.textContent=v[2];if(assistantLauncher){assistantLauncher.setAttribute('aria-label',v[0]);assistantLauncher.title=v[0];}}}
    function show(open){labels();panel.hidden=!settingsPage&&!open;settings.hidden=true;host.hidden=panel.hidden&&settings.hidden;if(host.hidden)host.style.setProperty('display','none','important');else host.style.removeProperty('display');settings.setAttribute('aria-expanded',String(!panel.hidden));yes.setAttribute('aria-pressed',String(choice==='yes'));no.setAttribute('aria-pressed',String(choice==='no'));}
    yes.onclick=()=>{save('yes');start();show(false);};
    no.onclick=()=>{decline();show(false);};settings.onclick=()=>show(true);
    (settingsPage&&document.getElementById('sunlight-analytics-settings')||document.body).appendChild(host);mountAssistantShortcut();show(choice!=='yes'&&choice!=='no');if(assistantAvailable&&!settingsPage&&pendingAssistantHandoff())openAssistant(true);
    if(!settingsPage&&homePage){const footer=document.querySelector('footer');if(footer){footerLink=footer.querySelector('a[href*="analytics-privacy.html"]');if(!footerLink){footerLink=document.createElement('a');footerLink.href=notice;footerLink.style.cssText='font-size:.8em;margin-inline:8px;';footer.appendChild(footerLink);}footerLink.addEventListener('click',e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();show(true);}});show(choice!=='yes'&&choice!=='no');}}
    window.addEventListener('storage',e=>{if(e.key!==key)return;choice=e.newValue||'';if(choice==='yes'){start();}else stop();show(choice!=='yes'&&choice!=='no');});
    if(typeof MutationObserver!=='undefined')new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.sunlightAnalytics={open:()=>show(true)};
    start();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();