/* Open-book final assessment. Server issues and stores certificate; browser cannot issue it. */
(function(root){'use strict';
function shuffled(list,random=Math.random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.max(0,Math.min(i,Math.floor(random()*(i+1))));[a[i],a[j]]=[a[j],a[i]];}return a;}
function createExam(lessons,random=Math.random){return shuffled(lessons.map(l=>({id:l.id,options:shuffled(l.options.map((_,i)=>i),random)})),random);}
function complete(questions,answers){return questions.length===64&&Object.keys(answers).length===64&&questions.every(q=>Object.prototype.hasOwnProperty.call(answers,q.id)&&q.options.includes(answers[q.id]));}
const engine=Object.freeze({createExam,complete});
if(typeof module!=='undefined'&&module.exports){module.exports=engine;return;}
const course=root.SunMarketCourse,client=root.sunMarketDemoClient,host=document.getElementById('sm-final-exam');if(!course||!client||!host)return;
const key='sunmarket-course-foundations-v1',brand='Light of the Sun Crypto Academy';
const words={
 ru:['Итоговый экзамен','Пройдите все 64 урока, чтобы открыть экзамен.','Начать экзамен','Вопрос','Назад','Далее','Введите имя и фамилию для сертификата (как они должны выглядеть на английском или другом языке).','Имя и фамилия','Отправить на проверку','Для экзамена и получения сертификата войдите в аккаунт.','Экзамен не сдан','Экзамен сдан','Сертификат об окончании курса','Сохранить / распечатать PDF','Повторить экзамен','Загрузка…','Не удалось связаться с сервером. Попробуйте ещё раз.','64 вопроса · проходной результат 52/64 · бесплатно · без ограничения времени. Открытый учебный экзамен, не прокторируемая аттестация.','Правильных ответов','Сертификат уже выдан','Номер сертификата','Дата выдачи','Внутренний сертификат академии, не профессиональная лицензия или аккредитация. Имя указывается учеником.','Проверьте имя перед выдачей — оно закрепляется за сертификатом.','Ответов','Закрыть экзамен'],
 uk:['Підсумковий іспит','Пройдіть усі 64 уроки, щоб відкрити іспит.','Почати іспит','Питання','Назад','Далі','Введіть ім’я та прізвище для сертифіката.','Ім’я та прізвище','Надіслати на перевірку','Для іспиту й отримання сертифіката увійдіть до акаунта.','Іспит не складено','Іспит складено','Сертифікат про завершення курсу','Зберегти / роздрукувати PDF','Повторити іспит','Завантаження…','Не вдалося зв’язатися із сервером. Спробуйте ще раз.','64 питання · прохідний результат 52/64 · безкоштовно · без обмеження часу. Відкритий навчальний іспит, не атестація під наглядом.','Правильних відповідей','Сертифікат уже видано','Номер сертифіката','Дата видачі','Внутрішній сертифікат академії, не професійна ліцензія чи акредитація. Ім’я вказує учень.','Перевірте ім’я перед видачею — воно закріплюється за сертифікатом.','Відповідей','Закрити іспит'],
 en:['Final examination','Complete all 64 lessons to unlock the exam.','Start exam','Question','Previous','Next','Enter your name as it should appear on the certificate.','Full name','Submit for grading','Sign in to take the exam and receive your certificate.','Exam not passed','Exam passed','Certificate of completion','Save / print PDF','Retake exam','Loading…','Could not contact the server. Please try again.','64 questions · passing score 52/64 · free · untimed. Open-book learning assessment, not proctored accreditation.','Correct answers','Certificate already issued','Certificate number','Issue date','Internal academy certificate, not a professional license or accreditation. The name is self-declared.','Check your name before issuance — it is fixed on the certificate.','Answered','Close exam']};
// Localize the certificate's presentation only; issuer, certificate ID and score stay unchanged.
const certificateWords={
 "en": [
  "Crypto Academy",
  "This certifies that",
  "has successfully completed the foundational course and passed the final examination.",
  "Founder",
  "Scan to revisit the course"
 ],
 "uk": [
  "Криптоакадемія",
  "Цим документом засвідчується:",
  "базовий курс успішно завершено, підсумковий іспит складено.",
  "Засновник",
  "Відскануйте код, щоб повернутися до курсу"
 ],
 "ru": [
  "Криптоакадемия",
  "Настоящим документом подтверждается:",
  "базовый курс успешно завершён, итоговый экзамен сдан.",
  "Основатель",
  "Отсканируйте код, чтобы вернуться к курсу"
 ],
 "pl": [
  "Akademia kryptowalut",
  "Niniejszym zaświadcza się:",
  "pomyślnie ukończono kurs podstawowy i zdano egzamin końcowy.",
  "Założyciel",
  "Zeskanuj kod, aby wrócić do kursu"
 ],
 "ar": [
  "أكاديمية العملات المشفرة",
  "تشهد الأكاديمية بأن",
  "قد أتمّ بنجاح الدورة التأسيسية واجتاز الامتحان النهائي.",
  "المؤسس",
  "امسح الرمز للعودة إلى الدورة"
 ],
 "de": [
  "Krypto-Akademie",
  "Hiermit wird bescheinigt:",
  "der Grundlagenkurs erfolgreich abgeschlossen und die Abschlussprüfung bestanden wurde.",
  "Gründer",
  "Code scannen, um erneut zum Kurs zu gelangen"
 ],
 "ka": [
  "კრიპტოაკადემია",
  "ამ დოკუმენტით დასტურდება:",
  "წარმატებით დასრულდა საბაზისო კურსი და ჩაბარებულია საბოლოო გამოცდა.",
  "დამფუძნებელი",
  "კურსზე დასაბრუნებლად დაასკანირეთ კოდი"
 ],
 "hy": [
  "Կրիպտոակադեմիա",
  "Սույնով հաստատվում է, որ",
  "հաջողությամբ ավարտել է հիմնարար դասընթացը և հանձնել եզրափակիչ քննությունը։",
  "Հիմնադիր",
  "Սկանավորեք կոդը՝ դասընթացին վերադառնալու համար"
 ],
 "ro": [
  "Academia de criptomonede",
  "Prin prezenta se certifică faptul că",
  "a finalizat cu succes cursul de bază și a promovat examenul final.",
  "Fondator",
  "Scanați codul pentru a reveni la curs"
 ],
 "fr": [
  "Académie des cryptomonnaies",
  "Il est certifié que",
  "a terminé avec succès le cours de base et réussi l’examen final.",
  "Fondateur",
  "Scannez le code pour revenir au cours"
 ],
 "es": [
  "Academia de criptomonedas",
  "Se certifica que",
  "ha completado satisfactoriamente el curso básico y aprobado el examen final.",
  "Fundador",
  "Escanea el código para volver al curso"
 ],
 "it": [
  "Accademia delle criptovalute",
  "Si certifica che",
  "ha completato con successo il corso di base e superato l’esame finale.",
  "Fondatore",
  "Scansiona il codice per tornare al corso"
 ],
 "pt": [
  "Academia de criptomoedas",
  "Certifica-se que",
  "concluiu com sucesso o curso de fundamentos e foi aprovado no exame final.",
  "Fundador",
  "Leia o código para voltar ao curso"
 ],
 "tr": [
  "Kripto Akademisi",
  "Bu belge, aşağıdaki kişinin",
  "temel kursu başarıyla tamamladığını ve final sınavını geçtiğini doğrular.",
  "Kurucu",
  "Kursa dönmek için kodu tarayın"
 ],
 "el": [
  "Ακαδημία κρυπτονομισμάτων",
  "Βεβαιώνεται ότι",
  "ολοκλήρωσε με επιτυχία το βασικό μάθημα και πέρασε την τελική εξέταση.",
  "Ιδρυτής",
  "Σαρώστε τον κωδικό για να επιστρέψετε στο μάθημα"
 ],
 "bg": [
  "Криптоакадемия",
  "С настоящото се удостоверява, че",
  "успешно е завършил/а основния курс и е издържал/а финалния изпит.",
  "Основател",
  "Сканирайте кода, за да се върнете към курса"
 ],
 "cs": [
  "Kryptoakademie",
  "Tímto se potvrzuje, že",
  "úspěšně absolvoval/a základní kurz a složil/a závěrečnou zkoušku.",
  "Zakladatel",
  "Naskenováním kódu se vrátíte ke kurzu"
 ],
 "sk": [
  "Kryptoakadémia",
  "Týmto sa potvrdzuje, že",
  "úspešne absolvoval/a základný kurz a zložil/a záverečnú skúšku.",
  "Zakladateľ",
  "Naskenujte kód a vráťte sa ku kurzu"
 ],
 "hu": [
  "Kriptoakadémia",
  "Ezúton igazoljuk, hogy",
  "sikeresen elvégezte az alapozó tanfolyamot és letette a záróvizsgát.",
  "Alapító",
  "Olvassa be a kódot a kurzus újbóli megnyitásához"
 ],
 "nl": [
  "Cryptoacademie",
  "Hierbij wordt verklaard dat",
  "de basiscursus met succes heeft afgerond en is geslaagd voor het eindexamen.",
  "Oprichter",
  "Scan de code om terug te keren naar de cursus"
 ],
 "sv": [
  "Kryptoakademi",
  "Härmed intygas att",
  "har slutfört grundkursen och klarat slutprovet.",
  "Grundare",
  "Skanna koden för att gå tillbaka till kursen"
 ],
 "nb": [
  "Kryptoakademi",
  "Det bekreftes herved at",
  "har fullført grunnkurset og bestått avsluttende eksamen.",
  "Grunnlegger",
  "Skann koden for å gå tilbake til kurset"
 ],
 "da": [
  "Kryptoakademi",
  "Det bekræftes hermed, at",
  "har gennemført grundkurset og bestået den afsluttende eksamen.",
  "Grundlægger",
  "Scan koden for at vende tilbage til kurset"
 ],
 "fi": [
  "Kryptoakatemia",
  "Täten todistetaan, että",
  "on suorittanut peruskurssin ja läpäissyt loppukokeen.",
  "Perustaja",
  "Skannaa koodi palataksesi kurssille"
 ],
 "et": [
  "Krüptoakadeemia",
  "Käesolevaga tõendatakse, et",
  "on edukalt läbinud baaskursuse ja sooritanud lõpueksami.",
  "Asutaja",
  "Kursuse juurde naasmiseks skanni koodi"
 ],
 "lv": [
  "Kriptovalūtu akadēmija",
  "Ar šo tiek apliecināts, ka",
  "ir sekmīgi pabeidzis/-gusi pamatkursu un nokārtojis/-usi gala eksāmenu.",
  "Dibinātājs",
  "Skenējiet kodu, lai atgrieztos kursā"
 ],
 "lt": [
  "Kriptovaliutų akademija",
  "Šiuo dokumentu patvirtinama, kad",
  "sėkmingai baigė pagrindų kursą ir išlaikė baigiamąjį egzaminą.",
  "Įkūrėjas",
  "Nuskaitykite kodą, kad grįžtumėte į kursą"
 ],
 "hr": [
  "Kriptoakademija",
  "Ovim se potvrđuje da je",
  "uspješno završio/la temeljni tečaj i položio/la završni ispit.",
  "Osnivač",
  "Skenirajte kôd za povratak na tečaj"
 ],
 "sr": [
  "Криптоакадемија",
  "Овим се потврђује да је",
  "успешно завршио/ла основни курс и положио/ла завршни испит.",
  "Оснивач",
  "Скенирајте код за повратак на курс"
 ],
 "sl": [
  "Kriptoakademija",
  "S tem se potrjuje, da je",
  "uspešno zaključil/-a osnovni tečaj in opravil/-a zaključni izpit.",
  "Ustanovitelj",
  "Skenirajte kodo za vrnitev na tečaj"
 ],
 "mk": [
  "Криптоакадемија",
  "Со ова се потврдува дека",
  "успешно го завршил/а основниот курс и го положил/а завршниот испит.",
  "Основач",
  "Скенирајте го кодот за да се вратите на курсот"
 ],
 "sq": [
  "Akademia e kriptomonedhave",
  "Me këtë vërtetohet se",
  "ka përfunduar me sukses kursin bazë dhe ka kaluar provimin përfundimtar.",
  "Themelues",
  "Skanoni kodin për t’u kthyer te kursi"
 ],
 "az": [
  "Kriptovalyuta Akademiyası",
  "Bununla təsdiq olunur ki,",
  "əsas kursu uğurla tamamlamış və yekun imtahandan keçmişdir.",
  "Təsisçi",
  "Kursa qayıtmaq üçün kodu skan edin"
 ],
 "kk": [
  "Криптовалюта академиясы",
  "Осы құжатпен",
  "негізгі курсты сәтті аяқтап, қорытынды емтиханды тапсырғаны расталады.",
  "Негізін қалаушы",
  "Курсқа оралу үшін кодты сканерлеңіз"
 ],
 "uz": [
  "Kriptovalyuta akademiyasi",
  "Ushbu hujjat bilan",
  "asosiy kursni muvaffaqiyatli tamomlagani va yakuniy imtihondan o‘tgani tasdiqlanadi.",
  "Asoschi",
  "Kursga qaytish uchun kodni skanerlang"
 ],
 "zh": [
  "加密货币学院",
  "兹证明",
  "已成功完成基础课程并通过期末考试。",
  "创始人",
  "扫描二维码返回课程"
 ],
 "ja": [
  "暗号資産アカデミー",
  "以下の受講者が",
  "基礎コースを修了し、最終試験に合格したことを証明します。",
  "創設者",
  "コードを読み取ってコースに戻る"
 ],
 "ko": [
  "암호화폐 아카데미",
  "다음 수강생이",
  "기초 과정을 성공적으로 수료하고 최종 시험에 합격했음을 증명합니다.",
  "설립자",
  "코드를 스캔하여 과정으로 돌아가기"
 ],
 "hi": [
  "क्रिप्टो अकादमी",
  "यह प्रमाणित किया जाता है कि",
  "ने आधारभूत पाठ्यक्रम सफलतापूर्वक पूरा किया और अंतिम परीक्षा उत्तीर्ण की।",
  "संस्थापक",
  "पाठ्यक्रम पर वापस जाने के लिए कोड स्कैन करें"
 ],
 "id": [
  "Akademi Kripto",
  "Dengan ini dinyatakan bahwa",
  "telah berhasil menyelesaikan kursus dasar dan lulus ujian akhir.",
  "Pendiri",
  "Pindai kode untuk kembali ke kursus"
 ]
};
const baseModules={en:['Crypto fundamentals','Financial market fundamentals','Risk management','Capital management','Trading psychology','Fundamental analysis'],uk:['Основи криптовалют','Основи фінансових ринків','Управління ризиками','Управління капіталом','Психологія трейдингу','Фундаментальний аналіз'],ru:['Основы криптовалют','Основы финансовых рынков','Управление рисками','Управление капиталом','Психология трейдинга','Фундаментальный анализ']};
function examWords(lang){return course.localeUI(lang)?.exam||words[lang]||words.en;}
function certificateModules(lang){const p=course.localeUI(lang);return p?[p.cryptoWords[0],p.ui[1],p.extra[1],p.capitalWords[0],p.psychWords[0],p.fundWords[0]].map(x=>x.includes('·')?x.slice(x.indexOf('·')+1).trim():x):baseModules[lang]||baseModules.en;}
let questions=[],answers=Object.create(null),index=0,name='',busy=false,certificate=null,last=null,error=false,account=null,epoch=0,accountEpoch=0,authKnown=false;
const el=(tag,txt)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;return n;};
const btn=(txt,fn)=>{const b=el('button',txt);b.type='button';b.onclick=fn;return b;};
const getLang=()=>{const l=(document.documentElement.lang||'en').toLowerCase().split('-')[0];return course.hasLocale(l)?l:'en';};
function localDone(){const p=root.SunCryptoProgress?.state();return !!(p?.finished&&p.account===account);}
const academyUrl='https://oleksandryurevych.github.io/sunlight-points/?academy=crypto';
const academyQrSvg="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\" shape-rendering=\"crispEdges\" role=\"img\" aria-label=\"QR code to Crypto Academy course\"><rect width=\"45\" height=\"45\" fill=\"#fff\"/><path d=\"M4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM7 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM10 4h1v1h-1zM13 4h1v1h-1zM15 4h1v1h-1zM16 4h1v1h-1zM18 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM24 4h1v1h-1zM28 4h1v1h-1zM32 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM37 4h1v1h-1zM38 4h1v1h-1zM39 4h1v1h-1zM40 4h1v1h-1zM4 5h1v1h-1zM10 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM16 5h1v1h-1zM18 5h1v1h-1zM19 5h1v1h-1zM22 5h1v1h-1zM23 5h1v1h-1zM25 5h1v1h-1zM30 5h1v1h-1zM31 5h1v1h-1zM32 5h1v1h-1zM34 5h1v1h-1zM40 5h1v1h-1zM4 6h1v1h-1zM6 6h1v1h-1zM7 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM13 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM23 6h1v1h-1zM24 6h1v1h-1zM25 6h1v1h-1zM27 6h1v1h-1zM31 6h1v1h-1zM32 6h1v1h-1zM34 6h1v1h-1zM36 6h1v1h-1zM37 6h1v1h-1zM38 6h1v1h-1zM40 6h1v1h-1zM4 7h1v1h-1zM6 7h1v1h-1zM7 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM12 7h1v1h-1zM14 7h1v1h-1zM15 7h1v1h-1zM16 7h1v1h-1zM17 7h1v1h-1zM19 7h1v1h-1zM21 7h1v1h-1zM23 7h1v1h-1zM27 7h1v1h-1zM28 7h1v1h-1zM29 7h1v1h-1zM30 7h1v1h-1zM31 7h1v1h-1zM34 7h1v1h-1zM36 7h1v1h-1zM37 7h1v1h-1zM38 7h1v1h-1zM40 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM19 8h1v1h-1zM20 8h1v1h-1zM22 8h1v1h-1zM23 8h1v1h-1zM24 8h1v1h-1zM27 8h1v1h-1zM29 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM34 8h1v1h-1zM36 8h1v1h-1zM37 8h1v1h-1zM38 8h1v1h-1zM40 8h1v1h-1zM4 9h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM15 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM22 9h1v1h-1zM26 9h1v1h-1zM30 9h1v1h-1zM31 9h1v1h-1zM34 9h1v1h-1zM40 9h1v1h-1zM4 10h1v1h-1zM5 10h1v1h-1zM6 10h1v1h-1zM7 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM16 10h1v1h-1zM18 10h1v1h-1zM20 10h1v1h-1zM22 10h1v1h-1zM24 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM30 10h1v1h-1zM32 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM36 10h1v1h-1zM37 10h1v1h-1zM38 10h1v1h-1zM39 10h1v1h-1zM40 10h1v1h-1zM12 11h1v1h-1zM14 11h1v1h-1zM23 11h1v1h-1zM24 11h1v1h-1zM27 11h1v1h-1zM28 11h1v1h-1zM30 11h1v1h-1zM32 11h1v1h-1zM4 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM8 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM18 12h1v1h-1zM19 12h1v1h-1zM22 12h1v1h-1zM23 12h1v1h-1zM24 12h1v1h-1zM25 12h1v1h-1zM26 12h1v1h-1zM28 12h1v1h-1zM29 12h1v1h-1zM30 12h1v1h-1zM34 12h1v1h-1zM35 12h1v1h-1zM36 12h1v1h-1zM37 12h1v1h-1zM38 12h1v1h-1zM4 13h1v1h-1zM7 13h1v1h-1zM11 13h1v1h-1zM13 13h1v1h-1zM15 13h1v1h-1zM17 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM21 13h1v1h-1zM27 13h1v1h-1zM30 13h1v1h-1zM32 13h1v1h-1zM38 13h1v1h-1zM39 13h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM7 14h1v1h-1zM9 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM14 14h1v1h-1zM15 14h1v1h-1zM16 14h1v1h-1zM17 14h1v1h-1zM18 14h1v1h-1zM21 14h1v1h-1zM24 14h1v1h-1zM26 14h1v1h-1zM28 14h1v1h-1zM29 14h1v1h-1zM31 14h1v1h-1zM33 14h1v1h-1zM35 14h1v1h-1zM36 14h1v1h-1zM39 14h1v1h-1zM40 14h1v1h-1zM4 15h1v1h-1zM7 15h1v1h-1zM9 15h1v1h-1zM11 15h1v1h-1zM12 15h1v1h-1zM13 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM20 15h1v1h-1zM25 15h1v1h-1zM31 15h1v1h-1zM32 15h1v1h-1zM33 15h1v1h-1zM40 15h1v1h-1zM5 16h1v1h-1zM6 16h1v1h-1zM7 16h1v1h-1zM10 16h1v1h-1zM11 16h1v1h-1zM13 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM21 16h1v1h-1zM22 16h1v1h-1zM26 16h1v1h-1zM28 16h1v1h-1zM29 16h1v1h-1zM30 16h1v1h-1zM31 16h1v1h-1zM33 16h1v1h-1zM34 16h1v1h-1zM36 16h1v1h-1zM38 16h1v1h-1zM39 16h1v1h-1zM40 16h1v1h-1zM5 17h1v1h-1zM9 17h1v1h-1zM11 17h1v1h-1zM18 17h1v1h-1zM20 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM27 17h1v1h-1zM29 17h1v1h-1zM30 17h1v1h-1zM32 17h1v1h-1zM35 17h1v1h-1zM4 18h1v1h-1zM5 18h1v1h-1zM6 18h1v1h-1zM7 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM18 18h1v1h-1zM19 18h1v1h-1zM20 18h1v1h-1zM21 18h1v1h-1zM25 18h1v1h-1zM31 18h1v1h-1zM32 18h1v1h-1zM33 18h1v1h-1zM35 18h1v1h-1zM36 18h1v1h-1zM37 18h1v1h-1zM40 18h1v1h-1zM7 19h1v1h-1zM13 19h1v1h-1zM15 19h1v1h-1zM17 19h1v1h-1zM19 19h1v1h-1zM21 19h1v1h-1zM22 19h1v1h-1zM23 19h1v1h-1zM25 19h1v1h-1zM26 19h1v1h-1zM28 19h1v1h-1zM30 19h1v1h-1zM31 19h1v1h-1zM33 19h1v1h-1zM35 19h1v1h-1zM36 19h1v1h-1zM40 19h1v1h-1zM6 20h1v1h-1zM7 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM14 20h1v1h-1zM15 20h1v1h-1zM18 20h1v1h-1zM20 20h1v1h-1zM25 20h1v1h-1zM27 20h1v1h-1zM29 20h1v1h-1zM31 20h1v1h-1zM34 20h1v1h-1zM35 20h1v1h-1zM36 20h1v1h-1zM38 20h1v1h-1zM39 20h1v1h-1zM40 20h1v1h-1zM4 21h1v1h-1zM5 21h1v1h-1zM6 21h1v1h-1zM8 21h1v1h-1zM13 21h1v1h-1zM16 21h1v1h-1zM19 21h1v1h-1zM21 21h1v1h-1zM22 21h1v1h-1zM24 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM27 21h1v1h-1zM29 21h1v1h-1zM30 21h1v1h-1zM32 21h1v1h-1zM33 21h1v1h-1zM35 21h1v1h-1zM37 21h1v1h-1zM39 21h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM10 22h1v1h-1zM12 22h1v1h-1zM13 22h1v1h-1zM14 22h1v1h-1zM15 22h1v1h-1zM16 22h1v1h-1zM17 22h1v1h-1zM19 22h1v1h-1zM20 22h1v1h-1zM21 22h1v1h-1zM23 22h1v1h-1zM26 22h1v1h-1zM28 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM33 22h1v1h-1zM37 22h1v1h-1zM39 22h1v1h-1zM40 22h1v1h-1zM6 23h1v1h-1zM7 23h1v1h-1zM8 23h1v1h-1zM9 23h1v1h-1zM11 23h1v1h-1zM12 23h1v1h-1zM13 23h1v1h-1zM15 23h1v1h-1zM16 23h1v1h-1zM17 23h1v1h-1zM19 23h1v1h-1zM23 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM26 23h1v1h-1zM28 23h1v1h-1zM30 23h1v1h-1zM31 23h1v1h-1zM34 23h1v1h-1zM35 23h1v1h-1zM40 23h1v1h-1zM7 24h1v1h-1zM9 24h1v1h-1zM10 24h1v1h-1zM13 24h1v1h-1zM14 24h1v1h-1zM18 24h1v1h-1zM19 24h1v1h-1zM21 24h1v1h-1zM23 24h1v1h-1zM26 24h1v1h-1zM29 24h1v1h-1zM30 24h1v1h-1zM31 24h1v1h-1zM33 24h1v1h-1zM34 24h1v1h-1zM36 24h1v1h-1zM37 24h1v1h-1zM38 24h1v1h-1zM4 25h1v1h-1zM7 25h1v1h-1zM8 25h1v1h-1zM14 25h1v1h-1zM18 25h1v1h-1zM20 25h1v1h-1zM23 25h1v1h-1zM24 25h1v1h-1zM27 25h1v1h-1zM29 25h1v1h-1zM30 25h1v1h-1zM32 25h1v1h-1zM37 25h1v1h-1zM39 25h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM9 26h1v1h-1zM10 26h1v1h-1zM12 26h1v1h-1zM13 26h1v1h-1zM14 26h1v1h-1zM16 26h1v1h-1zM19 26h1v1h-1zM22 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h1v1h-1zM31 26h1v1h-1zM32 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM36 26h1v1h-1zM37 26h1v1h-1zM39 26h1v1h-1zM40 26h1v1h-1zM8 27h1v1h-1zM11 27h1v1h-1zM12 27h1v1h-1zM15 27h1v1h-1zM16 27h1v1h-1zM18 27h1v1h-1zM19 27h1v1h-1zM20 27h1v1h-1zM24 27h1v1h-1zM27 27h1v1h-1zM30 27h1v1h-1zM33 27h1v1h-1zM35 27h1v1h-1zM36 27h1v1h-1zM40 27h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM9 28h1v1h-1zM10 28h1v1h-1zM15 28h1v1h-1zM22 28h1v1h-1zM24 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM29 28h1v1h-1zM30 28h1v1h-1zM31 28h1v1h-1zM33 28h1v1h-1zM34 28h1v1h-1zM35 28h1v1h-1zM36 28h1v1h-1zM38 28h1v1h-1zM4 29h1v1h-1zM6 29h1v1h-1zM7 29h1v1h-1zM8 29h1v1h-1zM12 29h1v1h-1zM14 29h1v1h-1zM18 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM27 29h1v1h-1zM32 29h1v1h-1zM35 29h1v1h-1zM38 29h1v1h-1zM4 30h1v1h-1zM7 30h1v1h-1zM8 30h1v1h-1zM9 30h1v1h-1zM10 30h1v1h-1zM15 30h1v1h-1zM16 30h1v1h-1zM17 30h1v1h-1zM21 30h1v1h-1zM22 30h1v1h-1zM24 30h1v1h-1zM25 30h1v1h-1zM30 30h1v1h-1zM31 30h1v1h-1zM32 30h1v1h-1zM33 30h1v1h-1zM34 30h1v1h-1zM36 30h1v1h-1zM38 30h1v1h-1zM39 30h1v1h-1zM40 30h1v1h-1zM4 31h1v1h-1zM6 31h1v1h-1zM7 31h1v1h-1zM8 31h1v1h-1zM12 31h1v1h-1zM13 31h1v1h-1zM14 31h1v1h-1zM15 31h1v1h-1zM16 31h1v1h-1zM20 31h1v1h-1zM25 31h1v1h-1zM26 31h1v1h-1zM28 31h1v1h-1zM30 31h1v1h-1zM33 31h1v1h-1zM34 31h1v1h-1zM35 31h1v1h-1zM36 31h1v1h-1zM39 31h1v1h-1zM4 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM11 32h1v1h-1zM12 32h1v1h-1zM14 32h1v1h-1zM18 32h1v1h-1zM21 32h1v1h-1zM24 32h1v1h-1zM26 32h1v1h-1zM27 32h1v1h-1zM29 32h1v1h-1zM30 32h1v1h-1zM31 32h1v1h-1zM32 32h1v1h-1zM33 32h1v1h-1zM34 32h1v1h-1zM35 32h1v1h-1zM36 32h1v1h-1zM37 32h1v1h-1zM38 32h1v1h-1zM40 32h1v1h-1zM12 33h1v1h-1zM13 33h1v1h-1zM14 33h1v1h-1zM15 33h1v1h-1zM18 33h1v1h-1zM20 33h1v1h-1zM21 33h1v1h-1zM23 33h1v1h-1zM24 33h1v1h-1zM25 33h1v1h-1zM26 33h1v1h-1zM27 33h1v1h-1zM30 33h1v1h-1zM32 33h1v1h-1zM36 33h1v1h-1zM37 33h1v1h-1zM4 34h1v1h-1zM5 34h1v1h-1zM6 34h1v1h-1zM7 34h1v1h-1zM8 34h1v1h-1zM9 34h1v1h-1zM10 34h1v1h-1zM13 34h1v1h-1zM14 34h1v1h-1zM15 34h1v1h-1zM18 34h1v1h-1zM19 34h1v1h-1zM21 34h1v1h-1zM25 34h1v1h-1zM29 34h1v1h-1zM32 34h1v1h-1zM34 34h1v1h-1zM36 34h1v1h-1zM38 34h1v1h-1zM39 34h1v1h-1zM40 34h1v1h-1zM4 35h1v1h-1zM10 35h1v1h-1zM12 35h1v1h-1zM13 35h1v1h-1zM15 35h1v1h-1zM17 35h1v1h-1zM18 35h1v1h-1zM20 35h1v1h-1zM21 35h1v1h-1zM22 35h1v1h-1zM25 35h1v1h-1zM26 35h1v1h-1zM30 35h1v1h-1zM32 35h1v1h-1zM36 35h1v1h-1zM37 35h1v1h-1zM39 35h1v1h-1zM4 36h1v1h-1zM6 36h1v1h-1zM7 36h1v1h-1zM8 36h1v1h-1zM10 36h1v1h-1zM12 36h1v1h-1zM14 36h1v1h-1zM15 36h1v1h-1zM17 36h1v1h-1zM20 36h1v1h-1zM23 36h1v1h-1zM25 36h1v1h-1zM29 36h1v1h-1zM30 36h1v1h-1zM31 36h1v1h-1zM32 36h1v1h-1zM33 36h1v1h-1zM34 36h1v1h-1zM35 36h1v1h-1zM36 36h1v1h-1zM38 36h1v1h-1zM39 36h1v1h-1zM40 36h1v1h-1zM4 37h1v1h-1zM6 37h1v1h-1zM7 37h1v1h-1zM8 37h1v1h-1zM10 37h1v1h-1zM12 37h1v1h-1zM13 37h1v1h-1zM15 37h1v1h-1zM16 37h1v1h-1zM17 37h1v1h-1zM18 37h1v1h-1zM19 37h1v1h-1zM22 37h1v1h-1zM24 37h1v1h-1zM25 37h1v1h-1zM26 37h1v1h-1zM27 37h1v1h-1zM30 37h1v1h-1zM32 37h1v1h-1zM33 37h1v1h-1zM34 37h1v1h-1zM36 37h1v1h-1zM37 37h1v1h-1zM38 37h1v1h-1zM40 37h1v1h-1zM4 38h1v1h-1zM6 38h1v1h-1zM7 38h1v1h-1zM8 38h1v1h-1zM10 38h1v1h-1zM12 38h1v1h-1zM13 38h1v1h-1zM15 38h1v1h-1zM16 38h1v1h-1zM17 38h1v1h-1zM19 38h1v1h-1zM20 38h1v1h-1zM23 38h1v1h-1zM25 38h1v1h-1zM26 38h1v1h-1zM28 38h1v1h-1zM29 38h1v1h-1zM31 38h1v1h-1zM32 38h1v1h-1zM39 38h1v1h-1zM40 38h1v1h-1zM4 39h1v1h-1zM10 39h1v1h-1zM19 39h1v1h-1zM23 39h1v1h-1zM24 39h1v1h-1zM25 39h1v1h-1zM27 39h1v1h-1zM28 39h1v1h-1zM31 39h1v1h-1zM32 39h1v1h-1zM34 39h1v1h-1zM36 39h1v1h-1zM40 39h1v1h-1zM4 40h1v1h-1zM5 40h1v1h-1zM6 40h1v1h-1zM7 40h1v1h-1zM8 40h1v1h-1zM9 40h1v1h-1zM10 40h1v1h-1zM12 40h1v1h-1zM14 40h1v1h-1zM16 40h1v1h-1zM17 40h1v1h-1zM18 40h1v1h-1zM19 40h1v1h-1zM21 40h1v1h-1zM23 40h1v1h-1zM26 40h1v1h-1zM28 40h1v1h-1zM29 40h1v1h-1zM30 40h1v1h-1zM33 40h1v1h-1zM34 40h1v1h-1zM36 40h1v1h-1zM37 40h1v1h-1zM38 40h1v1h-1zM39 40h1v1h-1zM40 40h1v1h-1z\" fill=\"#000\"/></svg>";
const certificateCss=".sl-crypto-certificate{position:relative;isolation:isolate;box-sizing:border-box;width:100%;max-width:1120px;margin:0 auto;padding:clamp(9px,3vw,30px);background:radial-gradient(ellipse at 50% 0%,#fffdf0 0%,#f9f2dd 57%,#eee1bf 100%);color:#203b35;border:2px solid #b88a35;box-shadow:inset 0 0 0 4px #f8efd3,inset 0 0 0 6px #b88a35,0 5px 20px #0002;font-family:Georgia,'Times New Roman',serif;text-align:center;overflow:hidden;direction:ltr}\n.sl-crypto-certificate[dir=rtl] .slcc-frame{direction:rtl}.sl-crypto-certificate[dir=rtl] .slcc-footer{text-align:right}\n.sl-crypto-certificate *{box-sizing:border-box}\n.sl-crypto-certificate .slcc-frame{border:1px solid #aa7d34;padding:clamp(9px,2.6vw,30px);position:relative;display:flex;flex-direction:column;align-items:center;gap:clamp(4px,1vw,12px)}\n.sl-crypto-certificate .slcc-frame:before,.sl-crypto-certificate .slcc-frame:after{content:\"\";position:absolute;width:28px;height:28px;border:2px solid #b88a35;pointer-events:none}.sl-crypto-certificate .slcc-frame:before{top:4px;left:4px;border-right:0;border-bottom:0}.sl-crypto-certificate .slcc-frame:after{bottom:4px;right:4px;border-left:0;border-top:0}\n.sl-crypto-certificate .slcc-sun{display:block;width:clamp(38px,8vw,78px);height:auto;color:#b7862f;filter:drop-shadow(0 2px 1px #bd91353b)}\n.sl-crypto-certificate .slcc-brand{font-size:clamp(11px,2vw,21px);letter-spacing:.13em;color:#785518;text-transform:uppercase;font-weight:bold}\n.sl-crypto-certificate .slcc-academy{font-size:clamp(20px,4vw,43px);font-weight:bold;letter-spacing:.04em;line-height:1.06;color:#203b35}\n.sl-crypto-certificate .slcc-title{font-size:clamp(12px,2.4vw,25px);letter-spacing:.09em;color:#785518;text-transform:uppercase;border-top:1px solid #bb9854;border-bottom:1px solid #bb9854;padding:5px 12px}\n.sl-crypto-certificate p{margin:0!important;line-height:1.35!important;overflow-wrap:anywhere}\n.sl-crypto-certificate .slcc-name{font-size:clamp(19px,4.5vw,46px);font-weight:bold;line-height:1.1!important;color:#203b35;border-bottom:1px solid #c6a970;padding:3px 12px 6px;max-width:100%}\n.sl-crypto-certificate .slcc-body{font-size:clamp(10px,1.7vw,17px);max-width:780px}\n.sl-crypto-certificate .slcc-score{font:700 clamp(11px,1.7vw,17px) system-ui,sans-serif;letter-spacing:.04em;color:#285541;border:1px solid #af965e;padding:4px 14px;border-radius:99px;background:#fff9e8}\n.sl-crypto-certificate .slcc-footer{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(65px,.7fr);align-items:end;gap:clamp(4px,1.5vw,20px);border-top:1px solid #c6a970;padding-top:clamp(6px,1.6vw,17px);margin-top:5px;width:100%;text-align:left}\n.sl-crypto-certificate .slcc-meta,.sl-crypto-certificate .slcc-founder,.sl-crypto-certificate .slcc-qr{font:clamp(8px,1.25vw,13px)/1.35 system-ui,sans-serif;color:#203b35;overflow-wrap:anywhere}\n.sl-crypto-certificate .slcc-founder{text-align:center}.sl-crypto-certificate .slcc-founder strong{display:block;font:italic bold clamp(11px,2vw,20px) Georgia,serif;color:#785518;border-bottom:1px solid #b99a60;padding-bottom:4px;margin-bottom:3px}\n.sl-crypto-certificate .slcc-qr{text-align:center;text-decoration:none;color:#203b35}.sl-crypto-certificate .slcc-qr img{display:block;width:clamp(46px,12vw,108px);max-width:100%;height:auto;aspect-ratio:1;margin:0 auto 3px;background:white;image-rendering:pixelated}\n.sl-crypto-certificate .slcc-fine{font:clamp(8px,1vw,11px)/1.3 system-ui,sans-serif;color:#5d563f}\n@media(max-width:450px){.sl-crypto-certificate .slcc-footer{grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center}.sl-crypto-certificate .slcc-qr{grid-column:1/-1;justify-self:center}.sl-crypto-certificate .slcc-frame:before,.sl-crypto-certificate .slcc-frame:after{width:14px;height:14px}}\n";
function certificateView(d,c,lang=getLang()){
 const w=examWords(lang),copy=certificateWords[lang]||certificateWords.en;
 const node=(tag,txt,cls)=>{const n=d.createElement(tag);if(txt!==undefined&&txt!==null)n.textContent=txt;if(cls)n.className=cls;return n;};
 const paper=node('article',null,'sl-crypto-certificate'),frame=node('div',null,'slcc-frame');paper.setAttribute('aria-label',w[12]);paper.lang=lang;paper.dir=lang==='ar'?'rtl':'ltr';paper.append(frame);
 const ns='http://www.w3.org/2000/svg',sun=d.createElementNS(ns,'svg');sun.setAttribute('viewBox','0 0 100 100');sun.setAttribute('class','slcc-sun');sun.setAttribute('aria-hidden','true');const ring=d.createElementNS(ns,'circle');ring.setAttribute('cx','50');ring.setAttribute('cy','50');ring.setAttribute('r','22');ring.setAttribute('fill','none');ring.setAttribute('stroke','currentColor');ring.setAttribute('stroke-width','3');sun.append(ring);
 const core=d.createElementNS(ns,'circle');core.setAttribute('cx','50');core.setAttribute('cy','50');core.setAttribute('r','17');core.setAttribute('fill','currentColor');sun.append(core);for(let i=0;i<16;i++){const line=d.createElementNS(ns,'line'),a=i*Math.PI/8;for(const [k,v] of [['x1',50+29*Math.cos(a)],['y1',50+29*Math.sin(a)],['x2',50+(i%2===0?45:37)*Math.cos(a)],['y2',50+(i%2===0?45:37)*Math.sin(a)]])line.setAttribute(k,String(v));line.setAttribute('stroke','currentColor');line.setAttribute('stroke-width',i%2===0?'3':'2');line.setAttribute('stroke-linecap','round');sun.append(line);}
 frame.append(sun,node('div','Light of the Sun','slcc-brand'),node('div',copy[0],'slcc-academy'),node('div',w[12],'slcc-title'),node('p',copy[1],'slcc-body'),node('p',c.student_name,'slcc-name'),node('p',copy[2],'slcc-body'),node('p',certificateModules(lang).join(' · '),'slcc-body'),node('div',w[18]+' · '+c.certificate_correct+' / '+c.total,'slcc-score'));
 const footer=node('div',null,'slcc-footer'),meta=node('div',null,'slcc-meta');const date=new Date(c.issued_at);const dateText=Number.isNaN(date.getTime())?'—':date.toISOString().slice(0,10);meta.append(node('p',w[21]+': '+dateText),node('p',w[20]+': '+c.certificate_id));
 const founder=node('div',null,'slcc-founder');founder.append(node('strong','Oleksandr Yurevych'),node('p',copy[3]+' · Light of the Sun'));
 const link=node('a',null,'slcc-qr');link.href=academyUrl;link.target='_blank';link.rel='noopener noreferrer';const img=node('img');img.alt=copy[4];img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(academyQrSvg);link.append(img,node('span',copy[4]));footer.append(meta,founder,link);frame.append(footer,node('p',w[22],'slcc-fine'));paper.querySelector('.slcc-name')?.setAttribute('dir','auto');return paper;
}
function printCert(c){
 const lang=getLang(),w=examWords(lang);const win=window.open('','_blank');if(!win){window.alert(w[16]);return;}
 const d=win.document;d.title=brand+' · '+w[12];d.documentElement.lang=lang;
 const style=d.createElement('style');style.textContent=certificateCss+'@page{size:A4 landscape;margin:8mm}body{margin:0;padding:10px;background:#eee;font-family:system-ui}button{display:block;margin:12px auto;padding:10px 20px} @media print{body{margin:0;padding:0;background:white}button{display:none!important}.sl-crypto-certificate{width:100%;max-width:none;box-shadow:inset 0 0 0 4px #f8efd3,inset 0 0 0 6px #b88a35;break-inside:avoid;print-color-adjust:exact;-webkit-print-color-adjust:exact;padding:7mm}.sl-crypto-certificate .slcc-frame{min-height:165mm;padding:7mm;justify-content:center;gap:2mm}.sl-crypto-certificate .slcc-sun{width:18mm}.sl-crypto-certificate .slcc-footer{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(65px,.7fr)}.sl-crypto-certificate .slcc-qr{grid-column:auto;justify-self:auto}.sl-crypto-certificate .slcc-qr img{width:26mm}}';
 d.head.append(style);const paper=certificateView(d,c,lang);d.body.append(paper);const p=d.createElement('button');p.type='button';p.textContent=w[13];p.onclick=()=>win.print();d.body.append(p);win.focus();
}
const certificateStyle=document.createElement('style');certificateStyle.id='sl-crypto-certificate-style';certificateStyle.textContent=certificateCss;document.head.append(certificateStyle);
function reset(){questions=[];answers=Object.create(null);index=0;name='';last=null;error=false;}
function start(){questions=createExam(course.lessons('en','all'));answers=Object.create(null);index=0;last=null;error=false;render();}
async function refreshAuth(){const e=++epoch;try{const {data,error:err}=await client.auth.getSession();if(e!==epoch)return;if(err)throw err;const uid=data.session?.user?.id||null;if(uid!==account){accountEpoch++;account=uid;certificate=null;busy=false;reset();}authKnown=true;if(uid){const r=await client.rpc('sun_crypto_certificate_v2');if(e!==epoch)return;if(r.error)throw r.error;if(r.data?.certificate_id)certificate=r.data;else if(!busy&&!certificate)certificate=null;}render();}catch{if(e===epoch){authKnown=true;error=true;render();}}}
async function submit(){if(busy||!account||!localDone()||!complete(questions,answers)||name.trim().length<2||name.trim().length>100)return;const e=accountEpoch;busy=true;error=false;render();try{const r=await client.rpc('sun_crypto_exam_submit_v2',{p_name:name.trim(),p_answers:answers});if(e!==accountEpoch)return;if(r.error)throw r.error;last=r.data;questions=[];if(last?.passed&&last.certificate_id)certificate=last;}catch{if(e===accountEpoch)error=true;}finally{if(e===accountEpoch){busy=false;render();}}}
function render(){
 const lang=getLang(),w=examWords(lang),box=el('section');host.dir=lang==='ar'?'rtl':'ltr';box.className='sm-course-card sm-exam-card';box.append(el('h3',w[0]),el('small',w[17]));
 if(!authKnown){box.append(el('p',w[15]));host.replaceChildren(box);return;}
 if(error){const p=el('p',w[16]);p.setAttribute('role','alert');box.append(p);}
 if(certificate){box.append(el('h4',w[11]),el('p',w[18]+': '+certificate.certificate_correct+'/'+certificate.total),certificateView(document,certificate,lang),btn(w[13],()=>printCert(certificate)),el('small',w[22]));host.replaceChildren(box);return;}
 if(!account){box.append(el('p',w[9]));host.replaceChildren(box);return;}
 if(!localDone()){box.append(el('p',w[1]));host.replaceChildren(box);return;}
 if(last){box.append(el('strong',last.passed?w[11]:w[10]),el('p',w[18]+': '+last.correct+'/'+last.total),btn(w[14],start));host.replaceChildren(box);return;}
 if(!questions.length){box.append(btn(w[2],start));host.replaceChildren(box);return;}
 const q=questions[index],lesson=course.lessons(lang,'all').find(l=>l.id===q.id);box.append(el('p',w[3]+' '+(index+1)+' / '+questions.length+' · '+w[24]+': '+Object.keys(answers).length),el('strong',lesson.question));
 const choices=el('div');choices.className='sm-course-choices';for(const i of q.options){const b=btn(lesson.options[i],()=>{answers[q.id]=i;render();});b.setAttribute('aria-pressed',String(answers[q.id]===i));b.disabled=busy;choices.append(b);}box.append(choices);
 const nav=el('div');nav.className='sm-course-nav';const prev=btn(w[4],()=>{index--;render();}),next=btn(w[5],()=>{index++;render();});prev.disabled=busy||index===0;next.disabled=busy||index===questions.length-1||!Object.prototype.hasOwnProperty.call(answers,q.id);nav.append(prev,next);box.append(nav);
 if(complete(questions,answers)){const label=el('label',w[6]),field=el('input');field.type='text';field.maxLength=100;field.placeholder=w[7];field.value=name;const send=btn(busy?w[15]:w[8],submit);send.disabled=busy||name.trim().length<2;field.disabled=busy;field.oninput=()=>{name=field.value;send.disabled=busy||name.trim().length<2;};label.append(field);box.append(label,el('small',w[23]),send);}
 const close=btn(w[25],()=>{reset();render();});close.disabled=busy;box.append(close);host.replaceChildren(box);
}
document.addEventListener('sun-crypto-course-progress',render);document.addEventListener('sun-crypto-locale-ready',render);window.addEventListener('storage',e=>{if(e.key===key)render();});new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});client.auth.onAuthStateChange(()=>setTimeout(refreshAuth,0));refreshAuth();render();
})(typeof window!=='undefined'?window:globalThis);
