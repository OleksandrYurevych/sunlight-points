/* Original introductory education content; not financial advice or accreditation. */
(function(root){'use strict';
const raw=[
 [
  "market",
  [
   [
    "Что такое рынок",
    "Рынок связывает покупателей и продавцов. Цена сделки возникает, когда их условия совпадают. Акции представляют долю в компании, облигации — долговые обязательства, валютные пары — отношение стоимости двух валют. В SunPoint Markets SP и MV — внутренние учебные единицы, не денежные активы.",
    "Например, котировка 4 SP/MV означает 4 SP за одну MV. Покупка 3 MV по такой цене означает обмен 12 SP без учёта комиссии.",
    "Что означает 4 SP/MV?",
    [
     "4 SP за 1 MV",
     "4 MV за 1 SP",
     "Гарантированный доход 4%"
    ],
    0,
    "Котировка выражает цену одной единицы базового актива в единицах котируемого."
   ],
   [
    "Що таке ринок",
    "Ринок поєднує покупців і продавців. Ціна угоди виникає, коли їхні умови збігаються. Акції — частки в компанії, облігації — боргові зобов’язання, валютні пари — співвідношення валют. SP і MV у SunPoint Markets є внутрішніми навчальними одиницями, а не грошовими активами.",
    "Котирування 4 SP/MV означає 4 SP за одну MV. Купівля 3 MV коштує 12 SP без комісії.",
    "Що означає 4 SP/MV?",
    [
     "4 SP за 1 MV",
     "4 MV за 1 SP",
     "Гарантований дохід 4%"
    ],
    0,
    "Котирування виражає ціну одиниці базового активу в одиницях котируваного."
   ],
   [
    "What is a market?",
    "Markets connect buyers and sellers. A trade occurs when their terms match. Shares represent ownership, bonds represent debt, and currency pairs compare two currencies. SP and MV in SunPoint Markets are internal educational units, not monetary assets.",
    "A quote of 4 SP/MV means 4 SP per MV. Buying 3 MV costs 12 SP before fees.",
    "What does 4 SP/MV mean?",
    [
     "4 SP per MV",
     "4 MV per SP",
     "A guaranteed 4% return"
    ],
    0,
    "A quote expresses the price of one base unit in quote units."
   ]
  ]
 ],
 [
  "orders",
  [
   [
    "Ордера и исполнение",
    "Рыночная заявка стремится исполниться немедленно по доступным ценам, но итоговая цена не гарантирована. Лимитная заявка задаёт максимально допустимую цену покупки или минимальную цену продажи; исполнение не гарантировано. Стоп-заявка активируется при достижении заданного уровня, а дальнейшее исполнение зависит от её типа.",
    "Лимитная покупка по 10 не должна исполняться по 11, однако продавцов по 10 может не оказаться.",
    "Что ограничивает лимитный ордер на покупку?",
    [
     "Время исполнения",
     "Максимальную цену покупки",
     "Размер будущей прибыли"
    ],
    1,
    "Лимит контролирует допустимую цену, но не гарантирует исполнения."
   ],
   [
    "Ордери та виконання",
    "Ринкова заявка прагне виконатися одразу за доступними цінами, але ціна не гарантована. Лімітна заявка задає максимальну ціну купівлі або мінімальну ціну продажу; виконання не гарантовано. Стоп-заявка активується при досягненні заданого рівня.",
    "Лімітна купівля за 10 не має виконуватися за 11, але продавців за 10 може не бути.",
    "Що обмежує лімітний ордер на купівлю?",
    [
     "Час виконання",
     "Максимальну ціну купівлі",
     "Майбутній прибуток"
    ],
    1,
    "Ліміт контролює ціну, а не гарантує виконання."
   ],
   [
    "Orders and execution",
    "A market order seeks immediate execution at available prices, but the execution price is not guaranteed. A limit order specifies a maximum buying price or minimum selling price; execution is not guaranteed. A stop order activates at a trigger level, with execution depending on order type.",
    "A buy limit of 10 cannot execute at 11, but there may be no sellers at 10.",
    "What does a buy limit order constrain?",
    [
     "Execution time",
     "Maximum buying price",
     "Future profit"
    ],
    1,
    "A limit controls the acceptable price, not whether the order fills."
   ]
  ]
 ],
 [
  "liquidity",
  [
   [
    "Ликвидность, спред и проскальзывание",
    "Ликвидность характеризует возможность обменять актив без значительного изменения цены. Bid — лучшая доступная цена покупки, ask — лучшая цена продажи. Спред — разница ask и bid. Проскальзывание — отличие фактической цены исполнения от ожидаемой.",
    "Bid 9,90 и ask 10,10 дают спред 0,20. При недостатке заявок крупный ордер может исполниться по нескольким ценам.",
    "Каков спред между 9,90 и 10,10?",
    [
     "0,20",
     "20",
     "10"
    ],
    0,
    "Спред = ask − bid = 10,10 − 9,90 = 0,20."
   ],
   [
    "Ліквідність, спред і прослизання",
    "Ліквідність характеризує можливість обміняти актив без значної зміни ціни. Bid — найкраща ціна купівлі, ask — найкраща ціна продажу. Спред — різниця ask і bid. Прослизання — відмінність фактичної ціни виконання від очікуваної.",
    "Bid 9,90 та ask 10,10 дають спред 0,20. Велика заявка може виконатися за кількома цінами.",
    "Який спред між 9,90 та 10,10?",
    [
     "0,20",
     "20",
     "10"
    ],
    0,
    "Спред = ask − bid = 0,20."
   ],
   [
    "Liquidity, spread and slippage",
    "Liquidity describes the ability to exchange an asset without moving its price substantially. Bid is the best available buy quote; ask is the best sell quote. Spread is ask minus bid. Slippage is the difference between expected and actual execution price.",
    "A bid of 9.90 and ask of 10.10 imply a spread of 0.20. A large order may fill at multiple prices.",
    "What is the spread between 9.90 and 10.10?",
    [
     "0.20",
     "20",
     "10"
    ],
    0,
    "Spread = ask − bid = 0.20."
   ]
  ]
 ],
 [
  "ohlc",
  [
   [
    "Японские свечи: OHLC",
    "Свеча показывает четыре цены за выбранный интервал: O — открытие, H — максимум, L — минимум, C — закрытие. Тело соединяет открытие и закрытие, тени показывают крайние цены. Если C выше O, свеча растущая; если ниже — падающая. Цвет зависит от настроек.",
    "O=100, H=112, L=96, C=108: тело 8, верхняя тень 4, нижняя тень 4.",
    "Какая цена является максимумом?",
    [
     "108",
     "100",
     "112"
    ],
    2,
    "H — наибольшая цена внутри интервала."
   ],
   [
    "Японські свічки: OHLC",
    "Свічка показує чотири ціни інтервалу: O — відкриття, H — максимум, L — мінімум, C — закриття. Тіло з’єднує відкриття і закриття, тіні показують крайні ціни. Якщо C вище O, свічка висхідна; якщо нижче — низхідна.",
    "O=100, H=112, L=96, C=108: тіло 8, верхня тінь 4, нижня тінь 4.",
    "Яка ціна є максимумом?",
    [
     "108",
     "100",
     "112"
    ],
    2,
    "H — найбільша ціна в інтервалі."
   ],
   [
    "Candlesticks: OHLC",
    "A candle shows four prices over an interval: O open, H high, L low and C close. Its body joins open and close; wicks show extremes. C above O is a rising candle; C below O is a falling candle. Colours depend on settings.",
    "O=100, H=112, L=96, C=108: body 8, upper wick 4, lower wick 4.",
    "Which price is the high?",
    [
     "108",
     "100",
     "112"
    ],
    2,
    "H is the highest price during the interval."
   ]
  ]
 ],
 [
  "timeframes",
  [
   [
    "Таймфреймы и закрытие свечи",
    "Таймфрейм определяет длительность свечи: 1m — минута, 1h — час. Более крупные интервалы агрегируют сделки, скрывая часть мелких колебаний. Незакрытая свеча ещё меняет форму, поэтому её нельзя считать окончательным подтверждением паттерна. Отсутствие сделок не следует заменять выдуманными ценами.",
    "Часовая свеча может включать множество минутных движений и показывать иную картину.",
    "Что может измениться у незакрытой свечи?",
    [
     "Только название",
     "Максимум, минимум и текущая цена закрытия",
     "Ничего"
    ],
    1,
    "До окончания интервала итоговые H, L и C неизвестны."
   ],
   [
    "Таймфрейми та закриття свічки",
    "Таймфрейм визначає тривалість свічки: 1m — хвилина, 1h — година. Більші інтервали агрегують угоди й приховують частину малих коливань. Незакрита свічка ще змінює форму, тому не є остаточним підтвердженням патерну. Не слід вигадувати ціни за відсутності угод.",
    "Годинна свічка може включати багато хвилинних рухів.",
    "Що може змінитися в незакритій свічці?",
    [
     "Лише назва",
     "Максимум, мінімум і поточна ціна закриття",
     "Нічого"
    ],
    1,
    "До завершення інтервалу остаточні H, L і C невідомі."
   ],
   [
    "Timeframes and candle close",
    "A timeframe defines candle duration: 1m is one minute, 1h is one hour. Larger intervals aggregate trades and conceal some smaller movements. An unfinished candle can change shape and is not final pattern confirmation. Missing trades should not be replaced with invented prices.",
    "An hourly candle can contain many different minute-level moves.",
    "What can change before a candle closes?",
    [
     "Only its name",
     "High, low and current close",
     "Nothing"
    ],
    1,
    "Final H, L and C are unknown until the interval ends."
   ]
  ]
 ],
 [
  "trend",
  [
   [
    "Тренд и структура рынка",
    "Восходящий тренд часто описывается повышающимися максимумами и минимумами; нисходящий — понижающимися. Боковик означает движение в диапазоне без устойчивого направления. Тренд зависит от масштаба наблюдения и не гарантирует продолжения.",
    "Максимумы 105, 110, 115 и минимумы 98, 103, 108 образуют пример восходящей структуры.",
    "Какая структура характерна для роста?",
    [
     "Понижающиеся максимумы и минимумы",
     "Одинаковые цены",
     "Повышающиеся максимумы и минимумы"
    ],
    2,
    "Последовательность более высоких экстремумов описывает восходящую структуру."
   ],
   [
    "Тренд і структура ринку",
    "Висхідний тренд часто описують вищими максимумами та мінімумами; низхідний — нижчими. Боковик означає рух у діапазоні без стійкого напряму. Тренд залежить від масштабу спостереження і не гарантує продовження.",
    "Максимуми 105, 110, 115 та мінімуми 98, 103, 108 — приклад висхідної структури.",
    "Яка структура характерна для зростання?",
    [
     "Нижчі максимуми та мінімуми",
     "Однакові ціни",
     "Вищі максимуми та мінімуми"
    ],
    2,
    "Послідовність вищих екстремумів описує висхідну структуру."
   ],
   [
    "Trend and market structure",
    "An uptrend is often described by higher highs and higher lows, and a downtrend by lower highs and lower lows. A range has no sustained direction. Trends depend on the observation scale and need not continue.",
    "Highs of 105, 110, 115 and lows of 98, 103, 108 illustrate upward structure.",
    "What characterizes upward structure?",
    [
     "Lower highs and lows",
     "Identical prices",
     "Higher highs and lows"
    ],
    2,
    "A sequence of higher extremes describes upward structure."
   ]
  ]
 ],
 [
  "levels",
  [
   [
    "Поддержка и сопротивление",
    "Поддержка — область, где снижение ранее встречало спрос; сопротивление — область, где рост встречал предложение. Это зоны наблюдения, а не непреодолимые границы. Пробой может оказаться ложным. После пробоя возможна смена роли уровня, но она не обязательна.",
    "Если цена несколько раз разворачивалась около 100, эту область можно отметить как возможную поддержку.",
    "Гарантирует ли поддержка разворот?",
    [
     "Да, всегда",
     "Нет",
     "Только при зелёной свече"
    ],
    1,
    "Уровень — наблюдение, а не гарантия будущего движения."
   ],
   [
    "Підтримка та опір",
    "Підтримка — зона, де падіння раніше зустрічало попит; опір — зона, де зростання зустрічало пропозицію. Це області спостереження, а не непереборні межі. Пробій може бути хибним. Зміна ролі рівня можлива, але не обов’язкова.",
    "Кілька розворотів біля 100 можуть позначати можливу підтримку.",
    "Чи гарантує підтримка розворот?",
    [
     "Так, завжди",
     "Ні",
     "Лише за зеленої свічки"
    ],
    1,
    "Рівень — спостереження, а не гарантія майбутнього руху."
   ],
   [
    "Support and resistance",
    "Support is an area where declining prices previously met demand; resistance is an area where rising prices met supply. These are observation zones, not barriers that cannot break. Breakouts can fail. Role reversal after a break is possible but not guaranteed.",
    "Repeated reversals around 100 may suggest a support zone.",
    "Does support guarantee a reversal?",
    [
     "Yes, always",
     "No",
     "Only with a green candle"
    ],
    1,
    "A level is an observation, not a guarantee of future movement."
   ]
  ]
 ],
 [
  "volume",
  [
   [
    "Объём торгов",
    "Объём измеряет количество обменянных единиц за интервал; оборот — их стоимость. Рост объёма может отражать повышенную активность, но не указывает сам по себе, куда пойдёт цена. В нашем деморынке объём SP отражает внутренний оборот, а не объём мировой биржи.",
    "Если объём свечи равен 150 при среднем 100, относительный объём составляет 1,5×.",
    "Что означает 1,5× относительного объёма?",
    [
     "Цена обязательно вырастет",
     "Объём на 50% выше сравниваемого среднего",
     "Доход равен 150%"
    ],
    1,
    "150 / 100 = 1,5; это сравнение активности, а не прогноз."
   ],
   [
    "Обсяг торгів",
    "Обсяг вимірює кількість обміняних одиниць за інтервал; оборот — їхню вартість. Зростання обсягу може відображати активність, але саме по собі не визначає напрям ціни. Обсяг SP у деморинку відображає внутрішній оборот.",
    "Якщо обсяг 150, а середній 100, відносний обсяг становить 1,5×.",
    "Що означає відносний обсяг 1,5×?",
    [
     "Ціна обов’язково зросте",
     "Обсяг на 50% вищий за середній",
     "Дохід дорівнює 150%"
    ],
    1,
    "150 / 100 = 1,5; це порівняння активності, а не прогноз."
   ],
   [
    "Trading volume",
    "Volume measures the quantity exchanged during an interval; turnover measures its value. Higher volume may reflect greater activity but does not itself determine price direction. SP volume in our demo market reflects internal turnover, not global exchange volume.",
    "A candle volume of 150 against an average of 100 gives relative volume of 1.5×.",
    "What does relative volume of 1.5× mean?",
    [
     "Price must rise",
     "Volume is 50% above the comparison average",
     "Return is 150%"
    ],
    1,
    "150 / 100 = 1.5; it compares activity, not future prices."
   ]
  ]
 ],
 [
  "indicators",
  [
   [
    "Индикаторы и их ограничения",
    "SMA и EMA сглаживают цену; RSI измеряет относительный импульс в диапазоне 0–100; MACD сопоставляет две EMA; ATR измеряет волатильность; полосы Боллинджера показывают статистический диапазон. Индикаторы используют прошлые данные и могут запаздывать. Недостаток свечей делает расчёт неопределённым.",
    "RSI выше 70 традиционно описывает область перекупленности, но сильный тренд может долго оставаться в ней.",
    "Что измеряет ATR?",
    [
     "Направление будущего тренда",
     "Объём сделок",
     "Волатильность"
    ],
    2,
    "ATR измеряет средний истинный диапазон, а не направление."
   ],
   [
    "Індикатори та їхні обмеження",
    "SMA та EMA згладжують ціну; RSI вимірює відносний імпульс у діапазоні 0–100; MACD зіставляє дві EMA; ATR вимірює волатильність; смуги Боллінджера показують статистичний діапазон. Індикатори використовують минулі дані й можуть запізнюватися.",
    "RSI понад 70 традиційно описує область перекупленості, але сильний тренд може довго залишатися в ній.",
    "Що вимірює ATR?",
    [
     "Майбутній напрям тренду",
     "Обсяг угод",
     "Волатильність"
    ],
    2,
    "ATR вимірює середній істинний діапазон, а не напрям."
   ],
   [
    "Indicators and limitations",
    "SMA and EMA smooth prices; RSI measures relative momentum from 0 to 100; MACD compares two EMAs; ATR measures volatility; Bollinger Bands show a statistical range. Indicators use past data and can lag. Insufficient candles leave calculations undefined.",
    "RSI above 70 traditionally describes an overbought area, but a strong trend can remain there.",
    "What does ATR measure?",
    [
     "Future trend direction",
     "Trade volume",
     "Volatility"
    ],
    2,
    "ATR measures average true range, not direction."
   ]
  ]
 ],
 [
  "patterns",
  [
   [
    "Паттерны и подтверждение",
    "Паттерн — повторяющаяся форма ценового движения. Контекст, таймфрейм и правила подтверждения важны: геометрический кандидат не равен подтверждённому пробою. Оценка сходства в атласе описывает форму, а не вероятность успеха. Даже подтверждённые пробои бывают ложными.",
    "Двойная вершина может иметь два похожих максимума, но до закрытия за линией шеи пробой не подтверждён.",
    "Что означает сходство фигуры 95%?",
    [
     "Вероятность прибыли 95%",
     "Оценку геометрических критериев",
     "Гарантию разворота"
    ],
    1,
    "Геометрическое сходство не является статистической вероятностью дохода."
   ],
   [
    "Патерни та підтвердження",
    "Патерн — повторювана форма руху ціни. Контекст, таймфрейм і правила підтвердження важливі: геометричний кандидат не дорівнює підтвердженому пробою. Оцінка схожості описує форму, а не ймовірність успіху. Навіть підтверджені пробої бувають хибними.",
    "Подвійна вершина може мати два схожі максимуми, але до закриття за лінією шиї пробій не підтверджено.",
    "Що означає схожість фігури 95%?",
    [
     "Ймовірність прибутку 95%",
     "Оцінку геометричних критеріїв",
     "Гарантію розвороту"
    ],
    1,
    "Геометрична схожість не є статистичною ймовірністю доходу."
   ],
   [
    "Patterns and confirmation",
    "A pattern is a recurring price shape. Context, timeframe and confirmation rules matter: a geometric candidate is not a confirmed breakout. Similarity scores describe shape, not the probability of success. Even confirmed breakouts can fail.",
    "A double top may have two similar peaks, but its neckline break is unconfirmed until the relevant close.",
    "What does 95% pattern similarity mean?",
    [
     "95% probability of profit",
     "A geometric criteria score",
     "A guaranteed reversal"
    ],
    1,
    "Geometric similarity is not a statistical probability of return."
   ]
  ]
 ],
 [
  "returns",
  [
   [
    "Изменение цены и торговые издержки",
    "Процентное изменение равно (конечная цена − начальная цена) / начальная цена × 100%. Результат сделки зависит также от объёма, комиссий и проскальзывания. Рост и падение на одинаковый процент не компенсируют друг друга.",
    "Цена 100 растёт на 20% до 120, затем падает на 20% до 96: итог −4%.",
    "Каков итог после +20% и −20%?",
    [
     "0%",
     "−4%",
     "+4%"
    ],
    1,
    "1,20 × 0,80 = 0,96 от начальной стоимости."
   ],
   [
    "Зміна ціни та торгові витрати",
    "Відсоткова зміна дорівнює (кінцева ціна − початкова ціна) / початкова ціна × 100%. Результат угоди залежить також від обсягу, комісій та прослизання. Зростання й падіння на однаковий відсоток не компенсують одне одного.",
    "Ціна 100 зростає на 20% до 120, а потім падає на 20% до 96: підсумок −4%.",
    "Який результат після +20% і −20%?",
    [
     "0%",
     "−4%",
     "+4%"
    ],
    1,
    "1,20 × 0,80 = 0,96 початкової вартості."
   ],
   [
    "Price changes and trading costs",
    "Percentage change equals (final price − initial price) / initial price × 100%. Trade outcomes also depend on quantity, fees and slippage. Equal percentage gains and losses do not cancel each other.",
    "100 rises 20% to 120, then falls 20% to 96: a net loss of 4%.",
    "What is the result after +20% and −20%?",
    [
     "0%",
     "−4%",
     "+4%"
    ],
    1,
    "1.20 × 0.80 = 0.96 of the initial value."
   ]
  ]
 ],
 [
  "demo",
  [
   [
    "Деморынок и проверка гипотез",
    "В деморынке можно наблюдать закономерности без денежных сделок. Но результаты симуляции не равны результатам реального рынка: отличаются ликвидность, участники, издержки и исполнение. Проверка гипотез требует заранее определённых правил и данных, не использованных при их разработке.",
    "Понаблюдайте, как меняется форма фигуры до и после закрытия свечи, и сравните описание в атласе.",
    "Что доказывает удачный результат в деморежиме?",
    [
     "Гарантию реальной прибыли",
     "Что гипотеза всегда верна",
     "Только результат данного учебного наблюдения"
    ],
    2,
    "Симуляция помогает учиться, но не доказывает будущую доходность."
   ],
   [
    "Деморинок і перевірка гіпотез",
    "На деморинку можна спостерігати закономірності без грошових угод. Результати симуляції не дорівнюють реальним: відрізняються ліквідність, учасники, витрати та виконання. Перевірка гіпотез потребує заздалегідь визначених правил і нових даних.",
    "Поспостерігайте, як змінюється форма фігури до та після закриття свічки, і порівняйте опис в атласі.",
    "Що доводить вдалий результат у деморежимі?",
    [
     "Гарантію реального прибутку",
     "Що гіпотеза завжди правильна",
     "Лише результат цього навчального спостереження"
    ],
    2,
    "Симуляція допомагає навчатися, але не доводить майбутньої дохідності."
   ],
   [
    "Demo markets and hypothesis testing",
    "Demo markets allow observation without monetary trades. Simulated outcomes differ from real markets in liquidity, participants, costs and execution. Hypothesis testing requires predefined rules and data not used to develop them.",
    "Observe how a formation changes before and after a candle closes, then compare it with the atlas.",
    "What does a successful demo outcome establish?",
    [
     "Guaranteed real profit",
     "That the hypothesis is always true",
     "Only the result of that educational observation"
    ],
    2,
    "Simulation helps learning but does not establish future returns."
   ]
  ]
 ]
];
const riskRaw=[
 [
  "risk-budget",
  [
   [
    "Риск и бюджет потерь",
    "Риск — возможность неблагоприятного исхода, включая потерю всей позиции. Бюджет риска задаёт допустимую плановую потерю до открытия сделки. Процент риска — учебный параметр, не универсальная норма.",
    "При условном капитале 10 000 и бюджете 0,5% плановая потеря равна 50.",
    "Каков бюджет риска в примере?",
    [
     "500",
     "50",
     "5"
    ],
    1,
    "10 000 × 0,005 = 50."
   ],
   [
    "Ризик і бюджет втрат",
    "Ризик — можливість несприятливого результату, включно з втратою всієї позиції. Бюджет ризику задає допустиму планову втрату до відкриття угоди. Відсоток ризику — навчальний параметр, а не універсальна норма.",
    "За умовного капіталу 10 000 і бюджету 0,5% планова втрата дорівнює 50.",
    "Який бюджет ризику в прикладі?",
    [
     "500",
     "50",
     "5"
    ],
    1,
    "10 000 × 0,005 = 50."
   ],
   [
    "Risk and loss budget",
    "Risk is the possibility of an adverse outcome, including losing the entire position. A risk budget specifies the planned loss before a trade. The risk percentage is an educational input, not a universal rule.",
    "With hypothetical capital of 10,000 and a 0.5% budget, planned loss is 50.",
    "What is the loss budget?",
    [
     "500",
     "50",
     "5"
    ],
    1,
    "10,000 × 0.005 = 50."
   ]
  ]
 ],
 [
  "risk-stop",
  [
   [
    "Стоп-лосс и отмена гипотезы",
    "Стоп задаёт условие выхода, если цена движется против гипотезы. Стоп-рыночный ордер не гарантирует цену исполнения; стоп-лимитный может не исполниться. Разрыв цены или слабая ликвидность увеличивают возможную потерю.",
    "В условной длинной позиции вход 100, стоп 95: плановый ценовой риск 5 на единицу до издержек.",
    "Гарантирует ли стоп-лосс потерю ровно 5?",
    [
     "Да",
     "Только ночью",
     "Нет"
    ],
    2,
    "Реальная цена исполнения может отличаться от уровня стопа."
   ],
   [
    "Стоп-лос і скасування гіпотези",
    "Стоп задає умову виходу при русі ціни проти гіпотези. Стоп-ринковий ордер не гарантує ціну виконання, а стоп-лімітний може не виконатися. Геп або слабка ліквідність збільшують можливі втрати.",
    "Умовна довга позиція: вхід 100, стоп 95; плановий ціновий ризик 5 на одиницю до витрат.",
    "Чи гарантує стоп-лос втрату рівно 5?",
    [
     "Так",
     "Лише вночі",
     "Ні"
    ],
    2,
    "Фактична ціна виконання може відрізнятися від рівня стопа."
   ],
   [
    "Stop-loss and invalidation",
    "A stop defines an exit condition if price moves against a hypothesis. A stop-market order does not guarantee its execution price; a stop-limit order may not fill. Gaps and weak liquidity can increase losses.",
    "Hypothetical long entry 100, stop 95: planned price risk is 5 per unit before costs.",
    "Does a stop guarantee exactly 5 of loss?",
    [
     "Yes",
     "Only at night",
     "No"
    ],
    2,
    "The actual fill price can differ from the stop level."
   ]
  ]
 ],
 [
  "risk-position",
  [
   [
    "Размер позиции",
    "Плановый размер позиции рассчитывают как бюджет потерь, делённый на риск на единицу с учётом предполагаемых издержек. Для учебной покупки без плеча размер дополнительно ограничивается доступным капиталом. Округление вниз уменьшает риск.",
    "Бюджет 50, вход 100, стоп 95, издержки 0: 50 / 5 = 10 единиц.",
    "Сколько единиц соответствует примеру?",
    [
     "10",
     "50",
     "500"
    ],
    0,
    "50 / (100 − 95) = 10."
   ],
   [
    "Розмір позиції",
    "Плановий розмір позиції — бюджет втрат, поділений на ризик на одиницю з урахуванням витрат. Для навчальної купівлі без плеча розмір також обмежено доступним капіталом. Округлення вниз зменшує ризик.",
    "Бюджет 50, вхід 100, стоп 95, витрати 0: 50 / 5 = 10 одиниць.",
    "Скільки одиниць відповідає прикладу?",
    [
     "10",
     "50",
     "500"
    ],
    0,
    "50 / (100 − 95) = 10."
   ],
   [
    "Position sizing",
    "Planned position size is the loss budget divided by per-unit risk including estimated costs. An unleveraged hypothetical purchase is also capped by available capital. Rounding down reduces planned risk.",
    "Budget 50, entry 100, stop 95, costs 0: 50 / 5 = 10 units.",
    "How many units fit this example?",
    [
     "10",
     "50",
     "500"
    ],
    0,
    "50 / (100 − 95) = 10."
   ]
  ]
 ],
 [
  "risk-reward",
  [
   [
    "Риск и потенциальная прибыль (R)",
    "R — единица начального планового риска. Соотношение потенциальной чистой прибыли к плановой потере сравнивает расстояния до цели и стопа с издержками. Оно не учитывает само по себе вероятность исходов.",
    "Вход 100, стоп 95, цель 110, без издержек: риск 5, потенциальная прибыль 10, отношение 2:1.",
    "Каково отношение прибыли к риску?",
    [
     "1:2",
     "2:1",
     "10:1"
    ],
    1,
    "10 / 5 = 2. Высокое отношение не гарантирует прибыльность."
   ],
   [
    "Ризик і потенційний прибуток (R)",
    "R — одиниця початкового планового ризику. Співвідношення потенційного чистого прибутку до планової втрати порівнює відстані до цілі та стопа з витратами. Саме по собі воно не враховує ймовірності результатів.",
    "Вхід 100, стоп 95, ціль 110, без витрат: ризик 5, потенційний прибуток 10, співвідношення 2:1.",
    "Яке співвідношення прибутку до ризику?",
    [
     "1:2",
     "2:1",
     "10:1"
    ],
    1,
    "10 / 5 = 2. Високе співвідношення не гарантує прибутковість."
   ],
   [
    "Risk and potential reward (R)",
    "R is one unit of initial planned risk. Potential net reward divided by planned loss compares distances to target and stop with costs. By itself it does not account for outcome probabilities.",
    "Entry 100, stop 95, target 110, no costs: risk 5, reward 10, ratio 2:1.",
    "What is the reward-to-risk ratio?",
    [
     "1:2",
     "2:1",
     "10:1"
    ],
    1,
    "10 / 5 = 2. A high ratio does not guarantee profitability."
   ]
  ]
 ],
 [
  "risk-expectancy",
  [
   [
    "Математическое ожидание",
    "Ожидание — средний результат гипотезы при заданных вероятностях и размерах исходов. В простой двухисходной модели E = p × W − (1 − p) × L, где W и L — чистые средние выигрыш и потеря. Оценки по выборке могут быть нестабильными.",
    "40% выигрышей по 2R и 60% потерь по 1R дают E = 0,2R до дополнительных издержек.",
    "Каково ожидание примера?",
    [
     "−0,2R",
     "0",
     "0,2R"
    ],
    2,
    "0,4 × 2 − 0,6 × 1 = 0,2R."
   ],
   [
    "Математичне сподівання",
    "Сподівання — середній результат гіпотези за заданих імовірностей і величин результатів. У простій моделі E = p × W − (1 − p) × L, де W і L — чистий середній виграш і втрата. Оцінки вибірки можуть бути нестійкими.",
    "40% виграшів по 2R і 60% втрат по 1R дають E = 0,2R до додаткових витрат.",
    "Яке сподівання у прикладі?",
    [
     "−0,2R",
     "0",
     "0,2R"
    ],
    2,
    "0,4 × 2 − 0,6 × 1 = 0,2R."
   ],
   [
    "Expected value",
    "Expectancy is an average outcome under assumed probabilities and outcome sizes. In a two-outcome model E = p × W − (1 − p) × L, with W and L net average win and loss magnitudes. Sample estimates can be unstable.",
    "40% wins of 2R and 60% losses of 1R give E = 0.2R before any additional costs.",
    "What is the example expectancy?",
    [
     "−0.2R",
     "0",
     "0.2R"
    ],
    2,
    "0.4 × 2 − 0.6 × 1 = 0.2R."
   ]
  ]
 ],
 [
  "risk-drawdown",
  [
   [
    "Просадка капитала",
    "Просадка измеряет падение от предыдущего максимума капитала. Для восстановления требуется больший процент роста, чем процент падения: при просадке d восстановление равно d/(1−d).",
    "Капитал упал с 10 000 до 8 000: просадка 20%, восстановление требует роста 25%.",
    "Какой рост восстановит капитал после падения на 20%?",
    [
     "25%",
     "20%",
     "10%"
    ],
    0,
    "2 000 / 8 000 = 25%."
   ],
   [
    "Просідання капіталу",
    "Просідання вимірює падіння від попереднього максимуму капіталу. Для відновлення потрібен більший відсоток зростання: при просіданні d відновлення дорівнює d/(1−d).",
    "Капітал упав з 10 000 до 8 000: просідання 20%, відновлення потребує зростання 25%.",
    "Яке зростання відновить капітал після падіння на 20%?",
    [
     "25%",
     "20%",
     "10%"
    ],
    0,
    "2 000 / 8 000 = 25%."
   ],
   [
    "Drawdown",
    "Drawdown measures a decline from a prior equity peak. Recovery requires a larger percentage gain than the loss: for drawdown d, required recovery is d/(1−d).",
    "Equity falls from 10,000 to 8,000: 20% drawdown; recovery requires 25% growth.",
    "What gain recovers a 20% loss?",
    [
     "25%",
     "20%",
     "10%"
    ],
    0,
    "2,000 / 8,000 = 25%."
   ]
  ]
 ],
 [
  "risk-leverage",
  [
   [
    "Плечо и ликвидация",
    "Плечо увеличивает размер рыночной экспозиции относительно собственного капитала. Оно усиливает как прибыль, так и убыток; маржинальные требования могут привести к принудительному закрытию. У некоторых продуктов потери могут превысить внесённый капитал.",
    "При экспозиции 5 000 и капитале 1 000 падение цены на 10% означает потерю 500 до издержек.",
    "Какова потеря относительно капитала в примере?",
    [
     "10%",
     "50%",
     "5%"
    ],
    1,
    "500 / 1 000 = 50%. Это упрощённый пример, не модель ликвидации."
   ],
   [
    "Плече та ліквідація",
    "Плече збільшує ринкову експозицію відносно власного капіталу. Воно посилює прибутки й збитки; маржинальні вимоги можуть призвести до примусового закриття. За деякими продуктами втрати можуть перевищити внесений капітал.",
    "За експозиції 5 000 і капіталу 1 000 падіння ціни на 10% означає втрату 500 до витрат.",
    "Яка втрата відносно капіталу у прикладі?",
    [
     "10%",
     "50%",
     "5%"
    ],
    1,
    "500 / 1 000 = 50%. Це спрощений приклад, не модель ліквідації."
   ],
   [
    "Leverage and liquidation",
    "Leverage increases market exposure relative to equity. It amplifies gains and losses; margin requirements can force a position to close. Some products can generate losses beyond deposited capital.",
    "With exposure 5,000 and equity 1,000, a 10% price fall loses 500 before costs.",
    "What percentage of equity is lost?",
    [
     "10%",
     "50%",
     "5%"
    ],
    1,
    "500 / 1,000 = 50%. This simplified example is not a liquidation model."
   ]
  ]
 ],
 [
  "risk-correlation",
  [
   [
    "Совокупный риск и корреляция",
    "Риск нескольких позиций нельзя оценивать только по их количеству. Активы могут двигаться вместе, особенно в стрессовых условиях. Плановые потери отдельных позиций можно суммировать как сценарий, но это не гарантированный предел.",
    "Три позиции с бюджетом потерь по 100 могут одновременно потерять 300 или больше при гэпах.",
    "Гарантируют ли три разных актива независимость рисков?",
    [
     "Да",
     "Только при низкой цене",
     "Нет"
    ],
    2,
    "Корреляции могут изменяться, и общие факторы способны влиять на несколько активов."
   ],
   [
    "Сукупний ризик і кореляція",
    "Ризик кількох позицій не можна оцінювати лише за їх кількістю. Активи можуть рухатися разом, особливо під час стресу. Планові втрати окремих позицій можна підсумувати як сценарій, але це не гарантована межа.",
    "Три позиції з бюджетом втрат по 100 можуть одночасно втратити 300 або більше за гепів.",
    "Чи гарантують три різні активи незалежність ризиків?",
    [
     "Так",
     "Лише за низької ціни",
     "Ні"
    ],
    2,
    "Кореляції можуть змінюватися, а спільні фактори впливати на кілька активів."
   ],
   [
    "Aggregate risk and correlation",
    "Multiple positions cannot be assessed merely by counting them. Assets may move together, especially under stress. Individual planned losses can be summed as a scenario, but not as a guaranteed cap.",
    "Three positions with loss budgets of 100 each could lose 300 simultaneously or more in gaps.",
    "Do three different assets guarantee independent risks?",
    [
     "Yes",
     "Only at low prices",
     "No"
    ],
    2,
    "Correlations change and common factors can affect multiple assets."
   ]
  ]
 ],
 [
  "risk-streak",
  [
   [
    "Серии убытков и риск разорения",
    "Даже положительное математическое ожидание совместимо с серией убытков. При постоянной доле f от текущего капитала после n одинаковых относительных потерь остаётся (1−f)^n начального капитала. Модель не учитывает гэпы и комиссии.",
    "Пять условных потерь по 2% дают 0,98⁵ ≈ 90,39% начального капитала.",
    "Сколько примерно капитала останется?",
    [
     "90,39%",
     "98%",
     "50%"
    ],
    0,
    "0,98 × 0,98 × 0,98 × 0,98 × 0,98 ≈ 0,9039."
   ],
   [
    "Серії збитків і ризик розорення",
    "Навіть позитивне математичне сподівання сумісне із серією збитків. За сталої частки f від поточного капіталу після n однакових відносних втрат залишається (1−f)^n початкового капіталу. Модель не враховує гепи й комісії.",
    "П’ять умовних втрат по 2% дають 0,98⁵ ≈ 90,39% початкового капіталу.",
    "Скільки приблизно капіталу залишиться?",
    [
     "90,39%",
     "98%",
     "50%"
    ],
    0,
    "0,98⁵ ≈ 0,9039."
   ],
   [
    "Losing streaks and ruin risk",
    "Even positive expectancy can coexist with losing streaks. With a fixed fraction f of current equity, n equal proportional losses leave (1−f)^n of starting equity. This model excludes gaps and fees.",
    "Five hypothetical 2% losses leave 0.98⁵ ≈ 90.39% of starting equity.",
    "Approximately how much equity remains?",
    [
     "90.39%",
     "98%",
     "50%"
    ],
    0,
    "0.98⁵ ≈ 0.9039."
   ]
  ]
 ],
 [
  "risk-plan",
  [
   [
    "План риска и стресс-сценарии",
    "Учебный план фиксирует исходную гипотезу, допустимую потерю, условия выхода, предполагаемые издержки и сценарии неблагоприятного исполнения. Стресс-тест проверяет последствия более крупного движения, а не гарантирует безопасность. Результаты деморынка не переносятся автоматически на реальные сделки.",
    "Если стоп расположен на 95 при входе 100, а из-за гэпа выход случается по 90, ценовая потеря на единицу удваивается.",
    "Какой риск показывает стресс-сценарий?",
    [
     "Стоп всегда исполняется по 95",
     "Фактическая потеря может превышать плановую",
     "Цена обязательно восстановится"
    ],
    1,
    "100 − 90 = 10 вместо плановых 5."
   ],
   [
    "План ризику та стрес-сценарії",
    "Навчальний план фіксує гіпотезу, допустиму втрату, умови виходу, витрати й сценарії несприятливого виконання. Стрес-тест перевіряє наслідки більшого руху, а не гарантує безпеку. Результати деморинку не переносяться автоматично на реальні угоди.",
    "Якщо стоп 95 за входу 100, а через геп вихід відбувається за 90, цінова втрата на одиницю подвоюється.",
    "Який ризик показує стрес-сценарій?",
    [
     "Стоп завжди виконується за 95",
     "Фактична втрата може перевищити планову",
     "Ціна обов’язково відновиться"
    ],
    1,
    "100 − 90 = 10 замість планових 5."
   ],
   [
    "Risk plan and stress scenarios",
    "An educational plan records the hypothesis, tolerable loss, exit conditions, estimated costs and adverse execution scenarios. Stress testing examines larger adverse moves, not guarantees of safety. Demo results do not automatically transfer to real trades.",
    "A stop at 95 with entry 100 fills at 90 after a gap: price loss per unit doubles.",
    "What does this stress scenario show?",
    [
     "Stops always fill at 95",
     "Actual loss can exceed planned loss",
     "Price must recover"
    ],
    1,
    "100 − 90 = 10 instead of the planned 5."
   ]
  ]
 ]
];
const languages=['ru','uk','en'];
const modules=Object.freeze(['foundations','risk']);
function lessons(lang,module='foundations'){const i=languages.includes(lang)?languages.indexOf(lang):2;return (module==='risk'?riskRaw:module==='all'?[...raw,...riskRaw]:raw).map(([id,translations])=>{const [title,theory,example,question,options,correct,explanation]=translations[i];return {id,title,theory,example,question,options,correct,explanation};});}
function checkAnswer(id,choice,lang){const l=lessons(lang,'all').find(l=>l.id===id);return l&&Number.isInteger(choice)&&choice>=0&&choice<l.options.length?{correct:choice===l.correct,answer:l.correct,explanation:l.explanation}:null;}
// Hypothetical cash-only long position, no leverage. Costs are estimated per unit.
function riskCalc({capital,riskPercent,entry,stop,target,entryCost=0,exitCost=0}={}){
 if(![capital,riskPercent,entry,stop,target,entryCost,exitCost].every(Number.isFinite)||capital<=0||riskPercent<=0||riskPercent>100||entry<=0||stop<=0||stop>=entry||target<=entry||entryCost<0||exitCost<0)return null;
 const budget=capital*riskPercent/100,unitRisk=entry-stop+entryCost+exitCost,unitReward=target-entry-entryCost-exitCost;
 const quantity=Math.floor(Math.min(budget/unitRisk,capital/(entry+entryCost)));
 const values={budget,unitRisk,unitReward,quantity,plannedLoss:quantity*unitRisk,potentialReward:quantity*unitReward,ratio:unitReward/unitRisk,capitalUsed:quantity*(entry+entryCost)};
 return Object.values(values).every(Number.isFinite)?values:null;
}
function recovery(drawdownPercent){return Number.isFinite(drawdownPercent)&&drawdownPercent>=0&&drawdownPercent<100?100*drawdownPercent/(100-drawdownPercent):null;}
const api=Object.freeze({lessons,checkAnswer,modules,riskCalc,recovery,languages:Object.freeze(languages)});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SunMarketCourse=api;
})(typeof window!=='undefined'?window:globalThis);
