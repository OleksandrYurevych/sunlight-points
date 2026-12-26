/* SunPoint real cryptocurrency reference market. Data provided by CoinLore.
   This module never submits orders and is separate from SP/MV demo balances. */
(function(){
'use strict';
const W={"en":["Cryptocurrencies","Search name, symbol or contract","Search","Clear","Refresh","Updated","Loading…","Data unavailable","Saved data may be outdated","No coins found","Coin","Price","Market cap","24h volume","Circulating supply","Previous","Next","About the coin","Daily candles (USD)","Exchange markets","Official website","Launch date","All-time high","Sector","More information","Reference prices only. Trading takes place on external exchanges, not in SunPoint.","No historical data","Open exchange"],"uk":["Криптовалюти","Пошук назви, символу або контракту","Пошук","Очистити","Оновити","Оновлено","Завантаження…","Дані недоступні","Збережені дані можуть бути застарілими","Монет не знайдено","Монета","Ціна","Капіталізація","Обсяг за 24 год","В обігу","Назад","Далі","Про монету","Денні свічки (USD)","Ринки бірж","Офіційний сайт","Дата запуску","Історичний максимум","Сектор","Докладніше","Довідкові ціни. Торгівля відбувається на зовнішніх біржах, а не в SunPoint.","Історичних даних немає","Відкрити біржу"],"ru":["Криптовалюты","Поиск названия, символа или контракта","Поиск","Очистить","Обновить","Обновлено","Загрузка…","Данные недоступны","Сохранённые данные могут быть устаревшими","Монеты не найдены","Монета","Цена","Капитализация","Объём за 24 ч","В обращении","Назад","Далее","О монете","Дневные свечи (USD)","Рынки бирж","Официальный сайт","Дата запуска","Исторический максимум","Сектор","Подробнее","Справочные цены. Торговля происходит на внешних биржах, а не в SunPoint.","Нет исторических данных","Открыть биржу"],"pl":["Kryptowaluty","Szukaj nazwy, symbolu lub kontraktu","Szukaj","Wyczyść","Odśwież","Zaktualizowano","Ładowanie…","Dane niedostępne","Zapisane dane mogą być nieaktualne","Nie znaleziono monet","Moneta","Cena","Kapitalizacja","Wolumen 24 h","W obiegu","Wstecz","Dalej","O monecie","Świece dzienne (USD)","Rynki giełd","Oficjalna strona","Data startu","Historyczne maksimum","Sektor","Więcej informacji","Ceny orientacyjne. Handel odbywa się na zewnętrznych giełdach, nie w SunPoint.","Brak danych historycznych","Otwórz giełdę"],"ar":["العملات الرقمية","ابحث بالاسم أو الرمز أو العقد","بحث","مسح","تحديث","آخر تحديث","جارٍ التحميل…","البيانات غير متاحة","البيانات المحفوظة قد تكون قديمة","لم يتم العثور على عملات","العملة","السعر","القيمة السوقية","حجم 24 ساعة","المعروض المتداول","السابق","التالي","عن العملة","شموع يومية (USD)","أسواق المنصات","الموقع الرسمي","تاريخ الإطلاق","أعلى سعر تاريخي","القطاع","مزيد من المعلومات","أسعار استرشادية. التداول على منصات خارجية وليس في SunPoint.","لا توجد بيانات تاريخية","افتح المنصة"],"de":["Kryptowährungen","Name, Symbol oder Vertrag suchen","Suchen","Löschen","Aktualisieren","Aktualisiert","Lädt…","Daten nicht verfügbar","Gespeicherte Daten können veraltet sein","Keine Coins gefunden","Coin","Preis","Marktkapitalisierung","24h-Volumen","Im Umlauf","Zurück","Weiter","Über den Coin","Tageskerzen (USD)","Börsenmärkte","Offizielle Website","Startdatum","Allzeithoch","Sektor","Mehr Informationen","Richtpreise. Handel erfolgt auf externen Börsen, nicht in SunPoint.","Keine historischen Daten","Börse öffnen"],"ka":["კრიპტოვალუტები","სახელის, სიმბოლოს ან კონტრაქტის ძებნა","ძებნა","გასუფთავება","განახლება","განახლდა","იტვირთება…","მონაცემები მიუწვდომელია","შენახული მონაცემები შეიძლება მოძველებული იყოს","მონეტები ვერ მოიძებნა","მონეტა","ფასი","კაპიტალიზაცია","24 სთ მოცულობა","მიმოქცევაში","უკან","შემდეგ","მონეტის შესახებ","დღიური სანთლები (USD)","ბირჟების ბაზრები","ოფიციალური საიტი","გაშვების თარიღი","ისტორიული მაქსიმუმი","სექტორი","მეტი ინფორმაცია","საცნობარო ფასები. ვაჭრობა გარე ბირჟებზე ხდება, არა SunPoint-ში.","ისტორიული მონაცემები არ არის","ბირჟის გახსნა"],"hy":["Կրիպտոարժույթներ","Որոնել անունը, նշանը կամ պայմանագիրը","Որոնել","Մաքրել","Թարմացնել","Թարմացվել է","Բեռնվում է…","Տվյալներն անհասանելի են","Պահված տվյալները կարող են հնացած լինել","Մետաղադրամներ չեն գտնվել","Արժույթ","Գին","Շուկայական կապիտալացում","24 ժ ծավալ","Շրջանառության մեջ","Նախորդ","Հաջորդ","Արժույթի մասին","Օրական մոմեր (USD)","Բորսաների շուկաներ","Պաշտոնական կայք","Մեկնարկի ամսաթիվ","Պատմական առավելագույն","Ոլորտ","Լրացուցիչ տեղեկություն","Տեղեկատվական գներ։ Առևտուրը արտաքին բորսաներում է, ոչ SunPoint-ում։","Պատմական տվյալներ չկան","Բացել բորսան"],"ro":["Criptomonede","Caută nume, simbol sau contract","Caută","Șterge","Actualizează","Actualizat","Se încarcă…","Date indisponibile","Datele salvate pot fi învechite","Nu s-au găsit monede","Monedă","Preț","Capitalizare","Volum 24 h","În circulație","Înapoi","Înainte","Despre monedă","Lumânări zilnice (USD)","Piețe ale burselor","Site oficial","Data lansării","Maxim istoric","Sector","Mai multe informații","Prețuri orientative. Tranzacțiile au loc pe burse externe, nu în SunPoint.","Fără date istorice","Deschide bursa"],"fr":["Cryptomonnaies","Rechercher nom, symbole ou contrat","Rechercher","Effacer","Actualiser","Mis à jour","Chargement…","Données indisponibles","Données enregistrées potentiellement anciennes","Aucune monnaie trouvée","Monnaie","Prix","Capitalisation","Volume 24 h","En circulation","Précédent","Suivant","À propos de la monnaie","Bougies journalières (USD)","Marchés des plateformes","Site officiel","Date de lancement","Record historique","Secteur","Plus d’informations","Prix indicatifs. Les échanges se font sur des plateformes externes, pas dans SunPoint.","Aucune donnée historique","Ouvrir la plateforme"],"es":["Criptomonedas","Buscar nombre, símbolo o contrato","Buscar","Borrar","Actualizar","Actualizado","Cargando…","Datos no disponibles","Los datos guardados pueden estar desactualizados","No se encontraron monedas","Moneda","Precio","Capitalización","Volumen 24 h","En circulación","Anterior","Siguiente","Sobre la moneda","Velas diarias (USD)","Mercados de exchanges","Sitio oficial","Fecha de lanzamiento","Máximo histórico","Sector","Más información","Precios de referencia. Se negocia en plataformas externas, no en SunPoint.","Sin datos históricos","Abrir plataforma"],"it":["Criptovalute","Cerca nome, simbolo o contratto","Cerca","Cancella","Aggiorna","Aggiornato","Caricamento…","Dati non disponibili","I dati salvati potrebbero essere obsoleti","Nessuna moneta trovata","Moneta","Prezzo","Capitalizzazione","Volume 24 h","In circolazione","Indietro","Avanti","Informazioni sulla moneta","Candele giornaliere (USD)","Mercati degli exchange","Sito ufficiale","Data di lancio","Massimo storico","Settore","Ulteriori informazioni","Prezzi indicativi. Le operazioni avvengono su exchange esterni, non in SunPoint.","Nessun dato storico","Apri exchange"],"pt":["Criptomoedas","Pesquisar nome, símbolo ou contrato","Pesquisar","Limpar","Atualizar","Atualizado","A carregar…","Dados indisponíveis","Os dados guardados podem estar desatualizados","Nenhuma moeda encontrada","Moeda","Preço","Capitalização","Volume 24 h","Em circulação","Anterior","Seguinte","Sobre a moeda","Velas diárias (USD)","Mercados das bolsas","Site oficial","Data de lançamento","Máximo histórico","Setor","Mais informações","Preços indicativos. A negociação ocorre em bolsas externas, não no SunPoint.","Sem dados históricos","Abrir bolsa"],"tr":["Kripto paralar","Ad, sembol veya sözleşme ara","Ara","Temizle","Yenile","Güncellendi","Yükleniyor…","Veriler kullanılamıyor","Kaydedilen veriler eski olabilir","Coin bulunamadı","Coin","Fiyat","Piyasa değeri","24 sa hacim","Dolaşımdaki arz","Önceki","Sonraki","Coin hakkında","Günlük mumlar (USD)","Borsa piyasaları","Resmî site","Başlangıç tarihi","Tüm zamanların zirvesi","Sektör","Daha fazla bilgi","Referans fiyatlar. İşlemler SunPoint'te değil, harici borsalarda yapılır.","Geçmiş veri yok","Borsayı aç"],"el":["Κρυπτονομίσματα","Αναζήτηση ονόματος, συμβόλου ή συμβολαίου","Αναζήτηση","Εκκαθάριση","Ανανέωση","Ενημερώθηκε","Φόρτωση…","Μη διαθέσιμα δεδομένα","Τα αποθηκευμένα δεδομένα μπορεί να είναι παλιά","Δεν βρέθηκαν νομίσματα","Νόμισμα","Τιμή","Κεφαλαιοποίηση","Όγκος 24 ωρών","Σε κυκλοφορία","Προηγούμενο","Επόμενο","Σχετικά με το νόμισμα","Ημερήσια κεριά (USD)","Αγορές ανταλλακτηρίων","Επίσημος ιστότοπος","Ημερομηνία έναρξης","Ιστορικό υψηλό","Τομέας","Περισσότερες πληροφορίες","Ενδεικτικές τιμές. Οι συναλλαγές γίνονται σε εξωτερικά ανταλλακτήρια και όχι στο SunPoint.","Χωρίς ιστορικά δεδομένα","Άνοιγμα ανταλλακτηρίου"],"bg":["Криптовалути","Търси име, символ или договор","Търси","Изчисти","Обнови","Обновено","Зареждане…","Данните не са налични","Запазените данни може да са остарели","Няма намерени монети","Монета","Цена","Капитализация","Обем 24 ч","В обращение","Назад","Напред","За монетата","Дневни свещи (USD)","Пазари на борси","Официален сайт","Дата на стартиране","Исторически максимум","Сектор","Повече информация","Ориентировъчни цени. Търговията е на външни борси, не в SunPoint.","Няма исторически данни","Отвори борсата"],"cs":["Kryptoměny","Hledat název, symbol nebo kontrakt","Hledat","Vymazat","Obnovit","Aktualizováno","Načítání…","Data nejsou dostupná","Uložená data mohou být zastaralá","Žádné mince nenalezeny","Mince","Cena","Tržní kapitalizace","Objem 24 h","V oběhu","Zpět","Další","O minci","Denní svíčky (USD)","Burzovní trhy","Oficiální web","Datum spuštění","Historické maximum","Sektor","Více informací","Referenční ceny. Obchodování probíhá na externích burzách, nikoli v SunPoint.","Bez historických dat","Otevřít burzu"],"sk":["Kryptomeny","Hľadať názov, symbol alebo kontrakt","Hľadať","Vymazať","Obnoviť","Aktualizované","Načítava sa…","Údaje nedostupné","Uložené údaje môžu byť zastarané","Nenašli sa mince","Minca","Cena","Trhová kapitalizácia","Objem 24 h","V obehu","Späť","Ďalej","O minci","Denné sviečky (USD)","Burzové trhy","Oficiálny web","Dátum spustenia","Historické maximum","Sektor","Viac informácií","Referenčné ceny. Obchodovanie prebieha na externých burzách, nie v SunPoint.","Bez historických údajov","Otvoriť burzu"],"hu":["Kriptovaluták","Név, szimbólum vagy szerződés keresése","Keresés","Törlés","Frissítés","Frissítve","Betöltés…","Az adatok nem elérhetők","A mentett adatok elavultak lehetnek","Nincs találat","Érme","Ár","Piaci kapitalizáció","24 órás forgalom","Forgalomban","Előző","Következő","Az érméről","Napi gyertyák (USD)","Tőzsdei piacok","Hivatalos oldal","Indulás dátuma","Történelmi csúcs","Szektor","További információ","Tájékoztató árak. A kereskedés külső tőzsdéken történik, nem a SunPointban.","Nincs történeti adat","Tőzsde megnyitása"],"nl":["Cryptovaluta","Zoek naam, symbool of contract","Zoeken","Wissen","Vernieuwen","Bijgewerkt","Laden…","Gegevens niet beschikbaar","Opgeslagen gegevens kunnen verouderd zijn","Geen munten gevonden","Munt","Prijs","Marktkapitalisatie","24u-volume","In omloop","Vorige","Volgende","Over de munt","Dagcandles (USD)","Beursmarkten","Officiële website","Startdatum","Historisch hoogtepunt","Sector","Meer informatie","Referentieprijzen. Handel vindt plaats op externe beurzen, niet in SunPoint.","Geen historische gegevens","Open beurs"],"sv":["Kryptovalutor","Sök namn, symbol eller kontrakt","Sök","Rensa","Uppdatera","Uppdaterad","Laddar…","Data saknas","Sparade data kan vara inaktuella","Inga mynt hittades","Mynt","Pris","Marknadsvärde","Volym 24 tim","I omlopp","Föregående","Nästa","Om myntet","Dagliga candlesticks (USD)","Börsmarknader","Officiell webbplats","Lanseringsdatum","Historiskt högsta","Sektor","Mer information","Referenspriser. Handel sker på externa börser, inte i SunPoint.","Inga historiska data","Öppna börs"],"nb":["Kryptovalutaer","Søk navn, symbol eller kontrakt","Søk","Tøm","Oppdater","Oppdatert","Laster…","Data utilgjengelige","Lagrede data kan være utdaterte","Ingen mynter funnet","Mynt","Pris","Markedsverdi","Volum 24 t","I omløp","Forrige","Neste","Om mynten","Daglige lysestaker (USD)","Børsmarkeder","Offisiell nettside","Lanseringsdato","Historisk topp","Sektor","Mer informasjon","Referansepriser. Handel skjer på eksterne børser, ikke i SunPoint.","Ingen historiske data","Åpne børs"],"da":["Kryptovalutaer","Søg navn, symbol eller kontrakt","Søg","Ryd","Opdater","Opdateret","Indlæser…","Data utilgængelige","Gemte data kan være forældede","Ingen mønter fundet","Mønt","Pris","Markedsværdi","Volumen 24 t","I omløb","Forrige","Næste","Om mønten","Daglige lysestager (USD)","Børsmarkeder","Officiel hjemmeside","Lanceringsdato","Historisk maksimum","Sektor","Mere information","Referencepriser. Handel sker på eksterne børser, ikke i SunPoint.","Ingen historiske data","Åbn børs"],"fi":["Kryptovaluutat","Hae nimeä, tunnusta tai sopimusta","Hae","Tyhjennä","Päivitä","Päivitetty","Ladataan…","Tietoja ei saatavilla","Tallennetut tiedot voivat olla vanhentuneita","Ei löydettyjä kolikoita","Kolikko","Hinta","Markkina-arvo","Volyymi 24 h","Kierrossa","Edellinen","Seuraava","Tietoa kolikosta","Päiväkynttilät (USD)","Pörssimarkkinat","Virallinen sivusto","Julkaisupäivä","Kaikkien aikojen huippu","Sektori","Lisätietoa","Viitehinnat. Kaupankäynti tapahtuu ulkoisissa pörsseissä, ei SunPointissa.","Ei historiatietoja","Avaa pörssi"],"et":["Krüptovaluutad","Otsi nime, sümbolit või lepingut","Otsi","Tühjenda","Värskenda","Uuendatud","Laadimine…","Andmed puuduvad","Salvestatud andmed võivad olla aegunud","Münte ei leitud","Münt","Hind","Turukapitalisatsioon","24 t maht","Ringluses","Eelmine","Järgmine","Mündi kohta","Päevaküünlad (USD)","Börsiturud","Ametlik veebisait","Käivitamise kuupäev","Ajalooline maksimum","Sektor","Lisainfo","Võrdlushinnad. Kauplemine toimub välistel börsidel, mitte SunPointis.","Ajaloolised andmed puuduvad","Ava börs"],"lv":["Kriptovalūtas","Meklē nosaukumu, simbolu vai līgumu","Meklēt","Notīrīt","Atjaunināt","Atjaunināts","Ielāde…","Dati nav pieejami","Saglabātie dati var būt novecojuši","Monētas nav atrastas","Monēta","Cena","Tirgus kapitalizācija","24 h apjoms","Apgrozībā","Iepriekšējā","Nākamā","Par monētu","Dienas sveces (USD)","Biržu tirgi","Oficiālā vietne","Palaišanas datums","Vēsturiskais maksimums","Sektors","Vairāk informācijas","Atsauces cenas. Tirdzniecība notiek ārējās biržās, nevis SunPoint.","Nav vēsturisko datu","Atvērt biržu"],"lt":["Kriptovaliutos","Ieškoti pavadinimo, simbolio ar kontrakto","Ieškoti","Išvalyti","Atnaujinti","Atnaujinta","Įkeliama…","Duomenys nepasiekiami","Išsaugoti duomenys gali būti pasenę","Monetų nerasta","Moneta","Kaina","Rinkos kapitalizacija","24 val. apimtis","Apyvartoje","Ankstesnis","Kitas","Apie monetą","Dienos žvakės (USD)","Biržų rinkos","Oficiali svetainė","Paleidimo data","Istorinis maksimumas","Sektorius","Daugiau informacijos","Orientacinės kainos. Prekyba vyksta išorinėse biržose, ne SunPoint.","Nėra istorinių duomenų","Atverti biržą"],"hr":["Kriptovalute","Traži naziv, simbol ili ugovor","Traži","Očisti","Osvježi","Ažurirano","Učitavanje…","Podaci nedostupni","Spremljeni podaci možda su zastarjeli","Nema pronađenih valuta","Kovanica","Cijena","Tržišna kapitalizacija","Promet 24 h","U optjecaju","Prethodno","Sljedeće","O kovanici","Dnevne svijeće (USD)","Tržišta burzi","Službena stranica","Datum pokretanja","Povijesni maksimum","Sektor","Više informacija","Informativne cijene. Trgovanje je na vanjskim burzama, ne u SunPointu.","Nema povijesnih podataka","Otvori burzu"],"sr":["Криптовалуте","Претражи назив, симбол или уговор","Претражи","Обриши","Освежи","Ажурирано","Учитавање…","Подаци недоступни","Сачувани подаци могу бити застарели","Нема пронађених валута","Новчић","Цена","Тржишна капитализација","Обим 24 ч","У оптицају","Претходно","Следеће","О новчићу","Дневне свеће (USD)","Тржишта берзи","Званични сајт","Датум покретања","Историјски максимум","Сектор","Више информација","Информативне цене. Трговање је на спољним берзама, не у SunPoint-у.","Нема историјских података","Отвори берзу"],"sl":["Kriptovalute","Išči ime, simbol ali pogodbo","Išči","Počisti","Osveži","Posodobljeno","Nalaganje…","Podatki niso na voljo","Shranjeni podatki so morda zastareli","Ni najdenih kovancev","Kovanec","Cena","Tržna kapitalizacija","Obseg 24 h","V obtoku","Prejšnje","Naslednje","O kovancu","Dnevne sveče (USD)","Borze","Uradna spletna stran","Datum uvedbe","Zgodovinski maksimum","Sektor","Več informacij","Referenčne cene. Trguje se na zunanjih borzah, ne v SunPointu.","Ni zgodovinskih podatkov","Odpri borzo"],"mk":["Криптовалути","Пребарај име, симбол или договор","Пребарај","Исчисти","Освежи","Ажурирано","Се вчитува…","Податоците не се достапни","Зачуваните податоци може да се застарени","Не се пронајдени монети","Монета","Цена","Пазарна капитализација","Обем 24 ч","Во оптек","Претходно","Следно","За монетата","Дневни свеќи (USD)","Берзански пазари","Официјална страница","Датум на лансирање","Историски максимум","Сектор","Повеќе информации","Референтни цени. Се тргува на надворешни берзи, не во SunPoint.","Нема историски податоци","Отвори берза"],"sq":["Kriptomonedhat","Kërko emër, simbol ose kontratë","Kërko","Pastro","Rifresko","Përditësuar","Po ngarkohet…","Të dhënat nuk janë të disponueshme","Të dhënat e ruajtura mund të jenë të vjetra","Nuk u gjetën monedha","Monedha","Çmimi","Kapitalizimi i tregut","Vëllimi 24 orë","Në qarkullim","Paraardhëse","Pasardhëse","Rreth monedhës","Qirinj ditorë (USD)","Tregjet e bursave","Faqja zyrtare","Data e lançimit","Maksimumi historik","Sektori","Më shumë informacion","Çmime orientuese. Tregtimi bëhet në bursa të jashtme, jo në SunPoint.","Nuk ka të dhëna historike","Hap bursën"],"az":["Kriptovalyutalar","Ad, simvol və ya müqavilə axtar","Axtar","Təmizlə","Yenilə","Yeniləndi","Yüklənir…","Məlumat əlçatan deyil","Saxlanmış məlumat köhnəlmiş ola bilər","Sikkə tapılmadı","Sikkə","Qiymət","Bazar kapitallaşması","24 saatlıq həcm","Dövriyyədə","Əvvəlki","Növbəti","Sikkə haqqında","Gündəlik şamlar (USD)","Birja bazarları","Rəsmi sayt","Başlama tarixi","Tarixi maksimum","Sektor","Ətraflı məlumat","İstinad qiymətləri. Ticarət SunPoint-də deyil, xarici birjalarda aparılır.","Tarixi məlumat yoxdur","Birjanı aç"],"kk":["Криптовалюталар","Атауын, таңбасын немесе келісімшартын іздеу","Іздеу","Тазарту","Жаңарту","Жаңартылды","Жүктелуде…","Деректер қолжетімсіз","Сақталған деректер ескірген болуы мүмкін","Монеталар табылмады","Монета","Баға","Нарықтық капиталдандыру","24 сағ көлемі","Айналымда","Алдыңғы","Келесі","Монета туралы","Күндік шамдар (USD)","Биржа нарықтары","Ресми сайт","Іске қосылған күні","Тарихи максимум","Сектор","Толығырақ","Анықтамалық бағалар. Сауда SunPoint-та емес, сыртқы биржаларда өтеді.","Тарихи деректер жоқ","Биржаны ашу"],"uz":["Kriptovalyutalar","Nom, belgi yoki shartnomani qidirish","Qidirish","Tozalash","Yangilash","Yangilandi","Yuklanmoqda…","Maʼlumot mavjud emas","Saqlangan maʼlumot eskirgan bo‘lishi mumkin","Tangalar topilmadi","Tanga","Narx","Bozor kapitallashuvi","24 soat hajmi","Muomalada","Oldingi","Keyingi","Tanga haqida","Kunlik shamlar (USD)","Birja bozorlari","Rasmiy sayt","Ishga tushirilgan sana","Tarixiy maksimum","Sektor","Batafsil maʼlumot","Maʼlumot uchun narxlar. Savdo SunPoint’da emas, tashqi birjalarda amalga oshiriladi.","Tarixiy maʼlumot yo‘q","Birjani ochish"],"zh":["加密货币","搜索名称、符号或合约","搜索","清除","刷新","已更新","加载中…","数据不可用","已保存的数据可能过时","未找到币种","币种","价格","市值","24小时成交量","流通量","上一页","下一页","币种简介","日K线（USD）","交易所市场","官方网站","发行日期","历史最高价","板块","更多信息","参考价格。交易在外部交易所进行，而非 SunPoint。","暂无历史数据","打开交易所"],"ja":["暗号資産","名前・シンボル・コントラクトを検索","検索","クリア","更新","更新済み","読み込み中…","データを取得できません","保存データは古い可能性があります","該当銘柄なし","銘柄","価格","時価総額","24時間取引量","流通量","前へ","次へ","銘柄について","日足ローソク（USD）","取引所市場","公式サイト","開始日","過去最高値","セクター","詳細情報","参考価格です。取引は SunPoint ではなく外部取引所で行われます。","履歴データなし","取引所を開く"],"ko":["암호화폐","이름, 심볼 또는 계약 검색","검색","초기화","새로고침","갱신됨","불러오는 중…","데이터 사용 불가","저장된 데이터가 오래되었을 수 있음","일치하는 코인 없음","코인","가격","시가 총액","24시간 거래량","유통량","이전","다음","코인 정보","일봉 캔들 (USD)","거래소 시장","공식 웹사이트","출시일","역대 최고가","섹터","자세한 정보","참고 시세입니다. 거래는 SunPoint가 아닌 외부 거래소에서 이루어집니다.","기록 데이터 없음","거래소 열기"],"hi":["क्रिप्टोकरेंसी","नाम, प्रतीक या कॉन्ट्रैक्ट खोजें","खोजें","साफ़ करें","रीफ़्रेश","अपडेट किया गया","लोड हो रहा है…","डेटा उपलब्ध नहीं","सहेजा डेटा पुराना हो सकता है","कॉइन नहीं मिले","कॉइन","मूल्य","बाज़ार पूंजीकरण","24 घंटे का वॉल्यूम","प्रचलित आपूर्ति","पिछला","अगला","कॉइन के बारे में","दैनिक कैंडल (USD)","एक्सचेंज बाज़ार","आधिकारिक वेबसाइट","लॉन्च की तारीख","सर्वकालिक उच्चतम","क्षेत्र","अधिक जानकारी","संदर्भ मूल्य। ट्रेडिंग SunPoint पर नहीं, बाहरी एक्सचेंजों पर होती है।","ऐतिहासिक डेटा नहीं","एक्सचेंज खोलें"],"id":["Mata uang kripto","Cari nama, simbol, atau kontrak","Cari","Bersihkan","Perbarui","Diperbarui","Memuat…","Data tidak tersedia","Data tersimpan mungkin kedaluwarsa","Tidak ada koin ditemukan","Koin","Harga","Kapitalisasi pasar","Volume 24 jam","Beredar","Sebelumnya","Berikutnya","Tentang koin","Kandil harian (USD)","Pasar bursa","Situs resmi","Tanggal peluncuran","Harga tertinggi sepanjang masa","Sektor","Informasi selengkapnya","Harga referensi. Perdagangan berlangsung di bursa eksternal, bukan SunPoint.","Tidak ada data historis","Buka bursa"]};
const lang=()=> (document.documentElement.lang||'en').split('-')[0];
const t=()=>W[lang()]||W.en;
const localUnits={ka:['სთ','დღე'],hy:['ժ','օր'],mk:['ч','дена'],sq:['orë','ditë'],az:['saat','gün'],kk:['сағ','күн'],uz:['soat','kun']};
const duration=(n,unit)=>localUnits[lang()]?new Intl.NumberFormat(lang()).format(n)+' '+localUnits[lang()][unit==='hour'?0:1]:new Intl.NumberFormat(lang(),{style:'unit',unit,unitDisplay:'short'}).format(n);
const API='https://api.coinlore.net/api/v2/', LIMIT=20, POLL=120000;
const num=v=>v===null||v===undefined||v===''||!Number.isFinite(Number(v))?null:Number(v);
const fmt=(v,opts={})=>{v=num(v);if(v===null)return '—';return new Intl.NumberFormat(lang(),opts).format(v);};
const money=(v,compact=false)=>fmt(v,compact?{style:'currency',currency:'USD',notation:'compact',maximumFractionDigits:2}:{style:'currency',currency:'USD',maximumSignificantDigits:8,minimumSignificantDigits:3});
const percent=v=>num(v)===null?'—':fmt(num(v)/100,{style:'percent',maximumFractionDigits:2,signDisplay:'exceptZero'});
const date=(value,full=false)=>{const d=new Date(value||'invalid');return isNaN(d)?'—':d.toLocaleString(lang(),full?{dateStyle:'medium',timeStyle:'short'}:{dateStyle:'medium',timeZone:'UTC'});};
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
const button=(txt,fn,cls)=>{const b=el('button',cls,txt);b.type='button';if(fn)b.addEventListener('click',fn);return b;};
const safeUrl=v=>{try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}};
const link=(txt,u)=>{const a=el('a','scr-link',txt);a.href=u;a.target='_blank';a.rel='noopener noreferrer';return a;};
function svg(tag,attrs={}){const n=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))n.setAttribute(k,String(v));return n;}
const cleanCoin=r=>({id:String(r.id),name:String(r.name||''),symbol:String(r.symbol||''),slug:String(r.nameid||''),rank:num(r.rank),price:num(r.price_usd),one:num(r.percent_change_1h),day:num(r.percent_change_24h),week:num(r.percent_change_7d),cap:num(r.market_cap_usd),volume:num(r.volume_24h_usd),supply:num(r.circulating_supply)});
const validId=id=>/^\d+$/.test(String(id));
function normalizeCandles(data){return (Array.isArray(data)?data:[]).map(c=>({time:Date.parse(c.time),open:num(c.open),high:num(c.high),low:num(c.low),close:num(c.close),volume:num(c.volume)})).filter(c=>Number.isFinite(c.time)&&[c.open,c.high,c.low,c.close].every(n=>n!==null&&n>0)&&c.high>=Math.max(c.open,c.close,c.low)&&c.low<=Math.min(c.open,c.close)).sort((a,b)=>a.time-b.time);}
let lastRequest=0,queue=Promise.resolve();
function request(path,params={}){
 const go=async()=>{const delta=1100-(Date.now()-lastRequest);if(delta>0)await new Promise(r=>setTimeout(r,delta));lastRequest=Date.now();
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),15000);
 try{const u=API+path+'?'+new URLSearchParams(params),r=await fetch(u,{signal:ctl.signal,credentials:'omit',cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(!j||!Object.prototype.hasOwnProperty.call(j,'data'))throw Error('Invalid response');return j;}finally{clearTimeout(timer);}};
 const p=queue.then(go,go);queue=p.catch(()=>{});return p;
}
function addStyle(){if(document.getElementById('scr-style'))return;const style=el('style');style.id='scr-style';style.textContent=`
#sun-crypto-rates{padding:12px;margin:7px 0 10px;border:1px solid #47515e;border-radius:12px;background:#161e28;color:#edf0f4;min-width:0;box-shadow:none}
#sun-crypto-rates[hidden],#sun-crypto-rates [hidden],#sm-market-modes button[hidden]{display:none!important}
#sun-crypto-rates h3{font-size:17px;color:#f3d18b;margin:0 0 7px}
#sun-crypto-rates h4{font-size:14px;color:#f3d18b;margin:4px 0 8px}
#sun-crypto-rates p{font-size:12px;margin:6px 0;line-height:1.55;color:#c2cbd7}
#sun-crypto-rates a{color:#f0ce83;text-decoration:none}
#sun-crypto-rates a:hover{text-decoration:underline}
.scr-toolbar,.scr-search,.scr-pagination,.scr-status,.scr-info-links,.scr-range{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.scr-toolbar{justify-content:space-between;margin-bottom:8px}
.scr-search{flex:1;min-width:min(100%,220px)}
#sun-crypto-rates input,#sun-crypto-rates button{font:inherit;font-size:12px;border:1px solid #4c596a;border-radius:7px;background:#232e3a;color:#eef2f6;padding:7px 10px}
#sun-crypto-rates input{flex:1;min-width:90px;max-width:100%;width:160px}
#sun-crypto-rates button:hover,#sun-crypto-rates button:focus-visible{border-color:#dfbc73;outline-color:#dfbc73}
#sun-crypto-rates button[aria-pressed=true]{color:#ffdf99;background:#3e3526;border-color:#e0b75e}
#sun-crypto-rates button:disabled{opacity:.5}
.scr-status{justify-content:space-between;font-size:11px;color:#aebdcb;margin:5px 0 8px}
.scr-scroll{overflow-x:auto;max-width:100%;border:1px solid #394655;border-radius:9px}
#sun-crypto-rates table{border-collapse:collapse;width:100%;min-width:920px;font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums;direction:ltr}
#sun-crypto-rates th,#sun-crypto-rates td{padding:9px 8px;border-bottom:1px solid #33414f;text-align:right;background:#1b2530}
#sun-crypto-rates th{background:#25313d;color:#bbcad9;font-weight:600}
#sun-crypto-rates th button{border:0;padding:0;background:transparent;color:inherit;white-space:nowrap}
#sun-crypto-rates th:first-child,#sun-crypto-rates td:first-child{text-align:center}
#sun-crypto-rates th:nth-child(2),#sun-crypto-rates td:nth-child(2){text-align:left;position:sticky;left:0;z-index:1;background:#1b2530}
#sun-crypto-rates th:nth-child(2){background:#25313d;z-index:2}
#sun-crypto-rates tr:hover td{background:#293747}
#sun-crypto-rates tr[data-active=true] td{background:#363125}
#sun-crypto-rates .scr-coin{display:inline-flex;align-items:center;gap:7px;text-align:left;padding:2px 0;border:0;background:transparent;color:#eef2f6;font-weight:650}
.scr-coin img,.scr-logo{width:23px;height:23px;border-radius:50%;object-fit:contain;background:#394553}
.scr-symbol{font-size:11px;color:#9daec0}
.scr-up{color:#56d8af!important}.scr-down{color:#ff8898!important}
.scr-pagination{justify-content:center;margin:9px 0 0}
.scr-detail{margin:6px 0 10px;padding:11px;background:#101923;border:1px solid #9d8350;border-radius:10px;min-width:0}
.scr-detail-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.scr-detail-title{display:flex;align-items:center;gap:7px;flex:1}
.scr-detail-title strong{font-size:17px;color:#ffe0a0}
.scr-detail-price{font-size:21px;font-weight:700;color:#f0f4f9;white-space:nowrap}
.scr-detail-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0}
.scr-metric{border:1px solid #344353;border-radius:7px;padding:7px;min-width:0;overflow-wrap:anywhere}
.scr-metric small{display:block;font-size:10px;color:#aebdcb;margin-bottom:3px}
.scr-metric b{font-size:12px;color:#eef2f6}
.scr-chart{background:#101822;border:1px solid #344353;border-radius:8px;padding:5px;margin:6px 0}
.scr-chart svg{display:block;width:100%;height:auto;min-height:180px;max-height:350px;direction:ltr}
.scr-ohlc{min-height:25px;font-size:11px;color:#c6d5e4;overflow-wrap:anywhere;margin:4px}
.scr-exchange-list{overflow-x:auto;max-height:240px;border:1px solid #33414f;border-radius:8px}
#sun-crypto-rates .scr-exchange-list table{min-width:490px}
#sun-crypto-rates .scr-exchange-list th:nth-child(2),#sun-crypto-rates .scr-exchange-list td:nth-child(2){position:static}
.scr-spark{width:92px;height:26px;display:inline-block;vertical-align:middle}
@media(max-width:600px){#sun-crypto-rates{padding:8px}.scr-detail{padding:8px}.scr-detail-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.scr-search{width:100%}.scr-toolbar{gap:5px}#sun-crypto-rates th,#sun-crypto-rates td{padding:8px 6px}#sun-crypto-rates .scr-detail-price{font-size:17px}}
`;document.head.append(style);}
const desc={
 "bitcoin": {
  "en": "Bitcoin is a decentralized peer-to-peer digital currency. Transactions are recorded on a public blockchain; its protocol limits eventual issuance to 21 million BTC.",
  "ru": "Bitcoin — децентрализованная цифровая валюта для переводов между участниками. Транзакции записываются в публичный блокчейн; протокол ограничивает выпуск 21 миллионом BTC.",
  "uk": "Bitcoin — децентралізована цифрова валюта для переказів між учасниками. Транзакції записуються у публічний блокчейн; протокол обмежує випуск 21 мільйоном BTC.",
  "pl": "Bitcoin to zdecentralizowana cyfrowa waluta peer-to-peer. Transakcje są zapisywane w publicznym blockchainie, a podaż jest ograniczona do 21 mln BTC.",
  "ar": "بيتكوين عملة رقمية لامركزية بين الأقران. تُسجَّل المعاملات على سلسلة كتل عامة ويحد البروتوكول الإصدار النهائي من BTC بـ21 مليونًا.",
  "de": "Bitcoin ist eine dezentrale digitale Peer-to-Peer-Währung. Transaktionen werden in einer öffentlichen Blockchain erfasst; die Ausgabe ist auf 21 Millionen BTC begrenzt.",
  "ka": "Bitcoin არის დეცენტრალიზებული ციფრული ვალუტა თანასწორუფლებიანი გადარიცხვებისთვის. ტრანზაქციები საჯარო ბლოკჩეინში იწერება; გამოშვება შეზღუდულია 21 მილიონი BTC-ით.",
  "hy": "Bitcoin-ը ապակենտրոնացված թվային արժույթ է ուղիղ փոխանցումների համար։ Գործարքները գրանցվում են հանրային բլոկչեյնում, իսկ թողարկումը սահմանափակված է 21 միլիոն BTC-ով։",
  "ro": "Bitcoin este o monedă digitală descentralizată pentru transferuri directe. Tranzacțiile sunt înregistrate într-un blockchain public, iar emisiunea este limitată la 21 de milioane BTC.",
  "fr": "Bitcoin est une monnaie numérique décentralisée de pair à pair. Les transactions sont inscrites sur une blockchain publique ; l'émission est limitée à 21 millions de BTC.",
  "es": "Bitcoin es una moneda digital descentralizada entre pares. Las transacciones se registran en una blockchain pública; su emisión está limitada a 21 millones de BTC.",
  "it": "Bitcoin è una valuta digitale decentralizzata peer-to-peer. Le transazioni sono registrate su una blockchain pubblica; l'emissione è limitata a 21 milioni di BTC.",
  "pt": "Bitcoin é uma moeda digital descentralizada entre pares. As transações são registadas numa blockchain pública; a emissão é limitada a 21 milhões de BTC.",
  "tr": "Bitcoin, eşler arası merkeziyetsiz dijital para birimidir. İşlemler halka açık blokzincirine kaydedilir; arz 21 milyon BTC ile sınırlıdır.",
  "el": "Το Bitcoin είναι αποκεντρωμένο ψηφιακό νόμισμα μεταξύ ομοτίμων. Οι συναλλαγές καταγράφονται σε δημόσιο blockchain και η έκδοση περιορίζεται σε 21 εκατομμύρια BTC.",
  "bg": "Bitcoin е децентрализирана цифрова валута за преки преводи. Транзакциите се записват в публичен блокчейн; емисията е ограничена до 21 милиона BTC.",
  "cs": "Bitcoin je decentralizovaná digitální měna pro přímé převody. Transakce jsou zaznamenávány ve veřejném blockchainu; emise je omezena na 21 milionů BTC.",
  "sk": "Bitcoin je decentralizovaná digitálna mena pre priame prevody. Transakcie sa zaznamenávajú vo verejnom blockchaine; emisia je obmedzená na 21 miliónov BTC.",
  "hu": "A Bitcoin decentralizált digitális fizetőeszköz közvetlen átutalásokhoz. A tranzakciók nyilvános blokkláncon szerepelnek; a kibocsátás 21 millió BTC-re korlátozott.",
  "nl": "Bitcoin is een gedecentraliseerde digitale peer-to-peer-valuta. Transacties worden vastgelegd op een openbare blockchain; de uitgifte is beperkt tot 21 miljoen BTC.",
  "sv": "Bitcoin är en decentraliserad digital valuta för direktöverföringar. Transaktioner registreras på en offentlig blockkedja; utgivningen är begränsad till 21 miljoner BTC.",
  "nb": "Bitcoin er en desentralisert digital valuta for direkte overføringer. Transaksjoner registreres på en offentlig blokkjede; utstedelsen er begrenset til 21 millioner BTC.",
  "da": "Bitcoin er en decentraliseret digital valuta til direkte overførsler. Transaktioner registreres på en offentlig blockchain; udstedelsen er begrænset til 21 millioner BTC.",
  "fi": "Bitcoin on hajautettu digitaalinen vertaisvaluutta. Tapahtumat kirjataan julkiseen lohkoketjuun; liikkeeseenlasku on rajattu 21 miljoonaan BTC:hen.",
  "et": "Bitcoin on detsentraliseeritud digitaalne otsetehingute valuuta. Tehingud salvestatakse avalikku plokiahelasse; väljalase on piiratud 21 miljoni BTC-ga.",
  "lv": "Bitcoin ir decentralizēta digitālā valūta tiešiem pārskaitījumiem. Darījumi tiek reģistrēti publiskā blokķēdē; emisija ierobežota līdz 21 miljonam BTC.",
  "lt": "Bitcoin yra decentralizuota skaitmeninė valiuta tiesioginiams pervedimams. Operacijos registruojamos viešoje blokų grandinėje; emisija ribojama iki 21 mln. BTC.",
  "hr": "Bitcoin je decentralizirana digitalna valuta za izravne transfere. Transakcije se bilježe u javnom blockchainu; izdavanje je ograničeno na 21 milijun BTC-a.",
  "sr": "Bitcoin је децентрализована дигитална валута за директне преносе. Трансакције се бележе на јавном блокчејну; издавање је ограничено на 21 милион BTC-а.",
  "sl": "Bitcoin je decentralizirana digitalna valuta za neposredne prenose. Transakcije se beležijo v javni verigi blokov; izdaja je omejena na 21 milijonov BTC.",
  "mk": "Bitcoin е децентрализирана дигитална валута за директни преноси. Трансакциите се запишуваат во јавен блокчејн; издавањето е ограничено на 21 милион BTC.",
  "sq": "Bitcoin është një monedhë digjitale e decentralizuar për transferta të drejtpërdrejta. Transaksionet regjistrohen në një blockchain publik; emetimi kufizohet në 21 milionë BTC.",
  "az": "Bitcoin birbaşa köçürmələr üçün mərkəzləşdirilməmiş rəqəmsal valyutadır. Əməliyyatlar açıq blokçeyndə qeydə alınır; buraxılış 21 milyon BTC ilə məhdudlaşır.",
  "kk": "Bitcoin — тікелей аударымдарға арналған орталықсыздандырылған цифрлық валюта. Транзакциялар ашық блокчейнде жазылады; шығарылым 21 миллион BTC-мен шектелген.",
  "uz": "Bitcoin — bevosita pul o'tkazmalari uchun markazlashmagan raqamli valyuta. Tranzaksiyalar ochiq blokcheynda yoziladi; chiqarilish 21 million BTC bilan cheklangan.",
  "zh": "比特币是一种去中心化的点对点数字货币。交易记录在公开区块链上，最终发行量上限为2100万枚BTC。",
  "ja": "ビットコインは分散型のピアツーピアデジタル通貨です。取引は公開ブロックチェーンに記録され、発行上限は2,100万BTCです。",
  "ko": "비트코인은 분산형 개인 간 디지털 화폐입니다. 거래는 공개 블록체인에 기록되며 발행 한도는 2,100만 BTC입니다.",
  "hi": "बिटकॉइन सीधे लेनदेन के लिए विकेंद्रीकृत डिजिटल मुद्रा है। लेनदेन सार्वजनिक ब्लॉकचेन में दर्ज होते हैं; कुल जारी होने की सीमा 2.1 करोड़ BTC है।",
  "id": "Bitcoin adalah mata uang digital antarpengguna yang terdesentralisasi. Transaksi dicatat pada blockchain publik; penerbitan dibatasi hingga 21 juta BTC."
 },
 "ethereum": {
  "en": "Ethereum is a blockchain for smart contracts and decentralized applications. ETH pays network transaction fees and participates in proof-of-stake security.",
  "ru": "Ethereum — блокчейн для смарт-контрактов и децентрализованных приложений. ETH используется для оплаты сетевых комиссий и обеспечения работы механизма proof-of-stake.",
  "uk": "Ethereum — блокчейн для смартконтрактів і децентралізованих застосунків. ETH використовується для сплати мережевих комісій та роботи механізму proof-of-stake.",
  "pl": "Ethereum to blockchain obsługujący inteligentne kontrakty i zdecentralizowane aplikacje. ETH służy do opłat sieciowych i zabezpiecza sieć poprzez proof-of-stake.",
  "ar": "إيثريوم سلسلة كتل للعقود الذكية والتطبيقات اللامركزية. يُستخدم ETH لدفع الرسوم وتأمين الشبكة بإثبات الحصة.",
  "de": "Ethereum ist eine Blockchain für Smart Contracts und dezentrale Anwendungen. ETH dient zur Zahlung von Netzwerkgebühren und zur Absicherung durch Proof of Stake.",
  "ka": "Ethereum არის ჭკვიანი კონტრაქტებისა და დეცენტრალიზებული აპლიკაციების ბლოკჩეინი. ETH გამოიყენება საკომისიოებისა და წილის მტკიცებით ქსელის დაცვისთვის.",
  "hy": "Ethereum-ը խելացի պայմանագրերի և ապակենտրոնացված հավելվածների բլոկչեյն է։ ETH-ն օգտագործվում է ցանցային վճարների և բաժնեմասի ապացույցով ցանցի անվտանգության համար։",
  "ro": "Ethereum este un blockchain pentru contracte inteligente și aplicații descentralizate. ETH plătește taxele de rețea și contribuie la securitatea prin proof-of-stake.",
  "fr": "Ethereum est une blockchain pour les contrats intelligents et les applications décentralisées. L'ETH sert aux frais réseau et à la sécurité par preuve d'enjeu.",
  "es": "Ethereum es una blockchain para contratos inteligentes y aplicaciones descentralizadas. ETH paga las comisiones y contribuye a la seguridad mediante prueba de participación.",
  "it": "Ethereum è una blockchain per contratti intelligenti e applicazioni decentralizzate. ETH serve per le commissioni e la sicurezza tramite proof of stake.",
  "pt": "Ethereum é uma blockchain para contratos inteligentes e aplicações descentralizadas. ETH paga taxas e contribui para a segurança por prova de participação.",
  "tr": "Ethereum, akıllı sözleşmeler ve merkeziyetsiz uygulamalar için bir blokzinciridir. ETH, ağ ücretleri ve hisse kanıtıyla güvenlik için kullanılır.",
  "el": "Το Ethereum είναι blockchain για έξυπνα συμβόλαια και αποκεντρωμένες εφαρμογές. Το ETH χρησιμοποιείται για τέλη και ασφάλεια μέσω απόδειξης συμμετοχής.",
  "bg": "Ethereum е блокчейн за интелигентни договори и децентрализирани приложения. ETH служи за такси и сигурност чрез доказателство за залог.",
  "cs": "Ethereum je blockchain pro chytré kontrakty a decentralizované aplikace. ETH slouží k placení poplatků a zabezpečení pomocí proof-of-stake.",
  "sk": "Ethereum je blockchain pre inteligentné zmluvy a decentralizované aplikácie. ETH slúži na poplatky a zabezpečenie pomocou proof-of-stake.",
  "hu": "Az Ethereum okosszerződések és decentralizált alkalmazások blokklánca. Az ETH a hálózati díjakra és a tétbizonyítékon alapuló biztonságra szolgál.",
  "nl": "Ethereum is een blockchain voor slimme contracten en gedecentraliseerde toepassingen. ETH dient voor netwerkkosten en beveiliging via proof-of-stake.",
  "sv": "Ethereum är en blockkedja för smarta kontrakt och decentraliserade applikationer. ETH används för nätverksavgifter och säkerhet genom proof-of-stake.",
  "nb": "Ethereum er en blokkjede for smarte kontrakter og desentraliserte apper. ETH brukes til nettverksgebyrer og sikkerhet med proof-of-stake.",
  "da": "Ethereum er en blockchain til smarte kontrakter og decentraliserede applikationer. ETH bruges til netværksgebyrer og sikkerhed gennem proof-of-stake.",
  "fi": "Ethereum on lohkoketju älysopimuksille ja hajautetuille sovelluksille. ETH:ta käytetään verkkopalkkioihin ja proof-of-stake-turvallisuuteen.",
  "et": "Ethereum on plokiahel nutilepingute ja detsentraliseeritud rakenduste jaoks. ETH-d kasutatakse võrgutasudeks ja osaluse tõendusel põhinevaks turvalisuseks.",
  "lv": "Ethereum ir blokķēde viedajiem līgumiem un decentralizētām lietotnēm. ETH izmanto tīkla komisijām un drošībai ar likmes apliecinājumu.",
  "lt": "Ethereum yra blokų grandinė išmaniosioms sutartims ir decentralizuotoms programoms. ETH naudojamas tinklo mokesčiams ir saugumui taikant dalies įrodymą.",
  "hr": "Ethereum je blockchain za pametne ugovore i decentralizirane aplikacije. ETH služi za mrežne naknade i sigurnost dokazom udjela.",
  "sr": "Ethereum је блокчејн за паметне уговоре и децентрализоване апликације. ETH служи за мрежне накнаде и безбедност доказом удела.",
  "sl": "Ethereum je veriga blokov za pametne pogodbe in decentralizirane aplikacije. ETH se uporablja za omrežnine in varnost z dokazom deleža.",
  "mk": "Ethereum е блокчејн за паметни договори и децентрализирани апликации. ETH служи за мрежни надоместоци и безбедност преку доказ за удел.",
  "sq": "Ethereum është një blockchain për kontrata inteligjente dhe aplikacione të decentralizuara. ETH përdoret për tarifat dhe sigurinë nëpërmjet provës së pjesëmarrjes.",
  "az": "Ethereum ağıllı müqavilələr və mərkəzləşdirilməmiş tətbiqlər üçün blokçeyndir. ETH şəbəkə haqları və pay sübutu ilə təhlükəsizlik üçün istifadə olunur.",
  "kk": "Ethereum — смарт-келісімшарттар мен орталықсыздандырылған қолданбаларға арналған блокчейн. ETH желі комиссиялары мен үлесті растау арқылы қауіпсіздік үшін қолданылады.",
  "uz": "Ethereum — aqlli shartnomalar va markazlashmagan ilovalar uchun blokcheyn. ETH tarmoq to'lovlari va ulushni isbotlash orqali xavfsizlik uchun ishlatiladi.",
  "zh": "以太坊是支持智能合约和去中心化应用的区块链。ETH用于支付网络手续费，并通过权益证明维护网络安全。",
  "ja": "イーサリアムはスマートコントラクトと分散型アプリ向けのブロックチェーンです。ETHは手数料の支払いとプルーフ・オブ・ステークによる安全性の確保に使われます。",
  "ko": "이더리움은 스마트 계약과 탈중앙화 애플리케이션을 위한 블록체인입니다. ETH는 수수료와 지분 증명 방식의 보안에 사용됩니다.",
  "hi": "एथेरियम स्मार्ट कॉन्ट्रैक्ट और विकेंद्रीकृत ऐप के लिए ब्लॉकचेन है। ETH नेटवर्क शुल्क और प्रूफ-ऑफ-स्टेक सुरक्षा के लिए इस्तेमाल होता है।",
  "id": "Ethereum adalah blockchain untuk kontrak pintar dan aplikasi terdesentralisasi. ETH digunakan untuk biaya jaringan dan keamanan melalui proof-of-stake."
 },
 "solana": {
  "en": "Solana is a blockchain designed for high throughput and smart contracts. SOL is used for network fees and staking.",
  "ru": "Solana — блокчейн, рассчитанный на высокую пропускную способность и смарт-контракты. SOL используется для комиссий сети и стейкинга.",
  "uk": "Solana — блокчейн, розрахований на високу пропускну здатність та смартконтракти. SOL використовується для комісій мережі та стейкінгу.",
  "pl": "Solana to blockchain o wysokiej przepustowości obsługujący inteligentne kontrakty. SOL służy do opłat i stakingu.",
  "ar": "سولانا سلسلة كتل مصممة للإنتاجية العالية والعقود الذكية. يُستخدم SOL للرسوم والتخزين في آلية إثبات الحصة.",
  "de": "Solana ist eine Blockchain für hohen Durchsatz und Smart Contracts. SOL dient für Netzwerkgebühren und Staking.",
  "ka": "Solana არის მაღალი გამტარუნარიანობის ბლოკჩეინი ჭკვიანი კონტრაქტებისთვის. SOL გამოიყენება საკომისიოებისა და სტეიკინგისთვის.",
  "hy": "Solana-ն բարձր թողունակությամբ բլոկչեյն է խելացի պայմանագրերի համար։ SOL-ն օգտագործվում է վճարների և ստեյքինգի համար։",
  "ro": "Solana este un blockchain conceput pentru debit ridicat și contracte inteligente. SOL se folosește pentru taxe și staking.",
  "fr": "Solana est une blockchain conçue pour un débit élevé et les contrats intelligents. Le SOL sert aux frais et au staking.",
  "es": "Solana es una blockchain diseñada para alto rendimiento y contratos inteligentes. SOL se utiliza para las comisiones y el staking.",
  "it": "Solana è una blockchain progettata per alta capacità e contratti intelligenti. SOL serve per commissioni e staking.",
  "pt": "Solana é uma blockchain de alta capacidade para contratos inteligentes. SOL é usado nas taxas de rede e no staking.",
  "tr": "Solana, yüksek işlem kapasitesi ve akıllı sözleşmeler için tasarlanan bir blokzinciridir. SOL, ücretler ve staking için kullanılır.",
  "el": "Το Solana είναι blockchain υψηλής διεκπεραιωτικής ικανότητας για έξυπνα συμβόλαια. Το SOL χρησιμοποιείται για τέλη και staking.",
  "bg": "Solana е блокчейн с висока пропускателна способност за интелигентни договори. SOL се използва за такси и стейкинг.",
  "cs": "Solana je blockchain s vysokou propustností pro chytré kontrakty. SOL slouží k poplatkům a stakingu.",
  "sk": "Solana je blockchain s vysokou priepustnosťou pre inteligentné zmluvy. SOL slúži na poplatky a staking.",
  "hu": "A Solana nagy áteresztőképességű blokklánc okosszerződésekhez. A SOL díjakhoz és stakinghez használható.",
  "nl": "Solana is een blockchain met hoge doorvoercapaciteit voor slimme contracten. SOL dient voor kosten en staking.",
  "sv": "Solana är en blockkedja med hög kapacitet för smarta kontrakt. SOL används till avgifter och staking.",
  "nb": "Solana er en blokkjede med høy kapasitet for smarte kontrakter. SOL brukes til gebyrer og staking.",
  "da": "Solana er en blockchain med høj kapacitet til smarte kontrakter. SOL bruges til gebyrer og staking.",
  "fi": "Solana on suuren suorituskyvyn lohkoketju älysopimuksille. SOLia käytetään maksuihin ja steikkaukseen.",
  "et": "Solana on suure läbilaskevõimega plokiahel nutilepingute jaoks. SOL-i kasutatakse tasudeks ja panustamiseks.",
  "lv": "Solana ir augstas caurlaidības blokķēde viedajiem līgumiem. SOL izmanto komisijām un steikingam.",
  "lt": "Solana yra didelio pralaidumo blokų grandinė išmaniosioms sutartims. SOL naudojamas mokesčiams ir stakingui.",
  "hr": "Solana je blockchain velike propusnosti za pametne ugovore. SOL služi za naknade i staking.",
  "sr": "Solana је блокчејн велике пропусности за паметне уговоре. SOL служи за накнаде и стејкинг.",
  "sl": "Solana je veriga blokov z visoko prepustnostjo za pametne pogodbe. SOL se uporablja za pristojbine in staking.",
  "mk": "Solana е блокчејн со голема пропусност за паметни договори. SOL служи за надоместоци и стејкинг.",
  "sq": "Solana është një blockchain me kapacitet të lartë për kontrata inteligjente. SOL përdoret për tarifa dhe staking.",
  "az": "Solana ağıllı müqavilələr üçün yüksək ötürücülüklü blokçeyndir. SOL komissiyalar və steykinq üçün istifadə olunur.",
  "kk": "Solana — смарт-келісімшарттарға арналған өткізу қабілеті жоғары блокчейн. SOL комиссиялар мен стейкингке қолданылады.",
  "uz": "Solana — aqlli shartnomalar uchun yuqori o'tkazuvchanlikka ega blokcheyn. SOL to'lovlar va steyking uchun ishlatiladi.",
  "zh": "Solana是面向高吞吐量和智能合约设计的区块链。SOL用于网络手续费和质押。",
  "ja": "Solanaは高い処理能力とスマートコントラクトを目的に設計されたブロックチェーンです。SOLは手数料とステーキングに使われます。",
  "ko": "솔라나는 높은 처리량과 스마트 계약을 목표로 설계된 블록체인입니다. SOL은 수수료와 스테이킹에 사용됩니다.",
  "hi": "सोलाना उच्च क्षमता और स्मार्ट कॉन्ट्रैक्ट के लिए बनाया गया ब्लॉकचेन है। SOL का उपयोग नेटवर्क शुल्क व स्टेकिंग में होता है।",
  "id": "Solana adalah blockchain berkapasitas tinggi untuk kontrak pintar. SOL digunakan untuk biaya jaringan dan staking."
 },
 "binance-coin": {
  "en": "BNB is the native asset of the BNB Chain ecosystem; it is used for network fees and other functions within that ecosystem.",
  "ru": "BNB — нативный актив экосистемы BNB Chain, используемый для сетевых комиссий и других функций этой экосистемы.",
  "uk": "BNB — нативний актив екосистеми BNB Chain, який використовується для мережевих комісій та інших функцій екосистеми.",
  "pl": "BNB to natywny aktyw ekosystemu BNB Chain, używany do opłat sieciowych i innych funkcji.",
  "ar": "BNB هو الأصل الأصلي لمنظومة BNB Chain ويُستخدم لرسوم الشبكة ووظائف أخرى.",
  "de": "BNB ist der native Vermögenswert des BNB-Chain-Ökosystems und dient für Netzwerkgebühren und weitere Funktionen.",
  "ka": "BNB არის BNB Chain-ის ეკოსისტემის ძირითადი აქტივი, გამოიყენება საკომისიოებისა და სხვა ფუნქციებისთვის.",
  "hy": "BNB-ն BNB Chain էկոհամակարգի հիմնական ակտիվն է, որն օգտագործվում է ցանցային վճարների և այլ գործառույթների համար։",
  "ro": "BNB este activul nativ al ecosistemului BNB Chain, folosit pentru taxe și alte funcții.",
  "fr": "Le BNB est l'actif natif de l'écosystème BNB Chain, utilisé pour les frais réseau et d'autres fonctions.",
  "es": "BNB es el activo nativo del ecosistema BNB Chain, utilizado para comisiones y otras funciones.",
  "it": "BNB è l'asset nativo dell'ecosistema BNB Chain, usato per commissioni di rete e altre funzioni.",
  "pt": "BNB é o ativo nativo do ecossistema BNB Chain, usado para taxas e outras funções.",
  "tr": "BNB, BNB Chain ekosisteminin ağ ücretleri ve diğer işlevlerde kullanılan yerel varlığıdır.",
  "el": "Το BNB είναι το εγγενές περιουσιακό στοιχείο του BNB Chain, για τέλη δικτύου και άλλες λειτουργίες.",
  "bg": "BNB е основният актив на екосистемата BNB Chain за мрежови такси и други функции.",
  "cs": "BNB je nativní aktivum ekosystému BNB Chain pro síťové poplatky a další funkce.",
  "sk": "BNB je natívne aktívum ekosystému BNB Chain na sieťové poplatky a iné funkcie.",
  "hu": "A BNB a BNB Chain ökoszisztéma natív eszköze hálózati díjakhoz és más funkciókhoz.",
  "nl": "BNB is het native activum van het BNB Chain-ecosysteem voor netwerkkosten en andere functies.",
  "sv": "BNB är BNB Chain-ekosystemets inhemska tillgång för nätverksavgifter och andra funktioner.",
  "nb": "BNB er den opprinnelige eiendelen i BNB Chain-økosystemet, for nettverksgebyrer og andre funksjoner.",
  "da": "BNB er BNB Chain-økosystemets oprindelige aktiv til netværksgebyrer og andre funktioner.",
  "fi": "BNB on BNB Chain -ekosysteemin natiivivara verkkopalkkioihin ja muihin toimintoihin.",
  "et": "BNB on BNB Chaini ökosüsteemi põhivara võrgutasudeks ja muudeks funktsioonideks.",
  "lv": "BNB ir BNB Chain ekosistēmas pamata aktīvs tīkla komisijām un citām funkcijām.",
  "lt": "BNB yra pagrindinis BNB Chain ekosistemos turtas tinklo mokesčiams ir kitoms funkcijoms.",
  "hr": "BNB je izvorna imovina ekosustava BNB Chain za mrežne naknade i druge funkcije.",
  "sr": "BNB је изворна имовина екосистема BNB Chain за мрежне накнаде и друге функције.",
  "sl": "BNB je izvorno sredstvo ekosistema BNB Chain za omrežnine in druge funkcije.",
  "mk": "BNB е основно средство на екосистемот BNB Chain за мрежни надоместоци и други функции.",
  "sq": "BNB është aktivi bazë i ekosistemit BNB Chain për tarifat e rrjetit dhe funksione të tjera.",
  "az": "BNB BNB Chain ekosisteminin şəbəkə haqları və digər funksiyalar üçün əsas aktividir.",
  "kk": "BNB — BNB Chain экожүйесінің желі комиссиялары мен басқа қызметтерге арналған негізгі активі.",
  "uz": "BNB — BNB Chain ekotizimining tarmoq to'lovlari va boshqa vazifalar uchun asosiy aktivi.",
  "zh": "BNB是BNB Chain生态系统的原生资产，用于支付网络手续费及其他生态功能。",
  "ja": "BNBはBNB Chainエコシステムのネイティブ資産で、ネットワーク手数料やその他の機能に使われます。",
  "ko": "BNB는 BNB Chain 생태계의 기본 자산으로 네트워크 수수료와 기타 기능에 사용됩니다.",
  "hi": "BNB, BNB Chain पारिस्थितिकी तंत्र की मूल संपत्ति है, जिसका उपयोग शुल्क और अन्य कार्यों के लिए होता है।",
  "id": "BNB adalah aset asli ekosistem BNB Chain untuk biaya jaringan dan berbagai fungsi lain."
 },
 "tether": {
  "en": "Tether (USDT) is a stablecoin designed to track the US dollar. Its actual traded price can differ from one dollar.",
  "ru": "Tether (USDT) — стейблкоин, предназначенный для отслеживания курса доллара США. Его фактическая рыночная цена может отличаться от одного доллара.",
  "uk": "Tether (USDT) — стейблкоїн, призначений для відстеження курсу долара США. Його фактична ринкова ціна може відрізнятися від одного долара.",
  "pl": "Tether (USDT) to stablecoin mający odwzorowywać kurs dolara USA; jego cena rynkowa może odbiegać od 1 USD.",
  "ar": "تيثر (USDT) عملة مستقرة مصممة لتتبع الدولار الأمريكي، وقد يختلف سعر تداولها عن دولار واحد.",
  "de": "Tether (USDT) ist ein Stablecoin, der den US-Dollar abbilden soll; sein Handelspreis kann von einem Dollar abweichen.",
  "ka": "Tether (USDT) არის აშშ დოლარზე მიბმული სტაბილური მონეტა; მისი საბაზრო ფასი შეიძლება ერთი დოლარისგან განსხვავდებოდეს.",
  "hy": "Tether-ը (USDT) ԱՄՆ դոլարի փոխարժեքին հետևող կայուն մետաղադրամ է. շուկայական գինը կարող է տարբերվել մեկ դոլարից։",
  "ro": "Tether (USDT) este o monedă stabilă concepută să urmărească dolarul SUA; prețul de tranzacționare poate diferi de un dolar.",
  "fr": "Tether (USDT) est un stablecoin conçu pour suivre le dollar américain ; son cours peut s'écarter d'un dollar.",
  "es": "Tether (USDT) es una moneda estable diseñada para seguir el dólar estadounidense; su precio puede diferir de un dólar.",
  "it": "Tether (USDT) è una stablecoin progettata per seguire il dollaro USA; il prezzo di mercato può differire da un dollaro.",
  "pt": "Tether (USDT) é uma moeda estável concebida para acompanhar o dólar dos EUA; o preço negociado pode diferir de um dólar.",
  "tr": "Tether (USDT), ABD dolarını takip etmesi amaçlanan bir sabit coindir; piyasa fiyatı bir dolardan farklı olabilir.",
  "el": "Το Tether (USDT) είναι stablecoin που στοχεύει στην ισοτιμία με το δολάριο ΗΠΑ· η τιμή του μπορεί να αποκλίνει από ένα δολάριο.",
  "bg": "Tether (USDT) е стабилна монета, предназначена да следва щатския долар; пазарната цена може да се различава от един долар.",
  "cs": "Tether (USDT) je stablecoin určený ke sledování amerického dolaru; tržní cena se může od jednoho dolaru lišit.",
  "sk": "Tether (USDT) je stablecoin určený na sledovanie amerického dolára; trhová cena sa môže od jedného dolára líšiť.",
  "hu": "A Tether (USDT) amerikai dollárt követő stabilcoin; piaci ára eltérhet egy dollártól.",
  "nl": "Tether (USDT) is een stablecoin die de Amerikaanse dollar volgt; de handelsprijs kan afwijken van één dollar.",
  "sv": "Tether (USDT) är en stablecoin som är avsedd att följa USA-dollarn; marknadspriset kan avvika från en dollar.",
  "nb": "Tether (USDT) er en stablecoin ment å følge amerikanske dollar; markedsprisen kan avvike fra én dollar.",
  "da": "Tether (USDT) er en stablecoin designet til at følge USA's dollar; markedsprisen kan afvige fra én dollar.",
  "fi": "Tether (USDT) on Yhdysvaltain dollaria seuraamaan tarkoitettu vakaavaluutta; markkinahinta voi poiketa yhdestä dollarista.",
  "et": "Tether (USDT) on USA dollarit järgima kavandatud stabiilne münt; turuhind võib erineda ühest dollarist.",
  "lv": "Tether (USDT) ir stabilā kriptomonēta, kas paredzēta ASV dolāra kursa atspoguļošanai; tirgus cena var atšķirties no viena dolāra.",
  "lt": "Tether (USDT) yra stabilioji kriptovaliuta, skirta sekti JAV dolerio kursą; rinkos kaina gali skirtis nuo vieno dolerio.",
  "hr": "Tether (USDT) je stabilna kriptovaluta koja prati američki dolar; tržišna cijena može odstupati od jednog dolara.",
  "sr": "Tether (USDT) је стабилна криптовалута намењена праћењу америчког долара; тржишна цена може одступати од једног долара.",
  "sl": "Tether (USDT) je stabilni kovanec, namenjen sledenju ameriškemu dolarju; tržna cena se lahko razlikuje od enega dolarja.",
  "mk": "Tether (USDT) е стабилна монета наменета да го следи американскиот долар; пазарната цена може да отстапува од еден долар.",
  "sq": "Tether (USDT) është një monedhë e qëndrueshme që synon të ndjekë dollarin amerikan; çmimi mund të ndryshojë nga një dollar.",
  "az": "Tether (USDT) ABŞ dollarını izləmək üçün nəzərdə tutulmuş stabil koindir; bazar qiyməti bir dollardan fərqlənə bilər.",
  "kk": "Tether (USDT) — АҚШ долларының бағамын қадағалауға арналған стейблкоин; нарықтық бағасы бір доллардан ауытқуы мүмкін.",
  "uz": "Tether (USDT) AQSh dollarini kuzatish uchun yaratilgan steyblkoin; bozor narxi bir dollardan farq qilishi mumkin.",
  "zh": "Tether（USDT）是一种旨在追踪美元的稳定币，其实际交易价格可能偏离1美元。",
  "ja": "Tether（USDT）は米ドルに連動するよう設計されたステーブルコインですが、実際の取引価格は1ドルからずれる場合があります。",
  "ko": "테더(USDT)는 미국 달러를 추종하도록 설계된 스테이블코인이며 실제 거래 가격은 1달러와 다를 수 있습니다.",
  "hi": "टेथर (USDT) अमेरिकी डॉलर का अनुसरण करने के लिए बनाई गई स्थिर मुद्रा है; वास्तविक बाजार मूल्य एक डॉलर से भिन्न हो सकता है।",
  "id": "Tether (USDT) adalah stablecoin yang dirancang mengikuti dolar AS; harga pasar dapat berbeda dari satu dolar."
 }
};
function create(){
 addStyle();const section=el('section');section.id='sun-crypto-rates';section.hidden=true;
 const heading=el('h3'),toolbar=el('div','scr-toolbar'),form=el('form','scr-search'),search=el('input'),submit=button(''),clear=button(''),refresh=button('');
 search.type='search';search.maxLength=180;search.autocomplete='off';submit.type='submit';form.append(search,submit,clear);toolbar.append(form,refresh);
 const status=el('div','scr-status'),statusMsg=el('span'),attribution=link('CoinLore','https://www.coinlore.com/');statusMsg.setAttribute('role','status');status.append(statusMsg,attribution);
 const detail=el('div','scr-detail');detail.hidden=true;
 const scroll=el('div','scr-scroll'),table=el('table'),thead=el('thead'),header=el('tr'),tbody=el('tbody');thead.append(header);table.append(thead,tbody);scroll.append(table);
 const pagination=el('div','scr-pagination'),prev=button(''),next=button(''),page=el('span');pagination.append(prev,page,next);
 const note=el('p');section.append(heading,toolbar,status,detail,scroll,pagination,note);
 let active=false,busy=false,query='',start=0,snapshot=null,error=false,sort='rank',asc=true,epoch=0,lastLoad=0,selected=null,selectedInfo=null,candles=null,markets=null,exchangeMap=null,detailEpoch=0,days=30,lastAttempt=0;
 let detailMarketError=false,detailInfoError=false,historyError=false;const cache=new Map(),sparkCache=new Map(),detailCache=new Map();
 const key=()=>query?'q:'+query.toLowerCase():'p:'+start;
 const pct=(v)=>el('td',v>0?'scr-up':v<0?'scr-down':'',percent(v));
 const columns=[['rank',()=> '#'],['name',()=>t()[10]],['price',()=>t()[11]+' · USD'],['one',()=> duration(1,'hour')+' %'],['day',()=> duration(24,'hour')+' %'],['week',()=> duration(7,'day')+' %'],['cap',()=>t()[12]],['volume',()=>t()[13]],['supply',()=>t()[14]],['chart',()=> duration(7,'day')+' · USD']];
 function labels(){let w=t();section.dir=lang()==='ar'?'rtl':'ltr';heading.textContent='₿ '+w[0];search.placeholder=w[1];search.setAttribute('aria-label',w[1]);submit.textContent=w[2];clear.textContent=w[3];refresh.textContent=w[4];prev.textContent=w[15];next.textContent=w[16];note.textContent=w[25];}
 function logo(c){const img=el('img','scr-logo');img.alt='';img.loading='lazy';if(/^[a-z0-9_-]{1,120}$/i.test(c.slug))img.src='https://c2.coinlore.com/img/25x25/'+encodeURIComponent(c.slug)+'.png';img.onerror=()=>img.hidden=true;return img;}
 function rowSpark(c){const holder=el('td');const item=sparkCache.get(c.id);const p=item?.prices||[];if(p.length<2){holder.textContent='—';return holder;}const graph=svg('svg',{class:'scr-spark',viewBox:'0 0 92 26','aria-label':duration(7,'day')+' · USD',role:'img'});let lo=Math.min(...p),hi=Math.max(...p),d=hi-lo||1;const pts=p.map((v,i)=>[2+i/(p.length-1)*88,24-(v-lo)/d*21].join(',')).join(' ');graph.append(svg('polyline',{points:pts,fill:'none',stroke:p.at(-1)>=p[0]?'#56d8af':'#ff8898','stroke-width':1.5}));holder.append(graph);return holder;}
 function renderList(){labels();const w=t();header.replaceChildren();for(const [k,label] of columns){const th=el('th');if(k==='chart')th.textContent=label();else{const b=button(label()+(sort===k?(asc?' ↑':' ↓'):''),()=>{if(sort===k)asc=!asc;else{sort=k;asc=k==='rank'||k==='name';}renderList();});th.setAttribute('aria-sort',sort===k?(asc?'ascending':'descending'):'none');th.append(b);}header.append(th);}
 const rows=(snapshot?.rows||[]).slice().sort((a,b)=>{let x=a[sort],y=b[sort];if(x==null)return y==null?0:1;if(y==null)return -1;return (typeof x==='string'?x.localeCompare(y):x-y)*(asc?1:-1);});
 tbody.replaceChildren();for(const c of rows){const tr=el('tr');tr.dataset.active=String(selected?.id===c.id);const coin=el('td'),b=button('',()=>choose(c),'scr-coin'),name=el('span','',c.name),symbol=el('span','scr-symbol',c.symbol);b.append(logo(c),name,symbol);coin.append(b);tr.append(el('td','',fmt(c.rank)),coin,el('td','',money(c.price)),pct(c.one),pct(c.day),pct(c.week),el('td','',money(c.cap,true)),el('td','',money(c.volume,true)),el('td','',fmt(c.supply,{notation:'compact',maximumFractionDigits:2})),rowSpark(c));tbody.append(tr);}
 if(!rows.length){const tr=el('tr'),td=el('td','',busy?w[6]:error?w[7]:w[9]);td.colSpan=10;td.style.textAlign='center';tr.append(td);tbody.append(tr);}
 const stamp=snapshot?.synced;statusMsg.textContent=error?(snapshot?w[8]:w[7]):busy?w[6]:stamp?w[5]+': '+date(stamp,true):snapshot?w[5]+': —':w[6];
 if(!error&&snapshot&&stamp&&Date.now()-Date.parse(stamp)>15*60000)statusMsg.textContent=w[8]+' · '+date(stamp,true);
 page.textContent=query?(rows.length+' / ≤20'):((start+1)+'–'+(start+rows.length)+' / '+(snapshot?.total??'—'));prev.disabled=busy||!!query||start===0;next.disabled=busy||!!query||snapshot?.next==null;refresh.disabled=busy;clear.disabled=!query&&!search.value;submit.disabled=busy;
 }
 async function spark(rows,localEpoch){const ids=rows.filter(c=>!sparkCache.has(c.id)||Date.now()-sparkCache.get(c.id).at>15*60000).map(c=>c.id);if(!ids.length||!active)return;try{const j=await request('sparklines/',{ids:ids.join(','),period:'7d'});for(const v of Object.values(j.data||{})){const p=Array.isArray(v.prices)?v.prices.map(num).filter(x=>x!==null&&x>0):[];if(validId(v.id))sparkCache.set(String(v.id),{prices:p,at:Date.now()});}if(localEpoch===epoch&&active)renderList();}catch{}}
 async function load(force=false){if(!active||busy)return;const k=key(),saved=cache.get(k);if(!force&&saved&&Date.now()-saved.checked<POLL){snapshot=saved;error=false;renderList();return;}if(force&&Date.now()-lastAttempt<5000)return;lastAttempt=Date.now();busy=true;error=false;snapshot=saved||null;const token=++epoch,reqQuery=query,reqStart=start;renderList();
 try{let j; if(reqQuery){const f=await request('search/',{q:reqQuery});const ids=(Array.isArray(f.data)?f.data:[]).filter(c=>c.type==='coin'&&validId(c.id)).map(c=>String(c.id)).slice(0,LIMIT);j=ids.length?await request('ticker/',{id:ids.join(',')}):{data:[],meta:{}};}else j=await request('tickers/',{start:reqStart,limit:LIMIT});
 if(!Array.isArray(j.data))throw Error('Invalid quotes');const rows=j.data.filter(c=>validId(c.id)).map(cleanCoin);const val={rows,synced:j.meta?.synced_at||null,total:reqQuery?rows.length:num(j.meta?.total),next:reqQuery?null:num(j.meta?.next_start),checked:Date.now()};
 cache.set(k,val);if(cache.size>24)cache.delete(cache.keys().next().value);
 if(token===epoch){snapshot=val;lastLoad=Date.now();if(selected){const same=rows.find(c=>c.id===selected.id);if(same){selected=same;renderDetail();}}}
 }catch{if(token===epoch)error=true;}finally{if(token===epoch){busy=false;renderList();if(snapshot&&!error&&active)spark(snapshot.rows,token);}}
 }
 function resetList(){detailEpoch++;selected=null;detail.hidden=true;epoch++;busy=false;error=false;snapshot=null;lastAttempt=0;load(false);}
 form.addEventListener('submit',e=>{e.preventDefault();query=search.value.trim();start=0;sort='rank';asc=true;resetList();});
 search.addEventListener('input',()=>{clear.disabled=!query&&!search.value;});
 clear.addEventListener('click',()=>{search.value='';query='';start=0;sort='rank';asc=true;resetList();});
 refresh.addEventListener('click',()=>load(true));prev.addEventListener('click',()=>{if(!busy&&start>0){start=Math.max(0,start-LIMIT);resetList();}});next.addEventListener('click',()=>{if(!busy&&snapshot?.next!=null){start=snapshot.next;resetList();}});
 function metric(label,value){const d=el('div','scr-metric');d.append(el('small','',label),el('b','',value));return d;}
 function chart(target,readout){const list=(candles||[]).slice(-days);if(!list.length){target.append(el('p','',candles===null&&!historyError?t()[6]:t()[26]));return;}
 const width=720,height=300,left=8,right=92,top=13,bottom=245,plotW=width-left-right,step=plotW/list.length,lo=Math.min(...list.map(c=>c.low)),hi=Math.max(...list.map(c=>c.high)),span=hi-lo||hi*.01||1,y=v=>bottom-(v-lo)/(span*1.08)*(bottom-top),x=i=>left+(i+.5)*step;
 const g=svg('svg',{viewBox:'0 0 '+width+' '+height,role:'img','aria-label':t()[18]});const text=(x,y,value,anchor='start')=>{const n=svg('text',{x,y,fill:'#a9bacb','font-size':11,'text-anchor':anchor});n.textContent=value;g.append(n);};
 for(let i=0;i<=4;i++){const val=lo+span*i/4,yy=y(val);g.append(svg('line',{x1:left,x2:width-right,y1:yy,y2:yy,stroke:'#314354','stroke-width':1}));text(width-right+5,yy+4,money(val));}
 const vmax=Math.max(1,...list.map(c=>c.volume||0));
 const update=c=>{readout.textContent=date(c.time)+' · O '+money(c.open)+' · H '+money(c.high)+' · L '+money(c.low)+' · C '+money(c.close)+' · V '+money(c.volume,true);};
 list.forEach((c,i)=>{const color=c.close>=c.open?'#51d2a7':'#f17c8a',xx=x(i),bw=Math.max(1,step*.64);g.append(svg('line',{x1:xx,x2:xx,y1:y(c.high),y2:y(c.low),stroke:color,'stroke-width':1}));g.append(svg('rect',{x:xx-bw/2,y:Math.min(y(c.open),y(c.close)),width:bw,height:Math.max(1,Math.abs(y(c.close)-y(c.open))),fill:color,rx:.5}));const v=Number(c.volume)||0;g.append(svg('rect',{x:xx-bw/2,y:277-v/vmax*24,width:bw,height:v/vmax*24,fill:color,opacity:.65}));const hit=svg('rect',{x:left+i*step,y:top,width:step,height:264,fill:'transparent'});hit.addEventListener('pointerenter',()=>update(c));hit.addEventListener('click',()=>update(c));g.append(hit);});
 for(const i of [...new Set([0,Math.floor((list.length-1)/2),list.length-1])])text(x(i),294,new Date(list[i].time).toLocaleDateString(lang(),{month:'short',day:'numeric',timeZone:'UTC'}),i===0?'start':i===list.length-1?'end':'middle');
 target.append(g);update(list.at(-1));const slider=el('input');slider.type='range';slider.min=0;slider.max=list.length-1;slider.value=list.length-1;slider.setAttribute('aria-label',t()[18]);slider.style.width='100%';slider.addEventListener('input',()=>update(list[Number(slider.value)]));target.append(slider);
 }
 function renderDetail(){if(!selected){detail.hidden=true;return;}detail.hidden=false;const w=t(),c=selected,d=selectedInfo||{};detail.replaceChildren();
 const top=el('div','scr-detail-top'),title=el('div','scr-detail-title');title.append(logo(c),el('strong','',c.name+' ('+c.symbol+')'));const price=el('span','scr-detail-price',money(c.price)),change=el('span',c.day>=0?'scr-up':'scr-down',percent(c.day));top.append(title,price,change,Object.assign(button('×',()=>{detailEpoch++;selected=null;detail.hidden=true;renderList();}),{title:w[3],'ariaLabel':w[3]}));detail.append(top);
 const range=el('div','scr-range');range.append(el('h4','',w[18]));for(const n of [30,90,365]){const b=button(duration(n,'day'),()=>{days=n;renderDetail();});b.setAttribute('aria-pressed',String(days===n));range.append(b);}detail.append(range);
 const chartBox=el('div','scr-chart'),readout=el('div','scr-ohlc');chart(chartBox,readout);detail.append(chartBox,readout);
 const metrics=el('div','scr-detail-grid');metrics.append(metric(w[12],money(c.cap,true)),metric(w[13],money(c.volume,true)),metric(w[14],fmt(c.supply,{maximumSignificantDigits:8})),metric(w[22],money(d.ath)),metric(w[21],date(d.startdate)),metric(w[23],Array.isArray(d.sector_ids)&&d.sector_ids.length?d.sector_ids.map(x=>String(x).replace(/-/g,' ')).join(' · '):'—'));detail.append(metrics);
 detail.append(el('h4','',w[17]));const text=desc[c.slug];if(text)detail.append(el('p','',text[lang()]||text.en));else if(typeof d.description==='string'){const original=el('p','',d.description);original.lang='en';original.dir='ltr';detail.append(el('small','','CoinLore · '+new Intl.DisplayNames([lang()],{type:'language'}).of('en')),original);}else if(!selectedInfo)detail.append(el('p','',detailInfoError?w[7]:w[6]));
 const links=el('div','scr-info-links');const site=safeUrl(d.website);if(site)links.append(link(w[20],site));if(/^[a-z0-9_-]+$/i.test(c.slug))links.append(link(w[24]+' · CoinLore','https://www.coinlore.com/coin/'+encodeURIComponent(c.slug)));detail.append(links);
 const marketTitle=el('h4','',w[19]);marketTitle.style.marginTop='10px';detail.append(marketTitle);
 if(!markets){detail.append(el('p','',detailMarketError?w[7]:w[6]));return;}
 if(!markets.length){detail.append(el('p','',w[9]));return;}if(detailMarketError&&!exchangeMap)detail.append(el('p','',w[7]));
 const wrap=el('div','scr-exchange-list'),mt=el('table'),mh=el('thead'),mr=el('tr'),mb=el('tbody');for(const label of [w[19],c.symbol+' / …',w[11]+' (USD)',w[13],w[27]])mr.append(el('th','',label));mh.append(mr);
 for(const m of markets){const tr=el('tr'),name=String(m.name||'—'),pair=String(m.base||c.symbol)+' / '+String(m.quote||'—'),u=exchangeMap?.get(name.toLocaleLowerCase());tr.append(el('td','',name),el('td','',pair),el('td','',money(m.price_usd)),el('td','',money(m.volume_usd,true)));const td=el('td');if(u)td.append(link(w[27]+' ↗',u));else td.textContent='—';tr.append(td);mb.append(tr);}mt.append(mh,mb);wrap.append(mt);detail.append(wrap);
 }
 async function choose(c){const token=++detailEpoch;selected=c;days=30;selectedInfo=null;candles=null;markets=null;historyError=detailInfoError=detailMarketError=false;let saved=detailCache.get(c.id);if(saved&&Date.now()-saved.at<10*60000){selectedInfo=saved.info;candles=saved.candles;markets=saved.markets;renderList();renderDetail();detail.scrollIntoView({block:'nearest',behavior:'smooth'});return;}
 renderList();renderDetail();detail.scrollIntoView({block:'nearest',behavior:'smooth'});
 try{const j=await request('coin/ohlcv/',{coin:c.id,limit:365});if(token!==detailEpoch)return;candles=normalizeCandles(j.data);}catch{if(token!==detailEpoch)return;historyError=true;candles=[];}renderDetail();
 try{const j=await request('coin/info/',{id:c.id});if(token!==detailEpoch)return;selectedInfo=j.data||{};}catch{if(token!==detailEpoch)return;detailInfoError=true;}renderDetail();
 try{const j=await request('coin/markets/',{id:c.id});if(token!==detailEpoch)return;markets=Array.isArray(j.data)?j.data:[];renderDetail();if(!exchangeMap){const e=await request('exchanges/');exchangeMap=new Map((Array.isArray(e.data)?e.data:[]).map(r=>[String(r.name||'').toLocaleLowerCase(),safeUrl(r.url)]).filter(r=>r[1]));}if(token===detailEpoch){detailCache.set(c.id,{at:Date.now(),info:selectedInfo,candles,markets});if(detailCache.size>16)detailCache.delete(detailCache.keys().next().value);}}catch{if(token!==detailEpoch)return;detailMarketError=true;}if(token===detailEpoch)renderDetail();
 }
 const activate=()=>{active=true;section.hidden=false;labels();load();if(selected)renderDetail();};
 const hide=()=>{active=false;section.hidden=true;};
 new MutationObserver(()=>{if(active){renderList();renderDetail();}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 setInterval(()=>{if(active&&!document.hidden&&section.getClientRects().length&&Date.now()-lastLoad>=POLL)load();},POLL);
 document.addEventListener('visibilitychange',()=>{if(active&&!document.hidden&&section.getClientRects().length)load();});
 renderList();
 return {section,activate,hide};
}
window.SunCryptoRates=Object.freeze({create,label:()=>t()[0]});
})();
