/* Light of the Sun: original, localized educational ticker. No network or persistent storage. */
(() => {
  'use strict';
  if(window.SLKnowledgeTicker)return;
  const d=document,w=window,id='sl-project-knowledge-ticker';
  const words={
 "en": [
  "Pause",
  "Play",
  "Knowledge of the day",
  "Small steps make real progress.",
  "10% of a number equals that number divided by 10.",
  "Use a new word in a sentence to help remember it.",
  "Look ahead early to prepare for a smooth stop.",
  "Bees carry pollen between flowers.",
  "Water supports normal body functions.",
  "1 liter = 1,000 milliliters.",
  "In a plane, a triangle's angles total 180°.",
  "A good question opens a new door.",
  "A solar day lasts about 24 hours.",
  "Listening carefully is part of respectful conversation.",
  "A blockchain links records in a sequence of blocks.",
  "Today",
  "Weather",
  "Unread notifications",
  "Reference FX rates",
  "Loading…",
  "Unavailable",
  "Outdated",
  "Sunlight takes about 8 minutes 20 seconds to reach Earth on average.",
  "A light-year is a unit of distance, not time.",
  "Crypto · 24h",
  "Precious metals",
  "USD/troy oz",
  "Gold",
  "Silver",
  "Platinum",
  "Palladium",
  "Crude oil · latest reported spot prices",
  "USD/barrel",
  "Natural gas",
  "US shares · delayed/reference prices"
 ],
 "ru": [
  "Пауза",
  "Воспроизвести",
  "Знание дня",
  "Маленькие шаги ведут к настоящему прогрессу.",
  "10% числа — это число, делённое на 10.",
  "Используйте новое слово в предложении, чтобы лучше его запомнить.",
  "Смотрите вперёд заранее, чтобы подготовиться к плавной остановке.",
  "Пчёлы переносят пыльцу между цветами.",
  "Вода поддерживает нормальную работу организма.",
  "1 литр = 1000 миллилитров.",
  "На плоскости сумма углов треугольника равна 180°.",
  "Хороший вопрос открывает новую дверь.",
  "Солнечные сутки длятся около 24 часов.",
  "Внимательно слушать — часть уважительного общения.",
  "Блокчейн связывает записи в последовательность блоков.",
  "Сегодня",
  "Погода",
  "Непрочитанные уведомления",
  "Справочные курсы валют",
  "Загрузка…",
  "Недоступно",
  "Устаревшие данные",
  "Солнечный свет в среднем достигает Земли за 8 минут 20 секунд.",
  "Световой год — единица расстояния, а не времени.",
  "Криптовалюты · 24ч",
  "Драгоценные металлы",
  "USD/тройская унция",
  "Золото",
  "Серебро",
  "Платина",
  "Палладий",
  "Нефть · последние опубликованные спотовые цены",
  "USD/баррель",
  "Природный газ",
  "Акции США · справочные цены с задержкой"
 ],
 "uk": [
  "Пауза",
  "Відтворити",
  "Знання дня",
  "Маленькі кроки ведуть до справжнього прогресу.",
  "10% числа — це число, поділене на 10.",
  "Використовуйте нове слово в реченні, щоб краще його запам’ятати.",
  "Дивіться вперед завчасно, щоб підготуватися до плавної зупинки.",
  "Бджоли переносять пилок між квітами.",
  "Вода підтримує нормальну роботу організму.",
  "1 літр = 1000 мілілітрів.",
  "На площині сума кутів трикутника дорівнює 180°.",
  "Гарне запитання відкриває нові двері.",
  "Сонячна доба триває близько 24 годин.",
  "Уважно слухати — частина шанобливого спілкування.",
  "Блокчейн об’єднує записи в послідовність блоків.",
  "Сьогодні",
  "Погода",
  "Непрочитані сповіщення",
  "Довідкові курси валют",
  "Завантаження…",
  "Недоступно",
  "Застарілі дані",
  "Сонячне світло в середньому досягає Землі за 8 хвилин 20 секунд.",
  "Світловий рік — одиниця відстані, а не часу.",
  "Криптовалюти · 24 год",
  "Дорогоцінні метали",
  "USD/тройська унція",
  "Золото",
  "Срібло",
  "Платина",
  "Паладій",
  "Нафта · останні опубліковані спотові ціни",
  "USD/барель",
  "Природний газ",
  "Акції США · довідкові ціни із затримкою"
 ],
 "pl": [
  "Wstrzymaj",
  "Wznów",
  "Wiedza dnia",
  "Małe kroki prowadzą do prawdziwego postępu.",
  "10% liczby to ta liczba podzielona przez 10.",
  "Użyj nowego słowa w zdaniu, aby łatwiej je zapamiętać.",
  "Patrz odpowiednio daleko przed siebie, by przygotować się do płynnego zatrzymania.",
  "Pszczoły przenoszą pyłek między kwiatami.",
  "Woda wspiera prawidłowe funkcjonowanie organizmu.",
  "1 litr = 1000 mililitrów.",
  "Na płaszczyźnie suma kątów trójkąta wynosi 180°.",
  "Dobre pytanie otwiera nowe drzwi.",
  "Doba słoneczna trwa około 24 godzin.",
  "Uważne słuchanie to część pełnej szacunku rozmowy.",
  "Blockchain łączy zapisy w ciąg bloków.",
  "Dzisiaj",
  "Pogoda",
  "Nieprzeczytane powiadomienia",
  "Referencyjne kursy walut",
  "Ładowanie…",
  "Niedostępne",
  "Nieaktualne dane",
  "Światło słoneczne dociera do Ziemi średnio po 8 minutach i 20 sekundach.",
  "Rok świetlny to jednostka odległości, a nie czasu.",
  "Kryptowaluty · 24 godz.",
  "Metale szlachetne",
  "USD/uncja trojańska",
  "Złoto",
  "Srebro",
  "Platyna",
  "Pallad",
  "Ropa naftowa · ostatnie opublikowane ceny spot",
  "USD/baryłka",
  "Gaz ziemny",
  "Akcje USA · opóźnione ceny referencyjne"
 ],
 "ro": [
  "Pauză",
  "Redare",
  "Cunoașterea zilei",
  "Pașii mici duc la progrese reale.",
  "10% dintr-un număr înseamnă numărul împărțit la 10.",
  "Folosește un cuvânt nou într-o propoziție ca să îl reții mai ușor.",
  "Privește din timp înainte pentru a pregăti o oprire lină.",
  "Albinele transportă polen între flori.",
  "Apa susține funcționarea normală a organismului.",
  "1 litru = 1000 mililitri.",
  "În plan, suma unghiurilor unui triunghi este de 180°.",
  "O întrebare bună deschide o ușă nouă.",
  "Ziua solară durează aproximativ 24 de ore.",
  "Ascultarea atentă face parte din comunicarea respectuoasă.",
  "Un blockchain leagă înregistrările într-o succesiune de blocuri.",
  "Astăzi",
  "Vremea",
  "Notificări necitite",
  "Cursuri valutare de referință",
  "Se încarcă…",
  "Indisponibil",
  "Date neactualizate",
  "Lumina Soarelui ajunge la Pământ în medie în 8 minute și 20 de secunde.",
  "Anul-lumină este o unitate de distanță, nu de timp.",
  "Criptomonede · 24 h",
  "Metale prețioase",
  "USD/uncie troy",
  "Aur",
  "Argint",
  "Platină",
  "Paladiu",
  "Țiței · ultimele prețuri spot publicate",
  "USD/baril",
  "Gaze naturale",
  "Acțiuni SUA · prețuri de referință cu întârziere"
 ],
 "de": [
  "Anhalten",
  "Fortsetzen",
  "Wissen des Tages",
  "Kleine Schritte führen zu echtem Fortschritt.",
  "10 % einer Zahl erhält man, indem man sie durch 10 teilt.",
  "Verwende ein neues Wort in einem Satz, um es dir besser zu merken.",
  "Blicke frühzeitig nach vorne, um sanftes Anhalten vorzubereiten.",
  "Bienen tragen Pollen zwischen Blüten.",
  "Wasser unterstützt normale Körperfunktionen.",
  "1 Liter = 1000 Milliliter.",
  "In der Ebene beträgt die Winkelsumme eines Dreiecks 180°.",
  "Eine gute Frage öffnet eine neue Tür.",
  "Ein Sonnentag dauert etwa 24 Stunden.",
  "Aufmerksames Zuhören gehört zu einem respektvollen Gespräch.",
  "Eine Blockchain verbindet Datensätze in einer Folge von Blöcken.",
  "Heute",
  "Wetter",
  "Ungelesene Benachrichtigungen",
  "Referenzwechselkurse",
  "Wird geladen…",
  "Nicht verfügbar",
  "Veraltete Daten",
  "Sonnenlicht braucht im Mittel etwa 8 Minuten und 20 Sekunden zur Erde.",
  "Ein Lichtjahr ist eine Entfernungseinheit, keine Zeiteinheit.",
  "Kryptowährungen · 24 Std.",
  "Edelmetalle",
  "USD/Feinunze",
  "Gold",
  "Silber",
  "Platin",
  "Palladium",
  "Rohöl · zuletzt veröffentlichte Spotpreise",
  "USD/Barrel",
  "Erdgas",
  "US-Aktien · verzögerte Referenzkurse"
 ],
 "fr": [
  "Pause",
  "Reprendre",
  "Le savoir du jour",
  "Les petits pas mènent à de vrais progrès.",
  "10 % d’un nombre équivaut à ce nombre divisé par 10.",
  "Utilise un mot nouveau dans une phrase pour mieux le mémoriser.",
  "Regarde suffisamment loin devant toi pour préparer un arrêt en douceur.",
  "Les abeilles transportent le pollen entre les fleurs.",
  "L’eau contribue au fonctionnement normal de l’organisme.",
  "1 litre = 1000 millilitres.",
  "Dans un plan, la somme des angles d’un triangle est de 180°.",
  "Une bonne question ouvre une nouvelle porte.",
  "Un jour solaire dure environ 24 heures.",
  "Écouter attentivement fait partie d’une conversation respectueuse.",
  "Une blockchain relie des enregistrements en une suite de blocs.",
  "Aujourd’hui",
  "Météo",
  "Notifications non lues",
  "Taux de change de référence",
  "Chargement…",
  "Indisponible",
  "Données anciennes",
  "La lumière du Soleil met en moyenne environ 8 minutes et 20 secondes pour atteindre la Terre.",
  "L’année-lumière est une unité de distance, pas de temps.",
  "Cryptomonnaies · 24 h",
  "Métaux précieux",
  "USD/once troy",
  "Or",
  "Argent",
  "Platine",
  "Palladium",
  "Pétrole brut · derniers prix au comptant publiés",
  "USD/baril",
  "Gaz naturel",
  "Actions américaines · cours de référence différés"
 ],
 "es": [
  "Pausar",
  "Reanudar",
  "Conocimiento del día",
  "Los pequeños pasos conducen a un progreso real.",
  "El 10 % de un número equivale a ese número dividido entre 10.",
  "Usa una palabra nueva en una frase para recordarla mejor.",
  "Mira hacia delante con antelación para preparar una parada suave.",
  "Las abejas transportan polen entre las flores.",
  "El agua contribuye al funcionamiento normal del organismo.",
  "1 litro = 1000 mililitros.",
  "En el plano, los ángulos de un triángulo suman 180°.",
  "Una buena pregunta abre una nueva puerta.",
  "Un día solar dura unas 24 horas.",
  "Escuchar con atención forma parte de una conversación respetuosa.",
  "Una cadena de bloques enlaza registros en una secuencia de bloques.",
  "Hoy",
  "Tiempo",
  "Notificaciones sin leer",
  "Tipos de cambio de referencia",
  "Cargando…",
  "No disponible",
  "Datos desactualizados",
  "La luz solar tarda de media unos 8 minutos y 20 segundos en llegar a la Tierra.",
  "Un año luz es una unidad de distancia, no de tiempo.",
  "Criptomonedas · 24 h",
  "Metales preciosos",
  "USD/onza troy",
  "Oro",
  "Plata",
  "Platino",
  "Paladio",
  "Petróleo crudo · últimos precios al contado publicados",
  "USD/barril",
  "Gas natural",
  "Acciones de EE. UU. · precios de referencia con demora"
 ],
 "it": [
  "Pausa",
  "Riprendi",
  "La conoscenza del giorno",
  "I piccoli passi portano a veri progressi.",
  "Il 10% di un numero è quel numero diviso per 10.",
  "Usa una parola nuova in una frase per ricordarla meglio.",
  "Guarda avanti in anticipo per prepararti a una frenata graduale.",
  "Le api trasportano il polline tra i fiori.",
  "L’acqua sostiene il normale funzionamento dell’organismo.",
  "1 litro = 1000 millilitri.",
  "Nel piano, la somma degli angoli di un triangolo è 180°.",
  "Una buona domanda apre una nuova porta.",
  "Un giorno solare dura circa 24 ore.",
  "Ascoltare con attenzione fa parte di una conversazione rispettosa.",
  "Una blockchain collega i dati in una sequenza di blocchi.",
  "Oggi",
  "Meteo",
  "Notifiche non lette",
  "Tassi di cambio di riferimento",
  "Caricamento…",
  "Non disponibile",
  "Dati non aggiornati",
  "La luce solare impiega in media circa 8 minuti e 20 secondi per raggiungere la Terra.",
  "L’anno luce è un’unità di distanza, non di tempo.",
  "Criptovalute · 24 h",
  "Metalli preziosi",
  "USD/oncia troy",
  "Oro",
  "Argento",
  "Platino",
  "Palladio",
  "Petrolio greggio · ultimi prezzi spot pubblicati",
  "USD/barile",
  "Gas naturale",
  "Azioni USA · prezzi di riferimento differiti"
 ],
 "pt": [
  "Pausar",
  "Retomar",
  "Conhecimento do dia",
  "Pequenos passos levam a progressos reais.",
  "10% de um número é esse número dividido por 10.",
  "Usa uma palavra nova numa frase para a memorizar melhor.",
  "Olha com antecedência para a frente para preparar uma paragem suave.",
  "As abelhas transportam pólen entre as flores.",
  "A água contribui para o funcionamento normal do organismo.",
  "1 litro = 1000 mililitros.",
  "No plano, a soma dos ângulos de um triângulo é 180°.",
  "Uma boa pergunta abre uma nova porta.",
  "Um dia solar dura cerca de 24 horas.",
  "Ouvir com atenção faz parte de uma conversa respeitosa.",
  "Uma blockchain liga registos numa sequência de blocos.",
  "Hoje",
  "Tempo",
  "Notificações não lidas",
  "Taxas de câmbio de referência",
  "A carregar…",
  "Indisponível",
  "Dados desatualizados",
  "A luz solar demora, em média, cerca de 8 minutos e 20 segundos a chegar à Terra.",
  "Um ano-luz é uma unidade de distância, não de tempo.",
  "Criptomoedas · 24 h",
  "Metais preciosos",
  "USD/onça troy",
  "Ouro",
  "Prata",
  "Platina",
  "Paládio",
  "Petróleo bruto · últimos preços à vista publicados",
  "USD/barril",
  "Gás natural",
  "Ações dos EUA · preços de referência com atraso"
 ],
 "tr": [
  "Duraklat",
  "Sürdür",
  "Günün bilgisi",
  "Küçük adımlar gerçek ilerleme sağlar.",
  "Bir sayının %10’u, o sayının 10’a bölünmesine eşittir.",
  "Yeni bir kelimeyi hatırlamak için cümlede kullan.",
  "Yumuşak bir duruşa hazırlanmak için ileriyi önceden gözle.",
  "Arılar çiçekler arasında polen taşır.",
  "Su, vücudun normal işlevlerini destekler.",
  "1 litre = 1000 mililitre.",
  "Düzlemde üçgenin iç açıları toplamı 180°’dir.",
  "İyi bir soru yeni bir kapı açar.",
  "Bir güneş günü yaklaşık 24 saat sürer.",
  "Dikkatle dinlemek saygılı iletişimin bir parçasıdır.",
  "Blok zinciri kayıtları birbirine bağlı bloklarda birleştirir.",
  "Bugün",
  "Hava durumu",
  "Okunmamış bildirimler",
  "Referans döviz kurları",
  "Yükleniyor…",
  "Kullanılamıyor",
  "Güncel olmayan veriler",
  "Güneş ışığı Dünya’ya ortalama 8 dakika 20 saniyede ulaşır.",
  "Işık yılı bir zaman değil, uzaklık birimidir.",
  "Kripto paralar · 24 sa.",
  "Değerli metaller",
  "USD/troy ons",
  "Altın",
  "Gümüş",
  "Platin",
  "Paladyum",
  "Ham petrol · son yayımlanan spot fiyatlar",
  "USD/varil",
  "Doğal gaz",
  "ABD hisseleri · gecikmeli referans fiyatları"
 ],
 "el": [
  "Παύση",
  "Συνέχιση",
  "Γνώση της ημέρας",
  "Τα μικρά βήματα οδηγούν σε πραγματική πρόοδο.",
  "Το 10% ενός αριθμού ισούται με τον αριθμό διαιρεμένο με το 10.",
  "Χρησιμοποίησε μια νέα λέξη σε πρόταση για να τη θυμάσαι ευκολότερα.",
  "Κοίτα μπροστά εγκαίρως για να προετοιμαστείς για ομαλή στάση.",
  "Οι μέλισσες μεταφέρουν γύρη ανάμεσα στα λουλούδια.",
  "Το νερό υποστηρίζει τη φυσιολογική λειτουργία του σώματος.",
  "1 λίτρο = 1000 χιλιοστόλιτρα.",
  "Στο επίπεδο, οι γωνίες ενός τριγώνου έχουν άθροισμα 180°.",
  "Μια καλή ερώτηση ανοίγει μια νέα πόρτα.",
  "Η ηλιακή ημέρα διαρκεί περίπου 24 ώρες.",
  "Η προσεκτική ακρόαση αποτελεί μέρος μιας συζήτησης με σεβασμό.",
  "Ένα blockchain συνδέει εγγραφές σε μια ακολουθία μπλοκ.",
  "Σήμερα",
  "Καιρός",
  "Μη αναγνωσμένες ειδοποιήσεις",
  "Ενδεικτικές συναλλαγματικές ισοτιμίες",
  "Φόρτωση…",
  "Μη διαθέσιμο",
  "Παλαιά δεδομένα",
  "Το ηλιακό φως φτάνει στη Γη σε περίπου 8 λεπτά και 20 δευτερόλεπτα κατά μέσο όρο.",
  "Το έτος φωτός είναι μονάδα απόστασης, όχι χρόνου.",
  "Κρυπτονομίσματα · 24 ώρες",
  "Πολύτιμα μέταλλα",
  "USD/ουγγιά troy",
  "Χρυσός",
  "Άργυρος",
  "Πλατίνα",
  "Παλλάδιο",
  "Αργό πετρέλαιο · τελευταίες δημοσιευμένες τιμές spot",
  "USD/βαρέλι",
  "Φυσικό αέριο",
  "Μετοχές ΗΠΑ · τιμές αναφοράς με καθυστέρηση"
 ],
 "ar": [
  "إيقاف مؤقت",
  "استئناف",
  "معلومة اليوم",
  "الخطوات الصغيرة تقود إلى تقدم حقيقي.",
  "١٠٪ من أي عدد يساوي العدد مقسومًا على ١٠.",
  "استخدم الكلمة الجديدة في جملة لتتذكرها بسهولة أكبر.",
  "انظر إلى الأمام مبكرًا للاستعداد لتوقف سلس.",
  "ينقل النحل حبوب اللقاح بين الأزهار.",
  "يدعم الماء وظائف الجسم الطبيعية.",
  "١ لتر = ١٠٠٠ مليلتر.",
  "في المستوى، مجموع زوايا المثلث يساوي ١٨٠ درجة.",
  "السؤال الجيد يفتح بابًا جديدًا.",
  "يستغرق اليوم الشمسي نحو ٢٤ ساعة.",
  "الاستماع باهتمام جزء من الحوار القائم على الاحترام.",
  "تربط سلسلة الكتل السجلات في سلسلة من الكتل.",
  "اليوم",
  "الطقس",
  "الإشعارات غير المقروءة",
  "أسعار الصرف المرجعية",
  "جارٍ التحميل…",
  "غير متاح",
  "بيانات قديمة",
  "يصل ضوء الشمس إلى الأرض في نحو ٨ دقائق و٢٠ ثانية في المتوسط.",
  "السنة الضوئية وحدة مسافة وليست وحدة زمن.",
  "العملات المشفرة · ٢٤ ساعة",
  "المعادن الثمينة",
  "USD/أونصة تروي",
  "الذهب",
  "الفضة",
  "البلاتين",
  "البلاديوم",
  "النفط الخام · أحدث الأسعار الفورية المنشورة",
  "USD/برميل",
  "الغاز الطبيعي",
  "الأسهم الأمريكية · أسعار مرجعية متأخرة"
 ],
 "he": [
  "השהיה",
  "המשך",
  "הידע היומי",
  "צעדים קטנים מובילים להתקדמות אמיתית.",
  "10% ממספר שווים למספר הזה חלקי 10.",
  "השתמשו במילה חדשה במשפט כדי לזכור אותה טוב יותר.",
  "הביטו קדימה מבעוד מועד כדי להתכונן לעצירה חלקה.",
  "דבורים מעבירות אבקה בין פרחים.",
  "מים תומכים בתפקוד תקין של הגוף.",
  "ליטר אחד = 1000 מיליליטר.",
  "במישור סכום זוויות המשולש הוא 180°.",
  "שאלה טובה פותחת דלת חדשה.",
  "יממה שמשית נמשכת כ־24 שעות.",
  "הקשבה בתשומת לב היא חלק משיחה מכבדת.",
  "בלוקצ׳יין מחבר רשומות לרצף של בלוקים.",
  "היום",
  "מזג האוויר",
  "התראות שלא נקראו",
  "שערי חליפין לייחוס",
  "בטעינה…",
  "לא זמין",
  "נתונים לא מעודכנים",
  "אור השמש מגיע לכדור הארץ תוך כ־8 דקות ו־20 שניות בממוצע.",
  "שנת אור היא יחידת מרחק, לא יחידת זמן.",
  "מטבעות קריפטו · 24 שעות",
  "מתכות יקרות",
  "USD/אונקיית טרוי",
  "זהב",
  "כסף",
  "פלטינה",
  "פלדיום",
  "נפט גולמי · מחירי ספוט אחרונים שפורסמו",
  "USD/חבית",
  "גז טבעי",
  "מניות ארה״ב · מחירי ייחוס בעיכוב"
 ],
 "ka": [
  "შეჩერება",
  "გაგრძელება",
  "დღის ცოდნა",
  "პატარა ნაბიჯები ნამდვილ წინსვლას იწვევს.",
  "რიცხვის 10% არის ეს რიცხვი გაყოფილი 10-ზე.",
  "ახალი სიტყვა წინადადებაში გამოიყენე, რომ უკეთ დაიმახსოვრო.",
  "წინასწარ გაიხედე წინ, რათა რბილად გაჩერებისთვის მოემზადო.",
  "ფუტკრები ყვავილებს შორის მტვერს გადააქვთ.",
  "წყალი ორგანიზმის ნორმალურ ფუნქციონირებას უწყობს ხელს.",
  "1 ლიტრი = 1000 მილილიტრი.",
  "სიბრტყეზე სამკუთხედის კუთხეების ჯამი 180°-ია.",
  "კარგი კითხვა ახალ კარს ხსნის.",
  "მზიური დღე დაახლოებით 24 საათს გრძელდება.",
  "ყურადღებით მოსმენა პატივისცემით საუბრის ნაწილია.",
  "ბლოკჩეინი ჩანაწერებს ბლოკების მიმდევრობაში აკავშირებს.",
  "დღეს",
  "ამინდი",
  "წაუკითხავი შეტყობინებები",
  "საცნობარო გაცვლითი კურსები",
  "იტვირთება…",
  "მიუწვდომელია",
  "მოძველებული მონაცემები",
  "მზის სინათლე დედამიწამდე საშუალოდ დაახლოებით 8 წუთსა და 20 წამში აღწევს.",
  "სინათლის წელი მანძილის და არა დროის ერთეულია.",
  "კრიპტოვალუტები · 24 სთ",
  "ძვირფასი ლითონები",
  "USD/ტროას უნცია",
  "ოქრო",
  "ვერცხლი",
  "პლატინა",
  "პალადიუმი",
  "ნედლი ნავთობი · ბოლო გამოქვეყნებული სპოტ ფასები",
  "USD/ბარელი",
  "ბუნებრივი აირი",
  "აშშ-ის აქციები · დაყოვნებული საცნობარო ფასები"
 ],
 "hy": [
  "Դադար",
  "Շարունակել",
  "Օրվա գիտելիքը",
  "Փոքր քայլերը բերում են իրական առաջընթացի։",
  "Թվի 10%-ը հավասար է այդ թվին՝ բաժանած 10-ի։",
  "Նոր բառն օգտագործիր նախադասության մեջ, որպեսզի ավելի լավ հիշես այն։",
  "Նախապես նայիր առաջ՝ սահուն կանգառի պատրաստվելու համար։",
  "Մեղուները ծաղկափոշին տեղափոխում են ծաղիկների միջև։",
  "Ջուրը նպաստում է օրգանիզմի բնականոն գործունեությանը։",
  "1 լիտր = 1000 միլիլիտր։",
  "Հարթության վրա եռանկյան անկյունների գումարը 180° է։",
  "Լավ հարցը նոր դուռ է բացում։",
  "Արեգակնային օրը տևում է մոտ 24 ժամ։",
  "Ուշադիր լսելը հարգալից զրույցի մի մասն է։",
  "Բլոկչեյնը գրառումները կապում է բլոկների հաջորդականությամբ։",
  "Այսօր",
  "Եղանակ",
  "Չկարդացված ծանուցումներ",
  "Տեղեկատվական փոխարժեքներ",
  "Բեռնվում է…",
  "Անհասանելի",
  "Հնացած տվյալներ",
  "Արեգակի լույսը Երկիր է հասնում միջինը մոտ 8 րոպե 20 վայրկյանում։",
  "Լուսատարին հեռավորության, ոչ թե ժամանակի միավոր է։",
  "Կրիպտոարժույթներ · 24 ժ",
  "Թանկարժեք մետաղներ",
  "USD/տրոյական ունցիա",
  "Ոսկի",
  "Արծաթ",
  "Պլատին",
  "Պալադիում",
  "Հում նավթ · վերջին հրապարակված սփոթ գները",
  "USD/բարել",
  "Բնական գազ",
  "ԱՄՆ բաժնետոմսեր · ուշացմամբ տեղեկատու գներ"
 ],
 "az": [
  "Fasilə",
  "Davam et",
  "Günün biliyi",
  "Kiçik addımlar həqiqi irəliləyişə aparır.",
  "Ədədin 10%-i həmin ədədin 10-a bölünməsinə bərabərdir.",
  "Yeni sözü daha yaxşı yadda saxlamaq üçün cümlədə işlət.",
  "Yumşaq dayanmağa hazırlaşmaq üçün əvvəlcədən irəli bax.",
  "Arılar çiçəklər arasında tozcuq daşıyır.",
  "Su orqanizmin normal fəaliyyətini dəstəkləyir.",
  "1 litr = 1000 millilitr.",
  "Müstəvidə üçbucağın bucaqlarının cəmi 180°-dir.",
  "Yaxşı sual yeni qapı açır.",
  "Günəş sutkası təxminən 24 saat davam edir.",
  "Diqqətlə dinləmək hörmətli ünsiyyətin bir hissəsidir.",
  "Blokçeyn qeydləri bloklar ardıcıllığında birləşdirir.",
  "Bu gün",
  "Hava",
  "Oxunmamış bildirişlər",
  "İstinad valyuta məzənnələri",
  "Yüklənir…",
  "Mövcud deyil",
  "Köhnəlmiş məlumatlar",
  "Günəş işığı Yerə orta hesabla təxminən 8 dəqiqə 20 saniyədə çatır.",
  "İşıq ili zaman deyil, məsafə vahididir.",
  "Kriptovalyutalar · 24 saat",
  "Qiymətli metallar",
  "USD/troy unsiyası",
  "Qızıl",
  "Gümüş",
  "Platin",
  "Palladium",
  "Xam neft · son dərc edilmiş spot qiymətlər",
  "USD/barel",
  "Təbii qaz",
  "ABŞ səhmləri · gecikmiş istinad qiymətləri"
 ],
 "kk": [
  "Кідірту",
  "Жалғастыру",
  "Күннің білімі",
  "Кішкентай қадамдар нақты ілгерілеуге жеткізеді.",
  "Санның 10%-ы сол санды 10-ға бөлгенге тең.",
  "Жаңа сөзді жақсы есте сақтау үшін сөйлемде қолдан.",
  "Бірқалыпты тоқтауға дайындалу үшін алға ертерек қара.",
  "Аралар гүлдер арасында тозаң тасымалдайды.",
  "Су ағзаның қалыпты жұмыс істеуін қолдайды.",
  "1 литр = 1000 миллилитр.",
  "Жазықтықтағы үшбұрыш бұрыштарының қосындысы 180°.",
  "Жақсы сұрақ жаңа есік ашады.",
  "Күн тәулігі шамамен 24 сағатқа созылады.",
  "Мұқият тыңдау — құрметті қарым-қатынастың бір бөлігі.",
  "Блокчейн жазбаларды блоктар тізбегіне біріктіреді.",
  "Бүгін",
  "Ауа райы",
  "Оқылмаған хабарландырулар",
  "Анықтамалық валюта бағамдары",
  "Жүктелуде…",
  "Қолжетімсіз",
  "Ескірген деректер",
  "Күн сәулесі Жерге орта есеппен шамамен 8 минут 20 секундта жетеді.",
  "Жарық жылы — уақыт емес, қашықтық бірлігі.",
  "Криптовалюталар · 24 сағ.",
  "Бағалы металдар",
  "USD/трой унциясы",
  "Алтын",
  "Күміс",
  "Платина",
  "Палладий",
  "Шикі мұнай · соңғы жарияланған спот бағалар",
  "USD/баррель",
  "Табиғи газ",
  "АҚШ акциялары · кешіктірілген анықтамалық бағалар"
 ],
 "nl": [
  "Pauzeren",
  "Hervatten",
  "Kennis van de dag",
  "Kleine stappen leiden tot echte vooruitgang.",
  "10% van een getal is dat getal gedeeld door 10.",
  "Gebruik een nieuw woord in een zin om het beter te onthouden.",
  "Kijk tijdig vooruit om je op een soepele stop voor te bereiden.",
  "Bijen dragen stuifmeel tussen bloemen.",
  "Water ondersteunt de normale lichaamsfuncties.",
  "1 liter = 1000 milliliter.",
  "In het platte vlak is de som van de hoeken van een driehoek 180°.",
  "Een goede vraag opent een nieuwe deur.",
  "Een zonnedag duurt ongeveer 24 uur.",
  "Aandachtig luisteren hoort bij een respectvol gesprek.",
  "Een blockchain koppelt gegevens in een reeks blokken.",
  "Vandaag",
  "Weer",
  "Ongelezen meldingen",
  "Referentiewisselkoersen",
  "Laden…",
  "Niet beschikbaar",
  "Verouderde gegevens",
  "Zonlicht doet er gemiddeld ongeveer 8 minuten en 20 seconden over om de aarde te bereiken.",
  "Een lichtjaar is een eenheid van afstand, niet van tijd.",
  "Cryptovaluta · 24 uur",
  "Edelmetalen",
  "USD/troy ounce",
  "Goud",
  "Zilver",
  "Platina",
  "Palladium",
  "Ruwe olie · laatst gepubliceerde spotprijzen",
  "USD/vat",
  "Aardgas",
  "Amerikaanse aandelen · vertraagde referentiekoersen"
 ],
 "sv": [
  "Pausa",
  "Fortsätt",
  "Dagens kunskap",
  "Små steg leder till verkliga framsteg.",
  "10 % av ett tal är talet delat med 10.",
  "Använd ett nytt ord i en mening så minns du det bättre.",
  "Titta framåt i god tid för att förbereda ett mjukt stopp.",
  "Bin transporterar pollen mellan blommor.",
  "Vatten stöder kroppens normala funktioner.",
  "1 liter = 1000 milliliter.",
  "I ett plan är vinkelsumman i en triangel 180°.",
  "En bra fråga öppnar en ny dörr.",
  "Ett soldygn varar ungefär 24 timmar.",
  "Att lyssna uppmärksamt är en del av ett respektfullt samtal.",
  "En blockkedja länkar poster i en följd av block.",
  "I dag",
  "Väder",
  "Olästa meddelanden",
  "Referensväxelkurser",
  "Laddar…",
  "Inte tillgängligt",
  "Inaktuella data",
  "Solljus tar i genomsnitt ungefär 8 minuter och 20 sekunder att nå jorden.",
  "Ett ljusår är en längdenhet, inte en tidsenhet.",
  "Kryptovalutor · 24 h",
  "Ädelmetaller",
  "USD/troy ounce",
  "Guld",
  "Silver",
  "Platina",
  "Palladium",
  "Råolja · senast publicerade spotpriser",
  "USD/fat",
  "Naturgas",
  "USA-aktier · fördröjda referenskurser"
 ],
 "nb": [
  "Pause",
  "Fortsett",
  "Dagens kunnskap",
  "Små skritt fører til reell fremgang.",
  "10 % av et tall er tallet delt på 10.",
  "Bruk et nytt ord i en setning for å huske det bedre.",
  "Se fremover i god tid for å forberede en myk stopp.",
  "Bier frakter pollen mellom blomster.",
  "Vann støtter kroppens normale funksjoner.",
  "1 liter = 1000 milliliter.",
  "I planet er vinkelsummen i en trekant 180°.",
  "Et godt spørsmål åpner en ny dør.",
  "Et soldøgn varer omtrent 24 timer.",
  "Å lytte oppmerksomt er en del av en respektfull samtale.",
  "En blokkjede kobler poster i en rekke blokker.",
  "I dag",
  "Vær",
  "Uleste varsler",
  "Referansevalutakurser",
  "Laster…",
  "Ikke tilgjengelig",
  "Utdaterte data",
  "Sollyset bruker i gjennomsnitt rundt 8 minutter og 20 sekunder på å nå jorden.",
  "Et lysår er en avstandsenhet, ikke en tidsenhet.",
  "Kryptovaluta · 24 t",
  "Edelmetaller",
  "USD/troy unse",
  "Gull",
  "Sølv",
  "Platina",
  "Palladium",
  "Råolje · sist publiserte spotpriser",
  "USD/fat",
  "Naturgass",
  "Amerikanske aksjer · forsinkede referansekurser"
 ],
 "da": [
  "Pause",
  "Fortsæt",
  "Dagens viden",
  "Små skridt fører til reel fremgang.",
  "10 % af et tal er tallet divideret med 10.",
  "Brug et nyt ord i en sætning for at huske det bedre.",
  "Se frem i god tid for at forberede et blødt stop.",
  "Bier transporterer pollen mellem blomster.",
  "Vand understøtter kroppens normale funktioner.",
  "1 liter = 1000 milliliter.",
  "I planen er vinkelsummen i en trekant 180°.",
  "Et godt spørgsmål åbner en ny dør.",
  "Et soldøgn varer cirka 24 timer.",
  "At lytte opmærksomt er en del af en respektfuld samtale.",
  "En blockchain forbinder poster i en række blokke.",
  "I dag",
  "Vejr",
  "Ulæste notifikationer",
  "Referencevalutakurser",
  "Indlæser…",
  "Ikke tilgængelig",
  "Forældede data",
  "Sollyset bruger i gennemsnit omkring 8 minutter og 20 sekunder på at nå Jorden.",
  "Et lysår er en afstandsenhed, ikke en tidsenhed.",
  "Kryptovalutaer · 24 t",
  "Ædelmetaller",
  "USD/troy ounce",
  "Guld",
  "Sølv",
  "Platin",
  "Palladium",
  "Råolie · senest offentliggjorte spotpriser",
  "USD/tønde",
  "Naturgas",
  "Amerikanske aktier · forsinkede referencekurser"
 ],
 "fi": [
  "Tauko",
  "Jatka",
  "Päivän tieto",
  "Pienet askeleet johtavat todelliseen edistykseen.",
  "10 % luvusta saadaan jakamalla luku kymmenellä.",
  "Käytä uutta sanaa lauseessa, jotta muistaisit sen paremmin.",
  "Katso ajoissa eteenpäin valmistautuaksesi tasaisen pehmeään pysähdykseen.",
  "Mehiläiset kuljettavat siitepölyä kukkien välillä.",
  "Vesi tukee kehon normaaleja toimintoja.",
  "1 litra = 1000 millilitraa.",
  "Tasossa kolmion kulmien summa on 180°.",
  "Hyvä kysymys avaa uuden oven.",
  "Aurinkovuorokausi kestää noin 24 tuntia.",
  "Tarkkaavainen kuunteleminen kuuluu kunnioittavaan keskusteluun.",
  "Lohkoketju yhdistää tietueet lohkojen ketjuksi.",
  "Tänään",
  "Sää",
  "Lukemattomat ilmoitukset",
  "Valuuttakurssien viitearvot",
  "Ladataan…",
  "Ei saatavilla",
  "Vanhentuneet tiedot",
  "Auringon valo saavuttaa Maan keskimäärin noin 8 minuutissa ja 20 sekunnissa.",
  "Valovuosi on etäisyyden eikä ajan yksikkö.",
  "Kryptovaluutat · 24 h",
  "Jalometallit",
  "USD/troy-unssi",
  "Kulta",
  "Hopea",
  "Platina",
  "Palladium",
  "Raakaöljy · viimeisimmät julkaistut spot-hinnat",
  "USD/tynnyri",
  "Maakaasu",
  "Yhdysvaltain osakkeet · viivästetyt viitehinnat"
 ],
 "et": [
  "Paus",
  "Jätka",
  "Päeva teadmine",
  "Väikesed sammud viivad tõelise edenemiseni.",
  "10% arvust on see arv jagatud kümnega.",
  "Kasuta uut sõna lauses, et seda paremini meelde jätta.",
  "Vaata varakult ette, et valmistuda sujuvaks peatumiseks.",
  "Mesilased kannavad õietolmu õite vahel.",
  "Vesi toetab keha normaalset talitlust.",
  "1 liiter = 1000 milliliitrit.",
  "Tasandil on kolmnurga nurkade summa 180°.",
  "Hea küsimus avab uue ukse.",
  "Päikeseööpäev kestab umbes 24 tundi.",
  "Tähelepanelik kuulamine on osa lugupidavast vestlusest.",
  "Plokiahel ühendab kirjed plokkide jadaks.",
  "Täna",
  "Ilm",
  "Lugemata teated",
  "Võrdluskursid",
  "Laadimine…",
  "Pole saadaval",
  "Vananenud andmed",
  "Päikesevalgusel kulub Maale jõudmiseks keskmiselt umbes 8 minutit ja 20 sekundit.",
  "Valgusaasta on kauguse, mitte aja ühik.",
  "Krüptovaluutad · 24 t",
  "Väärismetallid",
  "USD/troy unts",
  "Kuld",
  "Hõbe",
  "Plaatina",
  "Pallaadium",
  "Toornafta · viimati avaldatud hetkehinnad",
  "USD/barrel",
  "Maagaas",
  "USA aktsiad · hilinenud võrdlushinnad"
 ],
 "lv": [
  "Pauze",
  "Turpināt",
  "Dienas zināšanas",
  "Mazi soļi ved pie patiesa progresa.",
  "10% no skaitļa ir šis skaitlis dalīts ar 10.",
  "Lieto jaunu vārdu teikumā, lai to labāk atcerētos.",
  "Skaties uz priekšu laikus, lai sagatavotos vienmērīgai apstāšanās reizei.",
  "Bites pārnēsā ziedputekšņus starp ziediem.",
  "Ūdens veicina normālas organisma funkcijas.",
  "1 litrs = 1000 mililitri.",
  "Plaknē trijstūra leņķu summa ir 180°.",
  "Labs jautājums atver jaunas durvis.",
  "Saules diennakts ilgst aptuveni 24 stundas.",
  "Uzmanīga klausīšanās ir cieņpilnas sarunas daļa.",
  "Blokķēde savieno ierakstus bloku virknē.",
  "Šodien",
  "Laikapstākļi",
  "Nelasīti paziņojumi",
  "Valūtu atsauces kursi",
  "Ielādē…",
  "Nav pieejams",
  "Novecojuši dati",
  "Saules gaisma sasniedz Zemi vidēji aptuveni 8 minūtēs un 20 sekundēs.",
  "Gaismas gads ir attāluma, nevis laika mērvienība.",
  "Kriptovalūtas · 24 h",
  "Dārgmetāli",
  "USD/trojas unce",
  "Zelts",
  "Sudrabs",
  "Platīns",
  "Pallādijs",
  "Jēlnafta · pēdējās publicētās tūlītējo darījumu cenas",
  "USD/barels",
  "Dabasgāze",
  "ASV akcijas · aizkavētas atsauces cenas"
 ],
 "lt": [
  "Pristabdyti",
  "Tęsti",
  "Dienos žinios",
  "Maži žingsniai veda į tikrą pažangą.",
  "10 % skaičiaus gaunama šį skaičių padalijus iš 10.",
  "Pavartok naują žodį sakinyje, kad geriau jį įsimintum.",
  "Žvelk į priekį iš anksto, kad pasiruoštum sklandžiai sustoti.",
  "Bitės perneša žiedadulkes tarp žiedų.",
  "Vanduo palaiko normalias organizmo funkcijas.",
  "1 litras = 1000 mililitrų.",
  "Plokštumoje trikampio kampų suma yra 180°.",
  "Geras klausimas atveria naujas duris.",
  "Saulės para trunka apie 24 valandas.",
  "Atidus klausymasis yra pagarbaus bendravimo dalis.",
  "Blokų grandinė sujungia įrašus į blokų seką.",
  "Šiandien",
  "Orai",
  "Neskaityti pranešimai",
  "Orientaciniai valiutų kursai",
  "Įkeliama…",
  "Nepasiekiama",
  "Pasenę duomenys",
  "Saulės šviesa Žemę pasiekia vidutiniškai maždaug per 8 minutes ir 20 sekundžių.",
  "Šviesmetis yra atstumo, o ne laiko matavimo vienetas.",
  "Kriptovaliutos · 24 val.",
  "Taurieji metalai",
  "USD/Trojos uncija",
  "Auksas",
  "Sidabras",
  "Platina",
  "Paladis",
  "Žalia nafta · naujausios paskelbtos neatidėliotinų sandorių kainos",
  "USD/barelis",
  "Gamtinės dujos",
  "JAV akcijos · vėluojančios orientacinės kainos"
 ],
 "cs": [
  "Pozastavit",
  "Pokračovat",
  "Poznatek dne",
  "Malé kroky vedou ke skutečnému pokroku.",
  "10 % čísla je toto číslo dělené deseti.",
  "Použij nové slovo ve větě, abys si ho lépe zapamatoval.",
  "Dívej se včas dopředu, abys byl připraven plynule zastavit.",
  "Včely přenášejí pyl mezi květy.",
  "Voda podporuje normální fungování organismu.",
  "1 litr = 1000 mililitrů.",
  "V rovině je součet úhlů trojúhelníku 180°.",
  "Dobrá otázka otevírá nové dveře.",
  "Sluneční den trvá přibližně 24 hodin.",
  "Pozorné naslouchání je součástí uctivé konverzace.",
  "Blockchain spojuje záznamy do posloupnosti bloků.",
  "Dnes",
  "Počasí",
  "Nepřečtená oznámení",
  "Referenční směnné kurzy",
  "Načítání…",
  "Nedostupné",
  "Zastaralé údaje",
  "Sluneční světlo dosáhne Země v průměru přibližně za 8 minut a 20 sekund.",
  "Světelný rok je jednotka vzdálenosti, nikoli času.",
  "Kryptoměny · 24 h",
  "Drahé kovy",
  "USD/trojská unce",
  "Zlato",
  "Stříbro",
  "Platina",
  "Palladium",
  "Ropa · poslední zveřejněné spotové ceny",
  "USD/barel",
  "Zemní plyn",
  "Akcie USA · zpožděné referenční ceny"
 ],
 "sk": [
  "Pozastaviť",
  "Pokračovať",
  "Poznatok dňa",
  "Malé kroky vedú k skutočnému pokroku.",
  "10 % čísla je toto číslo delené desiatimi.",
  "Použi nové slovo vo vete, aby si si ho lepšie zapamätal.",
  "Pozeraj sa včas dopredu, aby si sa pripravil na plynulé zastavenie.",
  "Včely prenášajú peľ medzi kvetmi.",
  "Voda podporuje normálne fungovanie organizmu.",
  "1 liter = 1000 mililitrov.",
  "V rovine je súčet uhlov trojuholníka 180°.",
  "Dobrá otázka otvára nové dvere.",
  "Slnečný deň trvá približne 24 hodín.",
  "Pozorné počúvanie je súčasťou úctivej konverzácie.",
  "Blockchain spája záznamy do postupnosti blokov.",
  "Dnes",
  "Počasie",
  "Neprečítané oznámenia",
  "Referenčné výmenné kurzy",
  "Načítava sa…",
  "Nedostupné",
  "Zastarané údaje",
  "Slnečné svetlo dorazí na Zem v priemere približne za 8 minút a 20 sekúnd.",
  "Svetelný rok je jednotka vzdialenosti, nie času.",
  "Kryptomeny · 24 h",
  "Drahé kovy",
  "USD/trójska unca",
  "Zlato",
  "Striebro",
  "Platina",
  "Paládium",
  "Ropa · posledné zverejnené spotové ceny",
  "USD/barel",
  "Zemný plyn",
  "Akcie USA · oneskorené referenčné ceny"
 ],
 "hu": [
  "Szünet",
  "Folytatás",
  "A nap ismerete",
  "A kis lépések valódi fejlődéshez vezetnek.",
  "Egy szám 10%-a a szám osztva tízzel.",
  "Használj egy új szót mondatban, hogy jobban megjegyezd.",
  "Nézz előre időben, hogy felkészülj a sima megállásra.",
  "A méhek virágport visznek a virágok között.",
  "A víz támogatja a szervezet normális működését.",
  "1 liter = 1000 milliliter.",
  "A síkban a háromszög szögeinek összege 180°.",
  "Egy jó kérdés új ajtót nyit.",
  "Egy szoláris nap körülbelül 24 óráig tart.",
  "A figyelmes hallgatás a tiszteletteljes beszélgetés része.",
  "A blokklánc blokkok sorozatába kapcsolja az adatokat.",
  "Ma",
  "Időjárás",
  "Olvasatlan értesítések",
  "Referencia-devizaárfolyamok",
  "Betöltés…",
  "Nem elérhető",
  "Elavult adatok",
  "A napfény átlagosan körülbelül 8 perc 20 másodperc alatt éri el a Földet.",
  "A fényév a távolság, nem az idő mértékegysége.",
  "Kriptovaluták · 24 óra",
  "Nemesfémek",
  "USD/troy uncia",
  "Arany",
  "Ezüst",
  "Platina",
  "Palládium",
  "Nyersolaj · legutóbb közzétett azonnali árak",
  "USD/hordó",
  "Földgáz",
  "Amerikai részvények · késleltetett referenciaárak"
 ],
 "bg": [
  "Пауза",
  "Продължи",
  "Знание на деня",
  "Малките стъпки водят до истински напредък.",
  "10% от число е това число, разделено на 10.",
  "Използвай нова дума в изречение, за да я запомниш по-добре.",
  "Гледай напред навреме, за да се подготвиш за плавно спиране.",
  "Пчелите пренасят прашец между цветята.",
  "Водата подпомага нормалното функциониране на организма.",
  "1 литър = 1000 милилитра.",
  "В равнината сборът на ъглите на триъгълник е 180°.",
  "Добрият въпрос отваря нова врата.",
  "Слънчевото денонощие продължава около 24 часа.",
  "Внимателното слушане е част от уважителния разговор.",
  "Блокчейнът свързва записи в последователност от блокове.",
  "Днес",
  "Времето",
  "Непрочетени известия",
  "Референтни валутни курсове",
  "Зарежда се…",
  "Недостъпно",
  "Остарели данни",
  "Слънчевата светлина достига Земята средно за около 8 минути и 20 секунди.",
  "Светлинната година е единица за разстояние, а не за време.",
  "Криптовалути · 24 ч.",
  "Благородни метали",
  "USD/тройунция",
  "Злато",
  "Сребро",
  "Платина",
  "Паладий",
  "Суров петрол · последни публикувани спот цени",
  "USD/барел",
  "Природен газ",
  "Американски акции · забавени ориентировъчни цени"
 ],
 "hr": [
  "Pauza",
  "Nastavi",
  "Znanje dana",
  "Mali koraci vode do stvarnog napretka.",
  "10 % broja je taj broj podijeljen s 10.",
  "Upotrijebi novu riječ u rečenici kako bi je bolje zapamtio.",
  "Gledaj unaprijed na vrijeme kako bi se pripremio za glatko zaustavljanje.",
  "Pčele prenose pelud između cvjetova.",
  "Voda podupire normalne tjelesne funkcije.",
  "1 litra = 1000 mililitara.",
  "U ravnini zbroj kutova trokuta iznosi 180°.",
  "Dobro pitanje otvara nova vrata.",
  "Sunčev dan traje oko 24 sata.",
  "Pažljivo slušanje dio je razgovora s poštovanjem.",
  "Blockchain povezuje zapise u niz blokova.",
  "Danas",
  "Vrijeme",
  "Nepročitane obavijesti",
  "Referentni tečajevi",
  "Učitavanje…",
  "Nije dostupno",
  "Zastarjeli podaci",
  "Sunčeva svjetlost do Zemlje u prosjeku stiže za oko 8 minuta i 20 sekundi.",
  "Svjetlosna godina je jedinica udaljenosti, a ne vremena.",
  "Kriptovalute · 24 h",
  "Plemeniti metali",
  "USD/trojska unca",
  "Zlato",
  "Srebro",
  "Platina",
  "Paladij",
  "Sirova nafta · posljednje objavljene spot cijene",
  "USD/barel",
  "Prirodni plin",
  "Američke dionice · odgođene referentne cijene"
 ],
 "sr": [
  "Пауза",
  "Настави",
  "Знање дана",
  "Мали кораци воде до стварног напретка.",
  "10% броја је тај број подељен са 10.",
  "Употреби нову реч у реченици да је боље запамтиш.",
  "Гледај унапред на време да се припремиш за глатко заустављање.",
  "Пчеле преносе полен између цветова.",
  "Вода подржава нормалне функције организма.",
  "1 литар = 1000 милилитара.",
  "У равни збир углова троугла износи 180°.",
  "Добро питање отвара нова врата.",
  "Сунчев дан траје око 24 сата.",
  "Пажљиво слушање део је разговора с поштовањем.",
  "Блокчејн повезује записе у низ блокова.",
  "Данас",
  "Време",
  "Непрочитана обавештења",
  "Референтни девизни курсеви",
  "Учитавање…",
  "Недоступно",
  "Застарели подаци",
  "Сунчева светлост стиже до Земље у просеку за око 8 минута и 20 секунди.",
  "Светлосна година је јединица удаљености, а не времена.",
  "Криптовалуте · 24 ч.",
  "Племенити метали",
  "USD/тројска унца",
  "Злато",
  "Сребро",
  "Платина",
  "Паладијум",
  "Сирова нафта · последње објављене спот цене",
  "USD/барел",
  "Природни гас",
  "Америчке акције · одложене референтне цене"
 ],
 "sl": [
  "Premor",
  "Nadaljuj",
  "Znanje dneva",
  "Majhni koraki vodijo do resničnega napredka.",
  "10 % števila je to število, deljeno z 10.",
  "Uporabi novo besedo v povedi, da si jo lažje zapomniš.",
  "Pravočasno poglej naprej, da se pripraviš na gladko ustavljanje.",
  "Čebele prenašajo cvetni prah med cvetovi.",
  "Voda podpira normalno delovanje telesa.",
  "1 liter = 1000 mililitrov.",
  "V ravnini je vsota kotov trikotnika 180°.",
  "Dobro vprašanje odpira nova vrata.",
  "Sončev dan traja približno 24 ur.",
  "Pozorno poslušanje je del spoštljivega pogovora.",
  "Veriga blokov povezuje zapise v zaporedje blokov.",
  "Danes",
  "Vreme",
  "Neprebrana obvestila",
  "Referenčni devizni tečaji",
  "Nalaganje…",
  "Ni na voljo",
  "Zastareli podatki",
  "Sončna svetloba doseže Zemljo v povprečju v približno 8 minutah in 20 sekundah.",
  "Svetlobno leto je enota za razdaljo, ne za čas.",
  "Kriptovalute · 24 h",
  "Plemenite kovine",
  "USD/troy unča",
  "Zlato",
  "Srebro",
  "Platina",
  "Paladij",
  "Surova nafta · zadnje objavljene promptne cene",
  "USD/sod",
  "Zemeljski plin",
  "Ameriške delnice · referenčne cene z zamikom"
 ],
 "zh": [
  "暂停",
  "继续",
  "每日知识",
  "小小的步伐带来真正的进步。",
  "一个数的 10% 等于该数除以 10。",
  "把新单词用在句子中，更容易记住它。",
  "提前观察前方，为平稳停车做好准备。",
  "蜜蜂在花朵之间传递花粉。",
  "水有助于维持身体正常功能。",
  "1 升 = 1000 毫升。",
  "在平面上，三角形内角和为 180°。",
  "一个好问题会打开一扇新门。",
  "一个太阳日大约为 24 小时。",
  "认真倾听是尊重他人、进行交流的一部分。",
  "区块链将记录连接成一系列区块。",
  "今天",
  "天气",
  "未读通知",
  "参考汇率",
  "加载中…",
  "暂不可用",
  "数据已过时",
  "太阳光平均约需 8 分 20 秒到达地球。",
  "光年是距离单位，而非时间单位。",
  "加密货币 · 24 小时",
  "贵金属",
  "美元/金衡盎司",
  "黄金",
  "白银",
  "铂金",
  "钯金",
  "原油 · 最新公布的现货价格",
  "美元/桶",
  "天然气",
  "美国股票 · 延迟参考价格"
 ],
 "ja": [
  "一時停止",
  "再開",
  "今日の知識",
  "小さな一歩が確かな前進につながる。",
  "ある数の10%は、その数を10で割った値です。",
  "新しい単語を文の中で使うと、覚えやすくなります。",
  "早めに前方を確認し、滑らかな停止に備えましょう。",
  "ミツバチは花から花へ花粉を運びます。",
  "水は身体の正常な機能を支えます。",
  "1リットル = 1000ミリリットル。",
  "平面上の三角形の内角の和は180°です。",
  "良い質問は新しい扉を開きます。",
  "太陽日は約24時間です。",
  "注意深く聞くことは、相手を尊重する会話の一部です。",
  "ブロックチェーンは記録を連続するブロックとしてつなぎます。",
  "今日",
  "天気",
  "未読の通知",
  "参考為替レート",
  "読み込み中…",
  "取得できません",
  "古いデータ",
  "太陽の光が地球に届くまで平均約8分20秒かかります。",
  "光年は時間ではなく距離の単位です。",
  "暗号資産 · 24時間",
  "貴金属",
  "米ドル/トロイオンス",
  "金",
  "銀",
  "プラチナ",
  "パラジウム",
  "原油 · 最新公表スポット価格",
  "米ドル/バレル",
  "天然ガス",
  "米国株式 · 遅延参考価格"
 ],
 "ko": [
  "일시 정지",
  "계속",
  "오늘의 지식",
  "작은 걸음이 진정한 발전으로 이어집니다.",
  "어떤 수의 10%는 그 수를 10으로 나눈 값입니다.",
  "새 단어를 문장에 사용하면 더 쉽게 기억할 수 있습니다.",
  "부드럽게 정차할 수 있도록 미리 앞을 살피세요.",
  "벌은 꽃에서 꽃으로 꽃가루를 옮깁니다.",
  "물은 신체의 정상적인 기능을 돕습니다.",
  "1리터 = 1000밀리리터.",
  "평면에서 삼각형의 내각의 합은 180°입니다.",
  "좋은 질문은 새로운 문을 엽니다.",
  "태양일은 약 24시간입니다.",
  "주의 깊게 듣는 것은 존중하는 대화의 일부입니다.",
  "블록체인은 기록을 일련의 블록으로 연결합니다.",
  "오늘",
  "날씨",
  "읽지 않은 알림",
  "참고 환율",
  "불러오는 중…",
  "사용할 수 없음",
  "오래된 데이터",
  "태양빛이 지구에 도달하는 데 평균 약 8분 20초가 걸립니다.",
  "광년은 시간이 아니라 거리의 단위입니다.",
  "암호화폐 · 24시간",
  "귀금속",
  "USD/트로이온스",
  "금",
  "은",
  "백금",
  "팔라듐",
  "원유 · 최근 발표된 현물 가격",
  "USD/배럴",
  "천연가스",
  "미국 주식 · 지연 참고 가격"
 ],
 "hi": [
  "रोकें",
  "जारी रखें",
  "आज का ज्ञान",
  "छोटे कदम वास्तविक प्रगति की ओर ले जाते हैं।",
  "किसी संख्या का 10% उस संख्या को 10 से भाग देने के बराबर है।",
  "किसी नए शब्द को वाक्य में इस्तेमाल करें ताकि उसे बेहतर याद रख सकें।",
  "सहज रूप से रुकने की तैयारी के लिए पहले से आगे देखें।",
  "मधुमक्खियाँ फूलों के बीच पराग ले जाती हैं।",
  "पानी शरीर के सामान्य कार्यों में सहायक है।",
  "1 लीटर = 1000 मिलीलीटर।",
  "समतल में त्रिभुज के कोणों का योग 180° होता है।",
  "एक अच्छा सवाल नया दरवाज़ा खोलता है।",
  "एक सौर दिवस लगभग 24 घंटे का होता है।",
  "ध्यान से सुनना सम्मानपूर्ण बातचीत का हिस्सा है।",
  "ब्लॉकचेन रिकॉर्ड को ब्लॉक की एक श्रृंखला में जोड़ता है।",
  "आज",
  "मौसम",
  "अपठित सूचनाएँ",
  "संदर्भ विनिमय दरें",
  "लोड हो रहा है…",
  "उपलब्ध नहीं",
  "पुराने आँकड़े",
  "सूर्य का प्रकाश औसतन लगभग 8 मिनट 20 सेकंड में पृथ्वी तक पहुँचता है।",
  "प्रकाश वर्ष दूरी की इकाई है, समय की नहीं।",
  "क्रिप्टोकरेंसी · 24 घंटे",
  "कीमती धातुएँ",
  "USD/ट्रॉय औंस",
  "सोना",
  "चाँदी",
  "प्लैटिनम",
  "पैलेडियम",
  "कच्चा तेल · नवीनतम प्रकाशित हाज़िर भाव",
  "USD/बैरल",
  "प्राकृतिक गैस",
  "अमेरिकी शेयर · विलंबित संदर्भ भाव"
 ],
 "id": [
  "Jeda",
  "Lanjutkan",
  "Pengetahuan hari ini",
  "Langkah kecil membawa kemajuan nyata.",
  "10% dari suatu bilangan sama dengan bilangan itu dibagi 10.",
  "Gunakan kata baru dalam kalimat agar lebih mudah mengingatnya.",
  "Lihat ke depan lebih awal agar siap berhenti dengan mulus.",
  "Lebah membawa serbuk sari antarbunga.",
  "Air mendukung fungsi tubuh yang normal.",
  "1 liter = 1000 mililiter.",
  "Pada bidang datar, jumlah sudut segitiga adalah 180°.",
  "Pertanyaan yang baik membuka pintu baru.",
  "Satu hari matahari berlangsung sekitar 24 jam.",
  "Mendengarkan dengan saksama adalah bagian dari percakapan yang saling menghormati.",
  "Blockchain menghubungkan catatan dalam rangkaian blok.",
  "Hari ini",
  "Cuaca",
  "Notifikasi belum dibaca",
  "Kurs valuta referensi",
  "Memuat…",
  "Tidak tersedia",
  "Data kedaluwarsa",
  "Cahaya dari Matahari rata-rata membutuhkan sekitar 8 menit 20 detik untuk mencapai Bumi.",
  "Tahun cahaya adalah satuan jarak, bukan waktu.",
  "Kripto · 24 jam",
  "Logam mulia",
  "USD/ons troy",
  "Emas",
  "Perak",
  "Platina",
  "Paladium",
  "Minyak mentah · harga spot terbaru yang dipublikasikan",
  "USD/barel",
  "Gas alam",
  "Saham AS · harga referensi tertunda"
 ],
 "vi": [
  "Tạm dừng",
  "Tiếp tục",
  "Kiến thức hôm nay",
  "Những bước nhỏ tạo nên tiến bộ thực sự.",
  "10% của một số bằng số đó chia cho 10.",
  "Dùng từ mới trong câu để ghi nhớ tốt hơn.",
  "Quan sát phía trước từ sớm để chuẩn bị dừng xe êm ái.",
  "Ong mang phấn hoa từ hoa này sang hoa khác.",
  "Nước hỗ trợ các chức năng bình thường của cơ thể.",
  "1 lít = 1000 mililít.",
  "Trên mặt phẳng, tổng các góc của một tam giác bằng 180°.",
  "Một câu hỏi hay mở ra cánh cửa mới.",
  "Một ngày mặt trời kéo dài khoảng 24 giờ.",
  "Lắng nghe chăm chú là một phần của cuộc trò chuyện tôn trọng nhau.",
  "Blockchain liên kết các bản ghi thành chuỗi khối.",
  "Hôm nay",
  "Thời tiết",
  "Thông báo chưa đọc",
  "Tỷ giá tham chiếu",
  "Đang tải…",
  "Không có dữ liệu",
  "Dữ liệu đã cũ",
  "Ánh sáng Mặt Trời mất trung bình khoảng 8 phút 20 giây để đến Trái Đất.",
  "Năm ánh sáng là đơn vị đo khoảng cách, không phải thời gian.",
  "Tiền mã hóa · 24 giờ",
  "Kim loại quý",
  "USD/ounce troy",
  "Vàng",
  "Bạc",
  "Bạch kim",
  "Palladium",
  "Dầu thô · giá giao ngay mới nhất đã công bố",
  "USD/thùng",
  "Khí tự nhiên",
  "Cổ phiếu Mỹ · giá tham chiếu có độ trễ"
 ],
 "th": [
  "หยุดชั่วคราว",
  "เล่นต่อ",
  "ความรู้ประจำวัน",
  "ก้าวเล็ก ๆ นำไปสู่ความก้าวหน้าอย่างแท้จริง",
  "10% ของจำนวนหนึ่งเท่ากับจำนวนนั้นหารด้วย 10",
  "ลองใช้คำศัพท์ใหม่ในประโยคเพื่อให้จำได้ดีขึ้น",
  "มองไปข้างหน้าตั้งแต่เนิ่น ๆ เพื่อเตรียมหยุดรถอย่างนุ่มนวล",
  "ผึ้งนำละอองเรณูจากดอกหนึ่งไปสู่อีกดอกหนึ่ง",
  "น้ำช่วยสนับสนุนการทำงานตามปกติของร่างกาย",
  "1 ลิตร = 1000 มิลลิลิตร",
  "บนระนาบ ผลรวมมุมภายในของสามเหลี่ยมเท่ากับ 180°",
  "คำถามที่ดีเปิดประตูบานใหม่",
  "หนึ่งวันสุริยะมีระยะเวลาประมาณ 24 ชั่วโมง",
  "การฟังอย่างตั้งใจเป็นส่วนหนึ่งของการสนทนาที่ให้เกียรติกัน",
  "บล็อกเชนเชื่อมโยงข้อมูลเป็นลำดับของบล็อก",
  "วันนี้",
  "สภาพอากาศ",
  "การแจ้งเตือนที่ยังไม่ได้อ่าน",
  "อัตราแลกเปลี่ยนอ้างอิง",
  "กำลังโหลด…",
  "ไม่พร้อมใช้งาน",
  "ข้อมูลเก่า",
  "แสงอาทิตย์เดินทางมาถึงโลกโดยเฉลี่ยประมาณ 8 นาที 20 วินาที",
  "ปีแสงเป็นหน่วยวัดระยะทาง ไม่ใช่เวลา",
  "คริปโทเคอร์เรนซี · 24 ชม.",
  "โลหะมีค่า",
  "USD/ทรอยออนซ์",
  "ทองคำ",
  "เงิน",
  "แพลทินัม",
  "แพลเลเดียม",
  "น้ำมันดิบ · ราคาตลาดจรล่าสุดที่เผยแพร่",
  "USD/บาร์เรล",
  "ก๊าซธรรมชาติ",
  "หุ้นสหรัฐฯ · ราคาอ้างอิงแบบล่าช้า"
 ],
 "no": [
  "Pause",
  "Fortsett",
  "Dagens kunnskap",
  "Små skritt fører til reell fremgang.",
  "10 % av et tall er tallet delt på 10.",
  "Bruk et nytt ord i en setning for å huske det bedre.",
  "Se fremover i god tid for å forberede en myk stopp.",
  "Bier frakter pollen mellom blomster.",
  "Vann støtter kroppens normale funksjoner.",
  "1 liter = 1000 milliliter.",
  "I planet er vinkelsummen i en trekant 180°.",
  "Et godt spørsmål åpner en ny dør.",
  "Et soldøgn varer omtrent 24 timer.",
  "Å lytte oppmerksomt er en del av en respektfull samtale.",
  "En blokkjede kobler poster i en rekke blokker.",
  "I dag",
  "Vær",
  "Uleste varsler",
  "Referansevalutakurser",
  "Laster…",
  "Ikke tilgjengelig",
  "Utdaterte data",
  "Sollyset bruker i gjennomsnitt rundt 8 minutter og 20 sekunder på å nå jorden.",
  "Et lysår er en avstandsenhet, ikke en tidsenhet.",
  "Kryptovaluta · 24 t",
  "Edelmetaller",
  "USD/troy unse",
  "Gull",
  "Sølv",
  "Platina",
  "Palladium",
  "Råolje · sist publiserte spotpriser",
  "USD/fat",
  "Naturgass",
  "Amerikanske aksjer · forsinkede referansekurser"
 ],
 "fa": [
  "مکث",
  "ادامه",
  "دانستنی امروز",
  "قدم‌های کوچک به پیشرفت واقعی می‌انجامند.",
  "۱۰٪ یک عدد برابر با آن عدد تقسیم بر ۱۰ است.",
  "برای به‌خاطر سپردن بهتر یک واژهٔ جدید، آن را در جمله به کار ببرید.",
  "از قبل به جلو نگاه کنید تا برای توقف نرم آماده باشید.",
  "زنبورها گرده را میان گل‌ها جابه‌جا می‌کنند.",
  "آب به عملکرد طبیعی بدن کمک می‌کند.",
  "۱ لیتر = ۱۰۰۰ میلی‌لیتر.",
  "در هندسهٔ مسطح، مجموع زاویه‌های مثلث ۱۸۰ درجه است.",
  "یک پرسش خوب دری تازه می‌گشاید.",
  "یک شبانه‌روز خورشیدی تقریباً ۲۴ ساعت طول می‌کشد.",
  "با دقت گوش دادن بخشی از گفت‌وگوی محترمانه است.",
  "زنجیرهٔ بلوکی داده‌ها را در دنباله‌ای از بلوک‌های به‌هم‌پیوسته ثبت می‌کند.",
  "امروز",
  "آب‌وهوا",
  "اعلان‌های خوانده‌نشده",
  "نرخ‌های مرجع ارز",
  "در حال بارگیری…",
  "در دسترس نیست",
  "داده‌های قدیمی",
  "نور خورشید به‌طور متوسط حدود ۸ دقیقه و ۲۰ ثانیه طول می‌کشد تا به زمین برسد.",
  "سال نوری واحد فاصله است، نه زمان.",
  "رمزارزها · ۲۴ ساعت",
  "فلزات گران‌بها",
  "USD/اونس تروا",
  "طلا",
  "نقره",
  "پلاتین",
  "پالادیوم",
  "نفت خام · آخرین قیمت‌های نقدی منتشرشده",
  "USD/بشکه",
  "گاز طبیعی",
  "سهام آمریکا · قیمت‌های مرجع با تأخیر"
 ],
 "bn": [
  "বিরতি",
  "চালিয়ে যান",
  "আজকের জ্ঞান",
  "ছোট পদক্ষেপই প্রকৃত অগ্রগতির দিকে নিয়ে যায়।",
  "কোনো সংখ্যার ১০% হলো সংখ্যাটিকে ১০ দিয়ে ভাগ করার ফল।",
  "নতুন শব্দ মনে রাখতে সেটি বাক্যে ব্যবহার করুন।",
  "মসৃণভাবে থামার প্রস্তুতি নিতে আগেভাগে সামনের দিকে তাকান।",
  "মৌমাছি ফুলে ফুলে পরাগ বহন করে।",
  "পানি দেহের স্বাভাবিক কার্যক্রমে সহায়তা করে।",
  "১ লিটার = ১০০০ মিলিলিটার।",
  "সমতলে ত্রিভুজের কোণগুলোর যোগফল ১৮০°।",
  "একটি ভালো প্রশ্ন নতুন দরজা খুলে দেয়।",
  "একটি সৌর দিন প্রায় ২৪ ঘণ্টা দীর্ঘ।",
  "মনোযোগ দিয়ে শোনা সম্মানজনক কথোপকথনের অংশ।",
  "ব্লকচেইন ধারাবাহিক সংযুক্ত ব্লকে তথ্য সংরক্ষণ করে।",
  "আজ",
  "আবহাওয়া",
  "অপঠিত বিজ্ঞপ্তি",
  "রেফারেন্স বিনিময় হার",
  "লোড হচ্ছে…",
  "উপলব্ধ নয়",
  "পুরোনো তথ্য",
  "সূর্যের আলো পৃথিবীতে পৌঁছাতে গড়ে প্রায় ৮ মিনিট ২০ সেকেন্ড লাগে।",
  "আলোকবর্ষ দূরত্বের একক, সময়ের নয়।",
  "ক্রিপ্টো · ২৪ ঘণ্টা",
  "মূল্যবান ধাতু",
  "USD/ট্রয় আউন্স",
  "সোনা",
  "রূপা",
  "প্ল্যাটিনাম",
  "প্যালাডিয়াম",
  "অপরিশোধিত তেল · সর্বশেষ প্রকাশিত স্পট মূল্য",
  "USD/ব্যারেল",
  "প্রাকৃতিক গ্যাস",
  "যুক্তরাষ্ট্রের শেয়ার · বিলম্বিত রেফারেন্স মূল্য"
 ],
 "ur": [
  "وقفہ",
  "جاری رکھیں",
  "آج کا علم",
  "چھوٹے قدم حقیقی پیش رفت کی طرف لے جاتے ہیں۔",
  "کسی عدد کا ۱۰٪ اس عدد کو ۱۰ سے تقسیم کرنے کے برابر ہے۔",
  "نیا لفظ بہتر یاد رکھنے کے لیے اسے جملے میں استعمال کریں۔",
  "آرام سے رکنے کی تیاری کے لیے پہلے سے آگے کی طرف دیکھیں۔",
  "شہد کی مکھیاں پھولوں کے درمیان زرِ گل منتقل کرتی ہیں۔",
  "پانی جسم کے معمول کے افعال میں مدد کرتا ہے۔",
  "۱ لیٹر = ۱۰۰۰ ملی لیٹر۔",
  "سطح پر مثلث کے زاویوں کا مجموعہ ۱۸۰° ہوتا ہے۔",
  "ایک اچھا سوال نیا دروازہ کھولتا ہے۔",
  "ایک شمسی دن تقریباً ۲۴ گھنٹوں کا ہوتا ہے۔",
  "توجہ سے سننا احترام پر مبنی گفتگو کا حصہ ہے۔",
  "بلاک چین ریکارڈز کو ایک دوسرے سے جڑے بلاکس کی ترتیب میں رکھتا ہے۔",
  "آج",
  "موسم",
  "نہ پڑھے گئے نوٹیفکیشن",
  "حوالہ جاتی شرحِ مبادلہ",
  "لوڈ ہو رہا ہے…",
  "دستیاب نہیں",
  "پرانے اعداد و شمار",
  "سورج کی روشنی اوسطاً ۸ منٹ ۲۰ سیکنڈ میں زمین تک پہنچتی ہے۔",
  "نوری سال فاصلے کی اکائی ہے، وقت کی نہیں۔",
  "کرپٹو کرنسیاں · ۲۴ گھنٹے",
  "قیمتی دھاتیں",
  "USD/ٹرائے اونس",
  "سونا",
  "چاندی",
  "پلاٹینم",
  "پیلیڈیم",
  "خام تیل · تازہ ترین شائع شدہ اسپاٹ قیمتیں",
  "USD/بیرل",
  "قدرتی گیس",
  "امریکی حصص · تاخیر سے موصول حوالہ جاتی قیمتیں"
 ],
 "fil": [
  "I-pause",
  "Ipagpatuloy",
  "Kaalaman ngayong araw",
  "Ang maliliit na hakbang ay humahantong sa tunay na pag-unlad.",
  "Ang 10% ng isang bilang ay ang bilang na hinati sa 10.",
  "Gamitin ang bagong salita sa pangungusap upang mas madaling matandaan.",
  "Tumingin nang maaga sa unahan upang makapaghanda sa maayos na paghinto.",
  "Naglilipat ng polen ang mga bubuyog mula sa isang bulaklak patungo sa iba.",
  "Sinusuportahan ng tubig ang normal na paggana ng katawan.",
  "1 litro = 1000 mililitro.",
  "Sa patag na heometriya, 180° ang kabuuan ng mga anggulo ng tatsulok.",
  "Ang isang magandang tanong ay nagbubukas ng bagong pinto.",
  "Ang isang araw na solar ay tumatagal nang humigit-kumulang 24 oras.",
  "Ang pakikinig nang mabuti ay bahagi ng magalang na pag-uusap.",
  "Iniuugnay ng blockchain ang mga tala sa sunud-sunod na bloke.",
  "Ngayong araw",
  "Panahon",
  "Mga hindi pa nababasang abiso",
  "Mga sangguniang palitan ng pera",
  "Naglo-load…",
  "Hindi magagamit",
  "Lumang datos",
  "Karaniwang umaabot sa Daigdig ang liwanag ng Araw sa loob ng 8 minuto at 20 segundo.",
  "Ang light-year ay yunit ng distansya, hindi ng oras.",
  "Kripto · 24 oras",
  "Mahahalagang metal",
  "USD/troy onsa",
  "Ginto",
  "Pilak",
  "Platinum",
  "Palladium",
  "Krusong langis · pinakahuling inilathalang presyong spot",
  "USD/bariles",
  "Likas na gas",
  "Mga sapi sa US · naantalang presyong sanggunian"
 ],
 "sw": [
  "Sitisha",
  "Endelea",
  "Maarifa ya leo",
  "Hatua ndogo huleta maendeleo ya kweli.",
  "Asilimia 10 ya namba ni namba hiyo ikigawanywa kwa 10.",
  "Tumia neno jipya katika sentensi ili kulikumbuka vizuri.",
  "Tazama mbele mapema ili kujiandaa kusimama kwa utulivu.",
  "Nyuki husafirisha chavua kati ya maua.",
  "Maji husaidia mwili kufanya kazi kwa kawaida.",
  "Lita 1 = mililita 1000.",
  "Katika jiometri ya tambarare, jumla ya pembe za pembetatu ni 180°.",
  "Swali zuri hufungua mlango mpya.",
  "Siku ya jua hudumu takribani saa 24.",
  "Kusikiliza kwa makini ni sehemu ya mazungumzo yenye heshima.",
  "Blockchain huunganisha rekodi katika mfululizo wa vitalu.",
  "Leo",
  "Hali ya hewa",
  "Arifa ambazo hazijasomwa",
  "Viwango vya marejeo vya ubadilishaji fedha",
  "Inapakia…",
  "Haipatikani",
  "Data ya zamani",
  "Mwanga wa Jua hufika Duniani kwa wastani baada ya dakika 8 na sekunde 20.",
  "Mwaka-nuru ni kipimo cha umbali, si cha muda.",
  "Sarafu za kripto · saa 24",
  "Madini ya thamani",
  "USD/aunsi ya troy",
  "Dhahabu",
  "Fedha",
  "Platinamu",
  "Paladiamu",
  "Mafuta ghafi · bei za hivi karibuni zilizochapishwa za soko la papo hapo",
  "USD/pipa",
  "Gesi asilia",
  "Hisa za Marekani · bei za marejeo zilizochelewa"
 ]
};
  let metalsScriptURL='',energyScriptURL='',stockWidgetURL='';try{const own=new URL(d.currentScript?.src||'',location.href);if(own.pathname.endsWith('/project-knowledge-ticker.js')){metalsScriptURL=new URL('knowledge-metals.js?v=9f17bae',own).href;energyScriptURL=new URL('knowledge-energy.js?v=7979134',own).href;}}catch{}
  const official=["en","uk","ru","ka","ar","hy","pl","ro","de","fr","es","it","pt","nl","sv","no","da","fi","cs","sk","hu","bg","el","tr","he","fa","az","kk","zh","ja","ko","hi","bn","ur","id","vi","th","fil","sw","sr"];
  const aliases={ua:'uk',nb:'no',tl:'fil'};
  const language=()=>{let raw=String(w.SLGlobalLanguage?.get?.()||w.SunlightLanguage?.get?.()||d.documentElement.lang||navigator.language||'en').toLowerCase().split('-')[0];return aliases[raw]||raw;};const locale=()=>words[language()]||words.en;
  const facts=[...Array.from({length:12},(_,i)=>i+3),22,23]; // 15=date, 16=weather, 17=unread, 18=FX; 22–23 are astrophysics.
  const baseCategories={3:'wisdom',4:'finance',5:'language',6:'driving',7:'animals',8:'health',9:'culinary',10:'math',11:'wisdom',12:'astronomy',13:'etiquette',14:'crypto',15:'date',16:'weather',17:'notice',18:'finance',22:'astronomy',23:'astronomy',24:'crypto',25:'metals',31:'energy',34:'stocks'};
  const extraRows=()=>{const pool=w.SLKnowledgeExtraFacts,l=language(),rows=pool?.[l]||(l==='no'?pool?.nb:null);return Array.isArray(rows)?rows:[];};
  const extraAt=id=>{if(typeof id!=='string'||!id.startsWith('extra:'))return null;const i=Number(id.slice(6));if(!Number.isInteger(i)||i<0||i>2000)return null;const row=extraRows()[i];return row&&typeof row.text==='string'&&row.text.trim()?row:null;};
  function allFacts(){
    const rows=extraRows(),en=w.SLKnowledgeExtraFacts?.en;
    // The shared corpus has these exact semantic duplicates at stable indices.
    // Retain standalone base facts when the current locale has no matching corpus.
    const duplicates=new Set();
    for(const [base,i,match] of [[10,0,/triangle.*180/i],[14,22,/blockchain.*blocks/i],[22,13,/sunlight.*8 minutes.*20 seconds/i]])if(extraAt('extra:'+i)&&match.test(en?.[i]?.text||''))duplicates.add(base);
    return facts.filter(id=>!duplicates.has(id)).concat(rows.slice(0,2001).flatMap((row,i)=>row&&typeof row.text==='string'&&row.text.trim()?['extra:'+i]:[]));
  }
  function category(id){const c=String(extraAt(id)?.category||baseCategories[id]||'general').toLowerCase();return ({astrophysics:'astronomy',space:'astronomy',mathematics:'math',cars:'driving',automotive:'driving',nutrition:'health',inspiration:'wisdom',motivation:'wisdom',currency:'finance',fx:'finance',blockchain:'crypto'})[c]||c;}
  let host=null,root=null,track=null,viewport=null,active=false,manual=false,inView=false,bag=[],queue=[],lastPicked=null,lastWeatherAttempt=0,lastFxAttempt=0,lastCryptoAttempt=0,lastMetalsAttempt=0,lastMetalsScriptAttempt=0,lastEnergyAttempt=0,lastEnergyScriptAttempt=0,metalsScriptPending=false,energyScriptPending=false,weatherStatus='idle',fxStatus='idle',cryptoStatus='idle',metalsStatus='idle',energyStatus='idle',lastUnreadCycle=0,lastCryptoCycle=0,lastMetalsCycle=0,lastEnergyCycle=0,lastStocksCycle=0,cycle=0,backupTimer=0,animationId=0;
  const motion=w.matchMedia?.('(prefers-reduced-motion: reduce)')||{matches:false};
  const random=arr=>arr[Math.floor(Math.random()*arr.length)];
  const noticeVisible=e=>!!(e&&!e.hidden&&!e.inert&&!e.disabled&&!e.closest?.('[hidden],[inert]')&&(!e.getClientRects||e.getClientRects().length));
  function unread(){
    let badge=d.getElementById('header-project-unread'),button=d.getElementById('header-project-notices'),raw='';
    if(noticeVisible(badge)&&noticeVisible(button)&&d.documentElement.classList.contains('lp-signed-in'))raw=badge.textContent.trim();
    if(!raw){button=d.getElementById('sl-holiday-notice-button');if(noticeVisible(button))raw=button.textContent.match(/\d+\+?/)?.[0]||'';}
    if(!raw){button=d.querySelector('#lp-shared-notice .portal-account-bell');badge=button?.querySelector('.portal-unread');if(noticeVisible(button)&&noticeVisible(badge))raw=badge.textContent.trim();}
    if(!raw){button=d.querySelector('#lp-shared-notice button[aria-label*="SunPoints notifications"]');if(noticeVisible(button)){const count=Array.from(button.querySelectorAll('.sl-central-badge,.sl-weather-badge')).filter(noticeVisible).reduce((sum,node)=>sum+Number(node.textContent.match(/\d+$/)?.[0]||0),0);if(count>0)raw=String(Math.min(count,99999));}}
    return /^(?:[1-9]\d{0,4})\+?$/.test(raw)?{number:raw,button}:null;
  }
  function weather(){try{const v=w.slWeatherTickerSnapshot?.();const temp=v?.temperature??v?.temp,at=v?.observedAt??v?.at;if(!v||typeof v.city!=='string'||!v.city.trim()||!Number.isFinite(temp)||Math.abs(temp)>100||!Number.isFinite(at)||Date.now()-at>1800000||Date.now()-at< -60000)return null;return {...v,temp};}catch{return null;}}
  const currencyOrder=['EUR','GBP','CHF','UAH','PLN','MDL'];
  function fx(){
    try {
      const v=w.slKnowledgeFxSnapshot?.(),rawAt=v?.updatedAt;
      if(!v||v.base!=='USD'||!v.rates||!Number.isFinite(rawAt))return null;
      const at=rawAt<1e12?rawAt*1000:rawAt;
      if(at<=0||at>Date.now()+60000)return null;
      const values=currencyOrder.flatMap(code=>Number.isFinite(v.rates[code])&&v.rates[code]>0?[[code,v.rates[code]]]:[]);
      if(!values.length)return null;
      return {values,at,stale:!!v.stale||Date.now()-at>3*86400000,source:v.source==='ExchangeRate-API'?'ExchangeRate-API':''};
    }catch{return null;}
  }
  const coinOrder=['BTC','ETH','BNB','SOL','XRP','TRUMP','PAXG','XAUT'];
  function crypto(){try{const v=w.slKnowledgeCryptoSnapshot?.(),updatedAt=v?.updatedAt,checkedAt=v?.checkedAt;if(!v||!Array.isArray(v.coins)||!Number.isFinite(updatedAt)||!Number.isFinite(checkedAt)||updatedAt<=0||checkedAt<=0||updatedAt>Date.now()+60000||checkedAt>Date.now()+60000||Date.now()-checkedAt>86400000)return null;const coins=coinOrder.flatMap(symbol=>{const c=v.coins.find(row=>row?.symbol===symbol);return c&&Number.isFinite(c.price)&&c.price>0&&Number.isFinite(c.change24h)?[{symbol,price:c.price,change24h:c.change24h}]:[]});return coins.length?{coins,at:updatedAt,stale:!!v.stale||Date.now()-updatedAt>900000||Date.now()-checkedAt>300000,source:v.source==='CoinLore'?'CoinLore':''}:null;}catch{return null;}}
  const metalOrder=['XAU','XAG','XPT','XPD'];
  function metals(){try{const v=w.slKnowledgeMetalsSnapshot?.();if(!v||!Array.isArray(v.quotes)||!Number.isFinite(v.checkedAt)||v.checkedAt<=0||v.checkedAt>Date.now()+60000||Date.now()-v.checkedAt>7*86400000)return null;const quotes=metalOrder.flatMap(symbol=>{const q=v.quotes.find(row=>row?.symbol===symbol);return q&&Number.isFinite(q.price)&&q.price>0&&Number.isFinite(q.updatedAt)&&q.updatedAt>0&&q.updatedAt<=Date.now()+60000&&Date.now()-q.updatedAt<7*86400000?[{symbol,price:q.price,at:q.updatedAt,stale:!!q.stale||Date.now()-q.updatedAt>3600000||Date.now()-v.checkedAt>3600000}]:[]});return quotes.length?{quotes,source:v.source==='Gold API'?'Gold API':''}:null;}catch{return null;}}
  const energyNames={"en":["North Sea crude oil","US crude oil, West Texas Intermediate","US natural gas benchmark","European liquefied natural gas","million British thermal units","megawatt-hour"],"uk":["нафта Північного моря","американська нафта West Texas Intermediate","газовий орієнтир США","європейський скраплений природний газ","мільйон британських теплових одиниць","мегават-година"],"ru":["нефть Северного моря","американская нефть West Texas Intermediate","газовый ориентир США","европейский сжиженный природный газ","миллион британских тепловых единиц","мегаватт-час"],"ka":["ჩრდილოეთის ზღვის ნედლი ნავთობი","აშშ-ის ნავთობი West Texas Intermediate","აშშ-ის ბუნებრივი აირის ფასის ორიენტირი","ევროპული თხევადი ბუნებრივი აირი","მილიონი ბრიტანული თერმული ერთეული","მეგავატსაათი"],"ar":["نفط بحر الشمال","النفط الأمريكي West Texas Intermediate","مؤشر الغاز الطبيعي الأمريكي","الغاز الطبيعي المسال الأوروبي","مليون وحدة حرارية بريطانية","ميغاواط ساعة"],"hy":["Հյուսիսային ծովի հում նավթ","ԱՄՆ հում նավթ՝ West Texas Intermediate","ԱՄՆ բնական գազի գնային հենանիշ","եվրոպական հեղուկացված բնական գազ","միլիոն բրիտանական ջերմային միավոր","մեգավատ-ժամ"],"pl":["ropa naftowa z Morza Północnego","amerykańska ropa West Texas Intermediate","amerykański benchmark gazu ziemnego","europejski skroplony gaz ziemny","milion brytyjskich jednostek cieplnych","megawatogodzina"],"ro":["țiței din Marea Nordului","țiței american West Texas Intermediate","reper american pentru gaze naturale","gaze naturale lichefiate din Europa","milion de unități termice britanice","megawatt-oră"],"de":["Rohöl aus der Nordsee","US-Rohöl West Texas Intermediate","US-Erdgas-Referenzpreis","europäisches verflüssigtes Erdgas","Million britischer Wärmeeinheiten","Megawattstunde"],"fr":["pétrole brut de la mer du Nord","pétrole américain West Texas Intermediate","référence américaine du gaz naturel","gaz naturel liquéfié européen","million d’unités thermiques britanniques","mégawattheure"],"es":["petróleo crudo del mar del Norte","petróleo estadounidense West Texas Intermediate","referencia estadounidense del gas natural","gas natural licuado europeo","millón de unidades térmicas británicas","megavatio-hora"],"it":["petrolio greggio del Mare del Nord","greggio statunitense West Texas Intermediate","riferimento statunitense del gas naturale","gas naturale liquefatto europeo","milione di unità termiche britanniche","megawattora"],"pt":["petróleo bruto do Mar do Norte","petróleo americano West Texas Intermediate","referência norte-americana de gás natural","gás natural liquefeito europeu","milhão de unidades térmicas britânicas","megawatt-hora"],"nl":["ruwe olie uit de Noordzee","Amerikaanse olie West Texas Intermediate","Amerikaanse aardgasbenchmark","Europees vloeibaar aardgas","miljoen Britse thermische eenheden","megawattuur"],"sv":["råolja från Nordsjön","amerikansk råolja West Texas Intermediate","amerikanskt riktmärke för naturgas","europeisk flytande naturgas","miljon brittiska termiska enheter","megawattimme"],"no":["råolje fra Nordsjøen","amerikansk råolje West Texas Intermediate","amerikansk referansepris for naturgass","europeisk flytende naturgass","million britiske termiske enheter","megawattime"],"da":["råolie fra Nordsøen","amerikansk råolie West Texas Intermediate","amerikansk reference for naturgas","europæisk flydende naturgas","million britiske varmeenheder","megawatttime"],"fi":["Pohjanmeren raakaöljy","Yhdysvaltain raakaöljy West Texas Intermediate","Yhdysvaltain maakaasun viitehinta","eurooppalainen nesteytetty maakaasu","miljoona brittiläistä lämpöyksikköä","megawattitunti"],"cs":["ropa ze Severního moře","americká ropa West Texas Intermediate","americká referenční cena zemního plynu","evropský zkapalněný zemní plyn","milion britských tepelných jednotek","megawatthodina"],"sk":["ropa zo Severného mora","americká ropa West Texas Intermediate","americká referenčná cena zemného plynu","európsky skvapalnený zemný plyn","milión britských tepelných jednotiek","megawatthodina"],"hu":["északi-tengeri nyersolaj","amerikai nyersolaj West Texas Intermediate","amerikai földgáz referenciaár","európai cseppfolyósított földgáz","millió brit hőegység","megawattóra"],"bg":["суров нефт от Северно море","американски нефт West Texas Intermediate","американски ценови ориентир за природен газ","европейски втечнен природен газ","милион британски термални единици","мегаватчас"],"el":["αργό πετρέλαιο της Βόρειας Θάλασσας","αμερικανικό αργό πετρέλαιο West Texas Intermediate","αμερικανικό σημείο αναφοράς φυσικού αερίου","ευρωπαϊκό υγροποιημένο φυσικό αέριο","εκατομμύριο βρετανικές θερμικές μονάδες","μεγαβατώρα"],"tr":["Kuzey Denizi ham petrolü","ABD ham petrolü West Texas Intermediate","ABD doğal gaz fiyat göstergesi","Avrupa sıvılaştırılmış doğal gazı","milyon İngiliz ısı birimi","megavatsaat"],"he":["נפט גולמי מהים הצפוני","נפט גולמי אמריקאי West Texas Intermediate","מדד ייחוס אמריקאי לגז טבעי","גז טבעי נוזלי באירופה","מיליון יחידות חום בריטיות","מגה־ואט שעה"],"fa":["نفت خام دریای شمال","نفت خام آمریکا West Texas Intermediate","شاخص قیمت گاز طبیعی آمریکا","گاز طبیعی مایع‌شده اروپا","میلیون واحد حرارتی بریتانیا","مگاوات‌ساعت"],"az":["Şimal dənizi xam nefti","ABŞ xam nefti West Texas Intermediate","ABŞ təbii qaz qiymət göstəricisi","Avropa mayeləşdirilmiş təbii qazı","milyon Britaniya istilik vahidi","meqavat-saat"],"kk":["Солтүстік теңіздің шикі мұнайы","АҚШ мұнайы West Texas Intermediate","АҚШ табиғи газының бағалық бағдары","Еуропаның сұйытылған табиғи газы","миллион британдық жылу бірлігі","мегаватт-сағат"],"zh":["北海原油","美国西得克萨斯中质原油（West Texas Intermediate）","美国天然气基准价格","欧洲液化天然气","百万英热单位","兆瓦时"],"ja":["北海原油","米国産原油（West Texas Intermediate）","米国天然ガス指標","欧州の液化天然ガス","百万英国熱量単位","メガワット時"],"ko":["북해 원유","미국산 서부 텍사스 중질유 (West Texas Intermediate)","미국 천연가스 기준 가격","유럽 액화천연가스","백만 영국 열량 단위","메가와트시"],"hi":["उत्तरी सागर का कच्चा तेल","अमेरिकी कच्चा तेल West Texas Intermediate","अमेरिकी प्राकृतिक गैस का मूल्य मानक","यूरोपीय तरलीकृत प्राकृतिक गैस","दस लाख ब्रिटिश ताप इकाइयाँ","मेगावाट-घंटा"],"bn":["উত্তর সাগরের অপরিশোধিত তেল","মার্কিন অপরিশোধিত তেল West Texas Intermediate","মার্কিন প্রাকৃতিক গ্যাসের মূল্যসূচক","ইউরোপীয় তরলীকৃত প্রাকৃতিক গ্যাস","দশ লক্ষ ব্রিটিশ তাপ একক","মেগাওয়াট-ঘণ্টা"],"ur":["بحیرہ شمال کا خام تیل","امریکی خام تیل West Texas Intermediate","امریکی قدرتی گیس کی قیمت کا معیار","یورپی مائع قدرتی گیس","دس لاکھ برطانوی حرارتی اکائیاں","میگاواٹ گھنٹہ"],"id":["minyak mentah Laut Utara","minyak mentah AS West Texas Intermediate","patokan harga gas alam AS","gas alam cair Eropa","juta satuan termal Inggris","megawatt-jam"],"vi":["dầu thô Biển Bắc","dầu thô Mỹ West Texas Intermediate","giá tham chiếu khí tự nhiên Mỹ","khí tự nhiên hóa lỏng châu Âu","triệu đơn vị nhiệt Anh","megawatt-giờ"],"th":["น้ำมันดิบทะเลเหนือ","น้ำมันดิบสหรัฐ West Texas Intermediate","ราคาอ้างอิงก๊าซธรรมชาติสหรัฐ","ก๊าซธรรมชาติเหลวของยุโรป","ล้านหน่วยความร้อนบริติช","เมกะวัตต์-ชั่วโมง"],"fil":["krudo mula sa North Sea","krudo ng US na West Texas Intermediate","batayang presyo ng natural gas sa US","likidong natural gas sa Europa","milyong British thermal unit","megawatt-hour"],"sw":["mafuta ghafi ya Bahari ya Kaskazini","mafuta ghafi ya Marekani West Texas Intermediate","bei ya marejeo ya gesi asilia ya Marekani","gesi asilia iliyogeuzwa kuwa kimiminika Ulaya","milioni ya vipimo vya joto vya Uingereza","megawati-saa"],"sr":["сирова нафта из Северног мора","америчка нафта West Texas Intermediate","америчка референтна цена природног гаса","европски течни природни гас","милион британских топлотних јединица","мегават-сат"]};
  const marketEnergy=()=>energyNames[language()]||energyNames.en;
  const sourceNames={'EIA':'EIA (US Energy Information Administration)','EIA/FRED':'EIA (US Energy Information Administration) / FRED (Federal Reserve Economic Data)','ACER':'ACER (EU Agency for the Cooperation of Energy Regulators)'};
  const currencyName=code=>{try{return new Intl.DisplayNames([language()],{type:'currency'}).of(code)||code;}catch{try{return new Intl.DisplayNames(['en'],{type:'currency'}).of(code)||code;}catch{return code;}}};
  const currencyLabel=code=>code+' ('+currencyName(code)+')';
  const cryptoNames={BTC:'Bitcoin',ETH:'Ethereum',BNB:'BNB',SOL:'Solana',XRP:'XRP Ledger',TRUMP:'Official Trump',PAXG:'Pax Gold',XAUT:'Tether Gold'};
  const cryptoLabel=code=>cryptoNames[code]&&cryptoNames[code]!==code?code+' ('+cryptoNames[code]+')':code;
  const oilLabel=code=>code+' ('+marketEnergy()[code==='Brent'?0:1]+')';
  const gasLabel=(row)=>{const n=marketEnergy();return row.symbol+' ('+n[row.symbol==='Henry Hub'?2:3]+')';};
  const gasUnit=row=>row.unit+' ('+currencyName(row.symbol==='Henry Hub'?'USD':'EUR')+' / '+marketEnergy()[row.symbol==='Henry Hub'?4:5]+')';
  const oilOrder=['Brent','WTI'];
  const gasOrder=[{symbol:'Henry Hub',unit:'USD/MMBtu',source:'EIA/FRED'},{symbol:'EU LNG',unit:'EUR/MWh',source:'ACER'}];
  function observationDate(raw){if(typeof raw!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(raw))return null;const at=Date.parse(raw+'T00:00:00Z');return Number.isFinite(at)&&new Date(at).toISOString().slice(0,10)===raw&&at<=Date.now()?{date:raw,at}:null;}
  function energy(){
    try{
      const v=w.slKnowledgeEnergySnapshot?.();
      if(!v||v.source!=='EIA'||!Number.isFinite(v.checkedAt)||v.checkedAt<=0||v.checkedAt>Date.now()+60000)return null;
      const oilRows=Array.isArray(v.quotes)?v.quotes:[],gasRows=Array.isArray(v.gas)?v.gas:[];
      const quotes=oilOrder.flatMap(symbol=>{const q=oilRows.find(row=>row?.symbol===symbol),date=observationDate(q?.date);return q&&date&&Number.isFinite(q.price)&&q.price>0?[{symbol,price:q.price,...date}]:[]});
      const gas=gasOrder.flatMap(row=>{const g=gasRows.find(q=>q?.symbol===row.symbol&&q?.unit===row.unit&&q?.source===row.source),date=observationDate(g?.date);return g&&date&&Number.isFinite(g.price)&&g.price>=0?[{...row,price:g.price,...date,stale:!!g.stale||Date.now()-date.at>7*86400000||Date.now()-v.checkedAt>2*86400000}]:[];});
      return quotes.length||gas.length?{quotes,gas,source:'EIA',checkedAt:v.checkedAt,stale:!!v.stale||Date.now()-v.checkedAt>2*86400000||quotes.some(q=>Date.now()-q.at>5*86400000)}:null;
    }catch{return null;}
  }
  function providerDone(kind){
    if(kind===16)weatherStatus=weather()?'ready':'unavailable';else if(kind===18)fxStatus=fx()?'ready':'unavailable';else if(kind===24)cryptoStatus=crypto()?'ready':'unavailable';else if(kind===25)metalsStatus=metals()?'ready':'unavailable';else if(kind===31)energyStatus=energy()?'ready':'unavailable';
    // No mutation while a strip is translating; the next exact item boundary updates it.
    if(host?.isConnected&&!active&&inView&&!d.hidden)sync();
  }
  function requestWeather(){
    if(!inView||d.hidden||weather()||weatherStatus==='loading'||typeof w.slWeatherTickerRefresh!=='function'||Date.now()-lastWeatherAttempt<300000)return;
    lastWeatherAttempt=Date.now();weatherStatus='loading';
    try{Promise.resolve(w.slWeatherTickerRefresh()).then(()=>providerDone(16),()=>providerDone(16));}catch{Promise.resolve().then(()=>providerDone(16));}
  }
  function requestFx(){
    const v=fx();
    if(!inView||d.hidden||v&&!v.stale||fxStatus==='loading'||typeof w.slKnowledgeFxRefresh!=='function'||Date.now()-lastFxAttempt<900000)return;
    lastFxAttempt=Date.now();fxStatus='loading';
    try{Promise.resolve(w.slKnowledgeFxRefresh()).then(()=>providerDone(18),()=>providerDone(18));}catch{Promise.resolve().then(()=>providerDone(18));}
  }
  function requestCrypto(){const v=crypto();if(!inView||d.hidden||v&&!v.stale||cryptoStatus==='loading'||typeof w.slKnowledgeCryptoRefresh!=='function'||Date.now()-lastCryptoAttempt<120000)return;lastCryptoAttempt=Date.now();cryptoStatus='loading';try{Promise.resolve(w.slKnowledgeCryptoRefresh()).then(()=>providerDone(24),()=>providerDone(24));}catch{Promise.resolve().then(()=>providerDone(24));}}
  function requestMetals(){
    if(!inView||d.hidden)return;
    if(typeof w.slKnowledgeMetalsRefresh!=='function'){
      // Same-project script only, resolved from the ticker source before DOM ready.
      // The provider's public market requests start only with visible ticker usage.
      if(!metalsScriptURL||metalsScriptPending||Date.now()-lastMetalsScriptAttempt<300000||!d.head)return;
      metalsScriptPending=true;lastMetalsScriptAttempt=Date.now();metalsStatus='loading';
      const script=d.createElement('script');script.async=true;script.src=metalsScriptURL;
      script.onload=()=>{metalsScriptPending=false;metalsStatus='idle';if(typeof w.slKnowledgeMetalsRefresh==='function'&&inView&&!d.hidden&&queue.some(item=>item.kind===25))requestMetals();else providerDone(25);};
      script.onerror=()=>{metalsScriptPending=false;providerDone(25);};d.head.append(script);return;
    }
    const v=metals();if(v&&v.quotes.length===metalOrder.length&&!v.quotes.some(q=>q.stale)||metalsStatus==='loading'||Date.now()-lastMetalsAttempt<300000)return;
    lastMetalsAttempt=Date.now();metalsStatus='loading';try{Promise.resolve(w.slKnowledgeMetalsRefresh()).then(()=>providerDone(25),()=>providerDone(25));}catch{Promise.resolve().then(()=>providerDone(25));}
  }
  function requestEnergy(){
    if(!inView||d.hidden)return;
    if(typeof w.slKnowledgeEnergyRefresh!=='function'){
      if(!energyScriptURL||energyScriptPending||Date.now()-lastEnergyScriptAttempt<300000||!d.head)return;
      energyScriptPending=true;lastEnergyScriptAttempt=Date.now();energyStatus='loading';const script=d.createElement('script');script.async=true;script.src=energyScriptURL;
      script.onload=()=>{energyScriptPending=false;energyStatus='idle';if(typeof w.slKnowledgeEnergyRefresh==='function'&&inView&&!d.hidden&&queue.some(item=>item.kind===31))requestEnergy();else providerDone(31);};
      script.onerror=()=>{energyScriptPending=false;providerDone(31);};d.head.append(script);return;
    }
    const v=energy();if(v&&v.quotes.length===oilOrder.length&&v.gas.length===gasOrder.length&&!v.gas.some(q=>q.stale)&&!v.stale&&Date.now()-v.checkedAt<3600000||energyStatus==='loading'||Date.now()-lastEnergyAttempt<300000)return;
    lastEnergyAttempt=Date.now();energyStatus='loading';try{Promise.resolve(w.slKnowledgeEnergyRefresh()).then(()=>providerDone(31),()=>providerDone(31));}catch{Promise.resolve().then(()=>providerDone(31));}
  }
  function pending(t,kind){return t[(kind===16?weatherStatus:kind===18?fxStatus:kind===24?cryptoStatus:kind===25?metalsStatus:energyStatus)==='loading'?19:20];}
  function shuffle(items){
    const result=items.slice();for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  }

  function choose(initial=false){
    cycle++;
    if(!initial&&cycle-lastStocksCycle>=20&&lastPicked!==34&&category(lastPicked)!=='stocks'){lastStocksCycle=cycle;lastPicked=34;return 34;}
    if(!initial&&cycle-lastEnergyCycle>=18&&lastPicked!==31&&category(lastPicked)!=='energy'){lastEnergyCycle=cycle;lastPicked=31;requestEnergy();return 31;}
    if(!initial&&cycle-lastMetalsCycle>=15&&lastPicked!==25&&category(lastPicked)!=='metals'){lastMetalsCycle=cycle;lastPicked=25;requestMetals();return 25;}
    if(!initial&&cycle-lastCryptoCycle>=12&&lastPicked!==24&&category(lastPicked)!=='crypto'){lastCryptoCycle=cycle;lastPicked=24;requestCrypto();return 24;}
    if(!initial&&unread()&&cycle-lastUnreadCycle>=5&&lastPicked!==17){lastUnreadCycle=cycle;lastPicked=17;return 17;}
    if(!bag.length){
      bag=shuffle([...allFacts(),15,16,18]);
      if(bag[0]===lastPicked&&bag.length>1)[bag[0],bag[1]]=[bag[1],bag[0]];
    }
    if(initial){const available=allFacts(),eligible=bag.filter(k=>available.includes(k)&&k!==lastPicked&&category(k)!==category(lastPicked));let n=random(eligible.length?eligible:available.filter(k=>k!==lastPicked&&category(k)!==category(lastPicked)));if(n===undefined)n=random(available.filter(k=>k!==lastPicked));const i=bag.indexOf(n);if(i>=0)bag.splice(i,1);lastPicked=n;return n;}
    let pick=bag.findIndex(k=>k!==lastPicked&&category(k)!==category(lastPicked));if(pick<0)pick=bag.findIndex(k=>k!==lastPicked);if(pick<0)pick=0;
    let next=bag.splice(pick,1)[0];
    if(next===16&&!weather())requestWeather();if(next===18)requestFx();if(next===24)requestCrypto();if(next===25)requestMetals();if(next===31)requestEnergy();
    lastPicked=next;return next;
  }
  function dateText(t){
    let formatted;try{formatted=new Intl.DateTimeFormat(language(),{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(new Date());}
    catch{formatted=new Intl.DateTimeFormat('en',{dateStyle:'full'}).format(new Date());}
    return '📅 '+t[15]+': '+formatted;
  }
  const stockProviderLink='https://www.tradingview.com/markets/stocks-usa/';
  const stockConfig={symbols:[['NASDAQ:AAPL','Apple (AAPL)'],['NASDAQ:NVDA','NVIDIA (NVDA)'],['NASDAQ:GOOGL','Alphabet / Google (GOOGL)'],['NASDAQ:MSFT','Microsoft (MSFT)'],['NASDAQ:AMZN','Amazon (AMZN)'],['NASDAQ:META','Meta (META)'],['NASDAQ:TSLA','Tesla (TSLA)'],['NYSE:XOM','ExxonMobil (XOM)']].map(([proName,description])=>({proName,description})),showSymbolLogo:false,colorTheme:'dark',isTransparent:false,displayMode:'regular',locale:'en',width:'100%',height:56,utm_source:'oleksandryurevych.github.io',utm_medium:'widget_new',utm_campaign:'ticker-tape','page-uri':'oleksandryurevych.github.io/light-of-the-sun/'};
  stockWidgetURL='https://www.tradingview-widget.com/embed-widget/ticker-tape/?locale=en#'+encodeURIComponent(JSON.stringify(stockConfig));
  const stockSymbols='Apple (AAPL) · NVIDIA (NVDA) · Alphabet / Google (GOOGL) · Microsoft (MSFT) · Amazon (AMZN) · Meta (META) · Tesla (TSLA) · ExxonMobil (XOM)';
  function releaseStock(item,reset=false){
    if(item.stockTimer){clearTimeout(item.stockTimer);item.stockTimer=0;}
    if(item.stockListener){w.removeEventListener('message',item.stockListener);item.stockListener=null;}
    if(item.stockFrame){item.stockFrame.remove();item.stockFrame=null;}
    if(item.stockWrap)item.stockWrap.style.removeProperty('width');
    item.stockReady=false;item.stockShown=false;
    if(reset)item.stockFailed=false;
  }
  function releaseStocks(){queue.filter(item=>item.kind===34).forEach(item=>releaseStock(item,true));}
  function updateStocks(item,t){
    const node=item.node;
    if(!item.stockLabel){
      node.classList.add('sl-stock');const label=d.createElement('span');label.className='stock-label';item.stockLabel=label;
      const source=d.createElement('a');source.className='stock-source';source.href=stockProviderLink;source.target='_blank';source.rel='noopener noreferrer';source.referrerPolicy='no-referrer';source.textContent='TradingView ↗';item.stockLink=source;
      const wrap=d.createElement('span');wrap.className='stock-wrap';item.stockWrap=wrap;
      node.append(label,source,wrap);
    }
    item.stockLabel.textContent=t[34]+':';
    item.stockLink.title=t[34];item.stockLink.setAttribute('aria-label',t[34]+' · '+stockSymbols+' · TradingView');
    // Preserve an official provider fallback even if the opaque sandbox or
    // third-party widget is blocked; never extract or reconstruct its prices.
    if(item.stockFailed)releaseStock(item);
    if(inView&&!d.hidden&&stockWidgetURL&&!item.stockFrame&&!item.stockFailed){
      const frame=d.createElement('iframe');frame.className='stock-frame';frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups');frame.setAttribute('credentialless','');frame.setAttribute('referrerpolicy','no-referrer');frame.setAttribute('loading','eager');frame.setAttribute('width','520');frame.setAttribute('height','54');frame.setAttribute('title',t[34]+' · TradingView');frame.src=stockWidgetURL;
      const fail=()=>{item.stockFailed=true;releaseStock(item);if(!active)updateStocks(item,locale());};
      frame.addEventListener('error',fail,{once:true});
      item.stockFrame=frame;
      frame.addEventListener('load',()=>{if(item.stockFrame!==frame||item.stockFailed)return;clearTimeout(item.stockTimer);item.stockTimer=setTimeout(()=>{if(item.stockFrame!==frame)return;item.stockTimer=0;item.stockReady=true;item.stockWidth=Math.max(260,Math.min(520,Math.round((viewport.clientWidth||375)*0.85)));if(!active)updateStocks(item,locale());},1800);},{once:true});
      item.stockTimer=setTimeout(fail,13000);
      item.stockWrap.append(frame);
    }
    if(item.stockFrame){item.stockFrame.setAttribute('title',t[34]+' · TradingView');
      if(item.stockReady&&!item.stockShown&&!active){item.stockFrame.style.width=item.stockWidth+'px';item.stockWrap.style.width=Math.ceil(item.stockWidth*.59)+'px';item.stockFrame.classList.add('stock-ready');item.stockShown=true;}
    }
    item.stockLink.textContent=item.stockShown?'TradingView ↗':stockSymbols+' · TradingView ↗';
  }
  function updateItem(item){
    const t=locale(),node=item.node;
    node.removeAttribute('role');node.removeAttribute('tabindex');node.removeAttribute('title');node.classList.remove('sl-notice');
    if(item.kind===34){updateStocks(item,t);return;}
    if(item.kind===17){
      const n=unread();
      if(n){node.textContent='🔔 '+t[17]+': '+n.number;node.classList.add('sl-notice');node.setAttribute('role','link');node.setAttribute('tabindex','0');return;}
      // Never leave an old account's unread count on screen after sign-out/read.
      item.kind=choose(true);
    }
    if(item.kind===15){node.textContent=dateText(t);return;}
    if(item.kind===16){
      const v=weather();
      if(!v){node.textContent='🌤️ '+t[16]+': '+pending(t,16);return;}
      const code=v.weatherCode??v.code,icon=!Number.isFinite(code)?'🌤️':code===0?(v.isDay===false?'🌙':'☀️'):code<=3?'⛅':code<=48?'🌫️':code<=67?'🌧️':code<=77?'❄️':code<=86?'🌦️':'⛈️';
      node.textContent=icon+' '+t[16]+': ≈ '+v.city.slice(0,70)+' · '+Math.round(v.temp)+' °C · Open-Meteo / ipwho.is';
      node.title='Open-Meteo · ipwho.is';return;
    }
    if(item.kind===18){
      const v=fx();
      if(!v){node.textContent='💱 '+t[18]+': '+pending(t,18);return;}
      let date,fmt;try{date=new Intl.DateTimeFormat(language(),{day:'numeric',month:'short',year:'numeric'}).format(new Date(v.at));fmt=new Intl.NumberFormat(language(),{maximumSignificantDigits:5});}catch{date=new Intl.DateTimeFormat('en',{dateStyle:'medium'}).format(new Date(v.at));fmt=new Intl.NumberFormat('en',{maximumSignificantDigits:5});}
      const text=v.values.map(([code,value])=>fmt.format(value)+' '+currencyLabel(code)).join(' · ');
      node.textContent='💱 '+t[18]+': 1 '+currencyLabel('USD')+' = '+text+' · '+date+(v.stale?' · '+t[21]:'')+(v.source?' · '+v.source:'');
      if(v.source)node.title=v.source;return;
    }
    if(item.kind===24){
      const v=crypto();if(!v){node.textContent='₿ '+t[24]+': '+pending(t,24);return;}
      let stamp,priceFmt,changeFmt;
      try{stamp=new Intl.DateTimeFormat(language(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(v.at));priceFmt=new Intl.NumberFormat(language(),{style:'currency',currency:'USD',currencyDisplay:'code',maximumSignificantDigits:6});changeFmt=new Intl.NumberFormat(language(),{style:'percent',minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:'always'});}
      catch{stamp=new Intl.DateTimeFormat('en',{dateStyle:'medium',timeStyle:'short'}).format(new Date(v.at));priceFmt=new Intl.NumberFormat('en',{style:'currency',currency:'USD',currencyDisplay:'code',maximumSignificantDigits:6});changeFmt=new Intl.NumberFormat('en',{style:'percent',minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:'always'});}
      const text=v.coins.map(c=>cryptoLabel(c.symbol)+' '+priceFmt.format(c.price)+' ('+changeFmt.format(c.change24h/100)+')').join(' · ');
      node.textContent='₿ '+t[24]+' · '+currencyLabel('USD')+': '+text+' · '+stamp+(v.stale?' · '+t[21]:'')+(v.source?' · '+v.source:'');
      if(v.source)node.title=v.source;return;
    }
    if(item.kind===25){
      const v=metals();if(!v){node.textContent='🪙 '+t[25]+' · '+t[26]+' ('+currencyName('USD')+'): '+metalOrder.map((code,i)=>t[27+i]+' ('+code+') '+pending(t,25)).join(' | ');return;}
      let fmt,formatDate;try{fmt=new Intl.NumberFormat(language(),{maximumSignificantDigits:6});formatDate=new Intl.DateTimeFormat(language(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});}catch{fmt=new Intl.NumberFormat('en',{maximumSignificantDigits:6});formatDate=new Intl.DateTimeFormat('en',{dateStyle:'medium',timeStyle:'short'});}
      const display=metalOrder.map((symbol,i)=>{const q=v.quotes.find(row=>row.symbol===symbol),name=t[27+i]+' ('+symbol+')';if(!q)return name+' '+pending(t,25);return name+' '+fmt.format(q.price)+' · '+formatDate.format(new Date(q.at))+(q.stale?' · '+t[21]:'');}).join(' | ');
      node.textContent='🪙 '+t[25]+' · '+t[26]+' ('+currencyName('USD')+'): '+display+(v.source?' · '+v.source:'');if(v.source)node.title=v.source;return;
    }
    if(item.kind===31){
      const v=energy();if(!v){node.textContent='🛢️ '+t[31]+' · '+t[32]+' ('+currencyName('USD')+'): '+oilOrder.map(code=>oilLabel(code)+' '+pending(t,31)).join(' | ')+' · '+sourceNames.EIA+' | '+t[33]+': '+gasOrder.map(row=>gasLabel(row)+' · '+gasUnit(row)+' '+pending(t,31)+' · '+sourceNames[row.source]).join(' | ');return;}
      let fmt,formatDate;try{fmt=new Intl.NumberFormat(language(),{minimumFractionDigits:2,maximumFractionDigits:2});formatDate=new Intl.DateTimeFormat(language(),{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});}catch{fmt=new Intl.NumberFormat('en',{minimumFractionDigits:2,maximumFractionDigits:2});formatDate=new Intl.DateTimeFormat('en',{dateStyle:'medium',timeZone:'UTC'});}
      const display=oilOrder.map(symbol=>{const q=v.quotes.find(row=>row.symbol===symbol);return q?oilLabel(symbol)+' '+fmt.format(q.price)+' · '+formatDate.format(new Date(q.at)):oilLabel(symbol)+' '+pending(t,31);}).join(' | ');
      const gas=gasOrder.map(row=>{const q=v.gas.find(x=>x.symbol===row.symbol);if(!q)return gasLabel(row)+' · '+gasUnit(row)+' '+pending(t,31)+' · '+sourceNames[row.source];let val;try{val=new Intl.NumberFormat(language(),{minimumFractionDigits:row.unit==='EUR/MWh'?3:2,maximumFractionDigits:row.unit==='EUR/MWh'?3:2}).format(q.price);}catch{val=String(q.price);}return gasLabel(row)+' '+val+' '+gasUnit(row)+' · '+formatDate.format(new Date(q.at))+(q.stale?' · '+t[21]:'')+' · '+sourceNames[row.source];}).join(' | ');node.textContent='🛢️ '+t[31]+' · '+t[32]+' ('+currencyName('USD')+'): '+display+(v.stale?' · '+t[21]:'')+' · '+sourceNames.EIA+' | '+t[33]+': '+gas;node.title='EIA · EIA/FRED · ACER';return;
    }
    if(typeof item.kind==='string'){const row=extraAt(item.kind);if(row){node.textContent=row.text;return;}item.kind=choose(true);return updateItem(item);}
    node.textContent=t[item.kind]||words.en[item.kind];
  }
  function addItem(kind){
    const node=d.createElement('span'),item={kind,node};
    node.className='phrase';node.dir='auto';node.setAttribute('aria-live','off');
    updateItem(item);
    const open=()=>{if(item.kind===17){const n=unread();if(n)n.button.click();}};
    node.addEventListener('click',open);node.addEventListener('keydown',e=>{if(item.kind===17&&(e.key==='Enter'||e.key===' ')){e.preventDefault();e.stopPropagation();open();}});
    queue.push(item);track.append(node);return item;
  }
  const blocked=()=>manual||motion.matches||d.hidden||!inView;
  const showStatic=()=>manual||motion.matches;
  const itemWidth=item=>Math.max(1,item?.node.getBoundingClientRect().width||1);
  function fill(){
    // Geometry is measured only on a phrase boundary/resize, never per frame.
    // Buffer at least the visible width PLUS one entire departing phrase.
    if(!queue.length)addItem(choose(true));
    const minWidth=Math.max(180,viewport.clientWidth||180)+itemWidth(queue[0])+24;
    let width=queue.reduce((sum,item)=>sum+itemWidth(item),0);
    while((queue.length<4||width<minWidth)&&queue.length<32){
      const next=addItem(choose());width+=itemWidth(next);
    }
  }
  function stop(staticMode=showStatic()){
    clearTimeout(backupTimer);backupTimer=0;animationId++;active=false;
    if(!host)return;
    host.classList.remove('sl-moving');host.classList.toggle('sl-static',!!staticMode);
  }
  function advance(token){
    if(token!==animationId||!active||blocked())return;
    // Exactly one complete phrase has left: remove it, shift the buffer, and
    // restart from zero. The same visible pixels now occupy the same position.
    stop(false);const old=queue.shift();if(old?.kind===34)releaseStock(old);old?.node.remove();fill();run();
  }
  function run(){
    stop();if(!host?.isConnected)return;
    if(inView&&!d.hidden){if(queue.some(item=>item.kind===16))requestWeather();if(queue.some(item=>item.kind===18))requestFx();if(queue.some(item=>item.kind===24))requestCrypto();if(queue.some(item=>item.kind===25))requestMetals();if(queue.some(item=>item.kind===31))requestEnergy();}
    queue.filter(item=>[15,16,17,18,24,25,31,34].includes(item.kind)).forEach(updateItem);
    if(blocked())return;
    fill();
    viewport.scrollLeft=0;
    const distance=itemWidth(queue[0]);
    const speed=Math.max(20,Math.min(50,(viewport.clientWidth||375)*0.043));
    const seconds=Math.max(.1,distance/speed);
    track.style.setProperty('--distance',distance+'px');
    track.style.setProperty('--duration',seconds+'s');
    // Flush the boundary styles once, then let the compositor do the motion.
    void track.offsetWidth;const token=animationId;active=true;host.classList.add('sl-moving');
    // Native animationend is the seamless primary signal. A conservative
    // fallback keeps a browser that suppresses the event from stalling.
    backupTimer=setTimeout(()=>advance(token),seconds*1000+350);
  }
  let renderedLanguage='',renderedDirection='';
  function sync(){
    renderedLanguage=language();renderedDirection=d.documentElement.dir||'';
    const t=locale();host.setAttribute('aria-label',t[2]+' · '+t[0]+' / '+t[1]);
    host.title=t[2];queue.forEach(updateItem);run();
  }
  function syncLanguage(){if(renderedLanguage!==language()){bag=shuffle(allFacts());sync();}else if(renderedDirection!==(d.documentElement.dir||''))sync();}
  let fittedWidth=0;
  function fitWidth(){
    const width=Math.floor(d.documentElement.clientWidth||w.innerWidth||0);
    if(!host||width<1)return;
    const rect=host.getBoundingClientRect();
    if(fittedWidth===width&&Math.abs(rect.left||0)<.5)return;
    fittedWidth=width;host.style.width=width+'px';host.style.marginLeft='0px';host.style.marginRight='0px';host.style.left='0px';
    const before=host.getBoundingClientRect();if(Number.isFinite(before.left))host.style.marginLeft=(-before.left)+'px';
    const after=host.getBoundingClientRect();if(Number.isFinite(after.left)&&Math.abs(after.left)>.5)host.style.left=(-after.left)+'px';
  }
  function mount(){
    if(host?.isConnected||!d.body)return;
    host=d.createElement('aside');host.id=id;host.style.cssText='display:block;box-sizing:border-box;width:100%;max-width:none;min-width:0;height:34px;min-height:34px;max-height:34px;margin:9px 0 0;position:relative;align-self:flex-start;justify-self:start;flex:0 0 auto;clear:both;';host.setAttribute('role','region');host.tabIndex=0;
    root=host.attachShadow({mode:'open'});
    const style=d.createElement('style');style.textContent=`
      :host{display:block;box-sizing:border-box;min-width:0;max-width:100%;height:34px;min-height:34px;max-height:34px;direction:ltr;color:#ffdf96;font:650 clamp(12px,1.35vw,14px)/1.35 system-ui,sans-serif;letter-spacing:.035em;outline:none}
      :host(:focus-visible){outline:2px solid #d6b15b;outline-offset:2px}
      *{box-sizing:border-box}
      .bar{box-sizing:border-box;max-width:100%;min-width:0;height:34px;display:flex;align-items:center;padding:0;border-block:1px solid #b4812d88;border-radius:2px;background:linear-gradient(100deg,#15151d,#232018 28%,#1c1629 65%,#16171e);box-shadow:inset 0 1px 0 #ecc96b18,inset 0 -1px 0 #a47af21a;overflow:hidden}
      .viewport{width:100%;min-width:0;max-width:100%;height:32px;display:flex;align-items:center;overflow:hidden;position:relative}
      .track{display:flex;flex:none;align-items:center;gap:0;height:32px;width:max-content;min-width:100%;white-space:nowrap;transform:translateX(0)}
      .phrase{display:inline-flex;align-items:center;flex:0 0 auto;max-width:none;min-width:0;padding:1px 0 1px 12px;color:#ffe2a0;text-shadow:0 0 7px #e1a74430;white-space:nowrap}
      .phrase::after{content:'✦';font-size:15px;color:#ffd36b;text-shadow:0 0 7px #ffcf6380,0 0 12px #ac7fe744;display:inline-block;flex:0 0 auto;margin:0 13px 0 22px;direction:ltr}
      .sl-stock{gap:10px}.stock-label{color:#ffe2a0}.stock-source{color:#ffd36b;text-decoration:underline;text-underline-offset:2px}.stock-wrap{display:inline-flex;align-items:center;flex:0 0 auto;width:0;height:32px;max-width:none;position:relative}.stock-frame{position:absolute;top:50%;left:0;visibility:hidden;pointer-events:none;display:block;border:0;width:520px;height:54px;background:#181720;transform:translateY(-50%) scale(.59);transform-origin:left center}.stock-frame.stock-ready{visibility:visible;pointer-events:auto}.sl-notice{cursor:pointer;text-decoration:underline;text-underline-offset:3px}.sl-notice:focus-visible{outline:2px solid #ffdb80;outline-offset:1px}
      :host(.sl-moving) .track{animation:slNewsFlow var(--duration,12s) linear forwards;will-change:transform}
      @keyframes slNewsFlow{from{transform:translateX(0)}to{transform:translateX(calc(-1 * var(--distance,350px)))}}
      /* Pause and reduced motion remain a one-line strip; all queued phrases and links are reachable by horizontal scrolling. */
      :host(.sl-static) .viewport{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-x}
      :host(.sl-static) .viewport::-webkit-scrollbar{display:none}
      @media(max-width:600px){.phrase{padding-left:8px}.phrase::after{margin:0 10px 0 13px}}
      @media(prefers-reduced-motion:reduce){.track{animation:none!important;transform:none!important}.viewport{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-x}.viewport::-webkit-scrollbar{display:none}}
    `;root.append(style);
    const bar=d.createElement('div');bar.className='bar';
    viewport=d.createElement('div');viewport.className='viewport';
    track=d.createElement('div');track.className='track';track.setAttribute('aria-live','off');
    viewport.append(track);bar.append(viewport);root.append(bar);
    // The document's bottom, not a narrow centered card or footer. Use clientWidth
    // (excludes classic scrollbars) and measured offset for a safe viewport breakout.
    d.body.append(host);fitWidth();
    // Exact first four, followed by reference metals, dated energy and shares, then a shuffled learning pool.
    bag=shuffle(allFacts());addItem(15);addItem(16);addItem(18);addItem(24);addItem(25);addItem(31);addItem(34);lastPicked=34;
    fill();sync();
    track.addEventListener('animationend',e=>{if(e.target===track&&e.animationName==='slNewsFlow')advance(animationId);});
    // No pointer- or focus-driven pauses. The stream keeps moving while a
    // mouse hovers or a touch scrolls. Keyboard Space/Enter on the ticker
    // is the deliberate pause/resume action; reduced motion stays static.
    host.addEventListener('keydown',e=>{if(e.target!==host)return;if(e.key===' '||e.key==='Enter'){e.preventDefault();manual=!manual;run();}else if(showStatic()&&(e.key==='ArrowLeft'||e.key==='ArrowRight')){e.preventDefault();viewport.scrollLeft+=(e.key==='ArrowRight'?1:-1)*Math.max(80,viewport.clientWidth*.6);}});
    // Observe only visible header badge controls. Don't restart on routine
    // badge DOM updates unless an existing displayed unread item must be removed.
    for(const badge of [d.getElementById('header-project-unread'),d.getElementById('header-project-notices'),d.getElementById('sl-holiday-notice-button'),d.getElementById('lp-shared-notice')])if(badge&&typeof MutationObserver!=='undefined')new MutationObserver(()=>{
      const notices=queue.filter(item=>item.kind===17);if(!notices.length)return;
      if(!unread()||!active){notices.forEach(updateItem);if(active)run();}
    }).observe(badge,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','inert','disabled']});
    function setVisible(visible){
      if(inView===visible)return;
      inView=visible;if(inView)run();else {stop();releaseStocks();}
    }
    function checkVisible(){
      if(d.hidden||!host?.isConnected){setVisible(false);return;}
      const r=host.getBoundingClientRect(),height=w.innerHeight||d.documentElement.clientHeight;
      if(Number.isFinite(r.top)&&Number.isFinite(r.bottom)&&height>0)setVisible(r.width>0&&r.height>0&&r.bottom>0&&r.top<height);
    }
    let visTimer=0;
    const checkSoon=()=>{if(visTimer)return;visTimer=setTimeout(()=>{visTimer=0;checkVisible();},80);};
    if('IntersectionObserver'in w){
      try{const io=new IntersectionObserver(entries=>setVisible(entries.some(e=>e.isIntersecting)),{threshold:0});io.observe(host);}catch{checkVisible();}
    }else{checkVisible();}
    // Initial geometry check and passive scroll fallback cover delayed observers,
    // nested layouts and browser visibility edge cases without resetting a moving stream.
    checkVisible();setTimeout(checkSoon,100);
    w.addEventListener('scroll',checkSoon,{passive:true,capture:true});
    d.addEventListener('visibilitychange',()=>{if(d.hidden){stop();releaseStocks();}else {checkVisible();if(inView&&!active)run();}});
    motion.addEventListener?.('change',sync);
    let resizeTimer,lastWidth=viewport.clientWidth;
    w.addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>{fitWidth();checkVisible();const width=viewport.clientWidth;if(Math.abs(width-lastWidth)>1){lastWidth=width;if(active)run();}},180);},{passive:true});
    if(typeof MutationObserver!=='undefined')new MutationObserver(syncLanguage).observe(d.documentElement,{attributes:true,attributeFilter:['lang','dir']});
    d.addEventListener('change',e=>{if(e.target?.matches?.('select[aria-label="Language"],select#lang,select#language,select#home-language,select#course-lang'))setTimeout(syncLanguage,0);},true);
    w.addEventListener('storage',e=>{if(e.key==='sl-global-interface-language-v1')syncLanguage();});
    w.addEventListener('pagehide',()=>{stop();releaseStocks();});w.addEventListener('pageshow',()=>{fitWidth();checkVisible();if(inView&&!active)run();});
  }
  w.SLKnowledgeTicker={version:9,locales:official.length,mount};
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();