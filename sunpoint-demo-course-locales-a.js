/* Sun Finance Academy — demo course locale pack A (19 languages). */
(function(){'use strict';
const copyRows={
 "pl": {
  "name": "Handel demo",
  "desc": "Ćwicz na symulowanych cenach i wirtualnym saldzie. Poznawaj terminal krok po kroku.",
  "study": "Rozpocznij kurs",
  "resume": "Kontynuuj kurs",
  "review": "Powtórz lekcje",
  "progress": "Postęp kursu",
  "lesson": "Lekcja",
  "of": "z",
  "completed": "Ukończono",
  "locked": "Ukończ poprzednią lekcję, aby odblokować tę",
  "risk": "Tylko symulacja • Bez realnych środków i gwarancji zysku",
  "theory": "Zrozum",
  "practice": "Wypróbuj w terminalu demo",
  "check": "Krótki test",
  "correct": "Poprawnie! Lekcja ukończona.",
  "wrong": "Niezupełnie. Przeczytaj wyjaśnienie i spróbuj ponownie.",
  "previous": "Poprzednia",
  "next": "Następna lekcja",
  "finish": "Kurs ukończony!",
  "finishText": "Ukończono ćwiczenia z przewodnikiem. Prowadź dziennik transakcji i analizuj błędy przed powtórzeniem symulacji. Nie jest to profesjonalna certyfikacja.",
  "local": "Postęp jest zapisywany w tej przeglądarce dla Twojego profilu.",
  "close": "Zamknij kurs",
  "total": "8 lekcji",
  "practical": "Nauka praktyczna",
  "terminal": "Otwórz terminal demo",
  "share": "Udostępnij",
  "copyLink": "Kopiuj link",
  "copied": "Link skopiowany"
 },
 "ar": {
  "name": "التداول التجريبي",
  "desc": "تدرّب باستخدام أسعار محاكاة وأرصدة افتراضية. تعلّم استخدام المنصة خطوة بخطوة.",
  "study": "ابدأ الدورة",
  "resume": "تابع الدورة",
  "review": "راجع الدروس",
  "progress": "تقدّم الدورة",
  "lesson": "الدرس",
  "of": "من",
  "completed": "مكتمل",
  "locked": "أكمل الدرس السابق لفتح هذا الدرس",
  "risk": "محاكاة فقط • لا أموال حقيقية ولا ضمانات للربح",
  "theory": "افهم",
  "practice": "جرّب في منصة التداول التجريبية",
  "check": "اختبار سريع",
  "correct": "صحيح! اكتمل الدرس.",
  "wrong": "ليس تمامًا. راجع الشرح وحاول مجددًا.",
  "previous": "السابق",
  "next": "الدرس التالي",
  "finish": "اكتملت الدورة!",
  "finishText": "أكملت التدريب الموجّه. دوّن صفقاتك وراجع أخطاءك قبل تكرار المحاكاة. هذه ليست شهادة اعتماد مهني.",
  "local": "يُحفظ التقدّم في هذا المتصفح لملفك الشخصي.",
  "close": "إغلاق الدورة",
  "total": "8 دروس",
  "practical": "تعلّم عملي",
  "terminal": "فتح منصة التداول التجريبية",
  "share": "مشاركة",
  "copyLink": "نسخ الرابط",
  "copied": "تم نسخ الرابط"
 },
 "de": {
  "name": "Demo-Handel",
  "desc": "Übe mit simulierten Kursen und virtuellen Guthaben. Lerne das Terminal Schritt für Schritt kennen.",
  "study": "Kurs beginnen",
  "resume": "Kurs fortsetzen",
  "review": "Lektionen wiederholen",
  "progress": "Kursfortschritt",
  "lesson": "Lektion",
  "of": "von",
  "completed": "Abgeschlossen",
  "locked": "Schließe die vorherige Lektion ab, um diese freizuschalten",
  "risk": "Nur Simulation • Kein echtes Geld und keine Gewinngarantie",
  "theory": "Verstehen",
  "practice": "Im Demo-Terminal ausprobieren",
  "check": "Kurztest",
  "correct": "Richtig! Lektion abgeschlossen.",
  "wrong": "Nicht ganz. Lies die Erklärung erneut und versuche es noch einmal.",
  "previous": "Zurück",
  "next": "Nächste Lektion",
  "finish": "Kurs abgeschlossen!",
  "finishText": "Du hast die geführte Übung abgeschlossen. Führe ein Handelsjournal und prüfe Fehler vor einer erneuten Simulation. Dies ist keine berufliche Zertifizierung.",
  "local": "Dein Fortschritt wird für dein Profil in diesem Browser gespeichert.",
  "close": "Kurs schließen",
  "total": "8 Lektionen",
  "practical": "Praxisorientiertes Lernen",
  "terminal": "Demo-Terminal öffnen",
  "share": "Teilen",
  "copyLink": "Link kopieren",
  "copied": "Link kopiert"
 },
 "ka": {
  "name": "დემო ვაჭრობა",
  "desc": "ივარჯიშეთ იმიტირებული ფასებითა და ვირტუალური ბალანსით. შეისწავლეთ ტერმინალი ეტაპობრივად.",
  "study": "კურსის დაწყება",
  "resume": "კურსის გაგრძელება",
  "review": "გაკვეთილების გამეორება",
  "progress": "კურსის პროგრესი",
  "lesson": "გაკვეთილი",
  "of": "დან",
  "completed": "დასრულებულია",
  "locked": "დაასრულეთ წინა გაკვეთილი ამ გაკვეთილის გასახსნელად",
  "risk": "მხოლოდ სიმულაცია • რეალური თანხებისა და მოგების გარანტიის გარეშე",
  "theory": "გაიაზრეთ",
  "practice": "სცადეთ დემო ტერმინალში",
  "check": "სწრაფი შემოწმება",
  "correct": "სწორია! გაკვეთილი დასრულებულია.",
  "wrong": "არ არის სწორი. გადახედეთ ახსნას და სცადეთ ხელახლა.",
  "previous": "წინა",
  "next": "შემდეგი გაკვეთილი",
  "finish": "კურსი დასრულებულია!",
  "finishText": "თქვენ დაასრულეთ პრაქტიკული სწავლება. სიმულაციის გამეორებამდე აწარმოეთ გარიგებების ჟურნალი და განიხილეთ შეცდომები. ეს არ არის პროფესიული სერტიფიკაცია.",
  "local": "პროგრესი ამ ბრაუზერში ინახება თქვენი პროფილისთვის.",
  "close": "კურსის დახურვა",
  "total": "8 გაკვეთილი",
  "practical": "პრაქტიკული სწავლება",
  "terminal": "დემო ტერმინალის გახსნა",
  "share": "გაზიარება",
  "copyLink": "ბმულის კოპირება",
  "copied": "ბმული დაკოპირდა"
 },
 "hy": {
  "name": "Դեմո առևտուր",
  "desc": "Մարզվեք մոդելավորված գներով և վիրտուալ մնացորդով։ Քայլ առ քայլ սովորեք տերմինալը։",
  "study": "Սկսել դասընթացը",
  "resume": "Շարունակել դասընթացը",
  "review": "Կրկնել դասերը",
  "progress": "Դասընթացի առաջընթաց",
  "lesson": "Դաս",
  "of": "ից",
  "completed": "Ավարտված",
  "locked": "Ավարտեք նախորդ դասը՝ այս մեկը բացելու համար",
  "risk": "Միայն սիմուլյացիա • Առանց իրական միջոցների և շահույթի երաշխիքի",
  "theory": "Հասկացեք",
  "practice": "Փորձեք դեմո տերմինալում",
  "check": "Արագ ստուգում",
  "correct": "Ճիշտ է։ Դասն ավարտված է։",
  "wrong": "Ոչ լիովին։ Վերանայեք բացատրությունը և նորից փորձեք։",
  "previous": "Նախորդը",
  "next": "Հաջորդ դասը",
  "finish": "Դասընթացն ավարտված է։",
  "finishText": "Դուք ավարտել եք ուղղորդված փորձարկումը։ Վարեք գործարքների օրագիր և վերանայեք սխալները՝ նախքան սիմուլյացիան կրկնելը։ Սա մասնագիտական հավաստագրում չէ։",
  "local": "Առաջընթացը պահպանվում է այս դիտարկիչում ձեր պրոֆիլի համար։",
  "close": "Փակել դասընթացը",
  "total": "8 դաս",
  "practical": "Գործնական ուսուցում",
  "terminal": "Բացել դեմո տերմինալը",
  "share": "Կիսվել",
  "copyLink": "Պատճենել հղումը",
  "copied": "Հղումը պատճենված է"
 },
 "ro": {
  "name": "Tranzacționare demonstrativă",
  "desc": "Exersează cu prețuri simulate și solduri virtuale. Învață terminalul pas cu pas.",
  "study": "Începe cursul",
  "resume": "Continuă cursul",
  "review": "Recapitulează lecțiile",
  "progress": "Progresul cursului",
  "lesson": "Lecția",
  "of": "din",
  "completed": "Finalizat",
  "locked": "Finalizează lecția anterioară pentru a o debloca pe aceasta",
  "risk": "Doar simulare • Fără fonduri reale sau garanții de profit",
  "theory": "Înțelege",
  "practice": "Încearcă în terminalul demonstrativ",
  "check": "Verificare rapidă",
  "correct": "Corect! Lecție finalizată.",
  "wrong": "Nu chiar. Recitește explicația și încearcă din nou.",
  "previous": "Înapoi",
  "next": "Lecția următoare",
  "finish": "Curs finalizat!",
  "finishText": "Ai finalizat practica ghidată. Ține un jurnal de tranzacții și analizează greșelile înainte de a repeta simularea. Aceasta nu este o certificare profesională.",
  "local": "Progresul este salvat în acest browser pentru profilul tău.",
  "close": "Închide cursul",
  "total": "8 lecții",
  "practical": "Învățare practică",
  "terminal": "Deschide terminalul demonstrativ",
  "share": "Distribuie",
  "copyLink": "Copiază linkul",
  "copied": "Link copiat"
 },
 "fr": {
  "name": "Trading de démonstration",
  "desc": "Entraînez-vous avec des prix simulés et des soldes virtuels. Apprenez à utiliser le terminal pas à pas.",
  "study": "Commencer le cours",
  "resume": "Poursuivre le cours",
  "review": "Réviser les leçons",
  "progress": "Progression du cours",
  "lesson": "Leçon",
  "of": "sur",
  "completed": "Terminé",
  "locked": "Terminez la leçon précédente pour débloquer celle-ci",
  "risk": "Simulation uniquement • Sans fonds réels ni garantie de profit",
  "theory": "Comprendre",
  "practice": "Essayer dans le terminal de démonstration",
  "check": "Test rapide",
  "correct": "Correct ! Leçon terminée.",
  "wrong": "Pas tout à fait. Relisez l'explication et réessayez.",
  "previous": "Précédente",
  "next": "Leçon suivante",
  "finish": "Cours terminé !",
  "finishText": "Vous avez terminé la pratique guidée. Tenez un journal de trading et examinez vos erreurs avant de répéter la simulation. Il ne s'agit pas d'une certification professionnelle.",
  "local": "Votre progression est conservée dans ce navigateur pour votre profil.",
  "close": "Fermer le cours",
  "total": "8 leçons",
  "practical": "Apprentissage pratique",
  "terminal": "Ouvrir le terminal de démonstration",
  "share": "Partager",
  "copyLink": "Copier le lien",
  "copied": "Lien copié"
 },
 "es": {
  "name": "Negociación de demostración",
  "desc": "Practica con precios simulados y saldos virtuales. Aprende a usar el terminal paso a paso.",
  "study": "Comenzar el curso",
  "resume": "Continuar curso",
  "review": "Repasar lecciones",
  "progress": "Progreso del curso",
  "lesson": "Lección",
  "of": "de",
  "completed": "Completado",
  "locked": "Completa la lección anterior para desbloquear esta",
  "risk": "Solo simulación • Sin fondos reales ni garantías de beneficios",
  "theory": "Comprende",
  "practice": "Prueba en el terminal de demostración",
  "check": "Comprobación rápida",
  "correct": "¡Correcto! Lección completada.",
  "wrong": "No del todo. Revisa la explicación y vuelve a intentarlo.",
  "previous": "Anterior",
  "next": "Siguiente lección",
  "finish": "¡Curso completado!",
  "finishText": "Has completado la práctica guiada. Lleva un diario de operaciones y revisa tus errores antes de repetir la simulación. Esto no es una certificación profesional.",
  "local": "El progreso se guarda en este navegador para tu perfil.",
  "close": "Cerrar curso",
  "total": "8 lecciones",
  "practical": "Aprendizaje práctico",
  "terminal": "Abrir terminal de demostración",
  "share": "Compartir",
  "copyLink": "Copiar enlace",
  "copied": "Enlace copiado"
 },
 "it": {
  "name": "Trading dimostrativo",
  "desc": "Esercitati con prezzi simulati e saldi virtuali. Impara a usare il terminale passo dopo passo.",
  "study": "Inizia il corso",
  "resume": "Continua il corso",
  "review": "Ripassa le lezioni",
  "progress": "Progresso del corso",
  "lesson": "Lezione",
  "of": "di",
  "completed": "Completato",
  "locked": "Completa la lezione precedente per sbloccare questa",
  "risk": "Solo simulazione • Nessun fondo reale o garanzia di profitto",
  "theory": "Comprendi",
  "practice": "Prova nel terminale dimostrativo",
  "check": "Verifica rapida",
  "correct": "Corretto! Lezione completata.",
  "wrong": "Non proprio. Rileggi la spiegazione e riprova.",
  "previous": "Precedente",
  "next": "Lezione successiva",
  "finish": "Corso completato!",
  "finishText": "Hai completato la pratica guidata. Tieni un diario delle operazioni e analizza gli errori prima di ripetere la simulazione. Questa non è una certificazione professionale.",
  "local": "Il progresso è salvato in questo browser per il tuo profilo.",
  "close": "Chiudi il corso",
  "total": "8 lezioni",
  "practical": "Apprendimento pratico",
  "terminal": "Apri il terminale dimostrativo",
  "share": "Condividi",
  "copyLink": "Copia collegamento",
  "copied": "Collegamento copiato"
 },
 "pt": {
  "name": "Negociação de demonstração",
  "desc": "Pratique com preços simulados e saldos virtuais. Aprenda a usar o terminal passo a passo.",
  "study": "Iniciar curso",
  "resume": "Continuar curso",
  "review": "Rever lições",
  "progress": "Progresso do curso",
  "lesson": "Lição",
  "of": "de",
  "completed": "Concluído",
  "locked": "Conclua a lição anterior para desbloquear esta",
  "risk": "Apenas simulação • Sem fundos reais nem garantia de lucro",
  "theory": "Compreender",
  "practice": "Experimente no terminal de demonstração",
  "check": "Verificação rápida",
  "correct": "Correto! Lição concluída.",
  "wrong": "Não exatamente. Reveja a explicação e tente novamente.",
  "previous": "Anterior",
  "next": "Próxima lição",
  "finish": "Curso concluído!",
  "finishText": "Concluiu a prática guiada. Mantenha um diário de negociação e reveja os erros antes de repetir a simulação. Isto não é uma certificação profissional.",
  "local": "O progresso é guardado neste navegador para o seu perfil.",
  "close": "Fechar curso",
  "total": "8 lições",
  "practical": "Aprendizagem prática",
  "terminal": "Abrir terminal de demonstração",
  "share": "Partilhar",
  "copyLink": "Copiar ligação",
  "copied": "Ligação copiada"
 },
 "tr": {
  "name": "Demo işlem",
  "desc": "Simüle edilmiş fiyatlar ve sanal bakiyelerle pratik yapın. Terminali adım adım öğrenin.",
  "study": "Kursa başla",
  "resume": "Kursa devam et",
  "review": "Dersleri tekrar et",
  "progress": "Kurs ilerlemesi",
  "lesson": "Ders",
  "of": "/",
  "completed": "Tamamlandı",
  "locked": "Bu dersi açmak için önceki dersi tamamlayın",
  "risk": "Yalnızca simülasyon • Gerçek para ve kazanç garantisi yok",
  "theory": "Anlayın",
  "practice": "Demo terminalinde deneyin",
  "check": "Hızlı kontrol",
  "correct": "Doğru! Ders tamamlandı.",
  "wrong": "Tam değil. Açıklamayı yeniden okuyun ve tekrar deneyin.",
  "previous": "Önceki",
  "next": "Sonraki ders",
  "finish": "Kurs tamamlandı!",
  "finishText": "Rehberli pratiği tamamladınız. Simülasyonu tekrarlamadan önce işlem günlüğü tutun ve hataları inceleyin. Bu mesleki bir sertifika değildir.",
  "local": "İlerleme profiliniz için bu tarayıcıda kaydedilir.",
  "close": "Kursu kapat",
  "total": "8 ders",
  "practical": "Uygulamalı öğrenme",
  "terminal": "Demo terminalini aç",
  "share": "Paylaş",
  "copyLink": "Bağlantıyı kopyala",
  "copied": "Bağlantı kopyalandı"
 },
 "el": {
  "name": "Δοκιμαστικές συναλλαγές",
  "desc": "Εξασκηθείτε με προσομοιωμένες τιμές και εικονικά υπόλοιπα. Μάθετε το τερματικό βήμα προς βήμα.",
  "study": "Έναρξη μαθήματος",
  "resume": "Συνέχιση προγράμματος",
  "review": "Επανάληψη μαθημάτων",
  "progress": "Πρόοδος προγράμματος",
  "lesson": "Μάθημα",
  "of": "από",
  "completed": "Ολοκληρώθηκε",
  "locked": "Ολοκληρώστε το προηγούμενο μάθημα για να ξεκλειδώσετε αυτό",
  "risk": "Μόνο προσομοίωση • Χωρίς πραγματικά κεφάλαια ή εγγύηση κέρδους",
  "theory": "Κατανόηση",
  "practice": "Δοκιμάστε στο τερματικό επίδειξης",
  "check": "Σύντομος έλεγχος",
  "correct": "Σωστά! Το μάθημα ολοκληρώθηκε.",
  "wrong": "Όχι ακριβώς. Διαβάστε ξανά την εξήγηση και δοκιμάστε πάλι.",
  "previous": "Προηγούμενο",
  "next": "Επόμενο μάθημα",
  "finish": "Το πρόγραμμα ολοκληρώθηκε!",
  "finishText": "Ολοκληρώσατε την καθοδηγούμενη εξάσκηση. Κρατήστε ημερολόγιο συναλλαγών και εξετάστε τα λάθη πριν επαναλάβετε την προσομοίωση. Δεν αποτελεί επαγγελματική πιστοποίηση.",
  "local": "Η πρόοδος αποθηκεύεται σε αυτό το πρόγραμμα περιήγησης για το προφίλ σας.",
  "close": "Κλείσιμο προγράμματος",
  "total": "8 μαθήματα",
  "practical": "Πρακτική μάθηση",
  "terminal": "Άνοιγμα τερματικού επίδειξης",
  "share": "Κοινοποίηση",
  "copyLink": "Αντιγραφή συνδέσμου",
  "copied": "Ο σύνδεσμος αντιγράφηκε"
 },
 "bg": {
  "name": "Демо търговия",
  "desc": "Упражнявайте се със симулирани цени и виртуални баланси. Научете терминала стъпка по стъпка.",
  "study": "Започнете курса",
  "resume": "Продължете курса",
  "review": "Преговорете уроците",
  "progress": "Напредък на курса",
  "lesson": "Урок",
  "of": "от",
  "completed": "Завършено",
  "locked": "Завършете предходния урок, за да отключите този",
  "risk": "Само симулация • Без реални средства и гаранции за печалба",
  "theory": "Разберете",
  "practice": "Опитайте в демо терминала",
  "check": "Бърза проверка",
  "correct": "Правилно! Урокът е завършен.",
  "wrong": "Не съвсем. Прочетете обяснението и опитайте пак.",
  "previous": "Предишен",
  "next": "Следващ урок",
  "finish": "Курсът е завършен!",
  "finishText": "Завършихте практиката с насоки. Водете дневник на сделките и анализирайте грешките преди повторение на симулацията. Това не е професионална сертификация.",
  "local": "Напредъкът се запазва в този браузър за вашия профил.",
  "close": "Затворете курса",
  "total": "8 урока",
  "practical": "Практическо обучение",
  "terminal": "Отворете демо терминала",
  "share": "Споделяне",
  "copyLink": "Копиране на връзка",
  "copied": "Връзката е копирана"
 },
 "cs": {
  "name": "Demo obchodování",
  "desc": "Procvičujte se se simulovanými cenami a virtuálními zůstatky. Naučte se terminál krok za krokem.",
  "study": "Zahájit kurz",
  "resume": "Pokračovat v kurzu",
  "review": "Zopakovat lekce",
  "progress": "Průběh kurzu",
  "lesson": "Lekce",
  "of": "z",
  "completed": "Dokončeno",
  "locked": "Dokončete předchozí lekci a odemkněte tuto",
  "risk": "Pouze simulace • Bez skutečných prostředků a záruky zisku",
  "theory": "Pochopte",
  "practice": "Vyzkoušejte v demo terminálu",
  "check": "Rychlá kontrola",
  "correct": "Správně! Lekce dokončena.",
  "wrong": "Ne zcela. Přečtěte si vysvětlení a zkuste to znovu.",
  "previous": "Předchozí",
  "next": "Další lekce",
  "finish": "Kurz dokončen!",
  "finishText": "Dokončili jste vedené procvičování. Veďte si obchodní deník a před opakováním simulace vyhodnoťte chyby. Nejde o profesní certifikaci.",
  "local": "Průběh je uložen v tomto prohlížeči pro váš profil.",
  "close": "Zavřít kurz",
  "total": "8 lekcí",
  "practical": "Praktická výuka",
  "terminal": "Otevřít demo terminál",
  "share": "Sdílet",
  "copyLink": "Kopírovat odkaz",
  "copied": "Odkaz zkopírován"
 },
 "sk": {
  "name": "Demo obchodovanie",
  "desc": "Precvičujte si obchodovanie so simulovanými cenami a virtuálnymi zostatkami. Naučte sa terminál krok za krokom.",
  "study": "Začať kurz",
  "resume": "Pokračovať v kurze",
  "review": "Zopakovať lekcie",
  "progress": "Pokrok kurzu",
  "lesson": "Lekcia",
  "of": "z",
  "completed": "Dokončené",
  "locked": "Dokončite predchádzajúcu lekciu, aby ste odomkli túto",
  "risk": "Iba simulácia • Bez reálnych prostriedkov a záruky zisku",
  "theory": "Pochopte",
  "practice": "Vyskúšajte v demo termináli",
  "check": "Rýchla kontrola",
  "correct": "Správne! Lekcia dokončená.",
  "wrong": "Nie celkom. Prečítajte si vysvetlenie a skúste znova.",
  "previous": "Predchádzajúca",
  "next": "Ďalšia lekcia",
  "finish": "Kurz dokončený!",
  "finishText": "Dokončili ste riadený tréning. Veďte si denník obchodov a pred zopakovaním simulácie prehodnoťte chyby. Nejde o odbornú certifikáciu.",
  "local": "Pokrok sa uloží v tomto prehliadači pre váš profil.",
  "close": "Zavrieť kurz",
  "total": "8 lekcií",
  "practical": "Praktické učenie",
  "terminal": "Otvoriť demo terminál",
  "share": "Zdieľať",
  "copyLink": "Kopírovať odkaz",
  "copied": "Odkaz skopírovaný"
 },
 "hu": {
  "name": "Demókereskedés",
  "desc": "Gyakoroljon szimulált árakkal és virtuális egyenlegekkel. Ismerje meg a terminált lépésről lépésre.",
  "study": "Tanfolyam indítása",
  "resume": "Tanfolyam folytatása",
  "review": "Leckék áttekintése",
  "progress": "Tanfolyam előrehaladása",
  "lesson": "Lecke",
  "of": "/",
  "completed": "Befejezve",
  "locked": "Fejezze be az előző leckét az új feloldásához",
  "risk": "Csak szimuláció • Valódi pénz és nyereséggarancia nélkül",
  "theory": "Értse meg",
  "practice": "Próbálja ki a demóterminálban",
  "check": "Gyors ellenőrzés",
  "correct": "Helyes! Lecke befejezve.",
  "wrong": "Nem egészen. Olvassa át a magyarázatot, és próbálja újra.",
  "previous": "Előző",
  "next": "Következő lecke",
  "finish": "Tanfolyam befejezve!",
  "finishText": "Befejezte az irányított gyakorlást. Vezessen kereskedési naplót, és a szimuláció megismétlése előtt tekintse át a hibákat. Ez nem szakmai képesítés.",
  "local": "Az előrehaladást ez a böngésző menti a profiljához.",
  "close": "Tanfolyam bezárása",
  "total": "8 lecke",
  "practical": "Gyakorlati tanulás",
  "terminal": "Demóterminál megnyitása",
  "share": "Megosztás",
  "copyLink": "Hivatkozás másolása",
  "copied": "Hivatkozás másolva"
 },
 "nl": {
  "name": "Demohandel",
  "desc": "Oefen met gesimuleerde prijzen en virtuele saldi. Leer de terminal stap voor stap kennen.",
  "study": "Cursus starten",
  "resume": "Cursus hervatten",
  "review": "Lessen herhalen",
  "progress": "Cursusvoortgang",
  "lesson": "Les",
  "of": "van",
  "completed": "Voltooid",
  "locked": "Voltooi de vorige les om deze te ontgrendelen",
  "risk": "Alleen simulatie • Geen echt geld of winstgarantie",
  "theory": "Begrijpen",
  "practice": "Probeer in de demoterminal",
  "check": "Korte toets",
  "correct": "Goed! Les voltooid.",
  "wrong": "Niet helemaal. Lees de uitleg opnieuw en probeer nogmaals.",
  "previous": "Vorige",
  "next": "Volgende les",
  "finish": "Cursus voltooid!",
  "finishText": "Je hebt de begeleide oefening voltooid. Houd een handelsdagboek bij en bekijk fouten voordat je de simulatie herhaalt. Dit is geen professionele certificering.",
  "local": "De voortgang wordt in deze browser voor je profiel opgeslagen.",
  "close": "Cursus sluiten",
  "total": "8 lessen",
  "practical": "Praktisch leren",
  "terminal": "Demoterminal openen",
  "share": "Delen",
  "copyLink": "Link kopiëren",
  "copied": "Link gekopieerd"
 },
 "sv": {
  "name": "Demohandel",
  "desc": "Öva med simulerade priser och virtuella saldon. Lär dig terminalen steg för steg.",
  "study": "Påbörja kursen",
  "resume": "Fortsätt kursen",
  "review": "Repetera lektioner",
  "progress": "Kursframsteg",
  "lesson": "Lektion",
  "of": "av",
  "completed": "Slutfört",
  "locked": "Slutför föregående lektion för att låsa upp denna",
  "risk": "Endast simulering • Inga verkliga pengar eller vinstgarantier",
  "theory": "Förstå",
  "practice": "Prova i demoterminalen",
  "check": "Snabbkontroll",
  "correct": "Rätt! Lektionen är slutförd.",
  "wrong": "Inte riktigt. Läs förklaringen igen och försök på nytt.",
  "previous": "Föregående",
  "next": "Nästa lektion",
  "finish": "Kursen är slutförd!",
  "finishText": "Du har slutfört den guidade övningen. För en handelsdagbok och granska misstagen innan du upprepar simuleringen. Detta är ingen professionell certifiering.",
  "local": "Framstegen sparas i den här webbläsaren för din profil.",
  "close": "Stäng kursen",
  "total": "8 lektioner",
  "practical": "Praktiskt lärande",
  "terminal": "Öppna demoterminalen",
  "share": "Dela",
  "copyLink": "Kopiera länk",
  "copied": "Länk kopierad"
 },
 "nb": {
  "name": "Demohandel",
  "desc": "Øv med simulerte priser og virtuelle saldoer. Lær terminalen trinn for trinn.",
  "study": "Start kurset",
  "resume": "Fortsett kurset",
  "review": "Repeter leksjoner",
  "progress": "Kursfremdrift",
  "lesson": "Leksjon",
  "of": "av",
  "completed": "Fullført",
  "locked": "Fullfør forrige leksjon for å låse opp denne",
  "risk": "Kun simulering • Ingen ekte penger eller gevinstgarantier",
  "theory": "Forstå",
  "practice": "Prøv i demoterminalen",
  "check": "Hurtigsjekk",
  "correct": "Riktig! Leksjonen er fullført.",
  "wrong": "Ikke helt. Les forklaringen på nytt og prøv igjen.",
  "previous": "Forrige",
  "next": "Neste leksjon",
  "finish": "Kurset er fullført!",
  "finishText": "Du har fullført den veiledede øvingen. Før handelsdagbok og gå gjennom feil før du gjentar simuleringen. Dette er ikke en profesjonell sertifisering.",
  "local": "Fremdriften lagres i denne nettleseren for profilen din.",
  "close": "Lukk kurset",
  "total": "8 leksjoner",
  "practical": "Praktisk læring",
  "terminal": "Åpne demoterminalen",
  "share": "Del",
  "copyLink": "Kopier lenke",
  "copied": "Lenken er kopiert"
 }
};
const lessonRows={
 "pl": [
  [
   "Rynek symulowany",
   "Bot demonstracyjny generuje ceny i świece do ćwiczeń. Są to dane syntetyczne, nie rzeczywiste notowania giełdowe. Zlecenia, salda i wyniki są wirtualne; dobry wynik demo nie przewiduje realnych zysków.",
   "Obserwuj dwie zamknięte świece i odnotuj otwarcie, maksimum, minimum, zamknięcie i wolumen. Porównaj aktualną cenę z ostatnim zamknięciem.",
   "Czy zyskowna symulacja gwarantuje realne zyski?",
   [
    "Tak",
    "Nie"
   ],
   1
  ],
  [
   "Pozycja długa i krótka",
   "Pozycja długa zyskuje przy wzroście ceny, krótka przy spadku. Obie mogą tracić, gdy cena porusza się wbrew pozycji. Wielkość pozycji to ekspozycja, a nie oczekiwany zarobek.",
   "Przy hipotetycznym wejściu po 100 i ilości 2 oblicz wynik brutto pozycji długiej i krótkiej, jeśli cena zamknięcia wynosi 95.",
   "Która pozycja zyskuje przed opłatami przy spadku ceny ze 100 do 95?",
   [
    "Długa",
    "Krótka"
   ],
   1
  ],
  [
   "Zlecenia rynkowe i z limitem",
   "Zlecenie rynkowe realizuje się po dostępnej cenie, która może różnić się od wyświetlanej. Zlecenie z limitem ustala ograniczenie ceny i może pozostać niezrealizowane. Limit kupna to wskazana cena lub niższa, a limit sprzedaży wskazana cena lub wyższa. Demo może upraszczać płynność i poślizg cenowy.",
   "Porównaj zlecenie rynkowe ze zleceniem kupna z limitem poniżej aktualnej ceny. Obserwuj status zlecenia zamiast zakładać realizację.",
   "Czy zlecenie z limitem może pozostać niezrealizowane?",
   [
    "Tak",
    "Nie"
   ],
   0
  ],
  [
   "Depozyt zabezpieczający i dźwignia",
   "Depozyt zabezpieczający to zabezpieczenie pozycji. Dźwignia zwiększa ekspozycję względem depozytu, wzmacniając zyski i straty względem tego zabezpieczenia. Na przykład 100 jednostek demo z dźwignią 5× daje ekspozycję nominalną 500 jednostek, a nie 500 darmowych jednostek.",
   "Porównaj teoretyczną stratę przy niekorzystnym ruchu 2% dla ekspozycji 100 i 500 jednostek. Pomiń opłaty.",
   "Jaka jest strata brutto przy ekspozycji 500 jednostek i niekorzystnym ruchu 2%?",
   [
    "2 jednostki",
    "10 jednostek",
    "100 jednostek"
   ],
   1
  ],
  [
   "Zysk, strata i opłaty",
   "Wynik brutto P&L pozycji długiej to ilość × (wyjście − wejście); dla krótkiej różnica jest odwrócona. Zrealizowany P&L dotyczy zamkniętych pozycji, niezrealizowany zmienia się z ceną wyceny. Opłaty zmniejszają wynik netto.",
   "Dla pozycji długiej 2 jednostek otwartej po 100 i zamkniętej po 105 oblicz P&L brutto, następnie odejmij hipotetyczną łączną opłatę 1 jednostki.",
   "Jaki jest wynik netto w przykładzie?",
   [
    "9 jednostek",
    "10 jednostek",
    "11 jednostek"
   ],
   0
  ],
  [
   "Ryzyko i likwidacja",
   "Gdy strata pochłonie za dużo zabezpieczenia, pozycja z dźwignią może zostać zlikwidowana. Dokładne progi zależą od zasad depozytu i opłat symulatora. Likwidacja nie jest planem zarządzania ryzykiem. Ustal małą ekspozycję, nie zakładaj, że stop gwarantuje cenę wyjścia, i sprawdzaj dostępny depozyt.",
   "Porównaj hipotetyczną pozycję 5× z ekspozycją 1× przy tym samym niekorzystnym ruchu ceny. Zauważ, jak szybko maleje bufor zabezpieczenia.",
   "Czy większa dźwignia zazwyczaj zwiększa wrażliwość zabezpieczenia na zmiany cen?",
   [
    "Tak",
    "Nie"
   ],
   0
  ],
  [
   "Realizacja zysku i ograniczanie straty",
   "Take-profit (TP) i stop-loss (SL) to warunki wyjścia pomagające planować transakcję. Dla pozycji długiej TP zwykle jest powyżej wejścia, SL poniżej; dla krótkiej odwrotnie. Realizacja może się różnić na szybko zmieniającym się rynku, przy opłatach i lukach cenowych.",
   "Dla hipotetycznej pozycji długiej otwartej po 100 określ TP na 106 i SL na 97. Porównaj planowany zysk i stratę przed opłatami.",
   "Która cena jest stop-loss dla tej pozycji długiej?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Powtarzalna rutyna ćwiczeń",
   "Zacznij od hipotezy i budżetu ryzyka. Zapisuj wejście, typ zlecenia, wielkość pozycji, planowane wyjścia, realizację i wynik netto. Po zamknięciu oceń uzasadnienie i przestrzeganie planu, nie tylko P&L. Symulacja nie usuwa niepewności rzeczywistych rynków.",
   "Uzupełnij wpis w dzienniku wirtualnych transakcji. Zapisz jedno ulepszenie na następną sesję i unikaj zmian planu wyłącznie z powodu krótkoterminowego zysku.",
   "Co należy ocenić po transakcji demo?",
   [
    "Tylko to, czy była zyskowna",
    "Realizację, ryzyko, uzasadnienie i przestrzeganie planu"
   ],
   1
  ]
 ],
 "ar": [
  [
   "السوق المحاكى",
   "تولّد الروبوتات التجريبية أسعارًا وشموعًا للتدريب. بياناتها اصطناعية وليست أسعارًا حقيقية من البورصة. الأوامر والأرصدة والنتائج افتراضية؛ والنجاح التجريبي لا يتنبأ بالعائد الحقيقي.",
   "راقب شمعتين مغلقتين وسجّل الافتتاح والأعلى والأدنى والإغلاق والحجم. قارن السعر الحالي بآخر إغلاق.",
   "هل تضمن المحاكاة المربحة أرباحًا حقيقية؟",
   [
    "نعم",
    "لا"
   ],
   1
  ],
  [
   "المركز الطويل والقصير",
   "يستفيد المركز الطويل من ارتفاع السعر، والقصير من انخفاضه. وقد يخسر كلاهما إذا تحرك السعر عكس اتجاه المركز. حجم المركز هو مقدار التعرض، لا الربح المتوقع.",
   "بافتراض الدخول عند 100 والكمية 2، احسب النتيجة الإجمالية لكل من المركز الطويل والقصير إذا كان سعر الإغلاق 95.",
   "أي مركز يربح قبل الرسوم عند هبوط السعر من 100 إلى 95؟",
   [
    "طويل",
    "قصير"
   ],
   1
  ],
  [
   "أوامر السوق والأوامر المحددة",
   "ينفّذ أمر السوق بالسعر المتاح الذي قد يختلف عن السعر المعروض. يحدد الأمر المحدد قيدًا سعريًا وقد يبقى دون تنفيذ. حد الشراء عند السعر المحدد أو أقل، وحد البيع عنده أو أعلى. قد تبسّط المحاكاة السيولة والانزلاق السعري.",
   "قارن أمر السوق بأمر شراء محدد دون السعر الحالي. راقب حالة الأمر بدل افتراض تنفيذه.",
   "هل يمكن أن يبقى الأمر المحدد دون تنفيذ؟",
   [
    "نعم",
    "لا"
   ],
   0
  ],
  [
   "الهامش والرافعة المالية",
   "الهامش هو الضمان المخصص للمركز. تزيد الرافعة التعرض مقارنة بالهامش وتضخّم الأرباح والخسائر نسبة إلى الضمان. مثلًا 100 وحدة تجريبية برافعة 5× تعطي تعرضًا اسميًا قدره 500 وحدة، وليس 500 وحدة مجانية.",
   "قارن الخسارة النظرية عند حركة سعرية معاكسة بنسبة 2% لتعرض قدره 100 و500 وحدة. تجاهل الرسوم.",
   "ما الخسارة الإجمالية لتعرض 500 وحدة بعد حركة معاكسة بنسبة 2%؟",
   [
    "2 وحدة",
    "10 وحدات",
    "100 وحدة"
   ],
   1
  ],
  [
   "الربح والخسارة والرسوم",
   "إجمالي الربح والخسارة (P&L) للمركز الطويل هو الكمية × (الخروج − الدخول)، وللقصير ينعكس فرق السعر. الربح والخسارة المحققان يتعلقان بالمراكز المغلقة، وغير المحققين يتغيران مع سعر التقييم. تقلّل الرسوم النتيجة الصافية.",
   "لمركز طويل من 2 وحدة دُخل عند 100 وأُغلق عند 105 احسب إجمالي P&L ثم اطرح رسومًا افتراضية إجمالية قدرها 1 وحدة.",
   "ما النتيجة الصافية في المثال؟",
   [
    "9 وحدات",
    "10 وحدات",
    "11 وحدة"
   ],
   0
  ],
  [
   "المخاطر والتصفية",
   "إذا استهلكت الخسارة قدرًا كبيرًا من الضمان فقد يُصفّى المركز ذو الرافعة. تعتمد الحدود الدقيقة على قواعد الهامش والرسوم في المحاكي. التصفية ليست خطة لإدارة المخاطر. ضع حدًا صغيرًا للتعرض، ولا تفترض أن أمر الإيقاف يضمن سعر الخروج، وراجع الهامش المتاح.",
   "قارن مركزًا افتراضيًا برافعة 5× مع تعرض 1× للحركة السعرية المعاكسة نفسها. لاحظ سرعة تقلص احتياطي الضمان.",
   "هل تزيد الرافعة الأعلى عادة حساسية الضمان لتغير السعر؟",
   [
    "نعم",
    "لا"
   ],
   0
  ],
  [
   "جني الأرباح ووقف الخسارة",
   "جني الأرباح (TP) ووقف الخسارة (SL) شرطان للخروج يساعدان على تخطيط الصفقة. عادة يكون TP للمركز الطويل فوق سعر الدخول وSL تحته؛ والعكس للقصير. قد تختلف أسعار التنفيذ الفعلية مع سرعة السوق والرسوم والفجوات السعرية.",
   "لمركز طويل افتراضي عند 100 حدد TP محتملًا عند 106 وSL عند 97. قارن الربح والخسارة المخططين قبل الرسوم.",
   "أي سعر هو وقف الخسارة لهذا المركز الطويل؟",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "روتين تدريب قابل للتكرار",
   "ابدأ بفرضية وميزانية للمخاطر. سجّل سعر الدخول ونوع الأمر وحجم المركز والخروج المخطط والتنفيذ والنتيجة الصافية. بعد الإغلاق راجع المنطق والالتزام بالخطة لا الربح والخسارة وحدهما. لا تلغي المحاكاة عدم اليقين في الأسواق الحقيقية.",
   "أكمل قيدًا في سجل التداول الافتراضي. دوّن تحسينًا واحدًا للجلسة التالية وتجنّب تغيير الخطة لمجرد ربح قصير الأجل.",
   "ما الذي ينبغي تقييمه بعد صفقة تجريبية؟",
   [
    "هل كانت مربحة فقط",
    "التنفيذ والمخاطر والمنطق والالتزام بالخطة"
   ],
   1
  ]
 ],
 "de": [
  [
   "Der simulierte Markt",
   "Der Demo-Bot erzeugt Kurse und Kerzen zu Übungszwecken. Die Werte sind synthetisch, keine echten Börsenkurse. Aufträge, Guthaben und Ergebnisse sind virtuell; ein gutes Demo-Ergebnis sagt keine realen Renditen voraus.",
   "Betrachte zwei geschlossene Kerzen und notiere Eröffnung, Hoch, Tief, Schluss und Volumen. Vergleiche den aktuellen Kurs mit dem letzten Schlusskurs.",
   "Garantiert eine profitable Simulation echte Gewinne?",
   [
    "Ja",
    "Nein"
   ],
   1
  ],
  [
   "Long- und Short-Positionen",
   "Eine Long-Position profitiert von steigenden Kursen, eine Short-Position von fallenden. Beide können Verluste erleiden, wenn sich der Kurs gegen sie bewegt. Die Positionsgröße ist das Marktengagement, nicht der erwartete Gewinn.",
   "Berechne bei einem angenommenen Einstieg zu 100 und einer Menge von 2 das Bruttoergebnis einer Long- und Short-Position bei einem Schlusskurs von 95.",
   "Welche Position gewinnt vor Gebühren bei einem Kursrückgang von 100 auf 95?",
   [
    "Long",
    "Short"
   ],
   1
  ],
  [
   "Markt- und Limitaufträge",
   "Ein Marktauftrag wird zum verfügbaren Kurs ausgeführt, der vom angezeigten Kurs abweichen kann. Ein Limitauftrag begrenzt den Preis und kann unausgeführt bleiben. Ein Kauflimit gilt zum angegebenen Preis oder darunter, ein Verkaufslimit zum angegebenen Preis oder darüber. Die Demo kann Liquidität und Kursabweichungen vereinfachen.",
   "Vergleiche einen Marktauftrag mit einem Kauflimit unter dem aktuellen Kurs. Beobachte den Auftragsstatus, statt eine Ausführung anzunehmen.",
   "Kann ein Limitauftrag unausgeführt bleiben?",
   [
    "Ja",
    "Nein"
   ],
   0
  ],
  [
   "Margin und Hebel",
   "Margin ist die für eine Position hinterlegte Sicherheit. Der Hebel erhöht das Marktengagement gegenüber der Margin und verstärkt Gewinne und Verluste im Verhältnis zur Sicherheit. Beispielsweise ergeben 100 Demo-Einheiten mit 5× Hebel ein Nominalengagement von 500 Einheiten, nicht 500 kostenlose Einheiten.",
   "Vergleiche den theoretischen Verlust bei einer ungünstigen Kursbewegung von 2% für ein Engagement von 100 und 500 Einheiten. Ignoriere Gebühren.",
   "Wie hoch ist der Bruttoverlust bei 500 Einheiten Engagement nach einer ungünstigen Bewegung von 2%?",
   [
    "2 Einheiten",
    "10 Einheiten",
    "100 Einheiten"
   ],
   1
  ],
  [
   "Gewinn, Verlust und Gebühren",
   "Das Brutto-P&L einer Long-Position ist Menge × (Ausstieg − Einstieg); bei Short ist die Kursdifferenz umgekehrt. Realisiertes P&L stammt aus geschlossenen Positionen, nicht realisiertes ändert sich mit dem Bewertungskurs. Gebühren mindern das Nettoergebnis.",
   "Berechne das Brutto-P&L einer Long-Position von 2 Einheiten, eröffnet zu 100 und geschlossen zu 105, und ziehe angenommene Gesamtgebühren von 1 Einheit ab.",
   "Wie hoch ist das Nettoergebnis im Beispiel?",
   [
    "9 Einheiten",
    "10 Einheiten",
    "11 Einheiten"
   ],
   0
  ],
  [
   "Risiko und Liquidation",
   "Wenn Verluste zu viel Sicherheit aufbrauchen, kann eine gehebelte Position liquidiert werden. Genaue Schwellen hängen von Marginregeln und Gebühren des Simulators ab. Liquidation ist kein Risikomanagementplan. Begrenze das Engagement, gehe nicht von einem garantierten Ausstiegskurs durch einen Stop aus und prüfe die verfügbare Margin.",
   "Vergleiche eine angenommene 5×-Position mit einem 1×-Engagement bei derselben ungünstigen Kursbewegung. Beachte, wie schnell der Sicherheitspuffer schrumpft.",
   "Macht ein höherer Hebel die Sicherheit in der Regel empfindlicher gegenüber Kursänderungen?",
   [
    "Ja",
    "Nein"
   ],
   0
  ],
  [
   "Gewinnmitnahme und Verlustbegrenzung",
   "Take-Profit (TP) und Stop-Loss (SL) sind Ausstiegsbedingungen zur Handelsplanung. Bei Long liegt TP meist über dem Einstieg und SL darunter; bei Short umgekehrt. Tatsächliche Ausführungskurse können bei schnellen Märkten, Gebühren und Kurslücken abweichen.",
   "Bestimme für eine angenommene Long-Position mit Einstieg 100 einen möglichen TP bei 106 und SL bei 97. Vergleiche geplanten Gewinn und Verlust vor Gebühren.",
   "Welcher Kurs ist der Stop-Loss dieser Long-Position?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Wiederholbare Übungsroutine",
   "Beginne mit einer Hypothese und einem Risikobudget. Notiere Einstieg, Auftragstyp, Positionsgröße, geplante Ausstiege, Ausführung und Nettoergebnis. Prüfe nach Schließung die Begründung und Einhaltung des Plans, nicht nur das P&L. Simulation beseitigt die Unsicherheit echter Märkte nicht.",
   "Vervollständige einen Eintrag im virtuellen Handelsjournal. Notiere eine Verbesserung für die nächste Übung und ändere den Plan nicht allein wegen kurzfristiger Gewinne.",
   "Was solltest du nach einem Demo-Handel beurteilen?",
   [
    "Nur ob er profitabel war",
    "Ausführung, Risiko, Begründung und Einhaltung des Plans"
   ],
   1
  ]
 ],
 "ka": [
  [
   "სიმულირებული ბაზარი",
   "დემო ბოტი ქმნის ფასებსა და სანთლებს სავარჯიშოდ. მონაცემები ხელოვნურია და არა რეალური ბირჟის კოტირებები. ორდერები, ბალანსი და შედეგები ვირტუალურია; კარგი დემო შედეგი რეალურ მოგებას არ წინასწარმეტყველებს.",
   "დააკვირდით ორ დახურულ სანთელს და ჩაიწერეთ გახსნისა და დახურვის ფასები, მაქსიმუმი, მინიმუმი და მოცულობა. მიმდინარე ფასი შეადარეთ ბოლო დახურვას.",
   "იძლევა მომგებიანი სიმულაცია რეალური მოგების გარანტიას?",
   [
    "დიახ",
    "არა"
   ],
   1
  ],
  [
   "გრძელი და მოკლე პოზიციები",
   "გრძელი პოზიცია ფასის ზრდით სარგებლობს, მოკლე კი შემცირებით. ორივემ შეიძლება ზარალი განიცადოს საწინააღმდეგო მოძრაობისას. პოზიციის ზომა ბაზრის რისკის მოცულობაა და არა მოსალოდნელი მოგება.",
   "თუ შესვლის ფასი 100 და რაოდენობა 2 არის, გამოთვალეთ ორივე პოზიციის მთლიანი შედეგი დახურვის ფასზე 95.",
   "რომელი პოზიცია მოიგებს საკომისიოს გამოკლებამდე, თუ ფასი 100-დან 95-მდე დაეცემა?",
   [
    "გრძელი",
    "მოკლე"
   ],
   1
  ],
  [
   "საბაზრო და ლიმიტური ორდერები",
   "საბაზრო ორდერი ხელმისაწვდომ ფასად სრულდება, რომელიც შეიძლება ნაჩვენებისგან განსხვავდებოდეს. ლიმიტური ორდერი ფასს ზღუდავს და შეიძლება არ შესრულდეს. ყიდვის ლიმიტი განსაზღვრულ ფასზე ან დაბლაა, გაყიდვის ლიმიტი კი მასზე ან მაღლა. დემო შეიძლება ამარტივებდეს ლიკვიდობასა და ფასის გადახრას.",
   "შეადარეთ საბაზრო ორდერი და ყიდვის ლიმიტური ორდერი მიმდინარე ფასზე დაბლა. დააკვირდით სტატუსს და შესრულებას წინასწარ ნუ ჩათვლით.",
   "შეიძლება ლიმიტური ორდერი არ შესრულდეს?",
   [
    "დიახ",
    "არა"
   ],
   0
  ],
  [
   "მარჟა და ფინანსური ბერკეტი",
   "მარჟა პოზიციისთვის გამოყოფილი უზრუნველყოფაა. ბერკეტი ზრდის პოზიციის მოცულობას მარჟასთან შედარებით და აძლიერებს მოგებასა და ზარალს უზრუნველყოფასთან მიმართებით. 100 დემო ერთეული 5× ბერკეტით 500 ერთეულის ნომინალურ პოზიციას ქმნის და არა 500 უფასო ერთეულს.",
   "შეადარეთ თეორიული ზარალი 2% არახელსაყრელი მოძრაობისას 100 და 500 ერთეულის პოზიციებისთვის. საკომისიო არ გაითვალისწინოთ.",
   "რა არის მთლიანი ზარალი 500 ერთეულის პოზიციაზე 2% არახელსაყრელი მოძრაობისას?",
   [
    "2 ერთეული",
    "10 ერთეული",
    "100 ერთეული"
   ],
   1
  ],
  [
   "მოგება, ზარალი და საკომისიო",
   "გრძელი პოზიციის მთლიანი P&L არის რაოდენობა × (გასვლა − შესვლა); მოკლე პოზიციისთვის ფასთა სხვაობა შებრუნებულია. რეალიზებული P&L დახურულ პოზიციებს ეხება, არარეალიზებული შეფასების ფასთან ერთად იცვლება. საკომისიო ამცირებს წმინდა შედეგს.",
   "2 ერთეულის გრძელი პოზიციისთვის, გახსნილი 100-ზე და დახურული 105-ზე, გამოთვალეთ მთლიანი P&L და გამოაკელით პირობითი ჯამური საკომისიო 1 ერთეული.",
   "რა არის მაგალითის წმინდა შედეგი?",
   [
    "9 ერთეული",
    "10 ერთეული",
    "11 ერთეული"
   ],
   0
  ],
  [
   "რისკი და ლიკვიდაცია",
   "თუ ზარალი მეტისმეტად დიდ უზრუნველყოფას მოიხმარს, ბერკეტიანი პოზიცია შეიძლება ლიკვიდირდეს. ზუსტი ზღვრები სიმულატორის მარჟისა და საკომისიოს წესებზეა დამოკიდებული. ლიკვიდაცია რისკის მართვის გეგმა არ არის. შეზღუდეთ პოზიცია, ნუ ჩათვლით, რომ სტოპი გასვლის ფასს უზრუნველყოფს, და შეამოწმეთ ხელმისაწვდომი მარჟა.",
   "შეადარეთ პირობითი 5× პოზიცია და 1× პოზიცია ერთნაირი არახელსაყრელი მოძრაობისას. დააკვირდით უზრუნველყოფის მარაგის შემცირების სიჩქარეს.",
   "ზრდის მაღალი ბერკეტი უზრუნველყოფის მგრძნობელობას ფასის ცვლილებების მიმართ?",
   [
    "დიახ",
    "არა"
   ],
   0
  ],
  [
   "მოგების დაფიქსირება და ზარალის შეჩერება",
   "მოგების დაფიქსირება (TP) და ზარალის შეჩერება (SL) გასვლის პირობებია, რომლებიც გარიგების დაგეგმვაში გეხმარებათ. გრძელი პოზიციის TP ჩვეულებრივ შესვლის ფასზე მაღლაა, SL დაბლა; მოკლე პოზიციისთვის პირიქით. რეალური შესრულების ფასი შეიძლება განსხვავდებოდეს სწრაფ ბაზარზე, საკომისიოსა და ფასობრივი ნახტომებისას.",
   "100-ზე შესული გრძელი პოზიციისთვის განსაზღვრეთ TP 106-ზე და SL 97-ზე. შეადარეთ დაგეგმილი მოგება და ზარალი საკომისიომდე.",
   "რომელი ფასია ამ გრძელი პოზიციის SL?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "განმეორებადი პრაქტიკის რუტინა",
   "დაიწყეთ ჰიპოთეზით და რისკის ბიუჯეტით. ჩაიწერეთ შესვლა, ორდერის ტიპი, პოზიციის ზომა, დაგეგმილი გასვლა, შესრულება და წმინდა შედეგი. დახურვის შემდეგ შეაფასეთ მსჯელობა და გეგმის დაცვა, არა მხოლოდ P&L. სიმულაცია რეალური ბაზრების გაურკვევლობას ვერ აუქმებს.",
   "შეავსეთ ვირტუალური გარიგების ჟურნალის ერთი ჩანაწერი. ჩაიწერეთ შემდეგი სესიის გაუმჯობესების ერთი გზა და მხოლოდ მოკლევადიანი მოგების გამო გეგმა არ შეცვალოთ.",
   "რა უნდა შეფასდეს დემო გარიგების შემდეგ?",
   [
    "მხოლოდ მოგება",
    "შესრულება, რისკი, მსჯელობა და გეგმის დაცვა"
   ],
   1
  ]
 ],
 "hy": [
  [
   "Մոդելավորված շուկա",
   "Դեմո բոտը ստեղծում է գներ և մոմեր վարժանքի համար։ Տվյալները սինթետիկ են, ոչ թե բորսայի իրական գնանշումներ։ Պատվերները, մնացորդները և արդյունքները վիրտուալ են. լավ դեմո արդյունքը չի կանխատեսում իրական եկամուտը։",
   "Դիտեք երկու փակված մոմ և գրանցեք բացման, առավելագույն, նվազագույն, փակման գները և ծավալը։ Ընթացիկ գինը համեմատեք վերջին փակման գնի հետ։",
   "Շահութաբեր սիմուլյացիան երաշխավորո՞ւմ է իրական շահույթ։",
   [
    "Այո",
    "Ոչ"
   ],
   1
  ],
  [
   "Երկար և կարճ դիրքեր",
   "Երկար դիրքը շահում է գնի աճից, կարճը՝ անկումից։ Երկուսն էլ կարող են կորուստներ ունենալ հակառակ ուղղությամբ շարժման դեպքում։ Դիրքի չափը շուկայական ազդեցությունն է, ոչ թե սպասվող եկամուտը։",
   "Եթե ենթադրյալ մուտքի գինը 100 է և քանակը 2, հաշվեք երկար և կարճ դիրքերի համախառն արդյունքը 95 փակման գնի դեպքում։",
   "Ո՞ր դիրքն է շահում մինչև վճարները, եթե գինն իջնում է 100-ից 95։",
   [
    "Երկար",
    "Կարճ"
   ],
   1
  ],
  [
   "Շուկայական և սահմանային պատվերներ",
   "Շուկայական պատվերը կատարվում է հասանելի գնով, որը կարող է տարբերվել ցուցադրվածից։ Սահմանային պատվերը սահմանափակում է գինը և կարող է չկատարվել։ Գնման սահմանը նշված գինն է կամ ավելի ցածր, վաճառքինը՝ նշված գինը կամ ավելի բարձր։ Դեմոն կարող է պարզեցնել իրացվելիությունն ու գնային շեղումը։",
   "Համեմատեք շուկայական պատվերը և ընթացիկ գնից ցածր սահմանային գնման պատվերը։ Դիտեք պատվերի կարգավիճակը՝ կատարումը չկանխավարկածելով։",
   "Կարո՞ղ է սահմանային պատվերը չկատարվել։",
   [
    "Այո",
    "Ոչ"
   ],
   0
  ],
  [
   "Մարժա և լծակ",
   "Մարժան դիրքին հատկացված ապահովությունն է։ Լծակը մարժայի համեմատ մեծացնում է դիրքի ազդեցությունը՝ ուժեղացնելով շահույթն ու կորուստը ապահովության համեմատ։ Օրինակ՝ 100 դեմո միավորը 5× լծակով տալիս է 500 միավոր անվանական ազդեցություն, ոչ թե 500 անվճար միավոր։",
   "Համեմատեք 2% անբարենպաստ գնային շարժման տեսական կորուստը 100 և 500 միավոր դիրքերի համար։ Չհաշվեք վճարները։",
   "Որքա՞ն է 500 միավոր ազդեցության համախառն կորուստը 2% անբարենպաստ շարժումից հետո։",
   [
    "2 միավոր",
    "10 միավոր",
    "100 միավոր"
   ],
   1
  ],
  [
   "Շահույթ, կորուստ և վճարներ",
   "Երկար դիրքի համախառն P&L-ը քանակ × (ելք − մուտք) է. կարճի դեպքում գների տարբերությունը հակառակ է։ Իրացված P&L-ը փակված դիրքերինն է, չիրացվածը փոխվում է գնահատման գնով։ Վճարները նվազեցնում են զուտ արդյունքը։",
   "100-ով բացված և 105-ով փակված 2 միավոր երկար դիրքի համար հաշվեք համախառն P&L-ը, ապա հանեք ենթադրյալ ընդհանուր 1 միավոր վճարը։",
   "Որքա՞ն է օրինակի զուտ արդյունքը։",
   [
    "9 միավոր",
    "10 միավոր",
    "11 միավոր"
   ],
   0
  ],
  [
   "Ռիսկ և լուծարում",
   "Եթե կորուստը սպառում է չափազանց մեծ ապահովություն, լծակով դիրքը կարող է լուծարվել։ Ճշգրիտ շեմերը կախված են սիմուլյատորի մարժայի կանոններից և վճարներից։ Լուծարումը ռիսկի կառավարման ծրագիր չէ։ Սահմանափակեք ազդեցությունը, մի կարծեք, որ կանգառը երաշխավորում է ելքի գինը, և ստուգեք հասանելի մարժան։",
   "Համեմատեք ենթադրյալ 5× դիրքը և 1× ազդեցությունը նույն անբարենպաստ գնային շարժման դեպքում։ Նկատեք, թե որքան արագ է նվազում ապահովության պաշարը։",
   "Արդյո՞ք բարձր լծակը սովորաբար մեծացնում է ապահովության զգայունությունը գնի փոփոխությունների նկատմամբ։",
   [
    "Այո",
    "Ոչ"
   ],
   0
  ],
  [
   "Շահույթի ամրագրում և կորուստների սահմանափակում",
   "Շահույթի ամրագրումը (TP) և կորուստների սահմանափակումը (SL) գործարքի ելքի պայմաններ են։ Երկար դիրքի TP-ն սովորաբար մուտքից բարձր է, SL-ը՝ ցածր, կարճ դիրքի դեպքում՝ հակառակը։ Արագ շուկաներում, վճարների և գնային բացերի դեպքում կատարման գները կարող են տարբեր լինել։",
   "100-ով բացված երկար դիրքի համար որոշեք հնարավոր TP 106 և SL 97։ Համեմատեք նախատեսված շահույթն ու կորուստը՝ առանց վճարների։",
   "Ո՞ր գինն է այս երկար դիրքի կորուստների սահմանափակումը։",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Կրկնելի գործնական ռեժիմ",
   "Սկսեք վարկածից և ռիսկի բյուջեից։ Գրանցեք մուտքը, պատվերի տեսակը, դիրքի չափը, նախատեսված ելքերը, կատարումը և զուտ արդյունքը։ Փակելուց հետո գնահատեք հիմնավորումն ու ծրագրի պահպանումը, ոչ միայն P&L-ը։ Սիմուլյացիան չի վերացնում իրական շուկաների անորոշությունը։",
   "Լրացրեք վիրտուալ գործարքի օրագրի մեկ գրառում։ Նշեք հաջորդ փորձարկման մեկ բարելավում և մի փոխեք ծրագիրը միայն կարճաժամկետ շահույթի պատճառով։",
   "Ի՞նչ պետք է գնահատել դեմո գործարքից հետո։",
   [
    "Միայն շահութաբերությունը",
    "Կատարումը, ռիսկը, հիմնավորումը և ծրագրի պահպանումը"
   ],
   1
  ]
 ],
 "ro": [
  [
   "Piața simulată",
   "Robotul demonstrativ generează prețuri și lumânări pentru exercițiu. Datele sunt sintetice, nu cotații bursiere reale. Ordinele, soldurile și rezultatele sunt virtuale; rezultatele bune în simulare nu prezic randamentele reale.",
   "Urmărește două lumânări închise și notează deschiderea, maximul, minimul, închiderea și volumul. Compară prețul actual cu ultima închidere.",
   "O simulare profitabilă garantează profituri reale?",
   [
    "Da",
    "Nu"
   ],
   1
  ],
  [
   "Poziții lungi și scurte",
   "O poziție lungă beneficiază de creșterea prețului, iar cea scurtă de scădere. Ambele pot pierde când prețul se mișcă împotriva lor. Dimensiunea poziției reprezintă expunerea, nu câștigul așteptat.",
   "La o intrare ipotetică de 100 și cantitatea 2, calculează rezultatul brut al poziției lungi și scurte dacă prețul de închidere este 95.",
   "Care poziție câștigă înainte de comisioane dacă prețul scade de la 100 la 95?",
   [
    "Lungă",
    "Scurtă"
   ],
   1
  ],
  [
   "Ordine la piață și limită",
   "Un ordin la piață se execută la prețul disponibil, care poate diferi de cotația afișată. Ordinul limită impune o restricție de preț și poate rămâne neexecutat. Limita de cumpărare este la prețul stabilit sau mai jos, cea de vânzare la prețul stabilit sau mai sus. Simularea poate simplifica lichiditatea și derapajul de preț.",
   "Compară un ordin la piață cu un ordin limită de cumpărare sub prețul actual. Verifică starea ordinului fără a presupune executarea.",
   "Poate rămâne neexecutat un ordin limită?",
   [
    "Da",
    "Nu"
   ],
   0
  ],
  [
   "Marjă și levier",
   "Marja este garanția alocată unei poziții. Levierul mărește expunerea față de marjă, amplificând câștigurile și pierderile față de garanție. De exemplu, 100 de unități demonstrative cu levier 5× dau o expunere nominală de 500 de unități, nu 500 de unități gratuite.",
   "Compară pierderea teoretică la o mișcare adversă de 2% pentru expuneri de 100 și 500 de unități. Ignoră comisioanele.",
   "Care este pierderea brută pentru expunerea de 500 de unități după o mișcare adversă de 2%?",
   [
    "2 unități",
    "10 unități",
    "100 de unități"
   ],
   1
  ],
  [
   "Profit, pierdere și comisioane",
   "P&L brut pentru o poziție lungă este cantitatea × (ieșire − intrare); pentru cea scurtă diferența prețurilor se inversează. P&L realizat provine din poziții închise, iar cel nerealizat se schimbă odată cu prețul de evaluare. Comisioanele reduc rezultatul net.",
   "Pentru o poziție lungă de 2 unități, deschisă la 100 și închisă la 105, calculează P&L brut, apoi scade comisionul total ipotetic de 1 unitate.",
   "Care este rezultatul net din exemplu?",
   [
    "9 unități",
    "10 unități",
    "11 unități"
   ],
   0
  ],
  [
   "Risc și lichidare",
   "Dacă pierderea consumă prea mult din garanție, o poziție cu levier poate fi lichidată. Pragurile exacte depind de regulile de marjă și comisioanele simulatorului. Lichidarea nu este un plan de gestionare a riscului. Limitează expunerea, nu presupune că un ordin de oprire garantează prețul de ieșire și verifică marja disponibilă.",
   "Compară o poziție ipotetică de 5× cu o expunere de 1× la aceeași mișcare adversă de preț. Observă cât de repede scade rezerva de garanție.",
   "Levierul mai mare crește în general sensibilitatea garanției la schimbările de preț?",
   [
    "Da",
    "Nu"
   ],
   0
  ],
  [
   "Marcare a profitului și limitare a pierderii",
   "Marcarea profitului (TP) și limitarea pierderii (SL) sunt condiții de ieșire care ajută la planificarea tranzacției. La poziții lungi, TP este de obicei peste intrare și SL sub intrare; la cele scurte invers. Prețurile de executare pot varia în piețe rapide, în prezența comisioanelor și a golurilor de preț.",
   "Pentru o poziție lungă ipotetică deschisă la 100, identifică un TP la 106 și un SL la 97. Compară câștigul și pierderea planificate înainte de comisioane.",
   "Care preț este nivelul SL pentru această poziție lungă?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Rutină de practică repetabilă",
   "Începe cu o ipoteză și un buget de risc. Notează intrarea, tipul ordinului, dimensiunea poziției, ieșirile planificate, executarea și rezultatul net. După închidere evaluează raționamentul și respectarea planului, nu doar P&L. Simularea nu poate elimina incertitudinea piețelor reale.",
   "Completează o înregistrare în jurnalul tranzacțiilor virtuale. Notează o îmbunătățire pentru următoarea sesiune și nu schimba planul doar din cauza unui câștig pe termen scurt.",
   "Ce trebuie evaluat după o tranzacție demonstrativă?",
   [
    "Doar dacă a fost profitabilă",
    "Executarea, riscul, raționamentul și respectarea planului"
   ],
   1
  ]
 ],
 "fr": [
  [
   "Le marché simulé",
   "Le robot de démonstration génère des prix et des bougies pour l'entraînement. Ces données sont synthétiques, et non des cotations réelles de bourse. Les ordres, soldes et résultats sont virtuels ; une bonne performance en démo ne prédit pas les rendements réels.",
   "Observez deux bougies clôturées et notez l'ouverture, le plus haut, le plus bas, la clôture et le volume. Comparez le cours actuel à la dernière clôture.",
   "Une simulation rentable garantit-elle des profits réels ?",
   [
    "Oui",
    "Non"
   ],
   1
  ],
  [
   "Positions longues et courtes",
   "Une position longue profite d'une hausse du cours, une position courte d'une baisse. Les deux peuvent perdre si le cours évolue à leur encontre. La taille de position représente l'exposition, et non le gain attendu.",
   "Pour une entrée hypothétique à 100 et une quantité de 2, calculez le résultat brut des deux positions si le cours de clôture est de 95.",
   "Quelle position gagne avant frais quand le cours baisse de 100 à 95 ?",
   [
    "Longue",
    "Courte"
   ],
   1
  ],
  [
   "Ordres au marché et à cours limité",
   "Un ordre au marché s'exécute au prix disponible, qui peut différer du cours affiché. Un ordre à cours limité impose une contrainte de prix et peut rester inexécuté. La limite d'achat est au prix fixé ou inférieur, celle de vente au prix fixé ou supérieur. La démo peut simplifier la liquidité et le glissement de prix.",
   "Comparez un ordre au marché à un ordre d'achat limité sous le prix actuel. Observez l'état de l'ordre sans présumer son exécution.",
   "Un ordre à cours limité peut-il rester inexécuté ?",
   [
    "Oui",
    "Non"
   ],
   0
  ],
  [
   "Marge et effet de levier",
   "La marge est la garantie affectée à une position. L'effet de levier augmente l'exposition par rapport à la marge et amplifie les gains et les pertes relativement à la garantie. Ainsi, 100 unités de démo avec un levier de 5× donnent 500 unités d'exposition notionnelle, et non 500 unités gratuites.",
   "Comparez la perte théorique lors d'un mouvement défavorable de 2% pour des expositions de 100 et 500 unités. Ignorez les frais.",
   "Quelle est la perte brute pour une exposition de 500 unités après un mouvement défavorable de 2% ?",
   [
    "2 unités",
    "10 unités",
    "100 unités"
   ],
   1
  ],
  [
   "Profit, perte et frais",
   "Le P&L brut d'une position longue est quantité × (sortie − entrée) ; pour une position courte, la différence est inversée. Le P&L réalisé provient des positions clôturées, le non réalisé varie avec le prix de référence. Les frais réduisent le résultat net.",
   "Pour une position longue de 2 unités ouverte à 100 et fermée à 105, calculez le P&L brut, puis déduisez des frais totaux hypothétiques de 1 unité.",
   "Quel est le résultat net de l'exemple ?",
   [
    "9 unités",
    "10 unités",
    "11 unités"
   ],
   0
  ],
  [
   "Risque et liquidation",
   "Si une perte consomme trop de garantie, une position à effet de levier peut être liquidée. Les seuils exacts dépendent des règles de marge et des frais du simulateur. La liquidation n'est pas un plan de gestion du risque. Limitez votre exposition, ne supposez pas qu'un stop garantit le prix de sortie et vérifiez la marge disponible.",
   "Comparez une position hypothétique à 5× avec une exposition de 1× lors du même mouvement défavorable. Notez la vitesse de réduction de la réserve de garantie.",
   "Un levier supérieur rend-il généralement la garantie plus sensible aux variations de prix ?",
   [
    "Oui",
    "Non"
   ],
   0
  ],
  [
   "Prise de profit et limitation des pertes",
   "Les ordres de prise de profit (TP) et de limitation des pertes (SL) sont des conditions de sortie pour planifier une transaction. Pour une position longue, TP est généralement au-dessus de l'entrée et SL en dessous ; pour une courte, l'inverse. Les prix d'exécution réels peuvent varier sur les marchés rapides, avec les frais et les écarts de cours.",
   "Pour une position longue hypothétique à 100, fixez un TP possible à 106 et un SL à 97. Comparez le gain et la perte prévus avant frais.",
   "Quel prix correspond au SL de cette position longue ?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Une routine d'entraînement reproductible",
   "Commencez par une hypothèse et un budget de risque. Notez l'entrée, le type d'ordre, la taille de position, les sorties prévues, l'exécution et le résultat net. Après clôture, évaluez le raisonnement et le respect du plan, pas uniquement le P&L. La simulation n'élimine pas l'incertitude des marchés réels.",
   "Complétez une entrée du journal de transactions virtuelles. Notez une amélioration pour la prochaine séance et évitez de changer votre plan uniquement pour un gain à court terme.",
   "Que faut-il évaluer après une transaction de démonstration ?",
   [
    "Uniquement si elle était rentable",
    "L'exécution, le risque, le raisonnement et le respect du plan"
   ],
   1
  ]
 ],
 "es": [
  [
   "El mercado simulado",
   "El bot de demostración genera precios y velas para practicar. Sus valores son sintéticos, no cotizaciones reales de una bolsa. Las órdenes, los saldos y los resultados son virtuales; un buen resultado en demo no predice rendimientos reales.",
   "Observa dos velas cerradas y anota apertura, máximo, mínimo, cierre y volumen. Compara el precio actual con el último cierre.",
   "¿Una simulación rentable garantiza beneficios reales?",
   [
    "Sí",
    "No"
   ],
   1
  ],
  [
   "Posiciones largas y cortas",
   "Una posición larga se beneficia de la subida del precio; una corta, de la caída. Ambas pueden perder si el precio se mueve en su contra. El tamaño de la posición es la exposición, no la cantidad que esperas ganar.",
   "Con una entrada hipotética a 100 y cantidad 2, calcula el resultado bruto de una posición larga y una corta si el precio de cierre es 95.",
   "¿Qué posición gana antes de comisiones cuando el precio baja de 100 a 95?",
   [
    "Larga",
    "Corta"
   ],
   1
  ],
  [
   "Órdenes de mercado y limitadas",
   "Una orden de mercado se ejecuta al precio disponible, que puede diferir de la cotización mostrada. Una orden limitada fija una restricción de precio y puede quedar sin ejecutar. El límite de compra es el precio indicado o inferior; el de venta, el indicado o superior. La demo puede simplificar la liquidez y el deslizamiento.",
   "Compara una orden de mercado con una orden de compra limitada por debajo del precio actual. Observa su estado en vez de asumir su ejecución.",
   "¿Puede una orden limitada quedar sin ejecutar?",
   [
    "Sí",
    "No"
   ],
   0
  ],
  [
   "Margen y apalancamiento",
   "El margen es la garantía asignada a una posición. El apalancamiento aumenta la exposición respecto al margen, amplificando ganancias y pérdidas en relación con la garantía. Por ejemplo, 100 unidades demo con apalancamiento 5× dan 500 unidades de exposición nominal, no 500 unidades gratuitas.",
   "Compara la pérdida teórica de un movimiento adverso del 2% para exposiciones de 100 y 500 unidades. Ignora las comisiones.",
   "¿Cuál es la pérdida bruta para una exposición de 500 unidades tras un movimiento adverso del 2%?",
   [
    "2 unidades",
    "10 unidades",
    "100 unidades"
   ],
   1
  ],
  [
   "Ganancia, pérdida y comisiones",
   "El P&L bruto de una posición larga es cantidad × (salida − entrada); en una corta se invierte la diferencia. El P&L realizado proviene de posiciones cerradas, y el no realizado cambia con el precio de valoración. Las comisiones reducen el resultado neto.",
   "Para una posición larga de 2 unidades abierta a 100 y cerrada a 105, calcula el P&L bruto y resta comisiones totales hipotéticas de 1 unidad.",
   "¿Cuál es el resultado neto del ejemplo?",
   [
    "9 unidades",
    "10 unidades",
    "11 unidades"
   ],
   0
  ],
  [
   "Riesgo y liquidación",
   "Si la pérdida consume demasiada garantía, una posición apalancada puede liquidarse. Los umbrales exactos dependen de las reglas de margen y las comisiones del simulador. La liquidación no es un plan de gestión del riesgo. Limita la exposición, no supongas que un stop garantiza el precio de salida y revisa el margen disponible.",
   "Compara una posición hipotética de 5× con una exposición de 1× ante el mismo movimiento adverso. Observa lo rápido que disminuye la reserva de garantía.",
   "¿Un apalancamiento mayor suele hacer la garantía más sensible a las variaciones del precio?",
   [
    "Sí",
    "No"
   ],
   0
  ],
  [
   "Toma de ganancias y límite de pérdidas",
   "La toma de ganancias (TP) y el límite de pérdidas (SL) son condiciones de salida para planificar operaciones. Una posición larga suele tener TP por encima de la entrada y SL por debajo; una corta, al revés. Las ejecuciones reales pueden variar en mercados rápidos, con comisiones y saltos de precio.",
   "Para una posición larga hipotética abierta a 100, identifica un TP a 106 y un SL a 97. Compara la ganancia y pérdida previstas antes de comisiones.",
   "¿Qué precio corresponde al SL de esta posición larga?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Una rutina de práctica repetible",
   "Empieza con una hipótesis y un presupuesto de riesgo. Registra entrada, tipo de orden, tamaño de posición, salidas previstas, ejecución y resultado neto. Tras cerrar, revisa el razonamiento y cumplimiento del plan, no solo el P&L. Una simulación no elimina la incertidumbre del mercado real.",
   "Completa una anotación del diario de operaciones virtuales. Escribe una mejora para la próxima sesión y evita cambiar el plan solo por una ganancia a corto plazo.",
   "¿Qué debes evaluar después de una operación demo?",
   [
    "Solo si fue rentable",
    "Ejecución, riesgo, razonamiento y cumplimiento del plan"
   ],
   1
  ]
 ],
 "it": [
  [
   "Il mercato simulato",
   "Il bot dimostrativo genera prezzi e candele per esercitarsi. I valori sono sintetici, non quotazioni reali di borsa. Ordini, saldi e risultati sono virtuali; un buon risultato demo non prevede rendimenti reali.",
   "Osserva due candele chiuse e annota apertura, massimo, minimo, chiusura e volume. Confronta il prezzo corrente con l'ultima chiusura.",
   "Una simulazione redditizia garantisce profitti reali?",
   [
    "Sì",
    "No"
   ],
   1
  ],
  [
   "Posizioni lunghe e corte",
   "Una posizione lunga beneficia dell'aumento del prezzo, una corta del ribasso. Entrambe possono perdere se il prezzo si muove contro di esse. La dimensione della posizione rappresenta l'esposizione, non il guadagno atteso.",
   "Con un ingresso ipotetico a 100 e quantità 2, calcola il risultato lordo di entrambe le posizioni se il prezzo di chiusura è 95.",
   "Quale posizione guadagna prima delle commissioni quando il prezzo scende da 100 a 95?",
   [
    "Lunga",
    "Corta"
   ],
   1
  ],
  [
   "Ordini di mercato e con limite",
   "Un ordine di mercato viene eseguito al prezzo disponibile, che può differire da quello visualizzato. Un ordine con limite impone un vincolo di prezzo e può rimanere ineseguito. Il limite di acquisto è al prezzo indicato o inferiore, quello di vendita al prezzo indicato o superiore. La simulazione può semplificare liquidità e slittamento del prezzo.",
   "Confronta un ordine di mercato con un ordine limite di acquisto sotto il prezzo corrente. Osserva lo stato senza supporre che sia eseguito.",
   "Un ordine con limite può rimanere ineseguito?",
   [
    "Sì",
    "No"
   ],
   0
  ],
  [
   "Margine e leva finanziaria",
   "Il margine è la garanzia impegnata per una posizione. La leva aumenta l'esposizione rispetto al margine e amplifica profitti e perdite in relazione alla garanzia. Per esempio 100 unità demo con leva 5× danno 500 unità di esposizione nominale, non 500 unità gratuite.",
   "Confronta la perdita teorica dopo un movimento sfavorevole del 2% per esposizioni da 100 e 500 unità. Ignora le commissioni.",
   "Qual è la perdita lorda per un'esposizione di 500 unità dopo un movimento sfavorevole del 2%?",
   [
    "2 unità",
    "10 unità",
    "100 unità"
   ],
   1
  ],
  [
   "Profitti, perdite e commissioni",
   "Il P&L lordo di una posizione lunga è quantità × (uscita − ingresso); per una corta la differenza si inverte. Il P&L realizzato deriva da posizioni chiuse, quello non realizzato varia con il prezzo di valutazione. Le commissioni riducono il risultato netto.",
   "Per una posizione lunga di 2 unità aperta a 100 e chiusa a 105 calcola il P&L lordo, quindi sottrai commissioni totali ipotetiche di 1 unità.",
   "Qual è il risultato netto dell'esempio?",
   [
    "9 unità",
    "10 unità",
    "11 unità"
   ],
   0
  ],
  [
   "Rischio e liquidazione",
   "Se la perdita consuma troppa garanzia, una posizione a leva può essere liquidata. Le soglie esatte dipendono dalle regole sul margine e dalle commissioni del simulatore. La liquidazione non è un piano di gestione del rischio. Limita l'esposizione, non dare per scontato che uno stop garantisca il prezzo di uscita e controlla il margine disponibile.",
   "Confronta una posizione ipotetica 5× con un'esposizione 1× per lo stesso movimento sfavorevole. Nota quanto velocemente si riduce la riserva di garanzia.",
   "Una leva più elevata rende in genere la garanzia più sensibile alle variazioni dei prezzi?",
   [
    "Sì",
    "No"
   ],
   0
  ],
  [
   "Presa di profitto e limite di perdita",
   "La presa di profitto (TP) e il limite di perdita (SL) sono condizioni di uscita che aiutano a pianificare un'operazione. Per una posizione lunga TP di solito è sopra l'ingresso e SL sotto; per una corta è l'opposto. I prezzi di esecuzione possono variare in mercati rapidi, con commissioni e salti di prezzo.",
   "Per una posizione lunga ipotetica aperta a 100 individua un TP a 106 e uno SL a 97. Confronta profitto e perdita pianificati prima delle commissioni.",
   "Quale prezzo corrisponde allo SL di questa posizione lunga?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Una routine di pratica ripetibile",
   "Inizia con un'ipotesi e un budget di rischio. Registra ingresso, tipo di ordine, dimensione della posizione, uscite previste, esecuzione e risultato netto. Dopo la chiusura valuta ragionamento e rispetto del piano, non solo il P&L. Una simulazione non elimina l'incertezza dei mercati reali.",
   "Completa una voce del diario delle operazioni virtuali. Annota un miglioramento per la prossima sessione ed evita di cambiare piano soltanto per un profitto a breve termine.",
   "Che cosa devi valutare dopo un'operazione demo?",
   [
    "Solo se è stata redditizia",
    "Esecuzione, rischio, ragionamento e rispetto del piano"
   ],
   1
  ]
 ],
 "pt": [
  [
   "O mercado simulado",
   "O robô de demonstração gera preços e velas para praticar. Os valores são sintéticos, não cotações reais da bolsa. As ordens, os saldos e os resultados são virtuais; um bom resultado em demonstração não prevê rendimentos reais.",
   "Observe duas velas fechadas e registe abertura, máximo, mínimo, fecho e volume. Compare o preço atual com o último fecho.",
   "Uma simulação lucrativa garante lucros reais?",
   [
    "Sim",
    "Não"
   ],
   1
  ],
  [
   "Posições longas e curtas",
   "Uma posição longa beneficia da subida do preço e uma curta da descida. Ambas podem perder se o preço se mover contra elas. O tamanho da posição é a exposição, não o ganho esperado.",
   "Com entrada hipotética a 100 e quantidade 2, calcule o resultado bruto de uma posição longa e de uma curta se o preço de fecho for 95.",
   "Qual posição ganha antes das comissões quando o preço desce de 100 para 95?",
   [
    "Longa",
    "Curta"
   ],
   1
  ],
  [
   "Ordens de mercado e limitadas",
   "Uma ordem de mercado executa-se ao preço disponível, que pode diferir da cotação apresentada. Uma ordem limitada impõe uma restrição de preço e pode ficar por executar. O limite de compra é o preço indicado ou inferior; o de venda, o indicado ou superior. A demonstração pode simplificar a liquidez e a derrapagem de preço.",
   "Compare uma ordem de mercado com uma ordem limitada de compra abaixo do preço atual. Observe o estado em vez de presumir a execução.",
   "Uma ordem limitada pode ficar por executar?",
   [
    "Sim",
    "Não"
   ],
   0
  ],
  [
   "Margem e alavancagem",
   "A margem é a garantia dedicada a uma posição. A alavancagem aumenta a exposição face à margem, ampliando ganhos e perdas em relação à garantia. Por exemplo, 100 unidades de demonstração com alavancagem 5× dão 500 unidades de exposição nominal, não 500 unidades gratuitas.",
   "Compare a perda teórica para um movimento desfavorável de 2% em exposições de 100 e 500 unidades. Ignore as comissões.",
   "Qual é a perda bruta de uma exposição de 500 unidades após um movimento desfavorável de 2%?",
   [
    "2 unidades",
    "10 unidades",
    "100 unidades"
   ],
   1
  ],
  [
   "Lucro, perda e comissões",
   "O P&L bruto de uma posição longa é quantidade × (saída − entrada); para uma curta, a diferença é invertida. O P&L realizado resulta de posições fechadas e o não realizado varia com o preço de avaliação. As comissões reduzem o resultado líquido.",
   "Para uma posição longa de 2 unidades aberta a 100 e fechada a 105, calcule o P&L bruto e subtraia comissões totais hipotéticas de 1 unidade.",
   "Qual é o resultado líquido no exemplo?",
   [
    "9 unidades",
    "10 unidades",
    "11 unidades"
   ],
   0
  ],
  [
   "Risco e liquidação",
   "Se a perda consumir demasiada garantia, uma posição alavancada pode ser liquidada. Os limiares exatos dependem das regras de margem e comissões do simulador. A liquidação não é um plano de gestão de risco. Limite a exposição, não assuma que uma ordem de paragem garante o preço de saída e verifique a margem disponível.",
   "Compare uma posição hipotética de 5× com uma exposição de 1× sob o mesmo movimento desfavorável do preço. Note a rapidez com que a reserva de garantia diminui.",
   "Uma alavancagem maior torna geralmente a garantia mais sensível às alterações de preço?",
   [
    "Sim",
    "Não"
   ],
   0
  ],
  [
   "Realização de lucros e limitação de perdas",
   "A realização de lucros (TP) e a limitação de perdas (SL) são condições de saída que ajudam a planear uma operação. Numa posição longa, TP costuma ficar acima da entrada e SL abaixo; numa curta, ao contrário. Os preços reais de execução podem variar em mercados rápidos, com comissões e saltos de preços.",
   "Para uma posição longa hipotética aberta a 100, identifique um TP a 106 e SL a 97. Compare o ganho e a perda previstos antes das comissões.",
   "Que preço corresponde ao SL desta posição longa?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Uma rotina de prática repetível",
   "Comece com uma hipótese e um orçamento de risco. Registe entrada, tipo de ordem, tamanho da posição, saídas planeadas, execução e resultado líquido. Após fechar, avalie o raciocínio e o cumprimento do plano, não apenas o P&L. Uma simulação não elimina a incerteza dos mercados reais.",
   "Preencha uma entrada no diário de operações virtuais. Registe uma melhoria para a próxima sessão e evite alterar o plano unicamente devido a lucro de curto prazo.",
   "O que deve avaliar após uma transação de demonstração?",
   [
    "Apenas se foi lucrativa",
    "Execução, risco, raciocínio e cumprimento do plano"
   ],
   1
  ]
 ],
 "tr": [
  [
   "Simüle edilmiş piyasa",
   "Demo botu pratik için fiyatlar ve mumlar üretir. Değerler sentetiktir, gerçek borsa fiyatları değildir. Emirler, bakiyeler ve sonuçlar sanaldır; iyi demo sonucu gerçek getirileri öngörmez.",
   "Kapanmış iki mumu inceleyin; açılış, en yüksek, en düşük, kapanış ve hacmi not edin. Güncel fiyatı son kapanışla karşılaştırın.",
   "Kârlı bir simülasyon gerçek kârı garanti eder mi?",
   [
    "Evet",
    "Hayır"
   ],
   1
  ],
  [
   "Uzun ve kısa pozisyon",
   "Uzun pozisyon fiyat artışından, kısa pozisyon düşüşten kazanç sağlar. Fiyat pozisyona ters hareket ederse ikisi de zarar edebilir. Pozisyon büyüklüğü maruz kalınan tutardır, beklenen kazanç değildir.",
   "Varsayımsal giriş 100 ve miktar 2 iken kapanış fiyatı 95 ise uzun ve kısa pozisyonların brüt sonucunu hesaplayın.",
   "Fiyat 100'den 95'e düştüğünde ücretler öncesi hangi pozisyon kazanır?",
   [
    "Uzun",
    "Kısa"
   ],
   1
  ],
  [
   "Piyasa ve limit emirleri",
   "Piyasa emri mevcut fiyattan gerçekleşir; gösterilen fiyattan farklı olabilir. Limit emri fiyatı sınırlar ve gerçekleşmeyebilir. Alış limiti belirlenen fiyattan veya daha düşük, satış limiti belirlenen fiyattan veya daha yüksek fiyattadır. Demo likiditeyi ve fiyat kaymasını basitleştirebilir.",
   "Piyasa emrini güncel fiyatın altındaki alış limit emriyle karşılaştırın. Gerçekleştiğini varsaymak yerine emir durumunu izleyin.",
   "Limit emri gerçekleşmeden kalabilir mi?",
   [
    "Evet",
    "Hayır"
   ],
   0
  ],
  [
   "Teminat ve kaldıraç",
   "Marjin, bir pozisyona ayrılan teminattır. Kaldıraç teminata göre pozisyon riskini artırır ve teminata oranla kazanç ile zararı büyütür. Örneğin 100 demo birimi 5× kaldıraçla 500 birim nominal pozisyon sağlar, 500 ücretsiz birim değil.",
   "100 ve 500 birimlik pozisyonda %2 olumsuz fiyat hareketinin teorik zararını karşılaştırın. Ücretleri hesaba katmayın.",
   "500 birimlik pozisyonda %2 olumsuz hareket sonrası brüt zarar ne kadardır?",
   [
    "2 birim",
    "10 birim",
    "100 birim"
   ],
   1
  ],
  [
   "Kâr, zarar ve ücretler",
   "Uzun pozisyonun brüt P&L değeri miktar × (çıkış − giriş) şeklindedir; kısa pozisyonda fiyat farkı tersine döner. Gerçekleşmiş P&L kapanan pozisyonlardan gelir; gerçekleşmemiş P&L değerleme fiyatıyla değişir. İşlem ücretleri net sonucu azaltır.",
   "100'den açılıp 105'ten kapatılan 2 birimlik uzun pozisyonun brüt P&L değerini hesaplayın, sonra varsayımsal toplam 1 birim ücreti çıkarın.",
   "Örnekteki net sonuç nedir?",
   [
    "9 birim",
    "10 birim",
    "11 birim"
   ],
   0
  ],
  [
   "Risk ve likidasyon",
   "Zarar teminatın çok büyük kısmını tüketirse kaldıraçlı pozisyon tasfiye edilebilir. Kesin eşikler simülatörün marjin kurallarına ve ücretlerine bağlıdır. Likidasyon bir risk yönetim planı değildir. Küçük pozisyon sınırı belirleyin, durdurma emrinin çıkış fiyatını garanti ettiğini varsaymayın ve kullanılabilir teminatı kontrol edin.",
   "Aynı olumsuz fiyat hareketinde varsayımsal 5× pozisyonla 1× pozisyonu karşılaştırın. Teminat tamponunun ne hızla küçüldüğüne dikkat edin.",
   "Daha yüksek kaldıraç genellikle teminatın fiyat değişimlerine duyarlılığını artırır mı?",
   [
    "Evet",
    "Hayır"
   ],
   0
  ],
  [
   "Kâr al ve zarar durdur",
   "Kâr al (TP) ve zarar durdur (SL) işlemi planlamaya yardımcı olan çıkış koşullarıdır. Uzun pozisyonda TP genellikle girişin üzerinde, SL altında; kısa pozisyonda tersidir. Hızlı piyasalarda, ücretler ve fiyat boşlukları nedeniyle gerçekleşme fiyatları farklı olabilir.",
   "100'den açılan varsayımsal uzun pozisyon için TP 106 ve SL 97 belirleyin. Ücretlerden önce planlanan kâr ve zararı karşılaştırın.",
   "Bu uzun pozisyonda hangi fiyat zarar durdurma seviyesidir?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Tekrarlanabilir pratik rutini",
   "Bir hipotez ve risk bütçesiyle başlayın. Giriş, emir türü, pozisyon büyüklüğü, planlanan çıkışlar, gerçekleşme ve net sonucu kaydedin. Kapattıktan sonra yalnızca P&L değil, gerekçenizi ve plana bağlılığı inceleyin. Simülasyon gerçek piyasa belirsizliğini ortadan kaldıramaz.",
   "Sanal işlem günlüğüne bir kayıt ekleyin. Sonraki pratik için bir iyileştirme yazın ve yalnızca kısa vadeli kazanç yüzünden planı değiştirmeyin.",
   "Demo işleminden sonra ne değerlendirilmelidir?",
   [
    "Yalnızca kârlı olup olmadığı",
    "Gerçekleşme, risk, gerekçe ve plana bağlılık"
   ],
   1
  ]
 ],
 "el": [
  [
   "Η προσομοιωμένη αγορά",
   "Το δοκιμαστικό ρομπότ δημιουργεί τιμές και κεριά για εξάσκηση. Οι τιμές είναι συνθετικές, όχι πραγματικές χρηματιστηριακές προσφορές. Εντολές, υπόλοιπα και αποτελέσματα είναι εικονικά· ένα καλό αποτέλεσμα επίδειξης δεν προβλέπει πραγματικές αποδόσεις.",
   "Παρατηρήστε δύο κλειστά κεριά και σημειώστε άνοιγμα, υψηλό, χαμηλό, κλείσιμο και όγκο. Συγκρίνετε την τρέχουσα τιμή με το τελευταίο κλείσιμο.",
   "Εγγυάται μια κερδοφόρα προσομοίωση πραγματικά κέρδη;",
   [
    "Ναι",
    "Όχι"
   ],
   1
  ],
  [
   "Θέσεις αγοράς και πώλησης",
   "Η θέση αγοράς ωφελείται από την άνοδο της τιμής, η θέση πώλησης από την πτώση. Και οι δύο μπορεί να έχουν ζημίες όταν η τιμή κινείται αντίθετα. Το μέγεθος θέσης είναι έκθεση στην αγορά, όχι αναμενόμενο κέρδος.",
   "Με υποθετική είσοδο στο 100 και ποσότητα 2, υπολογίστε το μικτό αποτέλεσμα των δύο θέσεων αν η τιμή κλεισίματος είναι 95.",
   "Ποια θέση κερδίζει πριν από τις προμήθειες όταν η τιμή πέφτει από 100 σε 95;",
   [
    "Αγοράς",
    "Πώλησης"
   ],
   1
  ],
  [
   "Εντολές αγοράς και ορίου",
   "Η εντολή αγοράς στην τρέχουσα τιμή εκτελείται στη διαθέσιμη τιμή, που μπορεί να διαφέρει από την εμφανιζόμενη. Η εντολή ορίου θέτει περιορισμό τιμής και μπορεί να μείνει ανεκτέλεστη. Το όριο αγοράς είναι στην καθορισμένη τιμή ή χαμηλότερα, πώλησης στην καθορισμένη ή υψηλότερα. Η προσομοίωση μπορεί να απλοποιεί τη ρευστότητα και την ολίσθηση τιμής.",
   "Συγκρίνετε εντολή στην αγορά με εντολή ορίου αγοράς κάτω από την τρέχουσα τιμή. Παρατηρήστε την κατάσταση, χωρίς να θεωρείτε δεδομένη την εκτέλεση.",
   "Μπορεί μια εντολή ορίου να μείνει ανεκτέλεστη;",
   [
    "Ναι",
    "Όχι"
   ],
   0
  ],
  [
   "Περιθώριο και μόχλευση",
   "Το περιθώριο είναι η εξασφάλιση που δεσμεύεται για μια θέση. Η μόχλευση αυξάνει την έκθεση σε σχέση με το περιθώριο, ενισχύοντας κέρδη και ζημίες σε σχέση με την εξασφάλιση. Για παράδειγμα, 100 δοκιμαστικές μονάδες με μόχλευση 5× δίνουν ονομαστική έκθεση 500 μονάδων, όχι 500 δωρεάν μονάδες.",
   "Συγκρίνετε τη θεωρητική ζημία από δυσμενή κίνηση 2% σε έκθεση 100 και 500 μονάδων. Αγνοήστε τις προμήθειες.",
   "Ποια είναι η μικτή ζημία σε έκθεση 500 μονάδων μετά από δυσμενή κίνηση 2%;",
   [
    "2 μονάδες",
    "10 μονάδες",
    "100 μονάδες"
   ],
   1
  ],
  [
   "Κέρδη, ζημίες και προμήθειες",
   "Το μικτό P&L μιας θέσης αγοράς είναι ποσότητα × (έξοδος − είσοδος)· για τη θέση πώλησης η διαφορά αντιστρέφεται. Το πραγματοποιημένο P&L προέρχεται από κλειστές θέσεις, το μη πραγματοποιημένο αλλάζει με την τιμή αποτίμησης. Οι προμήθειες μειώνουν το καθαρό αποτέλεσμα.",
   "Για θέση αγοράς 2 μονάδων που ανοίγει στο 100 και κλείνει στο 105, υπολογίστε το μικτό P&L και αφαιρέστε υποθετικές συνολικές προμήθειες 1 μονάδας.",
   "Ποιο είναι το καθαρό αποτέλεσμα του παραδείγματος;",
   [
    "9 μονάδες",
    "10 μονάδες",
    "11 μονάδες"
   ],
   0
  ],
  [
   "Κίνδυνος και αναγκαστική ρευστοποίηση",
   "Αν οι ζημίες καταναλώσουν υπερβολική εξασφάλιση, μια μοχλευμένη θέση μπορεί να ρευστοποιηθεί. Τα ακριβή όρια εξαρτώνται από τους κανόνες περιθωρίου και τις προμήθειες του προσομοιωτή. Η ρευστοποίηση δεν είναι σχέδιο διαχείρισης κινδύνου. Περιορίστε την έκθεση, μην υποθέτετε ότι η εντολή διακοπής εγγυάται τιμή εξόδου και ελέγχετε το διαθέσιμο περιθώριο.",
   "Συγκρίνετε μια υποθετική θέση 5× με έκθεση 1× στην ίδια δυσμενή κίνηση τιμής. Παρατηρήστε πόσο γρήγορα μειώνεται το απόθεμα εξασφάλισης.",
   "Η μεγαλύτερη μόχλευση κάνει συνήθως την εξασφάλιση πιο ευαίσθητη στις αλλαγές τιμής;",
   [
    "Ναι",
    "Όχι"
   ],
   0
  ],
  [
   "Κατοχύρωση κερδών και περιορισμός ζημιών",
   "Η κατοχύρωση κέρδους (TP) και ο περιορισμός ζημίας (SL) είναι συνθήκες εξόδου για τον σχεδιασμό συναλλαγής. Σε θέση αγοράς το TP είναι συνήθως πάνω από την είσοδο και το SL κάτω· στη θέση πώλησης αντίστροφα. Οι τιμές εκτέλεσης μπορεί να διαφέρουν σε ταχείες αγορές, με προμήθειες και χάσματα τιμών.",
   "Για υποθετική θέση αγοράς με είσοδο στο 100, ορίστε πιθανό TP στο 106 και SL στο 97. Συγκρίνετε προγραμματισμένο κέρδος και ζημία πριν από προμήθειες.",
   "Ποια τιμή είναι το SL αυτής της θέσης αγοράς;",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Επαναλαμβανόμενη ρουτίνα εξάσκησης",
   "Ξεκινήστε με υπόθεση και προϋπολογισμό κινδύνου. Καταγράψτε είσοδο, τύπο εντολής, μέγεθος θέσης, σχεδιασμένες εξόδους, εκτέλεση και καθαρό αποτέλεσμα. Μετά το κλείσιμο εξετάστε το σκεπτικό και την τήρηση του σχεδίου, όχι μόνο το P&L. Η προσομοίωση δεν εξαλείφει την αβεβαιότητα πραγματικών αγορών.",
   "Συμπληρώστε μια καταχώριση σε ημερολόγιο εικονικών συναλλαγών. Γράψτε μια βελτίωση για την επόμενη εξάσκηση και μην αλλάζετε σχέδιο μόνο λόγω βραχυπρόθεσμου κέρδους.",
   "Τι πρέπει να αξιολογείτε μετά από δοκιμαστική συναλλαγή;",
   [
    "Μόνο αν ήταν κερδοφόρα",
    "Εκτέλεση, κίνδυνο, σκεπτικό και τήρηση σχεδίου"
   ],
   1
  ]
 ],
 "bg": [
  [
   "Симулиран пазар",
   "Демо ботът генерира цени и свещи за практика. Данните са синтетични, а не реални борсови котировки. Поръчките, балансите и резултатите са виртуални; добрият демо резултат не предвижда реални доходности.",
   "Наблюдавайте две затворени свещи и запишете отваряне, максимум, минимум, затваряне и обем. Сравнете текущата цена с последното затваряне.",
   "Гарантира ли печелившата симулация реални печалби?",
   [
    "Да",
    "Не"
   ],
   1
  ],
  [
   "Дълги и къси позиции",
   "Дългата позиция печели при повишаване на цената, а късата при понижаване. И двете могат да загубят при движение на цената срещу тях. Размерът на позицията е експозицията, не очакваната печалба.",
   "При условен вход на 100 и количество 2 изчислете брутния резултат на дълга и къса позиция, ако цената на затваряне е 95.",
   "Коя позиция печели преди таксите, когато цената падне от 100 до 95?",
   [
    "Дълга",
    "Къса"
   ],
   1
  ],
  [
   "Пазарни и лимитирани поръчки",
   "Пазарната поръчка се изпълнява по наличната цена, която може да се различава от показаната. Лимитираната поръчка задава ограничение на цената и може да не се изпълни. Лимитът за покупка е по посочената цена или по-ниска; за продажба — по посочената или по-висока. Демото може да опростява ликвидността и ценовото приплъзване.",
   "Сравнете пазарна поръчка с лимитирана покупка под текущата цена. Следете статуса, без да предполагате изпълнение.",
   "Може ли лимитирана поръчка да остане неизпълнена?",
   [
    "Да",
    "Не"
   ],
   0
  ],
  [
   "Маржин и ливъридж",
   "Маржинът е обезпечението, заделено за позицията. Ливъриджът увеличава експозицията спрямо маржина и усилва печалбите и загубите спрямо обезпечението. Например 100 демо единици с ливъридж 5× дават номинална експозиция 500 единици, не 500 безплатни единици.",
   "Сравнете теоретичната загуба при неблагоприятно движение от 2% за експозиции 100 и 500 единици. Не отчитайте таксите.",
   "Каква е брутната загуба при експозиция 500 единици след неблагоприятно движение от 2%?",
   [
    "2 единици",
    "10 единици",
    "100 единици"
   ],
   1
  ],
  [
   "Печалба, загуба и такси",
   "Брутният P&L за дълга позиция е количество × (изход − вход); за къса ценовата разлика е обратна. Реализираният P&L идва от затворени позиции, нереализираният се мени с оценъчната цена. Таксите намаляват нетния резултат.",
   "За дълга позиция от 2 единици, открита на 100 и затворена на 105, изчислете брутния P&L и извадете условните общи такси от 1 единица.",
   "Какъв е нетният резултат в примера?",
   [
    "9 единици",
    "10 единици",
    "11 единици"
   ],
   0
  ],
  [
   "Риск и ликвидация",
   "Ако загубата изчерпи твърде много от обезпечението, позиция с ливъридж може да бъде ликвидирана. Точните прагове зависят от правилата за маржин и таксите на симулатора. Ликвидацията не е план за управление на риска. Ограничете експозицията, не приемайте, че стопът гарантира цена на изход, и проверявайте наличния маржин.",
   "Сравнете условна позиция 5× с експозиция 1× при еднакво неблагоприятно движение. Забележете колко бързо намалява резервът от обезпечение.",
   "По-високият ливъридж обикновено увеличава ли чувствителността на обезпечението към промени в цената?",
   [
    "Да",
    "Не"
   ],
   0
  ],
  [
   "Прибиране на печалба и ограничаване на загуба",
   "Прибиране на печалба (TP) и ограничаване на загуба (SL) са условия за изход, помагащи при планирането на сделки. За дълга позиция TP обикновено е над входа, SL под него; за къса е обратно. Реалните цени на изпълнение могат да се различават при бърз пазар, такси и ценови разриви.",
   "За условна дълга позиция с вход 100 определете възможен TP на 106 и SL на 97. Сравнете планираните печалба и загуба преди таксите.",
   "Коя цена е SL за тази дълга позиция?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Повтаряема практика",
   "Започнете с хипотеза и бюджет за риск. Записвайте вход, вид поръчка, размер, планирани изходи, изпълнение и нетен резултат. След затваряне прегледайте аргументите и спазването на плана, не само P&L. Симулацията не премахва несигурността на реалните пазари.",
   "Попълнете един запис в дневника за виртуални сделки. Запишете едно подобрение за следващата практика и не променяйте плана само заради краткосрочна печалба.",
   "Какво трябва да оцените след демо сделка?",
   [
    "Само дали е печеливша",
    "Изпълнение, риск, аргументи и спазване на плана"
   ],
   1
  ]
 ],
 "cs": [
  [
   "Simulovaný trh",
   "Demo robot vytváří ceny a svíčky pro trénink. Jde o syntetická data, nikoli skutečné burzovní kotace. Pokyny, zůstatky a výsledky jsou virtuální; dobrý demo výsledek nepředpovídá skutečné výnosy.",
   "Sledujte dvě uzavřené svíčky a zaznamenejte otevření, maximum, minimum, uzavření a objem. Porovnejte aktuální cenu s poslední závěrečnou cenou.",
   "Zaručuje zisková simulace skutečné zisky?",
   [
    "Ano",
    "Ne"
   ],
   1
  ],
  [
   "Dlouhé a krátké pozice",
   "Dlouhá pozice těží z růstu ceny, krátká z poklesu. Obě mohou ztrácet, když se cena pohybuje proti nim. Velikost pozice je expozice, nikoli očekávaný výdělek.",
   "Při hypotetickém vstupu za 100 a množství 2 vypočítejte hrubý výsledek dlouhé a krátké pozice při závěrečné ceně 95.",
   "Která pozice před poplatky získává, když cena klesne ze 100 na 95?",
   [
    "Dlouhá",
    "Krátká"
   ],
   1
  ],
  [
   "Tržní a limitní pokyny",
   "Tržní pokyn se provede za dostupnou cenu, která se může lišit od zobrazené. Limitní pokyn stanoví cenové omezení a nemusí se provést. Nákupní limit je za stanovenou cenu nebo nižší, prodejní za stanovenou nebo vyšší. Demo může zjednodušovat likviditu a cenový skluz.",
   "Porovnejte tržní pokyn s limitním nákupem pod aktuální cenou. Sledujte stav pokynu a nepředpokládejte provedení.",
   "Může limitní pokyn zůstat neprovedený?",
   [
    "Ano",
    "Ne"
   ],
   0
  ],
  [
   "Marže a finanční páka",
   "Marže je zajištění vázané na pozici. Páka zvyšuje expozici vůči marži a znásobuje zisky i ztráty vzhledem k zajištění. Například 100 demo jednotek s pákou 5× představuje nominální expozici 500 jednotek, nikoli 500 jednotek zdarma.",
   "Porovnejte teoretickou ztrátu při nepříznivém pohybu o 2% u expozic 100 a 500 jednotek. Nezahrnujte poplatky.",
   "Jaká je hrubá ztráta při expozici 500 jednotek po nepříznivém pohybu o 2%?",
   [
    "2 jednotky",
    "10 jednotek",
    "100 jednotek"
   ],
   1
  ],
  [
   "Zisk, ztráta a poplatky",
   "Hrubý P&L dlouhé pozice je množství × (výstup − vstup); u krátké je cenový rozdíl opačný. Realizovaný P&L pochází z uzavřených pozic, nerealizovaný se mění s oceňovací cenou. Poplatky snižují čistý výsledek.",
   "U dlouhé pozice 2 jednotek otevřené za 100 a uzavřené za 105 vypočítejte hrubý P&L a odečtěte hypotetické celkové poplatky 1 jednotky.",
   "Jaký je čistý výsledek příkladu?",
   [
    "9 jednotek",
    "10 jednotek",
    "11 jednotek"
   ],
   0
  ],
  [
   "Riziko a likvidace",
   "Pokud ztráta spotřebuje příliš mnoho zajištění, může být páková pozice zlikvidována. Přesné hranice závisí na pravidlech marže a poplatcích simulátoru. Likvidace není plán řízení rizika. Omezte expozici, nepředpokládejte, že stop pokyn zaručuje výstupní cenu, a kontrolujte dostupnou marži.",
   "Porovnejte hypotetickou pozici 5× s expozicí 1× při stejném nepříznivém pohybu ceny. Sledujte, jak rychle klesá rezerva zajištění.",
   "Zvyšuje větší páka obvykle citlivost zajištění na změny ceny?",
   [
    "Ano",
    "Ne"
   ],
   0
  ],
  [
   "Realizace zisku a omezení ztráty",
   "Realizace zisku (TP) a omezení ztráty (SL) jsou výstupní podmínky pro plánování obchodu. U dlouhé pozice je TP obvykle nad vstupem, SL pod ním; u krátké naopak. Skutečné ceny provedení se mohou lišit na rychlém trhu, při poplatcích a cenových skocích.",
   "Pro hypotetickou dlouhou pozici se vstupem 100 určete TP 106 a SL 97. Porovnejte plánovaný zisk a ztrátu před poplatky.",
   "Která cena je SL této dlouhé pozice?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Opakovatelná tréninková rutina",
   "Začněte hypotézou a rozpočtem rizika. Zaznamenejte vstup, typ pokynu, velikost pozice, plánované výstupy, provedení a čistý výsledek. Po uzavření zhodnoťte zdůvodnění a dodržení plánu, nejen P&L. Simulace neodstraňuje nejistotu skutečných trhů.",
   "Vyplňte jeden záznam v deníku virtuálních obchodů. Zapište jedno zlepšení na další trénink a neměňte plán jen kvůli krátkodobému zisku.",
   "Co je třeba vyhodnotit po demo obchodu?",
   [
    "Pouze zda byl ziskový",
    "Provedení, riziko, zdůvodnění a dodržení plánu"
   ],
   1
  ]
 ],
 "sk": [
  [
   "Simulovaný trh",
   "Demo robot vytvára ceny a sviečky na precvičovanie. Údaje sú syntetické, nie skutočné burzové kotácie. Príkazy, zostatky a výsledky sú virtuálne; dobrý demo výsledok nepredpovedá reálne výnosy.",
   "Pozorujte dve uzavreté sviečky. Zapíšte otvorenie, maximum, minimum, zatvorenie a objem. Porovnajte aktuálnu cenu s posledným zatvorením.",
   "Zaručuje zisková simulácia reálne zisky?",
   [
    "Áno",
    "Nie"
   ],
   1
  ],
  [
   "Dlhé a krátke pozície",
   "Dlhá pozícia profituje z rastu ceny, krátka z poklesu. Obe môžu stratiť, keď sa cena pohybuje proti nim. Veľkosť pozície je expozícia, nie očakávaný zárobok.",
   "Pri hypotetickom vstupe za 100 a množstve 2 vypočítajte hrubý výsledok dlhej a krátkej pozície, ak je zatváracia cena 95.",
   "Ktorá pozícia získava pred poplatkami, ak cena klesne zo 100 na 95?",
   [
    "Dlhá",
    "Krátka"
   ],
   1
  ],
  [
   "Trhové a limitné príkazy",
   "Trhový príkaz sa vykoná za dostupnú cenu, ktorá sa môže líšiť od zobrazenej. Limitný príkaz obmedzuje cenu a môže zostať nevykonaný. Limit nákupu je na udanej alebo nižšej cene, predaja na udanej alebo vyššej. Demo môže zjednodušovať likviditu a cenový sklz.",
   "Porovnajte trhový príkaz s limitným nákupom pod aktuálnou cenou. Sledujte stav príkazu bez predpokladu vykonania.",
   "Môže limitný príkaz zostať nevykonaný?",
   [
    "Áno",
    "Nie"
   ],
   0
  ],
  [
   "Marža a finančná páka",
   "Marža je zabezpečenie viazané na pozíciu. Páka zvyšuje expozíciu oproti marži a znásobuje zisky a straty vzhľadom na zabezpečenie. Napríklad 100 demo jednotiek s pákou 5× poskytuje nominálnu expozíciu 500 jednotiek, nie 500 jednotiek zadarmo.",
   "Porovnajte teoretickú stratu pri nepriaznivom pohybe o 2% pre expozície 100 a 500 jednotiek. Nezohľadňujte poplatky.",
   "Aká je hrubá strata pri expozícii 500 jednotiek po nepriaznivom pohybe o 2%?",
   [
    "2 jednotky",
    "10 jednotiek",
    "100 jednotiek"
   ],
   1
  ],
  [
   "Zisk, strata a poplatky",
   "Hrubý P&L dlhej pozície je množstvo × (výstup − vstup); pri krátkej je cenový rozdiel opačný. Realizovaný P&L pochádza z uzavretých pozícií, nerealizovaný sa mení s oceňovacou cenou. Poplatky znižujú čistý výsledok.",
   "Pri dlhej pozícii 2 jednotiek otvorenej za 100 a uzavretej za 105 vypočítajte hrubý P&L a odčítajte hypotetické celkové poplatky 1 jednotky.",
   "Aký je čistý výsledok v príklade?",
   [
    "9 jednotiek",
    "10 jednotiek",
    "11 jednotiek"
   ],
   0
  ],
  [
   "Riziko a likvidácia",
   "Ak strata spotrebuje priveľa zabezpečenia, páková pozícia môže byť zlikvidovaná. Presné hranice závisia od pravidiel marže a poplatkov simulátora. Likvidácia nie je plán riadenia rizika. Obmedzte expozíciu, nepredpokladajte, že stop príkaz zaručí výstupnú cenu, a kontrolujte dostupnú maržu.",
   "Porovnajte hypotetickú pozíciu 5× s expozíciou 1× pri rovnakom nepriaznivom cenovom pohybe. Pozorujte, ako rýchlo klesá rezerva zabezpečenia.",
   "Zvyšuje vyššia páka zvyčajne citlivosť zabezpečenia na zmeny ceny?",
   [
    "Áno",
    "Nie"
   ],
   0
  ],
  [
   "Realizácia zisku a obmedzenie straty",
   "Realizácia zisku (TP) a obmedzenie straty (SL) sú podmienky výstupu pri plánovaní obchodu. Pri dlhej pozícii je TP zvyčajne nad vstupom a SL pod ním; pri krátkej naopak. Skutočné ceny vykonania sa môžu líšiť pri rýchlych trhoch, poplatkoch a cenových skokoch.",
   "Pre hypotetickú dlhú pozíciu so vstupom 100 určte TP 106 a SL 97. Porovnajte plánovaný zisk a stratu bez poplatkov.",
   "Ktorá cena je SL tejto dlhej pozície?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Opakovateľná tréningová rutina",
   "Začnite hypotézou a rozpočtom rizika. Zaznamenajte vstup, typ príkazu, veľkosť pozície, plánované výstupy, vykonanie a čistý výsledok. Po uzavretí zhodnoťte odôvodnenie a dodržanie plánu, nielen P&L. Simulácia neodstráni neistotu reálnych trhov.",
   "Vyplňte jeden záznam v denníku virtuálnych obchodov. Zapíšte jedno zlepšenie na ďalší tréning a nemeňte plán iba kvôli krátkodobému zisku.",
   "Čo treba zhodnotiť po demo obchode?",
   [
    "Len či bol ziskový",
    "Vykonanie, riziko, odôvodnenie a dodržanie plánu"
   ],
   1
  ]
 ],
 "hu": [
  [
   "A szimulált piac",
   "A demórobot gyakorláshoz árakat és gyertyákat generál. Az adatok mesterségesek, nem valódi tőzsdei jegyzések. A megbízások, egyenlegek és eredmények virtuálisak; a jó demóeredmény nem jelzi előre a valódi hozamot.",
   "Figyeljen meg két lezárt gyertyát, jegyezze fel a nyitó-, maximum-, minimum- és záróárat, valamint a forgalmat. Hasonlítsa össze a jelenlegi árat az utolsó záróárral.",
   "Garantálja-e a nyereséges szimuláció a valódi nyereséget?",
   [
    "Igen",
    "Nem"
   ],
   1
  ],
  [
   "Hosszú és rövid pozíciók",
   "A hosszú pozíció az ár emelkedéséből, a rövid az eséséből profitál. Mindkettő veszteséget szenvedhet ellenkező ármozgáskor. A pozíció mérete a kitettség, nem a várható nyereség.",
   "100-as feltételezett belépőár és 2-es mennyiség mellett számolja ki a két pozíció bruttó eredményét 95-ös záróárnál.",
   "Melyik pozíció nyereséges a díjak előtt, ha az ár 100-ról 95-re csökken?",
   [
    "Hosszú",
    "Rövid"
   ],
   1
  ],
  [
   "Piaci és limitáras megbízások",
   "A piaci megbízás az elérhető áron teljesül, amely eltérhet a kijelzett ártól. A limitáras megbízás árkorlátot szab, és teljesítetlen maradhat. A vételi limit a megadott áron vagy alatta, az eladási limit azon vagy fölötte érvényes. A demó leegyszerűsítheti a likviditást és az árfolyamcsúszást.",
   "Hasonlítson össze egy piaci megbízást egy aktuális ár alatti vételi limitmegbízással. Figyelje a státuszt, ne feltételezze a teljesülést.",
   "Maradhat teljesítetlen egy limitáras megbízás?",
   [
    "Igen",
    "Nem"
   ],
   0
  ],
  [
   "Fedezet és tőkeáttétel",
   "A fedezet a pozícióhoz lekötött biztosíték. A tőkeáttétel növeli a kitettséget a fedezethez képest, és felerősíti a biztosítékhoz viszonyított nyereséget és veszteséget. Például 100 demóegység 5× tőkeáttétellel 500 egység névleges kitettséget ad, nem 500 ingyenes egységet.",
   "Hasonlítsa össze a 2%-os kedvezőtlen ármozgás elméleti veszteségét 100 és 500 egység kitettségnél. A díjakat hagyja figyelmen kívül.",
   "Mekkora a bruttó veszteség 500 egység kitettségen 2%-os kedvezőtlen mozgás után?",
   [
    "2 egység",
    "10 egység",
    "100 egység"
   ],
   1
  ],
  [
   "Nyereség, veszteség és díjak",
   "A hosszú pozíció bruttó P&L értéke mennyiség × (kilépés − belépés); rövid pozíciónál az árkülönbség fordított. A realizált P&L lezárt pozíciókból származik; a nem realizált értékelési árral változik. A díjak csökkentik a nettó eredményt.",
   "100-on nyitott és 105-ön zárt, 2 egységes hosszú pozíciónál számítsa ki a bruttó P&L értéket, majd vonjon le feltételezett 1 egység összdíjat.",
   "Mekkora a nettó eredmény a példában?",
   [
    "9 egység",
    "10 egység",
    "11 egység"
   ],
   0
  ],
  [
   "Kockázat és likvidálás",
   "Ha a veszteség túl sok biztosítékot emészt fel, a tőkeáttételes pozíció likvidálható. A pontos küszöbök a szimulátor fedezeti szabályaitól és díjaitól függenek. A likvidálás nem kockázatkezelési terv. Korlátozza a kitettséget, ne feltételezze, hogy a stop garantálja a kilépési árat, és ellenőrizze a rendelkezésre álló fedezetet.",
   "Hasonlítsa össze a feltételezett 5× pozíciót és 1× kitettséget azonos kedvezőtlen ármozgásnál. Figyelje, milyen gyorsan csökken a biztosítéki tartalék.",
   "A nagyobb tőkeáttétel általában érzékenyebbé teszi a fedezetet az árváltozásra?",
   [
    "Igen",
    "Nem"
   ],
   0
  ],
  [
   "Nyereségrealizálás és veszteségkorlátozás",
   "A nyereségrealizálás (TP) és veszteségkorlátozás (SL) a kereskedés tervezését segítő kilépési feltételek. Hosszú pozíciónál a TP általában a belépőár fölött, az SL alatta van; rövid pozíciónál fordítva. A tényleges teljesítési árak gyors piacon, díjak és árfolyamrések esetén eltérhetnek.",
   "Egy 100-as belépőárú hosszú pozícióhoz jelöljön ki 106-os TP-t és 97-es SL-t. Hasonlítsa össze a tervezett nyereséget és veszteséget díjak előtt.",
   "Melyik ár a hosszú pozíció SL szintje?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Megismételhető gyakorlási rutin",
   "Kezdjen hipotézissel és kockázati kerettel. Jegyezze fel a belépést, a megbízás típusát, a pozíció méretét, a tervezett kilépéseket, a teljesítést és a nettó eredményt. Zárás után ellenőrizze az indoklást és a terv betartását, ne csak a P&L-t. A szimuláció nem szünteti meg a valódi piac bizonytalanságát.",
   "Töltsön ki egy bejegyzést a virtuális kereskedési naplóban. Írjon le egy javítást a következő alkalomra, és ne változtasson tervet pusztán rövid távú nyereség miatt.",
   "Mit érdemes értékelni egy demóügylet után?",
   [
    "Csak azt, nyereséges volt-e",
    "A teljesítést, kockázatot, indoklást és a terv betartását"
   ],
   1
  ]
 ],
 "nl": [
  [
   "De gesimuleerde markt",
   "De demobot genereert prijzen en kaarsen voor oefeningen. De waarden zijn synthetisch, geen echte beurskoersen. Orders, saldi en resultaten zijn virtueel; een goed demoresultaat voorspelt geen werkelijk rendement.",
   "Bekijk twee gesloten kaarsen en noteer opening, hoogste koers, laagste koers, sluiting en volume. Vergelijk de huidige koers met de laatste sluiting.",
   "Garandeert een winstgevende simulatie echte winst?",
   [
    "Ja",
    "Nee"
   ],
   1
  ],
  [
   "Long- en shortposities",
   "Een longpositie profiteert van prijsstijging, een shortpositie van prijsdaling. Beide kunnen verlies lijden als de koers tegen de positie in beweegt. De positiegrootte is blootstelling, niet de verwachte winst.",
   "Bereken bij een hypothetische instap op 100 en hoeveelheid 2 het brutoresultaat van een long- en shortpositie bij een slotkoers van 95.",
   "Welke positie wint vóór kosten als de koers van 100 naar 95 daalt?",
   [
    "Long",
    "Short"
   ],
   1
  ],
  [
   "Markt- en limietorders",
   "Een marktorder wordt uitgevoerd tegen de beschikbare prijs, die kan afwijken van de weergegeven koers. Een limietorder stelt een prijsgrens en kan onuitgevoerd blijven. Een kooplimiet geldt voor de opgegeven of een lagere prijs, een verkooplimiet voor de opgegeven of een hogere prijs. De demo kan liquiditeit en koersslippage vereenvoudigen.",
   "Vergelijk een marktorder met een kooplimietorder onder de huidige koers. Observeer de orderstatus in plaats van uitvoering te veronderstellen.",
   "Kan een limietorder onuitgevoerd blijven?",
   [
    "Ja",
    "Nee"
   ],
   0
  ],
  [
   "Marge en hefboom",
   "Marge is het onderpand voor een positie. Een hefboom verhoogt de blootstelling ten opzichte van de marge en versterkt winst en verlies ten opzichte van het onderpand. Zo geeft 100 demo-eenheden met een hefboom van 5× een nominale blootstelling van 500 eenheden, geen 500 gratis eenheden.",
   "Vergelijk het theoretische verlies bij een ongunstige koersbeweging van 2% voor blootstellingen van 100 en 500 eenheden. Negeer de kosten.",
   "Wat is het brutoverlies bij 500 eenheden blootstelling na een ongunstige beweging van 2%?",
   [
    "2 eenheden",
    "10 eenheden",
    "100 eenheden"
   ],
   1
  ],
  [
   "Winst, verlies en kosten",
   "Bruto P&L voor een longpositie is hoeveelheid × (uitstap − instap); bij short is het prijsverschil omgekeerd. Gerealiseerd P&L komt van gesloten posities, ongerealiseerd P&L verandert met de waarderingskoers. Kosten verminderen het nettoresultaat.",
   "Bereken het bruto P&L van een longpositie van 2 eenheden, geopend op 100 en gesloten op 105. Trek daarna hypothetische totale kosten van 1 eenheid af.",
   "Wat is het nettoresultaat in het voorbeeld?",
   [
    "9 eenheden",
    "10 eenheden",
    "11 eenheden"
   ],
   0
  ],
  [
   "Risico en liquidatie",
   "Als verlies te veel onderpand verbruikt, kan een hefboompositie worden geliquideerd. De precieze drempels hangen af van margeregels en kosten van de simulator. Liquidatie is geen risicobeheerplan. Beperk de blootstelling, neem niet aan dat een stop de uitstapprijs garandeert en controleer de beschikbare marge.",
   "Vergelijk een hypothetische 5×-positie met 1×-blootstelling bij dezelfde ongunstige koersbeweging. Let op hoe snel de onderpandbuffer afneemt.",
   "Maakt een grotere hefboom het onderpand doorgaans gevoeliger voor koersveranderingen?",
   [
    "Ja",
    "Nee"
   ],
   0
  ],
  [
   "Winstneming en verliesbeperking",
   "Winstneming (TP) en verliesbeperking (SL) zijn uitstapvoorwaarden die helpen een transactie te plannen. Bij een longpositie ligt TP meestal boven de instap en SL eronder; bij short omgekeerd. Werkelijke uitvoeringsprijzen kunnen afwijken in snel bewegende markten, met kosten en koersgaten.",
   "Bepaal voor een hypothetische longpositie op 100 een TP op 106 en een SL op 97. Vergelijk geplande winst en verlies vóór kosten.",
   "Welke koers is de SL voor deze longpositie?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "Een herhaalbare oefenroutine",
   "Begin met een hypothese en een risicobudget. Noteer instap, ordertype, positiegrootte, geplande uitstappen, uitvoering en nettoresultaat. Beoordeel na sluiting de redenering en naleving van het plan, niet alleen P&L. Simulatie neemt onzekerheid van echte markten niet weg.",
   "Vul een regel in het dagboek van virtuele transacties in. Noteer één verbetering voor de volgende oefensessie en verander het plan niet enkel wegens kortetermijnwinst.",
   "Wat moet je na een demotransactie beoordelen?",
   [
    "Alleen of deze winstgevend was",
    "Uitvoering, risico, redenering en naleving van het plan"
   ],
   1
  ]
 ],
 "sv": [
  [
   "Den simulerade marknaden",
   "Demoroboten genererar priser och ljusstaplar för övning. Värdena är syntetiska, inte riktiga börsnoteringar. Order, saldon och resultat är virtuella; ett bra demoresultat förutsäger inte verklig avkastning.",
   "Studera två stängda ljusstaplar och notera öppning, högsta och lägsta kurs, stängning och volym. Jämför aktuellt pris med senaste stängning.",
   "Garanterar en lönsam simulering verklig vinst?",
   [
    "Ja",
    "Nej"
   ],
   1
  ],
  [
   "Långa och korta positioner",
   "En lång position gynnas av prisuppgång, en kort av prisnedgång. Båda kan förlora när priset rör sig mot positionen. Positionsstorlek är exponering, inte förväntad vinst.",
   "Vid ett hypotetiskt ingångspris på 100 och antal 2, beräkna bruttoresultatet för lång och kort position om stängningspriset är 95.",
   "Vilken position tjänar före avgifter när priset faller från 100 till 95?",
   [
    "Lång",
    "Kort"
   ],
   1
  ],
  [
   "Marknadsorder och limitorder",
   "En marknadsorder utförs till tillgängligt pris, som kan skilja sig från visat pris. En limitorder sätter en prisgräns och kan förbli outförd. En köplimit gäller angivet pris eller lägre, en säljlimit angivet pris eller högre. Demon kan förenkla likviditet och prisglidning.",
   "Jämför en marknadsorder med en köplimit under det aktuella priset. Följ orderstatus i stället för att anta att ordern utförts.",
   "Kan en limitorder förbli outförd?",
   [
    "Ja",
    "Nej"
   ],
   0
  ],
  [
   "Marginal och hävstång",
   "Marginalen är säkerheten som avsatts för en position. Hävstång ökar exponeringen i förhållande till marginalen och förstärker vinster och förluster i förhållande till säkerheten. Exempelvis ger 100 demoenheter med 5× hävstång 500 enheters nominell exponering, inte 500 gratisenheter.",
   "Jämför den teoretiska förlusten vid en ogynnsam prisrörelse på 2% för exponeringar om 100 och 500 enheter. Bortse från avgifter.",
   "Vad är bruttoförlusten vid 500 enheters exponering efter en ogynnsam rörelse på 2%?",
   [
    "2 enheter",
    "10 enheter",
    "100 enheter"
   ],
   1
  ],
  [
   "Vinst, förlust och avgifter",
   "Brutto-P&L för en lång position är antal × (utgång − ingång); för en kort position är prisskillnaden omvänd. Realiserat P&L kommer från stängda positioner, orealiserat ändras med värderingspriset. Avgifter minskar nettoresultatet.",
   "För en lång position med 2 enheter öppnad på 100 och stängd på 105, beräkna brutto-P&L och dra av hypotetiska totala avgifter på 1 enhet.",
   "Vad är nettoresultatet i exemplet?",
   [
    "9 enheter",
    "10 enheter",
    "11 enheter"
   ],
   0
  ],
  [
   "Risk och likvidation",
   "Om förlusten förbrukar för mycket säkerhet kan en position med hävstång likvideras. Exakta trösklar beror på simulatorns marginalregler och avgifter. Likvidation är ingen riskhanteringsplan. Begränsa exponeringen, anta inte att en stopporder garanterar utgångspriset och kontrollera tillgänglig marginal.",
   "Jämför en hypotetisk 5×-position med 1× exponering vid samma ogynnsamma prisrörelse. Lägg märke till hur snabbt säkerhetsbufferten minskar.",
   "Gör högre hävstång i regel säkerheten känsligare för prisförändringar?",
   [
    "Ja",
    "Nej"
   ],
   0
  ],
  [
   "Vinsthemtagning och förlustbegränsning",
   "Vinsthemtagning (TP) och förlustbegränsning (SL) är utgångsvillkor som hjälper till att planera en affär. Vid lång position ligger TP vanligtvis över ingången och SL under; vid kort position tvärtom. Faktiska utförandepriser kan variera på snabba marknader, med avgifter och prisgap.",
   "För en hypotetisk lång position öppnad på 100, identifiera TP vid 106 och SL vid 97. Jämför planerad vinst och förlust före avgifter.",
   "Vilket pris är SL för denna långa position?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "En upprepningsbar övningsrutin",
   "Börja med en hypotes och riskbudget. Registrera ingång, ordertyp, positionsstorlek, planerade utgångar, utförande och nettoresultat. Efter stängning, granska resonemanget och hur planen följdes, inte bara P&L. En simulering kan inte ta bort osäkerheten på verkliga marknader.",
   "Fyll i en dagbokspost för virtuella affärer. Skriv en förbättring till nästa övningspass och ändra inte planen enbart på grund av kortsiktig vinst.",
   "Vad bör du utvärdera efter en demoaffär?",
   [
    "Bara om den var lönsam",
    "Utförande, risk, resonemang och efterlevnad av planen"
   ],
   1
  ]
 ],
 "nb": [
  [
   "Det simulerte markedet",
   "Demoroboten genererer priser og lysestaker for øving. Verdiene er syntetiske, ikke reelle børskurser. Ordrer, saldoer og resultater er virtuelle; en god demoprestasjon forutsier ikke reell avkastning.",
   "Se på to lukkede lysestaker og noter åpning, høyeste og laveste kurs, lukking og volum. Sammenlign gjeldende pris med siste lukkekurs.",
   "Garanterer en lønnsom simulering ekte gevinst?",
   [
    "Ja",
    "Nei"
   ],
   1
  ],
  [
   "Lange og korte posisjoner",
   "En lang posisjon tjener på prisoppgang, en kort på prisnedgang. Begge kan tape når prisen beveger seg mot posisjonen. Posisjonsstørrelsen er eksponering, ikke forventet gevinst.",
   "Med hypotetisk inngang på 100 og antall 2, beregn bruttoresultat for lang og kort posisjon hvis lukkekursen er 95.",
   "Hvilken posisjon tjener før gebyrer når prisen faller fra 100 til 95?",
   [
    "Lang",
    "Kort"
   ],
   1
  ],
  [
   "Markedsordrer og limitordrer",
   "En markedsordre utføres til tilgjengelig pris, som kan avvike fra den viste prisen. En limitordre setter en prisgrense og kan forbli uutført. En kjøpslimit gjelder oppgitt pris eller lavere, en salgslimit oppgitt pris eller høyere. Demoen kan forenkle likviditet og prisglidning.",
   "Sammenlign en markedsordre med en kjøpslimit under gjeldende pris. Følg ordrestatusen i stedet for å anta at ordren ble utført.",
   "Kan en limitordre forbli uutført?",
   [
    "Ja",
    "Nei"
   ],
   0
  ],
  [
   "Margin og giring",
   "Margin er sikkerheten som bindes til en posisjon. Giring øker eksponeringen i forhold til marginen og forsterker gevinst og tap i forhold til sikkerheten. Eksempelvis gir 100 demoenheter med 5× giring en nominell eksponering på 500 enheter, ikke 500 gratis enheter.",
   "Sammenlign teoretisk tap ved en ugunstig prisbevegelse på 2% for eksponeringer på 100 og 500 enheter. Se bort fra gebyrer.",
   "Hva er bruttotapet ved 500 enheters eksponering etter en ugunstig bevegelse på 2%?",
   [
    "2 enheter",
    "10 enheter",
    "100 enheter"
   ],
   1
  ],
  [
   "Gevinst, tap og gebyrer",
   "Brutto P&L for en lang posisjon er antall × (utgang − inngang); for kort posisjon er prisforskjellen omvendt. Realisert P&L kommer fra lukkede posisjoner, urealisert endres med verdsettingsprisen. Gebyrer reduserer nettoresultatet.",
   "For en lang posisjon på 2 enheter åpnet på 100 og lukket på 105, beregn brutto P&L og trekk fra hypotetiske totalgebyrer på 1 enhet.",
   "Hva er nettoresultatet i eksemplet?",
   [
    "9 enheter",
    "10 enheter",
    "11 enheter"
   ],
   0
  ],
  [
   "Risiko og likvidasjon",
   "Hvis tapet forbruker for mye sikkerhet, kan en giret posisjon bli likvidert. Nøyaktige terskler avhenger av simulatorens marginregler og gebyrer. Likvidasjon er ingen risikostyringsplan. Begrens eksponeringen, anta ikke at en stoppordre garanterer utgangsprisen, og kontroller tilgjengelig margin.",
   "Sammenlign en hypotetisk posisjon på 5× med 1× eksponering ved samme ugunstige prisbevegelse. Legg merke til hvor raskt sikkerhetsbufferen krymper.",
   "Gjør høyere giring som regel sikkerheten mer følsom for prisendringer?",
   [
    "Ja",
    "Nei"
   ],
   0
  ],
  [
   "Gevinstsikring og tapsbegrensning",
   "Gevinstsikring (TP) og tapsbegrensning (SL) er utgangsbetingelser som hjelper med å planlegge en handel. For en lang posisjon ligger TP vanligvis over inngangen og SL under; for en kort posisjon omvendt. Faktiske utførelsespriser kan variere i raske markeder, med gebyrer og prishopp.",
   "For en hypotetisk lang posisjon åpnet på 100, identifiser TP på 106 og SL på 97. Sammenlign planlagt gevinst og tap før gebyrer.",
   "Hvilken pris er SL for denne lange posisjonen?",
   [
    "106",
    "97"
   ],
   1
  ],
  [
   "En repeterbar øvingsrutine",
   "Start med en hypotese og et risikobudsjett. Registrer inngang, ordretype, posisjonsstørrelse, planlagte utganger, utførelse og nettoresultat. Etter lukking, vurder begrunnelsen og om du fulgte planen, ikke bare P&L. Simulering fjerner ikke usikkerheten i virkelige markeder.",
   "Fyll inn en post i dagboken for virtuelle handler. Skriv én forbedring for neste økt, og unngå å endre planen bare på grunn av kortsiktig gevinst.",
   "Hva bør du vurdere etter en demohandel?",
   [
    "Bare om den var lønnsom",
    "Utførelse, risiko, begrunnelse og etterlevelse av planen"
   ],
   1
  ]
 ]
};
window.SunDemoCourseCopy=Object.assign(window.SunDemoCourseCopy||{},copyRows);
window.SunDemoCourseLessons=Object.assign(window.SunDemoCourseLessons||{},lessonRows);
})();
