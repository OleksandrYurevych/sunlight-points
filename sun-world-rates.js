/* SunPoint — indicative international exchange rates (not the SP/MV market). */
(function () {
  'use strict';
  const BASE=['USD','EUR','GBP','CHF','UAH'];
  const DEFAULT=[...BASE,'PLN','AMD','GEL','MDL','TRY','AED','SAR','QAR','KWD','BHD','OMR','EGP','JOD'];
  const CHOSEN=['RON','JPY','CNY','CAD','MAD','TND','DZD','IQD'];
  const REPRESENTATIVE={USD:'US',EUR:'EU',GBP:'GB',CHF:'CH',UAH:'UA',PLN:'PL',AMD:'AM',GEL:'GE',MDL:'MD',TRY:'TR',AED:'AE',SAR:'SA',QAR:'QA',KWD:'KW',BHD:'BH',OMR:'OM',EGP:'EG',JOD:'JO',MAD:'MA',TND:'TN',DZD:'DZ',IQD:'IQ',XAF:'CF',XOF:'SN',XCD:'AG',XPF:'PF',ANG:'CW',XCG:'CW'};
  const CORE=[['US','USD'],['EU','EUR'],['GB','GBP'],['CH','CHF'],['UA','UAH'],['MD','MDL'],['PL','PLN'],['AM','AMD'],['GE','GEL'],['TR','TRY'],['AE','AED'],['SA','SAR'],['QA','QAR'],['KW','KWD'],['BH','BHD'],['OM','OMR'],['EG','EGP'],['JO','JOD'],['MA','MAD'],['TN','TND'],['DZ','DZD'],['IQ','IQD'],['RO','RON'],['JP','JPY'],['CN','CNY'],['CA','CAD']];
  const TERRITORIES=[['AX','EUR'],['AS','USD'],['AI','XCD'],['AW','AWG'],['BM','BMD'],['BQ','USD'],['IO','USD'],['VG','USD'],['KY','KYD'],['CW','XCG'],['FK','FKP'],['FO','DKK'],['GF','EUR'],['PF','XPF'],['GI','GIP'],['GL','DKK'],['GP','EUR'],['GU','USD'],['HK','HKD'],['IM','GBP'],['JE','GBP'],['GG','GBP'],['MO','MOP'],['MQ','EUR'],['YT','EUR'],['MS','XCD'],['NC','XPF'],['NU','NZD'],['MP','USD'],['PN','NZD'],['PR','USD'],['RE','EUR'],['BL','EUR'],['SH','SHP'],['MF','EUR'],['PM','EUR'],['SX','XCG'],['TK','NZD'],['TC','USD'],['VI','USD'],['WF','XPF'],['EH','MAD'],['XK','EUR'],['CK','NZD'],['TW','TWD']];
  // Labels correspond to the site's language selector. Country and currency names come from Intl.DisplayNames.
  const words={
    en:['World currencies','Search country or currency','1 unit of row currency','Updated','Loading rates…','Rates unavailable','Cached rates · may be outdated','Remove','Clear added','Indicative rates, updated daily. Not buy/sell quotes.','No matches','Choose a country or currency','Refresh'],
    uk:['Світові валюти','Пошук країни або валюти','1 одиниця валюти рядка','Оновлено','Завантаження курсів…','Курси недоступні','Збережені курси · можуть бути застарілими','Видалити','Очистити додані','Довідкові курси, оновлюються щодня. Не ціни купівлі чи продажу.','Нічого не знайдено','Виберіть країну або валюту','Оновити'],
    ru:['Мировые валюты','Поиск страны или валюты','1 единица валюты строки','Обновлено','Загрузка курсов…','Курсы недоступны','Сохранённые курсы · могут быть устаревшими','Удалить','Очистить добавленные','Справочные курсы, обновляются ежедневно. Не котировки покупки или продажи.','Ничего не найдено','Выберите страну или валюту','Обновить'],
    pl:['Waluty świata','Szukaj kraju lub waluty','1 jednostka waluty wiersza','Aktualizacja','Wczytywanie kursów…','Kursy niedostępne','Zapisane kursy · mogą być nieaktualne','Usuń','Wyczyść dodane','Kursy orientacyjne aktualizowane codziennie. Nie są kursami kupna ani sprzedaży.','Brak wyników','Wybierz kraj lub walutę','Odśwież'],
    ar:['عملات العالم','ابحث عن دولة أو عملة','وحدة واحدة من عملة الصف','آخر تحديث','جارٍ تحميل الأسعار…','الأسعار غير متاحة','أسعار محفوظة · قد تكون قديمة','إزالة','مسح المضافة','أسعار استرشادية تُحدّث يومياً وليست أسعار شراء أو بيع.','لا نتائج','اختر دولة أو عملة','تحديث'],
    de:['Weltwährungen','Land oder Währung suchen','1 Einheit der Zeilenwährung','Aktualisiert','Kurse werden geladen…','Kurse nicht verfügbar','Gespeicherte Kurse · ggf. veraltet','Entfernen','Zusätze löschen','Richtkurse, täglich aktualisiert. Keine Kauf- oder Verkaufskurse.','Keine Ergebnisse','Land oder Währung wählen','Aktualisieren'],
    ka:['მსოფლიოს ვალუტები','ქვეყნის ან ვალუტის ძებნა','მწკრივის ვალუტის 1 ერთეული','განახლდა','კურსები იტვირთება…','კურსები მიუწვდომელია','შენახული კურსები · შესაძლოა მოძველებული','ამოშლა','დამატებულის გასუფთავება','საცნობარო კურსები ყოველდღიურად განახლდება. არა ყიდვა-გაყიდვის კურსები.','შედეგები არ არის','აირჩიეთ ქვეყანა ან ვალუტა','განახლება'],
    hy:['Աշխարհի արժույթներ','Որոնել երկիր կամ արժույթ','Տողի արժույթի 1 միավոր','Թարմացվել է','Փոխարժեքները բեռնվում են…','Փոխարժեքներն անհասանելի են','Պահված փոխարժեքները կարող են հնացած լինել','Հեռացնել','Մաքրել ավելացվածները','Տեղեկատվական օրական փոխարժեքներ, ոչ առքի կամ վաճառքի գներ։','Արդյունք չկա','Ընտրեք երկիր կամ արժույթ','Թարմացնել'],
    ro:['Valute mondiale','Caută țara sau valuta','1 unitate din valuta rândului','Actualizat','Se încarcă cursurile…','Cursuri indisponibile','Cursuri salvate · posibil învechite','Elimină','Șterge adăugate','Cursuri indicative, actualizate zilnic. Nu sunt cotații de cumpărare sau vânzare.','Niciun rezultat','Alege țara sau valuta','Actualizează'],
    fr:['Devises mondiales','Chercher un pays ou une devise','1 unité de la devise de la ligne','Mis à jour','Chargement des cours…','Cours indisponibles','Cours enregistrés · peut-être anciens','Retirer','Effacer les ajouts','Cours indicatifs actualisés chaque jour. Pas de prix d’achat ni de vente.','Aucun résultat','Choisir un pays ou une devise','Actualiser'],
    es:['Divisas mundiales','Buscar país o moneda','1 unidad de la moneda de la fila','Actualizado','Cargando tipos…','Tipos no disponibles','Tipos guardados · quizá obsoletos','Quitar','Borrar añadidos','Tipos orientativos actualizados a diario. No son precios de compra ni venta.','Sin resultados','Elige país o moneda','Actualizar'],
    it:['Valute mondiali','Cerca paese o valuta','1 unità della valuta della riga','Aggiornato','Caricamento tassi…','Tassi non disponibili','Tassi salvati · forse non aggiornati','Rimuovi','Cancella aggiunte','Tassi indicativi aggiornati ogni giorno. Non sono prezzi di acquisto o vendita.','Nessun risultato','Scegli paese o valuta','Aggiorna'],
    pt:['Moedas mundiais','Pesquisar país ou moeda','1 unidade da moeda da linha','Atualizado','A carregar câmbios…','Câmbios indisponíveis','Câmbios guardados · podem estar desatualizados','Remover','Limpar adicionados','Taxas indicativas atualizadas diariamente. Não são preços de compra ou venda.','Sem resultados','Escolha país ou moeda','Atualizar'],
    tr:['Dünya para birimleri','Ülke veya para birimi ara','Satır para biriminin 1 birimi','Güncellendi','Kurlar yükleniyor…','Kurlar kullanılamıyor','Kayıtlı kurlar · eski olabilir','Kaldır','Eklenenleri temizle','Her gün güncellenen gösterge kurları. Alış veya satış fiyatı değildir.','Sonuç yok','Ülke veya para birimi seç','Yenile'],
    el:['Παγκόσμια νομίσματα','Αναζήτηση χώρας ή νομίσματος','1 μονάδα νομίσματος γραμμής','Ενημερώθηκε','Φόρτωση ισοτιμιών…','Μη διαθέσιμες ισοτιμίες','Αποθηκευμένες ισοτιμίες · ίσως παλιές','Αφαίρεση','Εκκαθάριση προσθηκών','Ενδεικτικές ημερήσιες ισοτιμίες, όχι τιμές αγοράς ή πώλησης.','Χωρίς αποτελέσματα','Επιλέξτε χώρα ή νόμισμα','Ανανέωση'],
    bg:['Световни валути','Търсене на държава или валута','1 единица от валутата на реда','Обновено','Зареждане на курсове…','Курсовете са недостъпни','Запазени курсове · може да са остарели','Премахни','Изчисти добавените','Справочни курсове, обновявани ежедневно. Не са цени за покупка или продажба.','Няма резултати','Изберете държава или валута','Обнови'],
    cs:['Světové měny','Hledat zemi nebo měnu','1 jednotka měny řádku','Aktualizováno','Načítání kurzů…','Kurzy nedostupné','Uložené kurzy · mohou být zastaralé','Odebrat','Vymazat přidané','Orientační kurzy aktualizované denně. Nejde o nákupní ani prodejní ceny.','Žádné výsledky','Vyberte zemi nebo měnu','Obnovit'],
    sk:['Svetové meny','Hľadať krajinu alebo menu','1 jednotka meny riadka','Aktualizované','Načítavanie kurzov…','Kurzy nedostupné','Uložené kurzy · môžu byť neaktuálne','Odstrániť','Vymazať pridané','Orientačné kurzy aktualizované denne. Nie sú nákupnými ani predajnými cenami.','Žiadne výsledky','Vyberte krajinu alebo menu','Obnoviť'],
    hu:['A világ valutái','Ország vagy valuta keresése','A sor valutájának 1 egysége','Frissítve','Árfolyamok betöltése…','Árfolyamok nem érhetők el','Mentett árfolyamok · elavultak lehetnek','Eltávolítás','Hozzáadottak törlése','Naponta frissített tájékoztató árfolyamok, nem vételi vagy eladási árak.','Nincs találat','Válassz országot vagy valutát','Frissítés'],
    nl:['Wereldvaluta','Zoek land of valuta','1 eenheid van de rijvaluta','Bijgewerkt','Koersen laden…','Koersen niet beschikbaar','Opgeslagen koersen · mogelijk verouderd','Verwijderen','Toevoegingen wissen','Indicatieve koersen, dagelijks bijgewerkt. Geen koop- of verkoopprijzen.','Geen resultaten','Kies land of valuta','Vernieuwen'],
    sv:['Världsvalutor','Sök land eller valuta','1 enhet av radens valuta','Uppdaterad','Läser in kurser…','Kurser saknas','Sparade kurser · kan vara inaktuella','Ta bort','Rensa tillagda','Vägledande kurser uppdateras dagligen. Inte köp- eller säljkurser.','Inga resultat','Välj land eller valuta','Uppdatera'],
    nb:['Verdens valutaer','Søk land eller valuta','1 enhet av radens valuta','Oppdatert','Laster kurser…','Kurser utilgjengelige','Lagrede kurser · kan være utdaterte','Fjern','Fjern tillagte','Veiledende kurser oppdateres daglig. Ikke kjøps- eller salgskurser.','Ingen treff','Velg land eller valuta','Oppdater'],
    da:['Verdens valutaer','Søg land eller valuta','1 enhed af rækkens valuta','Opdateret','Indlæser kurser…','Kurser utilgængelige','Gemte kurser · kan være forældede','Fjern','Ryd tilføjede','Vejledende kurser opdateret dagligt. Ikke købs- eller salgspriser.','Ingen resultater','Vælg land eller valuta','Opdater'],
    fi:['Maailman valuutat','Hae maata tai valuuttaa','1 yksikkö rivin valuuttaa','Päivitetty','Kursseja ladataan…','Kurssit eivät ole saatavilla','Tallennetut kurssit · voivat olla vanhentuneita','Poista','Tyhjennä lisätyt','Suuntaa antavat päivittäiset kurssit, eivät osto- tai myyntikursseja.','Ei tuloksia','Valitse maa tai valuutta','Päivitä'],
    et:['Maailma valuutad','Otsi riiki või valuutat','1 ühik rea valuutat','Uuendatud','Kursid laaditakse…','Kursid pole saadaval','Salvestatud kursid · võivad olla aegunud','Eemalda','Tühjenda lisatud','Iga päev uuendatavad võrdluskursid, mitte ostu- ega müügikursid.','Tulemusi pole','Vali riik või valuuta','Uuenda'],
    lv:['Pasaules valūtas','Meklēt valsti vai valūtu','1 rindas valūtas vienība','Atjaunināts','Ielādē kursus…','Kursi nav pieejami','Saglabātie kursi · var būt novecojuši','Noņemt','Notīrīt pievienotos','Indikatīvie dienas kursi, nevis pirkšanas vai pārdošanas cenas.','Nav rezultātu','Izvēlies valsti vai valūtu','Atjaunināt'],
    lt:['Pasaulio valiutos','Ieškoti šalies ar valiutos','1 eilutės valiutos vienetas','Atnaujinta','Įkeliami kursai…','Kursai nepasiekiami','Išsaugoti kursai · gali būti pasenę','Pašalinti','Išvalyti pridėtus','Orientaciniai kursai, atnaujinami kasdien. Ne pirkimo ar pardavimo kainos.','Nėra rezultatų','Pasirinkite šalį ar valiutą','Atnaujinti'],
    hr:['Svjetske valute','Traži državu ili valutu','1 jedinica valute retka','Ažurirano','Učitavanje tečajeva…','Tečajevi nedostupni','Spremljeni tečajevi · mogu biti zastarjeli','Ukloni','Očisti dodano','Informativni tečajevi ažurirani dnevno, ne kupovni ili prodajni.','Nema rezultata','Odaberi državu ili valutu','Osvježi'],
    sr:['Светске валуте','Претражи државу или валуту','1 јединица валуте реда','Ажурирано','Учитавање курсева…','Курсеви недоступни','Сачувани курсеви · можда застарели','Уклони','Обриши додате','Дневни информативни курсеви, не куповни или продајни.','Нема резултата','Изабери државу или валуту','Освежи'],
    sl:['Svetovne valute','Poišči državo ali valuto','1 enota valute vrstice','Posodobljeno','Nalaganje tečajev…','Tečaji niso na voljo','Shranjeni tečaji · morda zastareli','Odstrani','Počisti dodane','Okvirni dnevni tečaji, ne nakupne ali prodajne cene.','Ni rezultatov','Izberi državo ali valuto','Osveži'],
    mk:['Светски валути','Пребарај држава или валута','1 единица од валутата на редот','Ажурирано','Се вчитуваат курсеви…','Курсевите се недостапни','Зачувани курсеви · може да се застарени','Отстрани','Исчисти додадени','Информативни дневни курсеви, не куповни или продажни цени.','Нема резултати','Избери држава или валута','Освежи'],
    sq:['Valutat botërore','Kërko shtet ose valutë','1 njësi e valutës së rreshtit','Përditësuar','Po ngarkohen kurset…','Kurset nuk disponohen','Kurset e ruajtura · mund të jenë të vjetruara','Hiq','Pastro të shtuarat','Kurse orientuese ditore, jo çmime blerjeje ose shitjeje.','Nuk ka rezultate','Zgjidh shtet ose valutë','Rifresko'],
    az:['Dünya valyutaları','Ölkə və ya valyuta axtar','Sətir valyutasının 1 vahidi','Yenilənib','Məzənnələr yüklənir…','Məzənnələr əlçatan deyil','Saxlanmış məzənnələr · köhnə ola bilər','Sil','Əlavələri təmizlə','Gündəlik yenilənən məlumat xarakterli məzənnələr, alış və satış qiymətləri deyil.','Nəticə yoxdur','Ölkə və ya valyuta seç','Yenilə'],
    kk:['Әлем валюталары','Елді немесе валютаны іздеу','Жол валютасының 1 бірлігі','Жаңартылды','Бағамдар жүктелуде…','Бағамдар қолжетімсіз','Сақталған бағамдар · ескірген болуы мүмкін','Жою','Қосылғандарды тазалау','Күн сайын жаңартылатын анықтамалық бағамдар, сатып алу не сату бағасы емес.','Нәтиже жоқ','Елді немесе валютаны таңдаңыз','Жаңарту'],
    uz:['Jahon valyutalari','Mamlakat yoki valyutani qidirish','Qator valyutasining 1 birligi','Yangilandi','Kurslar yuklanmoqda…','Kurslar mavjud emas','Saqlangan kurslar · eskirgan bo‘lishi mumkin','Olib tashlash','Qo‘shilganlarni tozalash','Har kuni yangilanadigan ma’lumot kurslari, sotib olish yoki sotish narxlari emas.','Natija yo‘q','Mamlakat yoki valyutani tanlang','Yangilash'],
    zh:['世界货币','搜索国家或货币','每行货币的 1 单位','更新于','正在加载汇率…','汇率不可用','缓存汇率 · 可能已过时','移除','清除添加项','每日更新的参考汇率，并非买入或卖出报价。','无结果','选择国家或货币','刷新'],
    ja:['世界の通貨','国または通貨を検索','行の通貨 1 単位','更新日時','為替レートを読み込み中…','レートを取得できません','保存済みレート · 古い場合があります','削除','追加分を消去','毎日更新の参考レート。売買価格ではありません。','結果なし','国または通貨を選択','更新'],
    ko:['세계 통화','국가 또는 통화 검색','행 통화 1단위','업데이트','환율 로딩 중…','환율을 사용할 수 없음','저장된 환율 · 오래되었을 수 있음','제거','추가 항목 지우기','매일 갱신되는 참고 환율이며 매수·매도 가격이 아닙니다.','결과 없음','국가 또는 통화 선택','새로 고침'],
    hi:['विश्व मुद्राएँ','देश या मुद्रा खोजें','पंक्ति की मुद्रा की 1 इकाई','अपडेट','दरें लोड हो रही हैं…','दरें उपलब्ध नहीं','सहेजी गई दरें · पुरानी हो सकती हैं','हटाएँ','जोड़ी गई साफ़ करें','रोज़ अपडेट होने वाली सांकेतिक दरें, खरीद या बिक्री भाव नहीं।','कोई परिणाम नहीं','देश या मुद्रा चुनें','रीफ़्रेश'],
    id:['Mata uang dunia','Cari negara atau mata uang','1 unit mata uang baris','Diperbarui','Memuat kurs…','Kurs tidak tersedia','Kurs tersimpan · mungkin sudah lama','Hapus','Bersihkan tambahan','Kurs indikatif diperbarui setiap hari, bukan harga beli atau jual.','Tidak ada hasil','Pilih negara atau mata uang','Segarkan']
  };
  const lang=()=> (document.documentElement.lang||'en').split('-')[0];
  const labels=()=>words[lang()]||words.en;
  const node=(tag,txt,cls)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;if(cls)e.className=cls;return e;};
  const fmtName=(type,code,language=lang())=>{try{return new Intl.DisplayNames([language],{type}).of(code)||code;}catch{return code;}};
  const symbol=(code)=>{try{return new Intl.NumberFormat(lang(),{style:'currency',currency:code,currencyDisplay:'narrowSymbol'}).formatToParts(0).find(p=>p.type==='currency')?.value||code;}catch{return code;}};
  function buildCountries(){
    const mapped=new Map([...CORE,...(window.SunWorldCurrencies?.countries||[]),...TERRITORIES]);
    const rows=[...mapped].map(([region,code])=>({region,code}));
    for(const [region,codes] of Object.entries(window.SunWorldCurrencies?.extras||{}))for(const code of codes)if(!rows.some(r=>r.region===region&&r.code===code))rows.push({region,code});
    return rows;
  }
  const validRate=(v)=>typeof v==='number'&&Number.isFinite(v)&&v>0;
  const cross=(rates,from,to)=>validRate(rates?.[from])&&validRate(rates?.[to])?rates[to]/rates[from]:null;
  const validData=d=>d?.result==='success'&&d.base_code==='USD'&&validRate(d.rates?.USD)&&BASE.every(c=>validRate(d.rates[c]))&&Number.isFinite(d.time_last_update_unix)&&Number.isFinite(d.time_next_update_unix);
  function flag(region){
    if(!region)return node('span','🌐','swfx-flag');if(String(region).toUpperCase()==='RU')return node('span','RU','swfx-flag');
    const wrap=node('span',undefined,'swfx-flag'),img=node('img');img.alt='';img.loading='lazy';img.src='https://flagcdn.com/w40/'+region.toLowerCase()+'.png';img.onerror=()=>{wrap.textContent=/^[A-Z]{2}$/.test(region)?[...region].map(c=>String.fromCodePoint(127397+c.charCodeAt(0))).join(''):'🌐';};wrap.append(img);return wrap;
  }
  function installStyles(){
    if(document.getElementById('swfx-style'))return;
    const style=node('style');style.id='swfx-style';style.textContent=`
    #sun-world-rates{padding:12px;border:1px solid #806c37;border-radius:12px;margin:0 0 14px;background:var(--panel,#1c222b);min-width:0}
    #sun-world-rates[hidden],#sun-world-rates [hidden]{display:none!important}
    #sun-world-rates h3{margin:0;font-size:clamp(15px,2.2vw,20px);color:#f2cf89}
    #sun-world-rates .swfx-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:8px}
    #sun-world-rates .swfx-note{font-size:11px;line-height:1.5;margin:8px 0 0;color:inherit;opacity:.85;overflow-wrap:anywhere}
    #sun-world-rates .swfx-note a{color:#e4bb65}
    #sun-world-rates .swfx-controls{display:flex;gap:5px;align-items:center;flex-wrap:wrap;margin-bottom:8px}
    #sun-world-rates button{font:inherit;font-size:12px;min-height:30px;padding:4px 7px;border-radius:6px;background:#202832;color:#e7e9ed;border:1px solid #58616f;cursor:pointer;width:auto;margin:0;box-shadow:none}
    #sun-world-rates button:hover,#sun-world-rates button:focus-visible{border-color:#e4bb65;color:#f2cf89}
    #sun-world-rates button:disabled{opacity:.6;cursor:default}
    #sun-world-rates .swfx-searchwrap{position:relative;flex:1 1 170px;min-width:0}
    #sun-world-rates .swfx-search{width:100%;box-sizing:border-box;font:inherit;font-size:13px;padding:7px 9px;margin:0;background:#0c131d;color:#e7e9ed;border:1px solid #58616f;border-radius:6px}
    #sun-world-rates .swfx-results{position:absolute;z-index:20;inset-inline:0;top:100%;max-height:250px;overflow:auto;background:#171e29;border:1px solid #806c37;border-radius:7px;padding:4px;box-shadow:0 8px 20px #0008}
    #sun-world-rates .swfx-results button{display:flex;align-items:center;gap:6px;text-align:start;width:100%;background:transparent;border:0;padding:6px}
    #sun-world-rates .swfx-results button:hover{background:#343045}
    #sun-world-rates .swfx-results span:last-child{min-width:0;overflow-wrap:anywhere}
    #sun-world-rates .swfx-flag{display:inline-flex;width:22px;flex:0 0 22px;align-items:center;justify-content:center;font-size:15px}
    #sun-world-rates .swfx-flag img{width:21px;height:15px;object-fit:contain}
    #sun-world-rates .swfx-tablewrap{overflow:auto;max-width:100%;min-width:0;max-height:480px;background:#0c131d;border:1px solid #303b49;border-radius:8px;overscroll-behavior-inline:contain}
    #sun-world-rates table{width:100%;border-collapse:separate;border-spacing:0;font-size:clamp(11px,1.6vw,13px);font-variant-numeric:tabular-nums;color:#e6e9ed;text-align:right;margin:0;min-width:100%;width:max-content;table-layout:auto}
    #sun-world-rates th,#sun-world-rates td{padding:8px 9px;min-width:84px;border-bottom:1px solid #303b49;border-inline-end:1px solid #24313d;white-space:nowrap}
    #sun-world-rates thead th{color:#f2cf89;background:#17212d;position:sticky;top:0;z-index:2;text-align:center}
    #sun-world-rates tbody th{position:sticky;inset-inline-start:0;text-align:start;background:#17212d;z-index:1;color:#f2cf89;font-weight:600}
    #sun-world-rates thead th:first-child{min-width:105px;inset-inline-start:0;z-index:3;text-align:start;max-width:125px;white-space:normal;font-size:11px}
    #sun-world-rates tr:last-child>*{border-bottom:0}
    #sun-world-rates .swfx-header,#sun-world-rates .swfx-rowlabel{display:flex;gap:4px;align-items:center;white-space:nowrap}
    #sun-world-rates .swfx-header{justify-content:center}
    #sun-world-rates .swfx-symbol{font-weight:400;opacity:.7;font-size:10px}
    #sun-world-rates td.swfx-self{color:#8794a0}
    #sun-world-rates td.swfx-missing{color:#a7aeb9}
    #sun-world-rates .swfx-remove{padding:0 4px;min-height:20px;font-size:12px;line-height:20px}
    #sun-world-rates .swfx-status{font-size:11px;opacity:.9;line-height:1.4;flex:1;text-align:end}
    #sun-world-rates .swfx-status[data-stale=true]{color:#f2cf89;opacity:1}
    @media(max-width:480px){#sun-world-rates{padding:8px}#sun-world-rates .swfx-tablewrap{max-height:420px}#sun-world-rates th,#sun-world-rates td{padding:7px 6px;min-width:75px}#sun-world-rates thead th:first-child{min-width:98px}#sun-world-rates .swfx-searchwrap{flex-basis:100%}#sun-world-rates button{min-height:34px}}
    `;
    document.head.append(style);
  }
  function create(){
    installStyles();
    const section=node('section');section.id='sun-world-rates';section.hidden=true;
    const title=node('h3'),top=node('div',undefined,'swfx-top'),status=node('span',undefined,'swfx-status');
    status.setAttribute('role','status');const refresh=node('button','↻');refresh.type='button';
    top.append(title,status,refresh);
    const controls=node('div',undefined,'swfx-controls'),searchWrap=node('div',undefined,'swfx-searchwrap'),search=node('input',undefined,'swfx-search'),results=node('div',undefined,'swfx-results');
    search.type='search';search.autocomplete='off';search.setAttribute('aria-controls','swfx-results');search.setAttribute('aria-expanded','false');results.id='swfx-results';results.hidden=true;searchWrap.append(search,results);
    const clear=node('button');clear.type='button';controls.append(searchWrap);
    const quick=CHOSEN.map(code=>{const b=node('button',code);b.type='button';b.onclick=()=>add(code,representative(code));controls.append(b);return [code,b];});controls.append(clear);
    const wrap=node('div',undefined,'swfx-tablewrap'),table=node('table');table.dir='ltr';wrap.tabIndex=0;wrap.append(table);
    const note=node('p',undefined,'swfx-note'),noteText=node('span'),source=node('a','Rates By Exchange Rate API');source.href='https://www.exchangerate-api.com';source.target='_blank';source.rel='noopener noreferrer';note.append(noteText,document.createTextNode(' · '),source);
    section.append(top,controls,wrap,note);
    const CACHE='sunpoints.worldRates.v1',PREF='sunpoints.worldRates.extra.v1';
    let data=null,added=[],busy=false,failed=false,lastAttempt=0;
    try{const raw=JSON.parse(localStorage.getItem(CACHE)||'null');if(validData(raw))data=raw;const saved=JSON.parse(localStorage.getItem(PREF)||'[]');if(Array.isArray(saved))added=saved.filter(x=>x&&/^[A-Z]{3}$/.test(x.code)&&!DEFAULT.includes(x.code)&&(!x.region||/^[A-Z]{2}$/.test(x.region))).filter((x,i,a)=>a.findIndex(y=>y.code===x.code)===i).slice(0,160);}catch{}
    const selected=()=>[...DEFAULT.map(code=>({code,region:REPRESENTATIVE[code]})),...added];
    function representative(code){return REPRESENTATIVE[code]||buildCountries().find(r=>r.code===code)?.region||'';}
    function save(){try{localStorage.setItem(PREF,JSON.stringify(added));}catch{}}
    function add(code,region){if(!/^[A-Z]{3}$/.test(code))return;const old=added.find(x=>x.code===code);if(old&&region){old.region=region;save();}else if(!selected().some(x=>x.code===code)){added.push({code,region:region||representative(code)});save();}search.value='';hideResults();render();}
    clear.onclick=()=>{added=[];save();render();};
    const format=(v)=>v===null?'—':v===1?'1':new Intl.NumberFormat(lang(),v<0.0001?{maximumSignificantDigits:5}:{maximumFractionDigits:v<1?5:v<100?4:2}).format(v);
    function renderTable(){
      const columns=selected();
      const head=node('thead'),hr=node('tr'),first=node('th',labels()[2]);first.scope='col';hr.append(first);
      for(const {code,region} of columns){const name=fmtName('currency',code),th=node('th'),d=node('div',undefined,'swfx-header');th.scope='col';th.title=name;d.append(flag(region),node('span',code),node('small',symbol(code),'swfx-symbol'));th.append(d);hr.append(th);}head.append(hr);
      const body=node('tbody');
      for(const {code,region} of selected()){
        const tr=node('tr'),th=node('th'),label=node('div',undefined,'swfx-rowlabel');th.scope='row';th.title=[region?fmtName('region',region):'',fmtName('currency',code)].filter(Boolean).join(' · ');
        label.append(flag(region),node('span','1 '+code));if(!DEFAULT.includes(code)){const b=node('button','×','swfx-remove');b.type='button';b.title=b.getAttribute('aria-label')||labels()[7]+' '+code;b.setAttribute('aria-label',b.title);b.onclick=()=>{added=added.filter(x=>x.code!==code);save();render();};label.append(b);}th.append(label);tr.append(th);
        for(const {code:target} of columns){const v=cross(data?.rates,code,target),td=node('td',format(v));if(code===target)td.className='swfx-self';else if(v===null){td.className='swfx-missing';td.title=labels()[5];}tr.append(td);}body.append(tr);
      }
      table.replaceChildren(head,body);
    }
    function render(){
      const w=labels();section.dir=lang()==='ar'?'rtl':'ltr';title.textContent='🌐 '+w[0];search.placeholder=w[1];search.setAttribute('aria-label',w[1]);results.setAttribute('aria-label',w[11]);clear.textContent=w[8];clear.hidden=!added.length;
      refresh.title=w[12];refresh.setAttribute('aria-label',w[12]);refresh.disabled=busy;
      for(const [code,b] of quick){b.title=fmtName('currency',code);b.disabled=selected().some(x=>x.code===code);}
      const stale=!!data&&Date.now()/1000>=data.time_next_update_unix;
      status.dataset.stale=String(stale||failed);status.textContent=busy?w[4]:data?(w[3]+': '+new Date(data.time_last_update_unix*1000).toLocaleString(lang(),{dateStyle:'medium',timeStyle:'short'})+((stale||failed)?' · '+w[6]:'')):w[5];
      noteText.textContent=w[9];wrap.setAttribute('aria-label',w[0]);table.setAttribute('aria-label',w[0]+' · '+w[2]);renderTable();
      if(!results.hidden)renderResults();
    }
    function hideResults(){results.hidden=true;search.setAttribute('aria-expanded','false');}
    function renderResults(){
      const w=labels(),q=search.value.trim().toLocaleLowerCase(lang()),countries=buildCountries(),countryCodes=new Set(countries.map(r=>r.code));
      const currencyCodes=new Set([...DEFAULT,...CHOSEN,...countryCodes,...Object.keys(data?.rates||{})]);
      const candidates=[];
      for(const code of currencyCodes){const region=representative(code),name=fmtName('currency',code),hay=[code,name,fmtName('currency',code,'en')].join(' ').toLocaleLowerCase(lang());if(q&&hay.includes(q))candidates.push({code,region,label:code+' · '+name,score:code.toLowerCase()===q?0:1});}
      for(const r of countries){const name=fmtName('region',r.region),currency=fmtName('currency',r.code),hay=[r.region,name,fmtName('region',r.region,'en'),r.code,currency].join(' ').toLocaleLowerCase(lang());if(!q||hay.includes(q))candidates.push({...r,label:name+' · '+r.code+' · '+currency,score:q&&r.region.toLowerCase()===q?0:2});}
      candidates.sort((a,b)=>a.score-b.score||a.label.localeCompare(b.label,lang()));
      results.replaceChildren();for(const item of candidates.slice(0,q?100:250)){const b=node('button');b.type='button';b.append(flag(item.region),node('span',item.label));b.onclick=()=>add(item.code,item.region);results.append(b);}
      if(!results.childElementCount)results.append(node('p',w[10],'swfx-note'));
    }
    function showResults(){results.hidden=false;search.setAttribute('aria-expanded','true');renderResults();}
    search.addEventListener('focus',showResults);search.addEventListener('input',showResults);
    section.addEventListener('focusout',e=>{if(!searchWrap.contains(e.relatedTarget))hideResults();});
    section.addEventListener('keydown',e=>{if(e.key==='Escape'){hideResults();search.blur();}else if(e.target===search&&e.key==='ArrowDown'&&!results.hidden){e.preventDefault();results.querySelector('button')?.focus();}else if(e.target===search&&e.key==='Enter'&&!results.hidden){e.preventDefault();results.querySelector('button')?.click();}});
    document.addEventListener('pointerdown',e=>{if(!searchWrap.contains(e.target))hideResults();});
    async function load(){
      if(busy)return;const now=Date.now();
      if(data&&now/1000<data.time_next_update_unix){failed=false;render();return;}
      if(lastAttempt&&now-lastAttempt<3600000){render();return;}
      lastAttempt=now;busy=true;failed=false;render();
      let timer;
      try{const controller=new AbortController();timer=setTimeout(()=>controller.abort(),12000);const res=await fetch('https://open.er-api.com/v6/latest/USD',{signal:controller.signal,credentials:'omit',cache:'no-cache'});if(!res.ok)throw Error('HTTP '+res.status);const value=await res.json();if(!validData(value))throw Error('Invalid FX data');data=value;try{localStorage.setItem(CACHE,JSON.stringify(value));}catch{}}
      catch{failed=true;}finally{clearTimeout(timer);busy=false;render();}
    }
    refresh.onclick=()=>load();
    new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    const activate=()=>{section.hidden=false;render();load();};
    document.addEventListener('DOMContentLoaded',()=>{render();},{once:true});
    setInterval(()=>{if(!section.hidden&&!document.hidden&&!section.closest('[hidden]'))load();},900000);
    render();return {section,activate,hide:()=>{section.hidden=true;hideResults();}};
  }
  window.SunWorldRates=Object.freeze({create,label:()=>words[lang()]?.[0]||words.en[0]});
})();
