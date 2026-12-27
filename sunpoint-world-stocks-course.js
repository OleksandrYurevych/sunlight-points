/* Sun Finance Academy — World Stocks; educational examples only, no order execution. */
(function(){'use strict';
const copy={
 "en": {
  "name": "World Stocks",
  "desc": "Understand shares, global exchanges and investing risks through numerical examples.",
  "study": "Study course",
  "resume": "Continue course",
  "review": "Review lessons",
  "progress": "Course progress",
  "of": "of",
  "completed": "Completed",
  "locked": "Complete the previous lesson to unlock",
  "risk": "Education only • No real-money orders or profit guarantees",
  "theory": "💡 Understand",
  "practice": "🧮 Practice on paper",
  "check": "✅ Quick check",
  "correct": "Correct! Lesson completed.",
  "wrong": "Not quite. Review the explanation and try again.",
  "previous": "Previous",
  "next": "Next lesson",
  "finish": "Course completed!",
  "finishText": "You have completed the introductory course. Keep learning and verify financial products before investing. This is not a professional certification.",
  "local": "Progress is saved in this browser for your profile.",
  "close": "Close course",
  "total": "10 lessons",
  "practical": "Investing fundamentals",
  "share": "Share",
  "copyLink": "Copy link",
  "copied": "Link copied",
  "sources": "📚 Official learning sources",
  "fallback": "This course is currently available in English, Ukrainian and Russian."
 },
 "uk": {
  "name": "Світові акції",
  "desc": "Дізнайтеся, як працюють акції, світові біржі та інвестиційні ризики, на числових прикладах.",
  "study": "Вивчати курс",
  "resume": "Продовжити курс",
  "review": "Повторити уроки",
  "progress": "Прогрес курсу",
  "of": "з",
  "completed": "Завершено",
  "locked": "Завершіть попередній урок, щоб відкрити цей",
  "risk": "Лише навчання • Без реальних ордерів і гарантій прибутку",
  "theory": "💡 Розберімося",
  "practice": "🧮 Практичне завдання",
  "check": "✅ Самоперевірка",
  "correct": "Правильно! Урок завершено.",
  "wrong": "Не зовсім. Перечитайте пояснення й спробуйте ще раз.",
  "previous": "Попередній",
  "next": "Наступний урок",
  "finish": "Курс завершено!",
  "finishText": "Ви пройшли вступний курс. Продовжуйте навчатися й перевіряйте фінансові продукти перед інвестуванням. Це не професійна сертифікація.",
  "local": "Прогрес зберігається в цьому браузері для вашого профілю.",
  "close": "Закрити курс",
  "total": "10 уроків",
  "practical": "Основи інвестування",
  "share": "Поділитися",
  "copyLink": "Копіювати посилання",
  "copied": "Посилання скопійовано",
  "sources": "📚 Офіційні навчальні джерела",
  "fallback": "Курс поки доступний англійською, українською та російською."
 },
 "ru": {
  "name": "Мировые акции",
  "desc": "Разберитесь, как работают акции, мировые биржи и инвестиционные риски, на числовых примерах.",
  "study": "Изучать курс",
  "resume": "Продолжить курс",
  "review": "Повторить уроки",
  "progress": "Прогресс курса",
  "of": "из",
  "completed": "Завершено",
  "locked": "Завершите предыдущий урок, чтобы открыть этот",
  "risk": "Только обучение • Без реальных ордеров и гарантий прибыли",
  "theory": "💡 Разберёмся",
  "practice": "🧮 Практическое задание",
  "check": "✅ Самопроверка",
  "correct": "Правильно! Урок завершён.",
  "wrong": "Не совсем. Перечитайте объяснение и попробуйте снова.",
  "previous": "Предыдущий",
  "next": "Следующий урок",
  "finish": "Курс завершён!",
  "finishText": "Вы прошли вводный курс. Продолжайте учиться и проверяйте финансовые продукты перед инвестированием. Это не профессиональная сертификация.",
  "local": "Прогресс сохраняется в этом браузере для вашего профиля.",
  "close": "Закрыть курс",
  "total": "10 уроков",
  "practical": "Основы инвестирования",
  "share": "Поделиться",
  "copyLink": "Копировать ссылку",
  "copied": "Ссылка скопирована",
  "sources": "📚 Официальные учебные источники",
  "fallback": "Курс пока доступен на английском, украинском и русском."
 }
};
const lessons={
 "en": [
  [
   "🏢 What is a share?",
   "A share represents a small ownership interest in a company. Common shareholders may vote and receive declared dividends; different share classes have different rights. A stock is not a bank deposit: its market value can fall to zero.",
   "A company has 10,000 equal common shares. You own 25. Calculate your percentage of ownership.",
   "What proportion do 25 of 10,000 equal shares represent?",
   [
    "0.25%",
    "2.5%",
    "25%"
   ],
   0
  ],
  [
   "🌍 Global stock exchanges",
   "Exchanges bring buyers and sellers together under market rules. NYSE and Nasdaq are US examples, London Stock Exchange is a UK example, and Tokyo Stock Exchange is in Japan. Trading hours, listing standards, currencies and holidays differ. A ticker is an identifier, not necessarily unique worldwide.",
   "Imagine ABC trades in two countries. Write down the exchange, ticker, currency and trading session for each listing before comparing prices.",
   "What should you check along with a ticker?",
   [
    "The logo alone",
    "Exchange and trading currency",
    "Only the company name"
   ],
   1
  ],
  [
   "💸 Returns and dividends",
   "A share can generate a gain when sold above its purchase price, and some companies distribute cash dividends. Dividends may be reduced or stopped. Total return combines price change and distributions, less applicable costs and taxes. Losses are possible.",
   "Buy 10 hypothetical shares at $20, sell at $22, receive $5 total dividends, and pay $3 total fees. Ignore taxes.",
   "What is the net result after fees?",
   [
    "$20",
    "$22",
    "$25"
   ],
   1
  ],
  [
   "📊 How to read a business",
   "Revenue measures sales; profit is what remains after expenses; debt creates obligations. Cash flow shows movements of cash and can differ from reported profit. Read official annual reports and compare several periods and similar businesses. A low price-to-earnings ratio alone cannot prove a share is cheap.",
   "Company A earns $2 per share and trades at $20. Company B earns $1 per share and trades at $20. Compute P/E and compare, noting that risk and growth still matter.",
   "What is Company A’s P/E?",
   [
    "5",
    "10",
    "20"
   ],
   1
  ],
  [
   "🛡️ Real stock or derivative?",
   "Owning shares is different from buying an ETF share, a contract for difference (CFD), or an option. An ETF can hold a basket of assets; a CFD is a contract on price changes and generally gives no share ownership or voting rights. Leveraged products magnify losses and may have financing costs.",
   "Read a hypothetical product label. It says CFD, 5× leverage, no voting rights. Identify whether it is actual ownership.",
   "Does a CFD normally make you a shareholder?",
   [
    "Yes",
    "No"
   ],
   1
  ],
  [
   "🔎 Broker and account checks",
   "A brokerage account is used to access securities markets. Check the provider and its regulator’s public register for the relevant jurisdiction, available assets, custody, account protections, fees, and cash versus margin. Protections differ by country and do not protect against market losses. Never share authentication codes.",
   "Create a checklist for comparing two fictional brokers: license, account type, custody, costs and withdrawals. Do not open an account for this exercise.",
   "Where should you independently verify a broker’s authorization?",
   [
    "An influencer’s profile",
    "An advertisement",
    "The relevant regulator’s official register"
   ],
   2
  ],
  [
   "📝 How an order works",
   "A market order seeks immediate execution at available prices, not a guaranteed last quote. A limit order specifies the worst acceptable price and can remain unfilled. Confirm instrument, quantity, side, indicative cost, expiry and status before considering another order.",
   "The fictional quote is $50. You set a buy limit at $48. The lowest available offer remains $49. Predict what happens.",
   "Will this buy limit execute while all offers are $49 or higher?",
   [
    "No",
    "Yes"
   ],
   0
  ],
  [
   "💱 Foreign currency and costs",
   "When buying shares priced in another currency, both the stock and the exchange rate affect your home-currency result. Commissions, spreads, currency conversion, custody and possible withholding or other taxes can reduce returns. Tax rules depend on residence and the product.",
   "A hypothetical share gains 10% in foreign currency while that currency loses 10% against yours. Ignore all other costs and multiply 1.10 × 0.90.",
   "What is the approximate home-currency change?",
   [
    "+0%",
    "−1%",
    "+10%"
   ],
   1
  ],
  [
   "🧩 Diversification and risk",
   "Spreading exposure across issuers, sectors, countries and asset types can reduce dependence on one holding. It cannot prevent all losses. A broad fund can help diversify, but concentrated or overlapping funds may still expose you to the same risks. Short time horizons make price swings harder to absorb.",
   "Compare three imaginary portfolios: one technology stock; ten technology stocks; a portfolio of different sectors and asset types. Identify concentration risk.",
   "Which is normally the most concentrated?",
   [
    "One technology stock",
    "Ten different technology stocks",
    "Several sectors and asset types"
   ],
   0
  ],
  [
   "📒 A thoughtful investment process",
   "Write down the goal, timeframe, ability to absorb losses, assets you understand, costs and risks. Read company filings and independent sources. Use a hypothetical portfolio first and compare outcomes against your reasoning, not just profit. Be skeptical of guaranteed returns and urgent pressure.",
   "Build a fictional watchlist with three companies and one broad fund. For each, note what it owns, why you are studying it, and a risk that could change your view.",
   "What is a useful reason to review an investment?",
   [
    "A promise of guaranteed returns",
    "A change in evidence, risk or your goals",
    "Pressure to buy immediately"
   ],
   1
  ]
 ],
 "uk": [
  [
   "🏢 Що таке акція?",
   "Акція засвідчує невелику частку власності в компанії. Власники звичайних акцій можуть голосувати й отримувати оголошені дивіденди; права різних класів акцій відрізняються. Акція не є депозитом: її ринкова вартість може впасти до нуля.",
   "Компанія має 10 000 рівноправних звичайних акцій. Ви володієте 25. Розрахуйте свою частку у відсотках.",
   "Яку частку становлять 25 із 10 000 рівноправних акцій?",
   [
    "0,25%",
    "2,5%",
    "25%"
   ],
   0
  ],
  [
   "🌍 Світові фондові біржі",
   "Біржі поєднують покупців і продавців за правилами ринку. NYSE і Nasdaq діють у США, London Stock Exchange — у Великій Британії, Tokyo Stock Exchange — у Японії. Години торгів, вимоги лістингу, валюти й свята різняться. Тикер — ідентифікатор, не завжди унікальний у світі.",
   "Уявіть, що ABC торгується у двох країнах. Запишіть біржу, тикер, валюту й торгову сесію кожного лістингу перед порівнянням цін.",
   "Що варто перевірити разом із тикером?",
   [
    "Лише логотип",
    "Біржу й валюту торгів",
    "Лише назву компанії"
   ],
   1
  ],
  [
   "💸 Дохідність і дивіденди",
   "Акція може дати прибуток від продажу дорожче за ціну купівлі; деякі компанії виплачують грошові дивіденди. Дивіденди можуть зменшити або скасувати. Сукупна дохідність охоплює зміну ціни й виплати за вирахуванням відповідних витрат і податків. Можливі збитки.",
   "Купіть умовні 10 акцій за $20, продайте за $22, отримайте $5 дивідендів загалом і сплатіть $3 комісій. Податки не враховуйте.",
   "Який чистий результат після комісій?",
   [
    "$20",
    "$22",
    "$25"
   ],
   1
  ],
  [
   "📊 Як читати показники бізнесу",
   "Виручка показує обсяг продажів; прибуток — те, що залишилося після витрат; борг створює зобов’язання. Грошовий потік відображає рух коштів і може відрізнятися від облікового прибутку. Читайте офіційні річні звіти й порівнюйте періоди та подібні компанії. Низький P/E сам собою не доводить дешевизну акції.",
   "Компанія A має прибуток $2 на акцію й ціну $20. Компанія B — $1 та $20. Розрахуйте P/E; врахуйте, що ризик і зростання теж важливі.",
   "Який P/E у компанії A?",
   [
    "5",
    "10",
    "20"
   ],
   1
  ],
  [
   "🛡️ Акція чи похідний інструмент?",
   "Володіння акцією не тотожне купівлі паю ETF, контракту на різницю цін (CFD) або опціону. ETF може містити кошик активів; CFD є контрактом на зміну ціни й зазвичай не надає права власності чи голосу. Інструменти з плечем посилюють збитки й можуть мати витрати фінансування.",
   "Прочитайте умовний опис продукту: CFD, плече 5×, без права голосу. Визначте, чи дає він власність на акцію.",
   "Чи стає власник CFD зазвичай акціонером?",
   [
    "Так",
    "Ні"
   ],
   1
  ],
  [
   "🔎 Брокер і перевірка рахунку",
   "Брокерський рахунок допомагає отримати доступ до ринків цінних паперів. Перевірте провайдера в публічному реєстрі відповідного регулятора, доступні активи, зберігання, захист рахунку, комісії й режим готівки або маржі. Захист різниться між країнами й не покриває ринкові збитки. Не передавайте коди входу.",
   "Створіть список перевірок для двох вигаданих брокерів: ліцензія, тип рахунку, зберігання, витрати та виведення. Не відкривайте рахунок для вправи.",
   "Де незалежно перевірити дозвіл брокера?",
   [
    "У профілі блогера",
    "У рекламі",
    "В офіційному реєстрі відповідного регулятора"
   ],
   2
  ],
  [
   "📝 Як працює ордер",
   "Ринковий ордер прагне негайного виконання за доступними цінами, але не гарантує останню котировку. Лімітний ордер визначає найгіршу прийнятну ціну й може залишитися невиконаним. Перевіряйте інструмент, кількість, напрям, орієнтовні витрати, строк дії та статус.",
   "Умовна котировка $50. Ви встановили ліміт купівлі $48. Найнижча пропозиція залишається $49. Передбачте результат.",
   "Чи виконається ордер на купівлю, доки всі пропозиції $49 або дорожчі?",
   [
    "Ні",
    "Так"
   ],
   0
  ],
  [
   "💱 Валютний ризик і витрати",
   "Коли акція номінована в іншій валюті, ціна акції та курс впливають на результат у вашій валюті. Комісії, спреди, конвертація, зберігання та можливі податки зменшують дохідність. Податкові правила залежать від резидентства й продукту.",
   "Умовна акція зросла на 10% в іноземній валюті, яка подешевшала на 10% проти вашої. Без інших витрат помножте 1,10 × 0,90.",
   "Яка приблизна зміна у вашій валюті?",
   [
    "0%",
    "−1%",
    "+10%"
   ],
   1
  ],
  [
   "🧩 Диверсифікація та ризик",
   "Розподіл коштів між емітентами, секторами, країнами й видами активів може зменшити залежність від однієї позиції. Він не усуває всіх збитків. Широкий фонд може допомогти, але вузькі фонди або фонди з однаковими активами залишають спільні ризики. Короткий горизонт ускладнює переживання коливань.",
   "Порівняйте три вигадані портфелі: одна технологічна акція; десять технологічних акцій; різні сектори й типи активів. Визначте ризик концентрації.",
   "Який портфель зазвичай має найбільшу концентрацію?",
   [
    "Одна технологічна акція",
    "Десять різних технологічних акцій",
    "Кілька секторів і типів активів"
   ],
   0
  ],
  [
   "📒 Усвідомлений інвестиційний процес",
   "Запишіть мету, горизонт, здатність витримувати збитки, зрозумілі активи, витрати й ризики. Читайте звітність та незалежні джерела. Спершу використайте умовний портфель і порівняйте результати з аргументами, а не лише прибутком. Остерігайтеся гарантій прибутку й тиску терміновості.",
   "Створіть умовний список спостереження з трьох компаній та одного широкого фонду. Для кожного запишіть, що він представляє, навіщо вивчаєте та який ризик може змінити вашу думку.",
   "Що є корисною причиною переглянути інвестицію?",
   [
    "Обіцянка гарантованого прибутку",
    "Зміна доказів, ризику чи ваших цілей",
    "Тиск купити негайно"
   ],
   1
  ]
 ],
 "ru": [
  [
   "🏢 Что такое акция?",
   "Акция представляет небольшую долю собственности в компании. Владельцы обыкновенных акций могут голосовать и получать объявленные дивиденды; права разных классов акций отличаются. Акция не является депозитом: её рыночная стоимость может упасть до нуля.",
   "У компании 10 000 равноправных обыкновенных акций. Вы владеете 25. Рассчитайте свою долю в процентах.",
   "Какую долю составляют 25 из 10 000 равноправных акций?",
   [
    "0,25%",
    "2,5%",
    "25%"
   ],
   0
  ],
  [
   "🌍 Мировые фондовые биржи",
   "Биржи объединяют покупателей и продавцов по рыночным правилам. NYSE и Nasdaq работают в США, London Stock Exchange — в Великобритании, Tokyo Stock Exchange — в Японии. Часы торговли, требования листинга, валюты и праздники различаются. Тикер — идентификатор, не всегда уникальный в мире.",
   "Представьте, что ABC торгуется в двух странах. Запишите биржу, тикер, валюту и торговую сессию каждого листинга, прежде чем сравнивать цены.",
   "Что следует проверять вместе с тикером?",
   [
    "Только логотип",
    "Биржу и валюту торговли",
    "Только название компании"
   ],
   1
  ],
  [
   "💸 Доходность и дивиденды",
   "Акция может принести прибыль от продажи дороже цены покупки; некоторые компании выплачивают денежные дивиденды. Дивиденды могут уменьшить или отменить. Совокупная доходность включает изменение цены и выплаты за вычетом применимых расходов и налогов. Возможны убытки.",
   "Купите условные 10 акций по $20, продайте по $22, получите $5 дивидендов всего и заплатите $3 комиссий. Налоги не учитывайте.",
   "Каков чистый результат после комиссий?",
   [
    "$20",
    "$22",
    "$25"
   ],
   1
  ],
  [
   "📊 Как читать показатели бизнеса",
   "Выручка отражает объём продаж; прибыль — остаток после расходов; долг создаёт обязательства. Денежный поток показывает движение средств и может отличаться от бухгалтерской прибыли. Читайте официальные годовые отчёты и сравнивайте периоды и похожие компании. Низкий P/E сам по себе не доказывает дешевизну акции.",
   "Компания A зарабатывает $2 на акцию при цене $20. Компания B — $1 при цене $20. Рассчитайте P/E, не забывая о риске и темпах роста.",
   "Каков P/E компании A?",
   [
    "5",
    "10",
    "20"
   ],
   1
  ],
  [
   "🛡️ Акция или производный инструмент?",
   "Владение акциями отличается от покупки пая ETF, контракта на разницу цен (CFD) или опциона. ETF может содержать корзину активов; CFD — контракт на изменение цены, обычно без владения акциями и права голоса. Инструменты с плечом усиливают убытки и могут иметь расходы на финансирование.",
   "Изучите условное описание: CFD, плечо 5×, без права голоса. Определите, получаете ли вы собственность на акцию.",
   "Становится ли владелец CFD обычно акционером?",
   [
    "Да",
    "Нет"
   ],
   1
  ],
  [
   "🔎 Брокер и проверка счёта",
   "Брокерский счёт даёт доступ к рынкам ценных бумаг. Проверьте провайдера в публичном реестре соответствующего регулятора, доступные активы, хранение, защиту счёта, комиссии и режим денежного или маржинального счёта. Защита различается по странам и не покрывает рыночные убытки. Не сообщайте коды входа.",
   "Составьте список для сравнения двух вымышленных брокеров: лицензия, тип счёта, хранение, расходы и вывод средств. Для упражнения не открывайте реальный счёт.",
   "Где независимо проверить разрешение брокера?",
   [
    "В профиле блогера",
    "В рекламе",
    "В официальном реестре соответствующего регулятора"
   ],
   2
  ],
  [
   "📝 Как работает ордер",
   "Рыночный ордер стремится исполниться сразу по доступным ценам, но не гарантирует последнюю котировку. Лимитный ордер задаёт худшую приемлемую цену и может не исполниться. Проверьте инструмент, количество, направление, ожидаемые расходы, срок действия и статус заказа.",
   "Условная котировка $50. Лимит покупки $48. Самая низкая доступная цена предложения остаётся $49. Предскажите результат.",
   "Исполнится ли покупка, пока все предложения не дешевле $49?",
   [
    "Нет",
    "Да"
   ],
   0
  ],
  [
   "💱 Валютный риск и расходы",
   "Если акция номинирована в другой валюте, её цена и курс влияют на результат в вашей валюте. Комиссии, спреды, конвертация, хранение и возможные налоги снижают доходность. Налоговые правила зависят от резидентства и продукта.",
   "Условная акция выросла на 10% в иностранной валюте, которая упала на 10% к вашей. Без прочих расходов умножьте 1,10 × 0,90.",
   "Каково приблизительное изменение в вашей валюте?",
   [
    "0%",
    "−1%",
    "+10%"
   ],
   1
  ],
  [
   "🧩 Диверсификация и риск",
   "Распределение средств между эмитентами, секторами, странами и видами активов может уменьшить зависимость от одной позиции. Оно не исключает всех потерь. Широкий фонд может помочь, но узкие фонды или фонды с пересекающимися активами могут сохранять общие риски. Короткий горизонт усложняет переживание колебаний.",
   "Сравните три вымышленных портфеля: одна технологическая акция; десять технологических акций; разные сектора и типы активов. Определите риск концентрации.",
   "Какой портфель обычно наиболее концентрированный?",
   [
    "Одна технологическая акция",
    "Десять разных технологических акций",
    "Несколько секторов и видов активов"
   ],
   0
  ],
  [
   "📒 Осознанный инвестиционный процесс",
   "Запишите цель, горизонт, способность выдерживать убытки, понятные активы, расходы и риски. Читайте отчётность и независимые источники. Сначала используйте условный портфель и сравнивайте результат со своими аргументами, а не только с прибылью. Остерегайтесь гарантий дохода и давления срочностью.",
   "Создайте вымышленный список наблюдения из трёх компаний и одного широкого фонда. Для каждого запишите, что он представляет, почему вы его изучаете и какой риск способен изменить ваше мнение.",
   "Что является разумной причиной пересмотреть инвестицию?",
   [
    "Обещание гарантированной прибыли",
    "Изменение данных, риска или ваших целей",
    "Давление купить немедленно"
   ],
   1
  ]
 ]
};
const sources=["https://www.investor.gov/introduction-investing/investing-basics/investment-products/stocks","https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/executing-order","https://www.investor.gov/money-smarts-quiz-answer-1d","https://syndication.finra.org/content/basics-selecting-investments","https://www.fca.org.uk/news/press-releases/fca-warns-investors-cfds-risk-losing-out-protections","https://www.investor.gov/introduction-investing/getting-started/working-investment-professional/using-brokercheck","https://www.investor.gov/introduction-investing/investing-basics/how-stock-markets-work/types-orders","https://syndication.finra.org/content/basics-selecting-investments","https://www.investor.gov/introduction-investing/getting-started/asset-allocation?view=full","https://www.investor.gov/introduction-investing/getting-started/understanding-fees"];
const simple={"en":[["🍕 Imagine a pizza cut into 100 equal pieces. One piece is 1% of the pizza. A share is like a tiny piece of the ownership of a company, although you cannot take its desks or products home.","Share = a unit of ownership. Shareholder = someone who owns shares.","Even a real ownership share can lose its entire value.","25 ÷ 10,000 × 100 = 0.25%. Divide your shares by the total, then multiply by 100."],["🏪 Picture a school fair with tables where people offer and buy things. A stock exchange is an organized meeting place for buying and selling listed securities.","Ticker = a short code identifying a security. Listing = its admission to a market.","One name or ticker is not enough to identify a security.","Confirm both exchange and currency; the same short code can refer to different securities."],["🌳 Imagine buying a little fruit tree for $20. You might later sell it for $22, and it might give you fruit meanwhile. Price gains and dividends are separate; neither is promised.","Dividend = a payment a company chooses to make to shareholders. Fee = a cost of a service.","Count both money earned and every cost. A dividend is never automatic.","10 × ($22 − $20) + $5 − $3 = $22. That includes the sale gain, dividends and fees."],["🍋 A lemonade stand sells $100 of drinks and spends $70. Its profit is $30, not $100. Companies report similar figures, but with more detail. Cash in the till and accounting profit can differ.","P/E = share price divided by earnings per share. Revenue = sales, not profit.","A single number cannot tell you everything about a company.","Company A: $20 ÷ $2 = 10; Company B: $20 ÷ $1 = 20. A lower P/E still needs context."],["🎟️ Owning a bicycle is different from making an agreement about the future price of a bicycle. With a CFD you are dealing with a price contract, not the underlying company share.","ETF = a fund traded on an exchange. CFD = contract on the difference in price. Leverage = exposure larger than the collateral.","Always understand what you actually own. Leverage can make losses much larger relative to your deposit.","A CFD generally does not give you ownership or voting rights in the company."],["🚦 Think of a licensed taxi: before getting in, you want to know who operates it and whether it is authorized. Check a broker independently rather than trusting its own advertising.","Broker = an intermediary that handles securities transactions. Custody = how investments are held.","Check the official register before trusting a service. Never share passwords or verification codes.","A regulator’s public register is an independent source; ads and social posts are not proof of authorization."],["🧺 At a market you can say “buy now at the available price” or “I will buy only if it costs $48 or less.” The second offer might never be accepted.","Market order = buy or sell at available prices. Limit order = a price boundary.","Know whether price or immediate execution matters more. Neither order guarantees both.","With the lowest offer at $49, a $48 buy limit cannot execute."],["🌐 Imagine your savings are in tokens from a foreign fair. Even if a toy gets more expensive there, the tokens may become cheaper when exchanged for your money.","Exchange rate = the price of one currency in another. Spread = the difference between buying and selling prices.","Look at the final value in your own currency after costs.","1.10 × 0.90 = 0.99, or 1% below the starting value. Currency changes multiply, not simply add."],["🧺 Imagine carrying all your eggs in one basket. If that basket falls, all the eggs may break. Several baskets can reduce that particular risk, but do not eliminate accidents.","Diversification = spreading investments. Concentration = depending heavily on one holding or group.","Spreading risk is useful, but it never guarantees no loss.","One technology share depends on one company. Several different sectors and asset types usually spread exposure more."],["🗺️ Before a school trip, you plan where you are going, how long it takes and what to do if it rains. Learning about investing also starts with a plan, not a rush to buy.","Time horizon = how long money can stay invested. Watchlist = instruments you are learning about.","Ask why, understand the risk and avoid promises of easy money.","New evidence, changed risks or your own goals may justify reviewing a plan. Pressure and guaranteed profits are warning signs."]],"uk":[["🍕 Уявіть піцу, поділену на 100 рівних шматочків. Один шматочок — 1% піци. Акція схожа на маленьку частку власності в компанії, хоча забрати її стільці чи товари додому не можна.","Акція — одиниця частки власності. Акціонер — людина, яка володіє акціями.","Навіть справжня частка власності може повністю втратити вартість.","25 ÷ 10 000 × 100 = 0,25%. Поділіть свої акції на загальну кількість і помножте на 100."],["🏪 Уявіть шкільний ярмарок зі столиками покупців і продавців. Фондова біржа — організований майданчик для купівлі та продажу цінних паперів.","Тикер — короткий код цінного папера. Лістинг — допуск до торгів на біржі.","Однієї назви чи тикера недостатньо, щоб точно визначити цінний папір.","Перевіряйте біржу й валюту: однаковий короткий код може означати різні папери."],["🌳 Уявіть, що купили маленьке фруктове дерево за $20. Пізніше можете продати його за $22, а тим часом воно може дати плоди. Зростання ціни й дивіденди — різні речі, і жодна не гарантована.","Дивіденд — виплата, яку компанія вирішує надати акціонерам. Комісія — плата за послугу.","Рахуйте заробіток і всі витрати. Дивіденд не є автоматичним.","10 × ($22 − $20) + $5 − $3 = $22. Це прибуток від продажу, дивіденди та комісії."],["🍋 Лимонадний кіоск продав напоїв на $100 і витратив $70. Його прибуток — $30, а не $100. У компаній подібні показники, лише докладніші. Готівка в касі та обліковий прибуток можуть відрізнятися.","P/E — ціна акції, поділена на прибуток на акцію. Виручка — сума продажів, а не прибуток.","Одне число не розповість про компанію все.","Компанія A: $20 ÷ $2 = 10; B: $20 ÷ $1 = 20. Нижчий P/E потребує пояснення."],["🎟️ Володіти велосипедом і укласти угоду щодо його майбутньої ціни — різні речі. CFD є контрактом на зміну ціни, а не власністю на акцію.","ETF — фонд, що торгується на біржі. CFD — контракт на різницю цін. Плече — експозиція, більша за заставу.","Завжди розумійте, чим саме володієте. Плече може значно посилити збитки відносно застави.","CFD зазвичай не надає власності на акції або права голосу."],["🚦 Як перед поїздкою в таксі варто знати, хто його обслуговує і чи має дозвіл, так і брокера треба перевіряти незалежно, а не лише за рекламою.","Брокер — посередник, який виконує операції з цінними паперами. Зберігання — спосіб утримання ваших інвестицій.","Перевіряйте офіційний реєстр. Не передавайте паролі та коди підтвердження.","Публічний реєстр регулятора — незалежне джерело. Реклама й соцмережі не доводять наявність дозволу."],["🧺 На базарі можна сказати «купую зараз за доступною ціною» або «купую лише за $48 чи дешевше». Друга пропозиція може так і не здійснитися.","Ринковий ордер — купівля або продаж за доступними цінами. Лімітний — обмеження ціни.","Зрозумійте, що важливіше: ціна чи негайність. Жоден ордер не гарантує обидва.","Якщо найнижча пропозиція $49, купівля з лімітом $48 не виконається."],["🌐 Уявіть, що маєте жетони іноземного ярмарку. Навіть якщо іграшка там подорожчала, жетони можуть подешевшати при обміні на вашу валюту.","Курс — ціна однієї валюти в іншій. Спред — різниця між цінами купівлі та продажу.","Оцінюйте кінцевий результат у своїй валюті після витрат.","1,10 × 0,90 = 0,99, тобто на 1% менше за початок. Валютні зміни множаться, а не просто додаються."],["🧺 Якщо покласти всі яйця в один кошик і він упаде, можуть розбитися всі. Кілька кошиків зменшують саме цей ризик, але не усувають усіх небезпек.","Диверсифікація — розподіл інвестицій. Концентрація — сильна залежність від однієї позиції або групи.","Розподіл ризику корисний, але не гарантує відсутності збитків.","Одна технологічна акція залежить від однієї компанії. Різні сектори й типи активів зазвичай розподіляють ризик."],["🗺️ Перед шкільною екскурсією планують маршрут, час і що робити, якщо піде дощ. Вивчення інвестицій також починається з плану, а не поспішної купівлі.","Горизонт — період, на який гроші можуть залишитися інвестованими. Список спостереження — те, що ви вивчаєте.","Запитуйте «навіщо», оцінюйте ризик і не вірте обіцянкам легких грошей.","Нові докази, зміна ризику або ваших цілей можуть бути причиною перегляду плану. Поспіх і гарантований прибуток — попереджувальні ознаки."]],"ru":[["🍕 Представьте пиццу из 100 одинаковых кусочков. Один кусочек — 1% пиццы. Акция похожа на маленькую долю собственности в компании, хотя забрать её столы или товары домой нельзя.","Акция — единица доли собственности. Акционер — человек, владеющий акциями.","Даже настоящая доля собственности может полностью потерять стоимость.","25 ÷ 10 000 × 100 = 0,25%. Разделите свои акции на общее количество и умножьте на 100."],["🏪 Представьте школьную ярмарку со столиками продавцов и покупателей. Фондовая биржа — организованная площадка для покупки и продажи ценных бумаг.","Тикер — короткий код ценной бумаги. Листинг — допуск к торгам на бирже.","Одного названия или тикера недостаточно, чтобы точно определить ценную бумагу.","Проверяйте биржу и валюту: одинаковый короткий код может означать разные бумаги."],["🌳 Представьте, что купили маленькое фруктовое деревце за $20. Позже можете продать его за $22, а пока оно может дать плоды. Рост цены и дивиденды — разные вещи, и ни то ни другое не гарантировано.","Дивиденд — выплата, которую компания решает сделать акционерам. Комиссия — плата за услугу.","Считайте весь заработок и все расходы. Дивиденд не выплачивается автоматически.","10 × ($22 − $20) + $5 − $3 = $22. Здесь учтены прибыль от продажи, дивиденды и комиссии."],["🍋 Киоск с лимонадом продал напитков на $100, а затратил $70. Его прибыль — $30, а не $100. У компаний похожие показатели, просто подробнее. Деньги в кассе и учётная прибыль могут отличаться.","P/E — цена акции, разделённая на прибыль на акцию. Выручка — сумма продаж, не прибыль.","Одно число не расскажет о компании всё.","Компания A: $20 ÷ $2 = 10; B: $20 ÷ $1 = 20. Более низкий P/E всё равно требует объяснения."],["🎟️ Владеть велосипедом и заключить договор о будущей цене велосипеда — разные вещи. CFD — контракт об изменении цены, а не доля собственности в компании.","ETF — фонд, торгующийся на бирже. CFD — контракт на разницу цен. Плечо — величина позиции больше залога.","Всегда понимайте, чем владеете. Плечо может сильно увеличить убытки относительно залога.","CFD обычно не даёт права собственности на акцию или права голоса в компании."],["🚦 Перед поездкой на такси важно понимать, кто его обслуживает и есть ли у него разрешение. Так же брокера нужно проверять независимо, а не только по рекламе.","Брокер — посредник, выполняющий операции с ценными бумагами. Хранение — способ учёта и хранения инвестиций.","Проверяйте официальные реестры. Никогда не передавайте пароли и проверочные коды.","Публичный реестр регулятора — независимый источник. Реклама и соцсети не доказывают наличие разрешения."],["🧺 На базаре можно сказать: «покупаю сейчас по доступной цене» или «куплю только за $48 или дешевле». Второе предложение может так и не исполниться.","Рыночный ордер — покупка или продажа по доступным ценам. Лимитный — ограничение цены.","Понимайте, что важнее: цена или немедленное исполнение. Ни один ордер не гарантирует оба.","Если самая дешёвая продажа за $49, покупка с лимитом $48 не исполнится."],["🌐 Представьте, что у вас жетоны иностранной ярмарки. Даже если игрушка там стала дороже, жетоны могут подешеветь при обмене на ваши деньги.","Курс — цена одной валюты в другой. Спред — разница между ценами покупки и продажи.","Смотрите на конечный результат в своей валюте после расходов.","1,10 × 0,90 = 0,99, то есть на 1% ниже начала. Изменения валюты перемножаются, а не просто складываются."],["🧺 Если положить все яйца в одну корзину и уронить её, могут разбиться все. Несколько корзин уменьшают именно этот риск, но не исключают все неприятности.","Диверсификация — распределение инвестиций. Концентрация — сильная зависимость от одной позиции или группы.","Распределять риск полезно, но это не гарантирует отсутствие потерь.","Одна технологическая акция зависит от одной компании. Разные отрасли и виды активов обычно распределяют риск."],["🗺️ Перед школьной экскурсией планируют маршрут, время и что делать, если пойдёт дождь. Изучение инвестиций тоже начинается с плана, а не спешки купить.","Горизонт — срок, на который деньги могут остаться вложенными. Список наблюдения — инструменты, которые вы изучаете.","Спрашивайте зачем, оценивайте риск и не верьте обещаниям лёгких денег.","Новые факты, изменение риска или ваших целей могут стать поводом пересмотреть план. Спешка и гарантированная прибыль — тревожные признаки."]]};
const beginnerLabels={"en":["🌱 In simple words","📖 New words","⭐ Remember","🧩 Why this is correct"],"uk":["🌱 Простими словами","📖 Нові слова","⭐ Запам’ятайте","🧩 Чому це правильно"],"ru":["🌱 Простыми словами","📖 Новые слова","⭐ Запомните","🧩 Почему это правильно"]};
for(const [locale,p] of Object.entries(window.SunStockLocales||{})){const ui=window.SunDemoCourseCopy?.[locale];if(!ui||p.lessons?.length!==lessons.en.length||p.simple?.length!==simple.en.length||p.labels?.length!==4)continue;copy[locale]={...ui,...p.copy,theory:'💡 '+ui.theory,check:'✅ '+ui.check};lessons[locale]=p.lessons;simple[locale]=p.simple;beginnerLabels[locale]=p.labels;}
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n;};
const btn=(cls,txt,fn)=>{const b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b;};
const section=document.getElementById('academySection'),grid=document.getElementById('sl-academy-grid');if(!section||!grid||document.getElementById('sl-world-stocks-track'))return;
const card=el('section','sl-academy-track');card.id='sl-world-stocks-track';grid.append(card);
const panel=el('section','sl-academy-track sl-academy-detail dt-course');panel.id='sl-world-stocks-course';panel.hidden=true;section.append(panel);
let lang='en',fallback=false,words=copy.en,records=lessons.en,done=0,active=0,choice=null,profile=null,volatileDone=0;
function key(){return 'sun.finance.stocks.course.v1.'+(profile||'guest');}
function load(){try{const n=Number(localStorage.getItem(key()));return Number.isInteger(n)?Math.max(0,Math.min(records.length,n)):0;}catch(_){return volatileDone;}}
function persist(){volatileDone=done;try{localStorage.setItem(key(),String(done));}catch(_){}}
function meter(){const p=el('progress','dt-meter');p.max=records.length;p.value=done;p.setAttribute('aria-label',words.progress+' '+done+'/'+records.length);return p;}
function close(){if(panel.hidden)return;panel.hidden=true;renderCard();}
function open(){if(!panel.hidden){close();return;}window.SunAcademyTracks?.closeOther();document.dispatchEvent(new Event('sun-academy-close-crypto'));panel.hidden=false;active=Math.min(done,records.length-1);choice=null;render();panel.scrollIntoView({block:'start',behavior:'auto'});panel.querySelector('.dt-title')?.focus({preventScroll:true});}
function sourceLink(){const url=sources[active],a=el('a','dt-terminal-cta','↗ '+words.sources+' · '+(url.includes('finra.org')?'FINRA':url.includes('fca.org.uk')?'FCA':'Investor.gov'));a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function shareRow(){const row=el('div','sl-academy-share-row'),status=el('span','sl-academy-share-status');status.setAttribute('role','status');
const url=new URL('?academy=stocks',window.location.href).href;
async function copyUrl(){try{await navigator.clipboard.writeText(url);status.textContent=words.copied;return;}catch(_){}const t=el('textarea');t.value=url;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();let success=false;try{success=document.execCommand('copy');}catch(_){}t.remove();if(success)status.textContent=words.copied;else window.prompt(words.copyLink,url);}
const share=btn('', '↥ '+words.share,async()=>{if(typeof navigator.share==='function'){try{await navigator.share({title:'Sun Finance Academy · '+words.name,url});return;}catch(e){if(e.name==='AbortError')return;}}await copyUrl();});const copy=btn('','🔗',copyUrl);copy.title=words.copyLink;copy.setAttribute('aria-label',words.copyLink);share.title=words.share;row.append(share,copy,status);return row;}
function renderCard(){card.lang=lang;card.dir=lang==='ar'?'rtl':'ltr';const h=el('h3',null,words.name),actions=el('div','sl-academy-actions'),launch=btn('sl-academy-study',done===records.length?words.review:done?words.resume:words.study,open);launch.setAttribute('aria-controls',panel.id);launch.setAttribute('aria-expanded',String(!panel.hidden));actions.append(launch);const path=el('p','sl-academy-path',words.desc),progress=el('div','dt-card-progress',words.total+' · '+done+'/'+records.length+' '+words.completed.toLocaleLowerCase(lang));card.replaceChildren(el('span','dt-practical-badge','📈 '+words.practical),h,path,actions,progress,meter(),el('small','dt-card-risk',words.risk),shareRow());if(fallback)card.append(el('small','dt-card-risk',words.fallback));}
function move(i){active=i;choice=null;renderPanel();panel.querySelector('.dt-lesson-title')?.focus({preventScroll:true});}
function renderPanel(){panel.lang=lang;panel.dir=lang==='ar'?'rtl':'ltr';const title=el('h3','dt-title',words.name);title.tabIndex=-1;const head=el('div','dt-head');head.append(title,btn('dt-close',words.close,()=>{close();card.querySelector('button')?.focus();}));const summary=el('div','dt-summary');summary.append(el('strong',null,words.progress+' · '+done+'/'+records.length),meter(),el('span','dt-percentage',Math.round(done/records.length*100)+'%'),el('small','dt-storage',words.local));const layout=el('div','dt-layout'),nav=el('nav','dt-nav');nav.setAttribute('aria-label',words.total);records.forEach((l,i)=>{const b=btn('dt-nav-button',(i<done?'✓':i>done?'🔒':String(i+1).padStart(2,'0'))+' · '+l[0],()=>move(i));b.disabled=i>done;if(b.disabled)b.title=words.locked;if(i===active)b.setAttribute('aria-current','step');if(i<done)b.classList.add('dt-done');nav.append(b);});
const l=records[active],body=el('article','dt-lesson'),heading=el('h4','dt-lesson-title',(active+1)+' '+words.of+' '+records.length+' · '+l[0]);heading.tabIndex=-1;body.append(heading);
const basic=simple[lang][active],bl=beginnerLabels[lang];
for(const [label,value,cls] of [[bl[0],basic[0],'dt-simple'],[bl[1],basic[1],'dt-gloss'],[words.theory,l[1],'dt-theory'],[bl[2],basic[2],'dt-key'],[words.practice,l[2],'dt-practice']]){const box=el('section',cls);box.append(el('h5',null,label),el('p',null,value));if(cls==='dt-practice')box.append(sourceLink());body.append(box);}
const check=el('section','dt-check'),answerList=el('div','dt-choices'),status=el('p','dt-feedback');status.setAttribute('role','status');check.append(el('h5',null,words.check),el('p','dt-question',l[3]));
l[4].forEach((a,i)=>{const answer=btn('dt-choice',a,()=>{choice=i;if(i===l[5]&&active===done){done++;persist();}render();panel.querySelector('.dt-feedback')?.focus({preventScroll:true});});answer.setAttribute('aria-pressed',String(choice===i));if(choice===i)answer.dataset.result=i===l[5]?'correct':'wrong';answerList.append(answer);});if(choice!==null){status.textContent=choice===l[5]?words.correct:words.wrong;status.dataset.result=choice===l[5]?'correct':'wrong';}status.tabIndex=-1;check.append(answerList,status);if(choice===l[5]){const why=el('div','dt-why');why.append(el('strong',null,bl[3]),el('p',null,basic[3]));check.append(why);}body.append(check);
const controls=el('div','dt-controls'),prev=btn('dt-secondary',words.previous,()=>move(active-1)),next=btn('dt-primary',words.next,()=>move(active+1));prev.disabled=active===0;next.disabled=active>=records.length-1||active>=done;controls.append(prev,next);body.append(controls);
if(done===records.length){const complete=el('div','dt-complete');complete.append(el('strong',null,'✓ '+words.finish),el('p',null,words.finishText));body.append(complete);}
layout.append(nav,body);panel.replaceChildren(head,el('p','dt-risk',words.risk),summary,layout);}
function render(){renderCard();if(!panel.hidden)renderPanel();}
function sync(){lang=(document.documentElement.lang||'en').toLowerCase().split('-')[0];fallback=!copy[lang];if(fallback)lang='en';words=copy[lang];records=lessons[lang];render();}
function account(id){if(profile===id)return;profile=id;volatileDone=0;done=load();active=Math.min(done,records.length-1);choice=null;render();}
done=load();sync();if(new URLSearchParams(window.location.search).get('academy')==='stocks')open();
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
grid.addEventListener('click',e=>{const other=e.target.closest('.sl-academy-track');if(other&&other!==card&&e.target.closest('button.sl-academy-study'))close();},true);
document.addEventListener('sun-academy-close-crypto',close);
const client=window.slCourseAccountClient;if(client?.auth){client.auth.onAuthStateChange((_event,s)=>account(s?.user?.id||null));client.auth.getSession().then(r=>account(r.data?.session?.user?.id||null)).catch(()=>{});}
window.addEventListener('storage',e=>{if(e.key===key()){done=load();active=Math.min(active,done,records.length-1);choice=null;render();}});
})();
