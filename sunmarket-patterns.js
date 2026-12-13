/* SunMarket educational pattern scanner. Heuristic geometry, not predictions. */
(function(global){'use strict';
const definitions=[["hs","Head and shoulders","Голова и плечи","Голова і плечі","Three peaks; the middle peak is higher. A neckline break is checked."],["ihs","Inverse head and shoulders","Перевёрнутые голова и плечи","Перевернута голова і плечі","Three troughs; the middle trough is lower. A neckline break is checked."],["dt","Double top","Двойная вершина","Подвійна вершина","Two similar peaks separated by a trough."],["db","Double bottom","Двойное дно","Подвійне дно","Two similar troughs separated by a peak."],["tt","Triple top","Тройная вершина","Потрійна вершина","Three comparable peaks with intervening pullbacks."],["tb","Triple bottom","Тройное дно","Потрійне дно","Three comparable troughs with intervening rebounds."],["asc","Ascending triangle","Восходящий треугольник","Висхідний трикутник","Flat resistance and rising support."],["desc","Descending triangle","Нисходящий треугольник","Низхідний трикутник","Falling resistance and flat support."],["sym","Symmetrical triangle","Симметричный треугольник","Симетричний трикутник","Converging support and resistance."],["rw","Rising wedge","Восходящий клин","Висхідний клин","Both boundaries rise and converge."],["fw","Falling wedge","Нисходящий клин","Низхідний клин","Both boundaries fall and converge."],["rect","Rectangle","Прямоугольник","Прямокутник","Nearly horizontal parallel boundaries."],["upch","Ascending channel","Восходящий канал","Висхідний канал","Approximately parallel rising boundaries."],["dnch","Descending channel","Нисходящий канал","Низхідний канал","Approximately parallel falling boundaries."],["broad","Broadening formation","Расширяющаяся формация","Розширювана формація","Diverging boundaries with expanding swings."],["bf","Bull flag","Бычий флаг","Бичачий прапор","Upward impulse followed by a short downward or flat channel."],["sf","Bear flag","Медвежий флаг","Ведмежий прапор","Downward impulse followed by a short upward or flat channel."],["bp","Bull pennant","Бычий вымпел","Бичачий вимпел","Upward impulse followed by a small converging triangle."],["sp","Bear pennant","Медвежий вымпел","Ведмежий вимпел","Downward impulse followed by a small converging triangle."],["cup","Cup and handle","Чашка с ручкой","Чашка з ручкою","Rounded trough, comparable rims and a shallow pullback."],["icup","Inverted cup and handle","Перевёрнутая чашка с ручкой","Перевернута чашка з ручкою","Rounded peak, comparable rims and a shallow rebound."],["roundb","Rounding bottom","Закруглённое дно","Округлене дно","Broad U-shaped reversal."],["roundt","Rounding top","Закруглённая вершина","Округлена вершина","Broad inverted U-shaped reversal."],["doji","Doji","Доджи","Доджі","Opening and closing prices are very close."],["dragon","Dragonfly doji","Доджи-стрекоза","Доджі-бабка","Tiny body near the high with a long lower shadow."],["grave","Gravestone doji","Доджи-надгробие","Доджі-надгробок","Tiny body near the low with a long upper shadow."],["longdoji","Long-legged doji","Длинноногий доджи","Довгоногий доджі","Tiny body with substantial upper and lower shadows."],["spin","Spinning top","Волчок","Дзиґа","Small body between two substantial shadows."],["hammer","Hammer","Молот","Молот","Long lower shadow after a decline."],["hang","Hanging man","Повешенный","Повішений","Long lower shadow after an advance."],["invhammer","Inverted hammer","Перевёрнутый молот","Перевернутий молот","Long upper shadow after a decline."],["shoot","Shooting star","Падающая звезда","Падаюча зірка","Long upper shadow after an advance."],["marub","Bullish marubozu","Бычья марубозу","Бичача марубозу","Long rising body with very small shadows."],["marus","Bearish marubozu","Медвежья марубозу","Ведмежа марубозу","Long falling body with very small shadows."],["engb","Bullish engulfing","Бычье поглощение","Бичаче поглинання","Rising body engulfs the preceding falling body after a decline."],["engs","Bearish engulfing","Медвежье поглощение","Ведмеже поглинання","Falling body engulfs the preceding rising body after an advance."],["harb","Bullish harami","Бычье харами","Бичаче харамі","Small rising body inside a preceding long falling body."],["hars","Bearish harami","Медвежье харами","Ведмеже харамі","Small falling body inside a preceding long rising body."],["harcross","Harami cross","Крест харами","Хрест харамі","Doji body inside a preceding long body."],["pierce","Piercing line","Просвет в облаках","Просвіт у хмарах","A rising candle opens below the prior low and closes above the midpoint of its falling body."],["dark","Dark cloud cover","Завеса из тёмных облаков","Завіса з темних хмар","A falling candle opens above the prior high and closes below the midpoint of its rising body."],["toptw","Tweezer top","Пинцет — вершина","Пінцет — вершина","Similar highs and opposite candle directions after an advance."],["bottomtw","Tweezer bottom","Пинцет — дно","Пінцет — дно","Similar lows and opposite candle directions after a decline."],["inside","Inside bar","Внутренний бар","Внутрішній бар","The full range lies within the previous bar."],["outside","Outside bar","Внешний бар","Зовнішній бар","The full range exceeds the previous bar on both sides."],["morning","Morning star","Утренняя звезда","Ранкова зірка","Long falling body, separated small body, then a rising recovery."],["evening","Evening star","Вечерняя звезда","Вечірня зірка","Long rising body, separated small body, then a falling recovery."],["soldiers","Three white soldiers","Три белых солдата","Три білі солдати","Three strong rising bodies with progressively higher closes."],["crows","Three black crows","Три чёрные вороны","Три чорні ворони","Three strong falling bodies with progressively lower closes."],["insideup","Three inside up","Три внутри вверх","Три всередині вгору","Bullish harami followed by a close above the first body."],["insidedn","Three inside down","Три внутри вниз","Три всередині вниз","Bearish harami followed by a close below the first body."],["outsideup","Three outside up","Три снаружи вверх","Три ззовні вгору","Bullish engulfing followed by a higher close."],["outsidedn","Three outside down","Три снаружи вниз","Три ззовні вниз","Bearish engulfing followed by a lower close."],["rising3","Rising three methods","Метод трёх восходящих","Метод трьох висхідних","Long rising candle, three small contained pullback candles, then a new high close."],["falling3","Falling three methods","Метод трёх нисходящих","Метод трьох низхідних","Long falling candle, three small contained rebound candles, then a new low close."],["gapup","Upward gap","Гэп вверх","Геп вгору","The candle low is above the preceding high."],["gapdn","Downward gap","Гэп вниз","Геп вниз","The candle high is below the preceding low."],["matchlow","Matching low","Совпадающие минимумы закрытия","Однакові мінімуми закриття","Two falling candles with nearly equal closes."],["beltb","Bullish belt hold","Бычий захват за пояс","Бичаче захоплення за пояс","Long rising body opens near its low after a decline."],["belts","Bearish belt hold","Медвежий захват за пояс","Ведмеже захоплення за пояс","Long falling body opens near its high after an advance."],["gartley","Gartley","Гартли","Гартлі","Five alternating pivots; B near 0.618 of XA and D near 0.786 of XA."],["bat","Bat","Летучая мышь","Кажан","Five pivots; B retraces 0.382–0.50 of XA and D is near 0.886 of XA."],["butterfly","Butterfly","Бабочка","Метелик","B near 0.786 of XA and D extends beyond X near 1.27–1.618."],["crab","Crab","Краб","Краб","B retraces 0.382–0.618 of XA and D extends near 1.618 of XA."],["deepcrab","Deep crab","Глубокий краб","Глибокий краб","B near 0.886 of XA and D near 1.618 of XA."],["abcd","AB=CD","AB=CD","AB=CD","Four alternating pivots with similar absolute AB and CD lengths."],["cypher","Cypher","Сайфер","Сайфер","C extends beyond A and D retraces approximately 0.786 of XC."],["closemarub","Closing marubozu","Марубозу закрытия","Марубозу закриття","Long body with virtually no shadow at the closing end."],["longline","Long line","Длинная свеча","Довга свічка","Body longer than the recent typical range with short shadows."],["shortline","Short line","Короткая свеча","Коротка свічка","Small range and body relative to recent bars."],["highwave","High wave","Высокая волна","Висока хвиля","Small body with shadows each longer than the body."],["rickshaw","Rickshaw man","Рикша","Рикша","Doji near the center of a long range."],["takuri","Takuri","Такури","Такурі","Doji near the high with exceptionally long lower shadow."],["dojistar","Doji star","Звезда доджи","Зірка доджі","Doji body separated from the previous long body in the direction of trend."],["morningdoji","Morning doji star","Утренняя звезда доджи","Ранкова зірка доджі","Morning star with a doji center."],["eveningdoji","Evening doji star","Вечерняя звезда доджи","Вечірня зірка доджі","Evening star with a doji center."],["abandonb","Bullish abandoned baby","Бычий брошенный младенец","Бичаче покинуте немовля","Isolated doji below both adjacent candles after a decline."],["abandons","Bearish abandoned baby","Медвежий брошенный младенец","Ведмеже покинуте немовля","Isolated doji above both adjacent candles after an advance."],["kickb","Bullish kicking","Бычий кикинг","Бичачий кікінг","Opposite marubozu candles separated by an upward gap."],["kicks","Bearish kicking","Медвежий кикинг","Ведмежий кікінг","Opposite marubozu candles separated by a downward gap."],["kicklen","Kicking by length","Кикинг по длине","Кікінг за довжиною","Gap between opposite marubozu; the longer body determines the descriptive direction."],["counterb","Bullish counterattack","Бычья контратака","Бичача контратака","Opposite long bodies close near the same price after a downward gap in opening."],["counters","Bearish counterattack","Медвежья контратака","Ведмежа контратака","Opposite long bodies close near the same price after an upward gap in opening."],["onneck","On-neck","На шее","На шиї","After a falling candle, a rising candle closes near the previous low."],["inneck","In-neck","Внутри шеи","Усередині шиї","A rising candle opens below the previous low and closes slightly within its falling body."],["thrust","Thrusting","Толчок","Поштовх","A rising candle opens below the prior low and closes below the midpoint of its falling body."],["pigeon","Homing pigeon","Почтовый голубь","Поштовий голуб","Two falling bodies, the second smaller and contained in the first after a decline."],["sepb","Bullish separating lines","Бычьи разделяющиеся линии","Бичачі роздільні лінії","Opposite bodies with similar openings, second rising in an uptrend."],["seps","Bearish separating lines","Медвежьи разделяющиеся линии","Ведмежі роздільні лінії","Opposite bodies with similar openings, second falling in a downtrend."],["twocrows","Two crows","Две вороны","Дві ворони","Rising candle, gapped falling body, then a falling body returning into the first."],["gapcrows","Upside gap two crows","Две вороны с гэпом","Дві ворони з гепом","Two falling bodies above the initial rising body, the second engulfs the first falling body."],["identcrows","Identical three crows","Три одинаковые вороны","Три однакові ворони","Three falling candles with opens near the preceding closes."],["advanceblock","Advance block","Блок наступления","Блок наступу","Three rising candles with weakening bodies and increasing upper shadows."],["stalled","Stalled pattern","Торможение","Гальмування","Two long rising candles followed by a small rising body near the previous close."],["sandwich","Stick sandwich","Сэндвич","Сендвіч","Falling, rising, falling candles with similar first and last closes."],["tristarb","Bullish tristar","Бычья тройная звезда","Бичача потрійна зірка","Three doji bodies with the middle body gapped below the others."],["tristars","Bearish tristar","Медвежья тройная звезда","Ведмежа потрійна зірка","Three doji bodies with the middle body gapped above the others."],["tasukib","Upside tasuki gap","Тасуки гэп вверх","Тасукі геп угору","Two rising bodies with a gap, then a falling body that partly fills it."],["tasukis","Downside tasuki gap","Тасуки гэп вниз","Тасукі геп униз","Two falling bodies with a gap, then a rising body that partly fills it."],["gap3up","Upside gap three methods","Три метода с гэпом вверх","Три методи з гепом угору","Two rising bodies separated by a gap and a falling candle that fills it."],["gap3dn","Downside gap three methods","Три метода с гэпом вниз","Три методи з гепом униз","Two falling bodies separated by a gap and a rising candle that fills it."],["sidewhite","Gap side-by-side white lines","Соседние белые свечи с гэпом","Сусідні білі свічки з гепом","Two similar rising bodies gapped together from a prior candle."],["strikeb","Bullish three-line strike","Бычий удар трёх линий","Бичачий удар трьох ліній","Three rising candles followed by a falling body covering their full body movement."],["strikes","Bearish three-line strike","Медвежий удар трёх линий","Ведмежий удар трьох ліній","Three falling candles followed by a rising body covering their full body movement."],["southstars","Three stars in the south","Три звезды на юге","Три зірки на півдні","Three shrinking falling bodies with descending ranges and diminishing lower shadows after a decline."],["river","Unique three river","Уникальная тройная река","Унікальна потрійна річка","Long falling candle, lower-low falling hammer-like candle, then small rising candle above its low."],["ladder","Ladder bottom","Лестничное дно","Сходинкове дно","Three falling candles, another falling candle with upper shadow, then a rising candle opening above its body."],["swallow","Concealing baby swallow","Скрытая ласточка","Прихована ластівка","Two falling marubozu, a gapped falling candle with upper shadow, then a falling candle enclosing its range."],["breakb","Bullish breakaway","Бычий отрыв","Бичачий відрив","Five candles after a decline, initial gap down and final rising candle closing within the gap."],["breaks","Bearish breakaway","Медвежий отрыв","Ведмежий відрив","Five candles after an advance, initial gap up and final falling candle closing within the gap."],["mathold","Mat hold","Удержание на коврике","Утримання на килимку","Long rising candle, three small pullback bodies after a gap up, then a new high close."],["hikkb","Bullish hikkake","Бычий хиккаке","Бичачий хіккаке","Inside bar, lower high and low, then a close above inside high within three bars."],["hikks","Bearish hikkake","Медвежий хиккаке","Ведмежий хіккаке","Inside bar, higher high and low, then a close below inside low within three bars."],["hikkmodb","Modified bullish hikkake","Бычий модифицированный хиккаке","Бичачий модифікований хіккаке","Bullish hikkake with preceding contraction and close near the preceding high."],["hikkmods","Modified bearish hikkake","Медвежий модифицированный хиккаке","Ведмежий модифікований хіккаке","Bearish hikkake with preceding contraction and close near the preceding low."],["diamondtop","Diamond top","Бриллиант — вершина","Діамант — вершина","Expanding then contracting swing boundaries after an advance."],["diamondbottom","Diamond bottom","Бриллиант — дно","Діамант — дно","Expanding then contracting swing boundaries after a decline."],["broadup","Ascending broadening wedge","Восходящий расширяющийся клин","Висхідний розширюваний клин","Two rising boundaries with the upper boundary rising faster."],["broaddown","Descending broadening wedge","Нисходящий расширяющийся клин","Низхідний розширюваний клин","Two falling boundaries with the lower boundary falling faster."],["broadflatup","Right-angled ascending broadening","Расширение с горизонтальной поддержкой","Розширення з горизонтальною підтримкою","Rising highs and nearly flat support."],["broadflatdown","Right-angled descending broadening","Расширение с горизонтальным сопротивлением","Розширення з горизонтальним опором","Falling lows and nearly flat resistance."],["vbottom","V-shaped bottom","V-образное дно","V-подібне дно","Sharp decline and similarly steep recovery with little consolidation."],["vtop","V-shaped top","V-образная вершина","V-подібна вершина","Sharp advance and similarly steep decline with little consolidation."],["islandtop","Island reversal top","Островная вершина","Острівна вершина","A small group of candles separated from its neighbors by an upward gap and a downward gap."],["islandbottom","Island reversal bottom","Островное дно","Острівне дно","A small group of candles separated by a downward gap and an upward gap."],["keyup","Bullish key reversal","Ключевой бычий разворот","Ключовий бичачий розворот","New low after a decline followed by a close above the previous high."],["keydn","Bearish key reversal","Ключевой медвежий разворот","Ключовий ведмежий розворот","New high after an advance followed by a close below the previous low."],["moveup","Measured move up","Размеренное движение вверх","Розмірений рух угору","Two advances of comparable size separated by a partial retracement."],["movedn","Measured move down","Размеренное движение вниз","Розмірений рух униз","Two declines of comparable size separated by a partial retracement."],["dragonb","Bullish dragon","Бычий дракон","Бичачий дракон","Head, two similar feet and an intermediate hump; checks a break above the hump."],["dragons","Bearish dragon","Медвежий дракон","Ведмежий дракон","Inverted head, two similar peaks and an intermediate trough; checks a break below the trough."],["shark","Shark","Акула","Акула","Five pivots with a 1.13–1.618 extension of XA's retracement leg, a 1.618–2.24 final projection and 0.886–1.13 retracement of OX."],["fivezero","5-0","5-0","5-0","A failed initial swing, extended BC and a roughly 50% retracement of BC."],["threedrives","Three drives","Три движения","Три рухи","Three successive drives with comparable timing and Fibonacci extensions of intervening corrections."],["altbat","Alternate bat","Альтернативная летучая мышь","Альтернативний кажан","Shallow B retracement and D near 1.13 of XA, with extended CD relative to BC."],["impulseup","Elliott upward impulse candidate","Восходящий импульс Эллиотта — кандидат","Висхідний імпульс Елліотта — кандидат","Five waves; wave 2 stays above the origin, wave 4 does not overlap wave 1, and wave 3 is not the shortest."],["impulsedn","Elliott downward impulse candidate","Нисходящий импульс Эллиотта — кандидат","Низхідний імпульс Елліотта — кандидат","Inverted five-wave impulse geometry with standard non-overlap and wave length checks."],["zigzagup","Upward ABC zigzag candidate","Восходящая коррекция ABC — кандидат","Висхідна корекція ABC — кандидат","Three alternating swings upward; B retraces part of A and C extends past A."],["zigzagdn","Downward ABC zigzag candidate","Нисходящая коррекция ABC — кандидат","Низхідна корекція ABC — кандидат","Three alternating swings downward; B retraces part of A and C extends past A."],["spring","Wyckoff spring candidate","Спринг Вайкоффа — кандидат","Спринг Вайкоффа — кандидат","A brief support breach followed by a close back inside an established trading range."],["upthrust","Wyckoff upthrust candidate","Аптраст Вайкоффа — кандидат","Аптраст Вайкоффа — кандидат","A brief resistance breach followed by a close back inside an established trading range."]];

const catalog=Object.freeze(Object.fromEntries(definitions.map(([id,en,ru,uk,description])=>[id,{id,en,ru,uk,description}])));
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const fit=points=>{const mx=avg(points.map(p=>p.i)),my=avg(points.map(p=>p.p)),den=points.reduce((s,p)=>s+(p.i-mx)**2,0);const slope=den?points.reduce((s,p)=>s+(p.i-mx)*(p.p-my),0)/den:0;return {s:slope,at:i=>my+slope*(i-mx)};};
const pt=(i,p)=>({i,p});
// Geometry similarity is a descriptive score, not a calibrated probability.
// Score only families with an explicit, interpretable metric.
function patternFit(id,points,data){
 const clamp=x=>Math.max(0,Math.min(1,x));
 const similarity=(difference,scale)=>clamp(1-difference/Math.max(scale,1e-12));
 const symmetry=(a,b)=>Math.min(a,b)/Math.max(a,b,1);
 let metrics=null;
 if(['dt','db'].includes(id)&&points.length===3){
  const [a,b,c]=points,depth=Math.min(Math.abs(a.p-b.p),Math.abs(c.p-b.p));
  metrics={price:similarity(Math.abs(a.p-c.p),depth),time:symmetry(b.i-a.i,c.i-b.i)};
 }else if(['tt','tb','hs','ihs'].includes(id)&&points.length===5){
  const [a,b,c,d,e]=points,depth=Math.min(Math.abs(a.p-b.p),Math.abs(e.p-d.p));
  const diff=['tt','tb'].includes(id)?Math.max(a.p,c.p,e.p)-Math.min(a.p,c.p,e.p):Math.abs(a.p-e.p);
  metrics={price:similarity(diff,depth),neck:similarity(Math.abs(b.p-d.p),depth),time:symmetry(c.i-a.i,e.i-c.i)};
 }else if(['doji','dragon','grave','longdoji','rickshaw','takuri'].includes(id)&&points.length===1){
  const c=data[points[0].i],range=c.h-c.l;if(range<=0)return null;
  metrics={body:clamp(1-Math.abs(c.o-c.c)/range)};
 }else if(['abcd','moveup','movedn'].includes(id)&&points.length===4){
  const [a,b,c,d]=points,ab=Math.abs(a.p-b.p),cd=Math.abs(c.p-d.p);
  metrics={price:Math.min(ab,cd)/Math.max(ab,cd,1e-12),time:symmetry(b.i-a.i,d.i-c.i)};
 }else if(['gartley','bat','butterfly','crab','deepcrab','cypher','shark','altbat','fivezero','threedrives'].includes(id)){
  const delta=(a,b)=>Math.abs(a.p-b.p),ratio=(n,d)=>d>0?n/d:NaN;
  const band=(x,l,h=l)=>Number.isFinite(x)?clamp(1-(x<l?(l-x)/l:x>h?(x-h)/h:0)):0;
  if(points.length===5){
   const [x,a,b,c,d]=points,xa=delta(x,a),ab=delta(a,b),bc=delta(b,c),cd=delta(c,d),br=ratio(ab,xa),cr=ratio(bc,ab),dr=ratio(delta(d,a),xa),ex=ratio(cd,bc);
   const specs={gartley:[.618,.618,.786,.786,1.13,1.618],bat:[.382,.5,.886,.886,1.618,2.618],butterfly:[.786,.786,1.27,1.618,1.618,2.618],crab:[.382,.618,1.618,1.618,2.24,3.618],deepcrab:[.886,.886,1.618,1.618,2,3.618],altbat:[.236,.382,1.13,1.13,2,3.618]};
   if(specs[id]){const [bl,bh,dl,dh,el,eh]=specs[id];metrics={ratioB:band(br,bl,bh),ratioC:band(cr,.382,.886),ratioD:band(dr,dl,dh),extension:band(ex,el,eh)};}
   else if(id==='cypher')metrics={ratioB:band(br,.382,.618),ratioC:band(ratio(delta(c,x),xa),1.272,1.414),ratioD:band(ratio(cd,delta(c,x)),.786)};
   else if(id==='shark')metrics={ratioC:band(cr,1.13,1.618),extension:band(ex,1.618,2.24),ratioD:band(dr,.886,1.13)};
  }else if(points.length===6){
   const [a,b,c,d,e,g]=points,xa=delta(b,c),ab=delta(c,d),bc=delta(d,e),cd=delta(e,g);
   if(id==='fivezero')metrics={ratioC:band(ratio(ab,xa),1.13,1.618),extension:band(ratio(bc,ab),1.618,2.24),ratioD:band(ratio(cd,bc),.5)};
   else if(id==='threedrives'){const len=[delta(a,b),delta(c,d),delta(e,g)],r1=ratio(delta(b,c),len[0]),r2=ratio(delta(d,e),len[1]),p1=ratio(len[1],delta(b,c)),p2=ratio(len[2],delta(d,e)),times=[b.i-a.i,d.i-c.i,g.i-e.i];metrics={ratioB:band(r1,.618,.786),ratioC:band(r2,.618,.786),extension:Math.max(...[1.13,1.272,1.618].map(v=>(band(p1,v)+band(p2,v))/2)),time:Math.min(...times)/Math.max(...times,1)};}
  }
 }else if(['asc','desc','sym','rw','fw','rect','upch','dnch','broad','bf','sf','bp','sp','broadup','broaddown','broadflatup','broadflatdown'].includes(id)&&points.length===6){
  const tops=points.filter(p=>p.type===1),bottoms=points.filter(p=>p.type===-1);
  if(tops.length===3&&bottoms.length===3){
   const u=fit(tops),d=fit(bottoms),start=points[0].i,end=points.at(-1).i,w0=u.at(start)-d.at(start),w1=u.at(end)-d.at(end),width=(w0+w1)/2;
   const errors=[...tops.map(p=>Math.abs(p.p-u.at(p.i))),...bottoms.map(p=>Math.abs(p.p-d.at(p.i)))];
   if(width>0)metrics={boundary:similarity(avg(errors),width)};
  }
 }else if(['spin','hammer','hang','invhammer','shoot','marub','marus','highwave'].includes(id)&&points.length===1){
  const c=data[points[0].i],range=c.h-c.l,body=Math.abs(c.o-c.c),upper=c.h-Math.max(c.o,c.c),lower=Math.min(c.o,c.c)-c.l;
  if(range>0){
   if(['marub','marus'].includes(id))metrics={body:clamp(body/range),shadow:clamp(1-(upper+lower)/range)};
   else if(['hammer','hang','invhammer','shoot'].includes(id)){const down=['hammer','hang'].includes(id);metrics={shadow:clamp((down?lower:upper)/range),opposite:clamp(1-(down?upper:lower)/range)};}
   else metrics={body:clamp(1-body/range),shadow:similarity(Math.abs(upper-lower),range)};
  }
 }else if(['closemarub','longline','shortline','beltb','belts'].includes(id)&&points.length===1){
  const c=data[points[0].i],r=c.h-c.l,b=Math.abs(c.o-c.c),u=c.h-Math.max(c.o,c.c),d=Math.min(c.o,c.c)-c.l;
  if(r>0){
   if(id==='closemarub')metrics={shadow:clamp(1-(c.c>c.o?u:d)/r),body:clamp(b/r)};
   else if(id==='beltb'||id==='belts')metrics={shadow:clamp(1-(id==='beltb'?d:u)/r),body:clamp(b/r)};
   else {const n=avg(data.slice(Math.max(0,c.i-10),c.i).map(v=>v.h-v.l))||r;if(n>0)metrics=id==='longline'?{body:clamp(b/n),shadow:clamp(1-(u+d)/r)}:{body:clamp(1-b/n),range:clamp(1-r/n)};}
  }
 }else if(['engb','engs','harb','hars','harcross','toptw','bottomtw','matchlow','inside','outside'].includes(id)&&points.length===2){
  const a=data[points[0].i],b=data[points[1].i],r=Math.max(a.h-a.l,b.h-b.l),ab=Math.abs(a.c-a.o),bb=Math.abs(b.c-b.o);
  if(r>0){
   if(['engb','engs'].includes(id)&&bb>0)metrics={coverage:clamp((bb-ab)/Math.max(ab,1e-12)+.5),body:clamp(bb/(b.h-b.l||r))};
   else if(['harb','hars','harcross'].includes(id)&&ab>0)metrics={body:clamp(1-bb/ab),coverage:similarity(Math.abs((a.o+a.c-b.o-b.c)/2),ab)};
   else if(id==='toptw'||id==='bottomtw'||id==='matchlow')metrics={price:similarity(Math.abs(id==='toptw'?a.h-b.h:id==='bottomtw'?a.l-b.l:a.c-b.c),r)};
   else if(id==='inside')metrics={coverage:clamp(1-(b.h-b.l)/(a.h-a.l||r))};
   else if(id==='outside')metrics={coverage:clamp(1-(a.h-a.l)/(b.h-b.l||r))};
  }
 }else if(['morning','evening','morningdoji','eveningdoji','soldiers','crows'].includes(id)&&points.length===3){
  const bars=points.map(p=>data[p.i]),[a,b,c]=bars,body=v=>Math.abs(v.c-v.o),ab=body(a),bb=body(b),cb=body(c);
  if(['soldiers','crows'].includes(id)){metrics={body:avg(bars.map(v=>clamp(body(v)/(v.h-v.l||1)))),price:Math.min(ab,bb,cb)/Math.max(ab,bb,cb,1e-12)};}
  else if(ab>0)metrics={body:clamp(1-bb/ab),recovery:clamp(Math.abs(c.c-a.c)/ab)};
 }else if(['vbottom','vtop','zigzagup','zigzagdn'].includes(id)){
  if(points.length===3){const [a,b,c]=points,ab=Math.abs(a.p-b.p),bc=Math.abs(b.p-c.p);metrics={price:Math.min(ab,bc)/Math.max(ab,bc,1e-12),time:symmetry(b.i-a.i,c.i-b.i)};}
  else if(points.length===4){const [a,b,c,d]=points,ab=Math.abs(a.p-b.p),bc=Math.abs(b.p-c.p),cd=Math.abs(c.p-d.p);if(ab>0)metrics={ratioB:similarity(Math.abs(bc/ab-.618),.618),ratioD:similarity(Math.abs(cd/ab-1),1)};}
 }else if(['cup','icup','roundb','roundt'].includes(id)&&points.length>=5){
  const start=points[0].i,raw=data.slice(start,start+24),sign=['cup','roundb'].includes(id)?1:-1;
  if(raw.length===24){const v=raw.map(c=>sign*c.c),left=avg(v.slice(0,3)),right=avg(v.slice(-3)),bottom=Math.min(...v),depth=(left+right)/2-bottom;
   if(depth>0)metrics={price:similarity(Math.abs(left-right),depth),time:symmetry(v.indexOf(bottom)+1,24-v.indexOf(bottom)),shape:clamp(1-(avg(v.slice(7,17))-bottom)/depth)};
  }
 }else if(['pierce','dark','gapup','gapdn','dojistar','kickb','kicks','kicklen','counterb','counters','onneck','inneck','thrust','pigeon','sepb','seps'].includes(id)&&points.length===2){
  const [a,b]=points.map(p=>data[p.i]),r=Math.max(a.h-a.l,b.h-b.l),ab=Math.abs(a.c-a.o),bb=Math.abs(b.c-b.o),at=Math.max(a.o,a.c),al=Math.min(a.o,a.c),bt=Math.max(b.o,b.c),bl=Math.min(b.o,b.c);
  if(r>0){
   if(['gapup','gapdn'].includes(id))metrics={gap:clamp((id==='gapup'?b.l-a.h:a.l-b.h)/r)};
   else if(['kickb','kicks','kicklen'].includes(id))metrics={body:avg([ab/(a.h-a.l||r),bb/(b.h-b.l||r)]),gap:clamp(Math.max(b.l-a.h,a.l-b.h)/r)};
   else if(id==='dojistar')metrics={body:clamp(1-bb/(b.h-b.l||r)),gap:clamp(Math.max(bl-at,al-bt)/r)};
   else if(['counterb','counters'].includes(id))metrics={price:similarity(Math.abs(a.c-b.c),r),body:Math.min(ab,bb)/Math.max(ab,bb,1e-12)};
   else if(['sepb','seps'].includes(id))metrics={price:similarity(Math.abs(a.o-b.o),r),body:clamp(bb/(b.h-b.l||r))};
   else if(id==='pigeon'&&ab>0)metrics={body:clamp(1-bb/ab),coverage:similarity(Math.abs((a.o+a.c-b.o-b.c)/2),ab)};
   else if(id==='onneck')metrics={price:similarity(Math.abs(b.c-a.l),r)};
   else if(ab>0){const recovery=Math.abs(b.c-a.c)/ab,target=id==='inneck'?.06:id==='thrust'?.31:.5;metrics={recovery:similarity(Math.abs(recovery-target),1),body:clamp(bb/(b.h-b.l||r))};}
  }
 }else if(['insideup','insidedn','outsideup','outsidedn','abandonb','abandons','tristarb','tristars','sandwich','identcrows'].includes(id)&&points.length===3){
  const [a,b,c]=points.map(p=>data[p.i]),body=v=>Math.abs(v.c-v.o),ab=body(a),bb=body(b),cb=body(c),r=Math.max(a.h-a.l,b.h-b.l,c.h-c.l);
  if(r>0){
   if(['tristarb','tristars'].includes(id))metrics={body:avg([a,b,c].map(v=>clamp(1-body(v)/(v.h-v.l||r)))),gap:clamp(Math.min(Math.abs(b.c-a.c),Math.abs(b.c-c.c))/r)};
   else if(['abandonb','abandons'].includes(id))metrics={body:clamp(1-bb/(b.h-b.l||r)),gap:clamp((id==='abandonb'?Math.min(a.l,c.l)-b.h:b.l-Math.max(a.h,c.h))/r)};
   else if(id==='sandwich')metrics={price:similarity(Math.abs(a.c-c.c),r)};
   else if(id==='identcrows')metrics={price:similarity(avg([Math.abs(b.o-a.c),Math.abs(c.o-b.c)]),r),body:avg([a,b,c].map(v=>clamp(body(v)/(v.h-v.l||r))))};
   else if(ab>0&&bb>0)metrics={coverage:['insideup','insidedn'].includes(id)?clamp(1-bb/ab):clamp((bb-ab)/ab+.5),recovery:clamp(cb/r)};
  }
 }else if(['rising3','falling3','mathold'].includes(id)&&points.length===5){
  const bars=points.map(p=>data[p.i]),a=bars[0],z=bars[4],body=v=>Math.abs(v.c-v.o),ab=body(a);
  if(ab>0)metrics={body:clamp(1-avg(bars.slice(1,4).map(body))/ab),recovery:clamp(Math.abs(z.c-a.c)/ab),price:Math.min(ab,body(z))/Math.max(ab,body(z),1e-12)};
 }else if(['diamondtop','diamondbottom'].includes(id)&&points.length===8){
  const highs=points.filter(p=>p.type===1),lows=points.filter(p=>p.type===-1);
  if(highs.length===4&&lows.length===4){const left=highs[0].p-lows[0].p,right=highs[3].p-lows[3].p,middle=Math.max(highs[1].p,highs[2].p)-Math.min(lows[1].p,lows[2].p);if(middle>0)metrics={price:similarity(Math.abs(left-right),middle),shape:clamp(1-Math.max(left,right)/middle)};}
 }else if(['dragonb','dragons'].includes(id)&&points.length===4){
  const [a,b,c,d]=points,depth=Math.abs(a.p-b.p);if(depth>0)metrics={price:similarity(Math.abs(b.p-d.p),depth),ratioC:similarity(Math.abs(Math.abs(c.p-b.p)/depth-.515),.515),time:symmetry(c.i-b.i,d.i-c.i)};
 }else if(['twocrows','gapcrows','advanceblock','stalled','tasukib','tasukis','gap3up','gap3dn','sidewhite','southstars','river'].includes(id)&&points.length===3){
  const [a,b,c]=points.map(p=>data[p.i]),body=v=>Math.abs(v.c-v.o),top=v=>Math.max(v.o,v.c),bottom=v=>Math.min(v.o,v.c),upper=v=>v.h-top(v),lower=v=>bottom(v)-v.l;
  const ab=body(a),bb=body(b),cb=body(c),r=Math.max(a.h-a.l,b.h-b.l,c.h-c.l);
  if(r>0){
   if(['twocrows','gapcrows'].includes(id))metrics={gap:clamp((bottom(b)-top(a))/r),recovery:clamp((b.c-c.c)/r)};
   else if(id==='advanceblock'&&ab>0)metrics={body:clamp(1-cb/ab),shadow:clamp((upper(c)-upper(a))/r)};
   else if(id==='stalled'&&Math.min(ab,bb)>0)metrics={body:clamp(1-cb/Math.min(ab,bb)),price:similarity(Math.abs(c.o-b.c),r)};
   else if(['tasukib','tasukis','gap3up','gap3dn'].includes(id)){
    const up=['tasukib','gap3up'].includes(id),near=up?bottom(b):top(b),far=up?top(a):bottom(a),width=Math.abs(near-far);
    if(width>0){const fill=(up?near-c.c:c.c-near)/width,target=id.startsWith('tasuki')?.5:1;metrics={gap:clamp(width/r),recovery:similarity(Math.abs(fill-target),1)};}
   }else if(id==='sidewhite')metrics={body:similarity(Math.abs(bb-cb),Math.max(bb,cb)),price:similarity(Math.abs(b.o-c.o),r)};
   else if(id==='southstars'&&ab>0)metrics={body:clamp(1-cb/ab),shadow:clamp(1-(upper(c)+lower(c))/(c.h-c.l||r))};
   else if(id==='river')metrics={shadow:clamp(lower(b)/(b.h-b.l||r)),body:clamp(1-cb/Math.max(ab,1e-12))};
  }
 }else if(['strikeb','strikes','swallow'].includes(id)&&points.length===4){
  const [a,b,c,d]=points.map(p=>data[p.i]),body=v=>Math.abs(v.o-v.c),r=Math.max(...[a,b,c,d].map(v=>v.h-v.l));
  if(r>0){
   if(id==='swallow')metrics={body:avg([a,b].map(v=>clamp(body(v)/(v.h-v.l||r)))),coverage:clamp((d.h-d.l)/(c.h-c.l||r)),shadow:clamp((c.h-Math.max(c.o,c.c))/(c.h-c.l||r))};
   else {const span=Math.abs(c.c-a.o);if(span>0)metrics={coverage:clamp(body(d)/span),price:similarity(Math.abs(d.o-c.c),r)};}
  }
 }else if(['ladder','breakb','breaks'].includes(id)&&points.length===5){
  const [a,b,c,d,e]=points.map(p=>data[p.i]),r=Math.max(...[a,b,c,d,e].map(v=>v.h-v.l));
  if(r>0){
   if(id==='ladder')metrics={shadow:clamp((d.h-Math.max(d.o,d.c))/(d.h-d.l||r)),recovery:clamp((e.c-d.h)/r)};
   else {const down=id==='breakb',near=down?Math.max(b.o,b.c):Math.min(b.o,b.c),far=down?Math.min(a.o,a.c):Math.max(a.o,a.c),gap=Math.abs(far-near);
    if(gap>0)metrics={gap:clamp(gap/r),recovery:clamp(Math.abs(e.c-near)/gap)};}
  }
 }else if(['hikkb','hikks','hikkmodb','hikkmods'].includes(id)&&points.length>=4){
  const bars=points.map(p=>data[p.i]),modified=id.startsWith('hikkmod'),base=bars[modified?1:0],inside=bars[modified?2:1],fake=bars[modified?3:2],last=bars.at(-1),r=base.h-base.l,up=id.endsWith('b');
  if(r>0){metrics={coverage:clamp(1-(inside.h-inside.l)/r),recovery:clamp((up?last.c-inside.h:inside.l-last.c)/r),gap:clamp((up?inside.l-fake.l:fake.h-inside.h)/r)};}
 }else if(['islandtop','islandbottom'].includes(id)&&points.length>=3){
  const bars=points.map(p=>data[p.i]),a=bars[0],c=bars.at(-1),mid=bars.slice(1,-1),top=id==='islandtop',r=Math.max(...bars.map(v=>v.h-v.l));
  if(r>0){const gap=top?Math.min(...mid.map(v=>v.l))-Math.max(a.h,c.h):Math.min(a.l,c.l)-Math.max(...mid.map(v=>v.h));metrics={gap:clamp(gap/r)};}
 }else if(['keyup','keydn'].includes(id)&&points.length===3){
  const a=data[points[0].i],b=data[points.at(-1).i],up=id==='keyup',r=Math.max(a.h-a.l,b.h-b.l);
  if(r>0)metrics={recovery:clamp((up?b.c-a.h:a.l-b.c)/r),body:clamp(Math.abs(b.c-b.o)/(b.h-b.l||r))};
 }else if(['impulseup','impulsedn'].includes(id)&&points.length===6){
  const v=points.map(p=>p.p*(id==='impulseup'?1:-1)),w1=v[1]-v[0],w3=v[3]-v[2],w5=v[5]-v[4];
  if(w1>0&&w3>0&&w5>0)metrics={ratioB:similarity(Math.abs((v[1]-v[2])/w1-.618),.618),ratioD:similarity(Math.abs((v[3]-v[4])/w3-.382),.382),extension:clamp(w3/Math.max(w1,w5))};
 }else if(['spring','upthrust'].includes(id)&&points.length===3){
  const [level,extreme,close]=points,bar=data[close.i],r=bar.h-bar.l,up=id==='spring';
  if(r>0)metrics={recovery:clamp((up?close.p-level.p:level.p-close.p)/r),shadow:clamp((up?level.p-extreme.p:extreme.p-level.p)/r)};
 }
 if(!metrics||!Object.values(metrics).every(Number.isFinite))return null;
 return {score:Math.round(avg(Object.values(metrics))*100),metrics:Object.fromEntries(Object.entries(metrics).map(([key,v])=>[key,Math.round(v*100)]))};
}
// Repeated swing levels from the latest continuous run of closed candles.
// Two distinct pivots at least three bars apart are required per zone.
function scanLevels(candles,intervalMs,now=Date.now()){
 if(!Array.isArray(candles)||!Number.isFinite(intervalMs)||intervalMs<=0||!Number.isFinite(now))return [];
 let run=[];
 for(let i=0;i<candles.length;i++){
  const c=candles[i],valid=c&&Number.isFinite(c.time)&&[c.o,c.h,c.l,c.c].every(Number.isFinite)&&c.h>=Math.max(c.o,c.c)&&c.l<=Math.min(c.o,c.c);
  if(!valid){run=[];continue;}
  if(c.time+intervalMs>now)break;
  if(run.length&&c.time-run.at(-1).time!==intervalMs)run=[];
  run.push({...c,i});
 }
 run=run.slice(-60);
 if(run.length<7)return [];
 const last=run.at(-1),atr=avg(run.map((c,i)=>i?Math.max(c.h-c.l,Math.abs(c.h-run[i-1].c),Math.abs(c.l-run[i-1].c)):c.h-c.l));
 if(!Number.isFinite(atr)||atr<=0)return [];
 const tolerance=Math.max(atr*.3,Math.abs(last.c)*.0001),clusters=[];
 for(let i=2;i<run.length-2;i++){
  const c=run[i],neighbors=run.slice(i-2,i+3).filter(v=>v!==c);
  for(const [kind,p,match] of [['high',c.h,neighbors.every(v=>c.h>v.h)],['low',c.l,neighbors.every(v=>c.l<v.l)]]){
   if(!match)continue;
   const eligible=clusters.filter(z=>z.kind===kind&&Math.abs(p-z.price)<=tolerance&&c.i-z.last>=3&&Math.max(z.max,p)-Math.min(z.min,p)<=2*tolerance).sort((a,b)=>Math.abs(a.price-p)-Math.abs(b.price-p));
   const z=eligible[0];
   if(z){z.price=(z.price*z.touches+p)/(z.touches+1);z.touches++;z.last=c.i;z.min=Math.min(z.min,p);z.max=Math.max(z.max,p);}
   else if(!clusters.some(z=>z.kind===kind&&Math.abs(p-z.price)<=tolerance&&c.i-z.last<3))clusters.push({kind,price:p,touches:1,first:c.i,last:c.i,min:p,max:p});
  }
 }
 const levels=clusters.filter(z=>z.touches>=2&&((z.kind==='high'&&z.price>last.c)||(z.kind==='low'&&z.price<last.c))).map(z=>({...z,type:z.kind==='high'?'resistance':'support',distance:Math.abs(z.price-last.c)}));
 return ['support','resistance'].flatMap(type=>levels.filter(z=>z.type===type).sort((a,b)=>a.distance-b.distance||b.touches-a.touches).slice(0,3));
}
function scanSegment(candles,intervalMs,now){
 const data=candles.map((c,i)=>({...c,i})).filter(c=>Number.isFinite(c.time)&&c.time+intervalMs<=now&&[c.o,c.h,c.l,c.c].every(Number.isFinite)&&c.h>=Math.max(c.o,c.c)&&c.l<=Math.min(c.o,c.c));
 const result=[],add=(id,points,start,end,opts={})=>{if(!catalog[id]||!points.length)return;result.push({id,points,start,end,kind:opts.kind||'candle',confirmed:opts.confirmed??null,geometryOnly:!!opts.geometryOnly,lines:opts.lines||[],level:opts.level??null,breakout:opts.breakout??null,fit:patternFit(id,points,data)});};
 const shape=c=>{const r=c.h-c.l,b=Math.abs(c.c-c.o);return {r,b,up:c.c>c.o,dn:c.c<c.o,top:Math.max(c.o,c.c),bottom:Math.min(c.o,c.c),u:c.h-Math.max(c.o,c.c),d:Math.min(c.o,c.c)-c.l};};
 function context(i,len=5){const a=data.slice(Math.max(0,i-len),i);if(a.length<3)return 0;const atr=avg(a.map(c=>c.h-c.l));return a.at(-1).c-a[0].o>atr*.6?1:a.at(-1).c-a[0].o<-atr*.6?-1:0}
 for(let i=0;i<data.length;i++){
 const c=data[i],z=shape(c),p=data[i-1],q=data[i-2],prev=p&&shape(p),old=q&&shape(q);if(z.r<=0)continue;
 const norm=avg(data.slice(Math.max(0,i-10),i).map(c=>c.h-c.l))||z.r,tol=Math.max(norm*.10,c.c*.0001),long=z.b>=norm*.65&&z.b>=z.r*.55,trend=context(i),trend2=context(i-1),trend3=context(i-2);
 const mark=(id,k=1)=>{const bars=data.slice(i-k+1,i+1);if(bars.length!==k||bars.some((v,j)=>j&&v.time-bars[j-1].time!==intervalMs))return;add(id,bars.map(v=>pt(v.i,(v.h+v.l)/2)),bars[0].i,c.i);};
 const doji=z.b<=z.r*.10;
 if(doji){if(z.d>=z.r*.70&&z.u<=z.r*.12)mark('dragon');else if(z.u>=z.r*.70&&z.d<=z.r*.12)mark('grave');else if(z.u>=z.r*.32&&z.d>=z.r*.32)mark('longdoji');else mark('doji')}
 else if(z.b<=z.r*.30&&z.u>=z.r*.22&&z.d>=z.r*.22)mark('spin');
 if(!doji&&z.b<=z.r*.35&&z.d>=2*z.b&&z.u<=z.r*.15){if(trend<0)mark('hammer');if(trend>0)mark('hang')}
 if(!doji&&z.b<=z.r*.35&&z.u>=2*z.b&&z.d<=z.r*.15){if(trend<0)mark('invhammer');if(trend>0)mark('shoot')}
 if(long&&z.u<=z.r*.07&&z.d<=z.r*.07)mark(z.up?'marub':'marus');
 if(long&&trend<0&&z.up&&z.d<=z.r*.05&&z.u<=z.r*.30)mark('beltb');
 if(long&&trend>0&&z.dn&&z.u<=z.r*.05&&z.d<=z.r*.30)mark('belts');
 if(!p)continue;
 const engulf=z.bottom<=prev.bottom&&z.top>=prev.top&&z.b>prev.b*1.05,harami=z.bottom>=prev.bottom&&z.top<=prev.top&&z.b<prev.b*.65&&prev.b>=norm*.5,mid=(p.o+p.c)/2;
 if(engulf&&z.up&&prev.dn&&trend2<0)mark('engb',2);
 if(engulf&&z.dn&&prev.up&&trend2>0)mark('engs',2);
 if(harami&&doji)mark('harcross',2);else if(harami&&z.up&&prev.dn&&trend2<0)mark('harb',2);else if(harami&&z.dn&&prev.up&&trend2>0)mark('hars',2);
 if(trend2<0&&prev.dn&&z.up&&c.o<p.l&&c.c>mid&&c.c<p.o)mark('pierce',2);
 if(trend2>0&&prev.up&&z.dn&&c.o>p.h&&c.c<mid&&c.c>p.o)mark('dark',2);
 if(trend2>0&&prev.up&&z.dn&&Math.abs(c.h-p.h)<=tol)mark('toptw',2);
 if(trend2<0&&prev.dn&&z.up&&Math.abs(c.l-p.l)<=tol)mark('bottomtw',2);
 if(c.h<p.h&&c.l>p.l)mark('inside',2);
 if(c.h>p.h&&c.l<p.l)mark('outside',2);
 if(c.l>p.h+tol*.2)mark('gapup',2);if(c.h<p.l-tol*.2)mark('gapdn',2);
 if(z.dn&&prev.dn&&Math.abs(c.c-p.c)<=tol&&trend2<0)mark('matchlow',2);
 if(!q)continue;
 const m=(q.o+q.c)/2,small=prev.b<=old.b*.35,firstLong=old.b>=norm*.6,lastLong=z.b>=norm*.55;
 if(trend3<0&&old.dn&&firstLong&&small&&prev.top<=old.bottom+tol*.1&&z.up&&lastLong&&c.c>m)mark('morning',3);
 if(trend3>0&&old.up&&firstLong&&small&&prev.bottom>=old.top-tol*.1&&z.dn&&lastLong&&c.c<m)mark('evening',3);
 const strong=(a,up)=>a.r>0&&a.b>=a.r*.55&&(up?a.up&&a.u<=a.r*.25:a.dn&&a.d<=a.r*.25);
 if(trend3<0&&[old,prev,z].every(a=>strong(a,true))&&q.c<p.c&&p.c<c.c&&p.o>=q.o&&p.o<=q.c&&c.o>=p.o&&c.o<=p.c)mark('soldiers',3);
 if(trend3>0&&[old,prev,z].every(a=>strong(a,false))&&q.c>p.c&&p.c>c.c&&p.o<=q.o&&p.o>=q.c&&c.o<=p.o&&c.o>=p.c)mark('crows',3);
 const priorHar=prev.bottom>=old.bottom&&prev.top<=old.top&&prev.b<old.b*.65;
 if(priorHar&&old.dn&&prev.up&&z.up&&c.c>q.o&&trend3<0)mark('insideup',3);
 if(priorHar&&old.up&&prev.dn&&z.dn&&c.c<q.o&&trend3>0)mark('insidedn',3);
 const priorEng=prev.bottom<=old.bottom&&prev.top>=old.top&&prev.b>old.b;
 if(priorEng&&old.dn&&prev.up&&z.up&&c.c>p.c&&trend3<0)mark('outsideup',3);
 if(priorEng&&old.up&&prev.dn&&z.dn&&c.c<p.c&&trend3>0)mark('outsidedn',3);
 if(i>=4){const first=data[i-4],f=shape(first),middle=data.slice(i-3,i),contained=middle.every(v=>v.h<=first.h&&v.l>=first.l&&shape(v).b<f.b*.6);if(contained&&f.b>=norm*.65&&long){if(f.up&&z.up&&middle.at(-1).c<middle[0].o&&c.c>first.h)mark('rising3',5);if(f.dn&&z.dn&&middle.at(-1).c>middle[0].o&&c.c<first.l)mark('falling3',5)}}
 }

 // Additional candle families; independent educational thresholds, not TA-Lib output equivalence.
 for(let i=0;i<data.length;i++){
 const c=data[i],z=shape(c),p=data[i-1],q=data[i-2],a=p&&shape(p),b=q&&shape(q);
 if(z.r<=0)continue;
 const norm=avg(data.slice(Math.max(0,i-10),i).map(v=>v.h-v.l))||z.r,tol=Math.max(norm*.08,c.c*.00005);
 const long=v=>v&&v.r>0&&v.b>=norm*.65&&v.b>=v.r*.55,small=v=>v&&v.b<=norm*.35,dj=v=>v&&v.r>0&&v.b<=v.r*.10,mz=v=>long(v)&&v.u<=v.r*.07&&v.d<=v.r*.07;
 const mark=(id,k=1)=>{const bars=data.slice(i-k+1,i+1);if(bars.length!==k||bars.some((v,j)=>j&&v.time-bars[j-1].time!==intervalMs))return;add(id,bars.map(v=>pt(v.i,(v.h+v.l)/2)),bars[0].i,c.i)};
 const t2=context(i-1),t3=context(i-2);
 if(long(z)&&(z.up?z.u:z.d)<=z.r*.05&&!mz(z))mark('closemarub');
 if(long(z)&&z.u+z.d<=z.r*.35)mark('longline');
 if(z.r<norm*.5&&z.b<norm*.35&&z.u+z.d<=norm*.25)mark('shortline');
 if(!dj(z)&&z.b<=z.r*.25&&z.u>z.b*1.5&&z.d>z.b*1.5)mark('highwave');
 if(dj(z)&&z.r>norm*.8&&Math.abs(z.u-z.d)<=z.r*.15)mark('rickshaw');
 if(dj(z)&&z.d>norm*1.4&&z.u<=z.r*.05)mark('takuri');
 if(!p)continue;
 const upGap=z.bottom>a.top,dnGap=z.top<a.bottom,mid=(p.o+p.c)/2;
 if(dj(z)&&long(a)&&((a.up&&upGap&&t2>0)||(a.dn&&dnGap&&t2<0)))mark('dojistar',2);
 if(mz(z)&&mz(a)&&z.up!==a.up&&((z.up&&c.l>p.h)||(z.dn&&c.h<p.l))){mark(z.up?'kickb':'kicks',2);mark('kicklen',2)}
 if(long(z)&&long(a)&&Math.abs(c.c-p.c)<=tol){if(z.up&&a.dn&&c.o<p.l&&t2<0)mark('counterb',2);if(z.dn&&a.up&&c.o>p.h&&t2>0)mark('counters',2)}
 if(t2<0&&long(a)&&a.dn&&z.up&&c.o<p.l){if(Math.abs(c.c-p.l)<=tol)mark('onneck',2);else if(c.c>p.c&&c.c<p.c+a.b*.12)mark('inneck',2);else if(c.c>=p.c+a.b*.12&&c.c<mid)mark('thrust',2)}
 if(t2<0&&a.dn&&z.dn&&long(a)&&z.b<a.b*.65&&z.top<=a.top&&z.bottom>=a.bottom)mark('pigeon',2);
 if(Math.abs(c.o-p.o)<=tol&&long(z)&&z.up!==a.up){if(t2>0&&z.up&&z.d<=z.r*.08)mark('sepb',2);if(t2<0&&z.dn&&z.u<=z.r*.08)mark('seps',2)}
 if(!q)continue;
 const m=(q.o+q.c)/2,up2=a.bottom>b.top,dn2=a.top<b.bottom;
 if(t3<0&&b.dn&&long(b)&&dj(a)&&dn2&&z.up&&long(z)&&c.c>m){mark('morningdoji',3);if(p.h<q.l&&p.h<c.l)mark('abandonb',3)}
 if(t3>0&&b.up&&long(b)&&dj(a)&&up2&&z.dn&&long(z)&&c.c<m){mark('eveningdoji',3);if(p.l>q.h&&p.l>c.h)mark('abandons',3)}
 if(t3>0&&long(b)&&b.up&&a.dn&&z.dn&&up2){if(c.o<a.top&&c.o>a.bottom&&c.c<q.c&&c.c>q.o)mark('twocrows',3);if(z.top>a.top&&z.bottom<a.bottom&&z.bottom>b.top)mark('gapcrows',3)}
 if(t3>0&&[b,a,z].every(v=>v.dn&&long(v)&&v.d<=v.r*.25)&&Math.abs(p.o-q.c)<=tol&&Math.abs(c.o-p.c)<=tol&&c.c<p.c&&p.c<q.c)mark('identcrows',3);
 if(t3>0&&[b,a,z].every(v=>v.up)&&q.c<p.c&&p.c<c.c){if(b.b>a.b&&a.b>z.b&&z.u> a.u&&a.u>=b.u&&p.o<=q.c&&c.o<=p.c)mark('advanceblock',3);if(long(b)&&long(a)&&small(z)&&c.o>=p.c-tol*2)mark('stalled',3)}
 if(t3<0&&b.dn&&a.up&&z.dn&&p.l>q.c&&Math.abs(c.c-q.c)<=tol)mark('sandwich',3);
 if([b,a,z].every(dj)){if(t3<0&&a.top<Math.min(b.bottom,z.bottom))mark('tristarb',3);if(t3>0&&a.bottom>Math.max(b.top,z.top))mark('tristars',3)}
 if(b.up&&a.up&&up2&&z.dn&&c.o>=a.bottom&&c.o<=a.top&&c.c<a.bottom){if(c.c>b.top)mark('tasukib',3);else if(c.c>=b.bottom)mark('gap3up',3)}
 if(b.dn&&a.dn&&dn2&&z.up&&c.o>=a.bottom&&c.o<=a.top&&c.c>a.top){if(c.c<b.bottom)mark('tasukis',3);else if(c.c<=b.top)mark('gap3dn',3)}
 if(a.up&&z.up&&Math.abs(a.b-z.b)<=tol*2&&Math.abs(c.o-p.o)<=tol*2&&((a.bottom>b.top&&z.bottom>b.top)||(a.top<b.bottom&&z.top<b.bottom)))mark('sidewhite',3);
 if(t3<0&&b.dn&&a.dn&&z.dn&&long(b)&&b.d>b.b*.6&&a.b<b.b&&z.b<a.b&&p.l>=q.l&&c.l>=p.l&&c.h<=p.h&&z.u+z.d<=z.r*.1)mark('southstars',3);
 if(t3<0&&b.dn&&long(b)&&a.dn&&p.l<q.l&&p.h<=q.h&&a.d>a.b*1.5&&z.up&&small(z)&&c.o>p.l&&c.c<p.c)mark('river',3);
 if(i>=3){const first=data[i-3],d=shape(first),prev3=[d,b,a];if(prev3.every(v=>v.up)&&first.c<q.c&&q.c<p.c&&z.dn&&c.o>=p.c&&c.c<first.o)mark('strikeb',4);if(prev3.every(v=>v.dn)&&first.c>q.c&&q.c>p.c&&z.up&&c.o<=p.c&&c.c>first.o)mark('strikes',4);
 if(mz(d)&&mz(b)&&d.dn&&b.dn&&a.dn&&p.o<q.c&&p.h>q.c&&z.dn&&c.h>=p.h&&c.l<=p.l)mark('swallow',4);}
 if(i>=4){const first=data[i-4],second=data[i-3],f=shape(first),g=shape(second),midbars=data.slice(i-3,i);
 if(context(i-4)<0&&[f,g,b].every(v=>v.dn)&&first.c>second.c&&second.c>q.c&&a.dn&&a.u>a.b*.5&&z.up&&c.o>a.top&&c.c>p.h)mark('ladder',5);
 if(long(f)&&f.dn&&g.top<f.bottom&&second.c>q.c&&q.c>p.c&&a.dn&&z.up&&long(z)&&c.c>g.top&&c.c<f.bottom)mark('breakb',5);
 if(long(f)&&f.up&&g.bottom>f.top&&second.c<q.c&&q.c<p.c&&a.up&&z.dn&&long(z)&&c.c<g.bottom&&c.c>f.top)mark('breaks',5);
 if(long(f)&&f.up&&g.bottom>f.top&&midbars.every(v=>small(shape(v))&&v.l>first.o)&&second.c>q.c&&q.c>p.c&&z.up&&long(z)&&c.c>Math.max(first.h,...midbars.map(v=>v.h)))mark('mathold',5);
 }
 // Hikkake confirmation on a later closed bar, not the initial false break.
 for(let k=1;k<=3;k++){const n=i-k,inside=data[n-1],base=data[n-2],fake=data[n];if(!inside||!base||!fake)continue;if(!(inside.h<base.h&&inside.l>base.l))continue;
 const earlier=data.slice(n+1,i),before=data[n-3];
 if(fake.h<inside.h&&fake.l<inside.l&&c.c>inside.h&&earlier.every(v=>v.c<=inside.h)){mark('hikkb',k+3);if(before&&base.h<before.h&&base.l>before.l&&base.c>=base.h-(base.h-base.l)*.25)mark('hikkmodb',k+4)}
 if(fake.h>inside.h&&fake.l>inside.l&&c.c<inside.l&&earlier.every(v=>v.c>=inside.l)){mark('hikks',k+3);if(before&&base.h<before.h&&base.l>before.l&&base.c<=base.l+(base.h-base.l)*.25)mark('hikkmods',k+4)}
 }
 }
 // Swing points with two closed bars on either side. No synthetic prices.
 const piv=[];
 for(let i=2;i<data.length-2;i++){const c=data[i],around=data.slice(i-2,i+3).filter(v=>v!==c);let high=around.every(v=>c.h>v.h),low=around.every(v=>c.l<v.l);if(high===low)continue;let v={i:c.i,p:high?c.h:c.l,type:high?1:-1};let last=piv.at(-1);if(last&&last.type===v.type){if((v.p-last.p)*v.type>0)piv[piv.length-1]=v}else piv.push(v);}
 const tail=data.at(-1);
 if(!tail)return result;
 const barByIndex=new Map(data.map(v=>[v.i,v])),closedAfter=i=>data.filter(v=>v.i>i);
 function emitGeometry(id,points,lines,side,end,levelAt){
 const start=points[0].i,lastCheck=closedAfter(end).slice(0,12);
 // For converging two-sided patterns, stop assessing after the boundaries intersect.
 let cross=null,direction=side;
 for(const v of lastCheck){
  const upper=levelAt(v.i,1),lower=levelAt(v.i,-1);
  if(side===0&&upper<=lower)break;
  const dir=side===0?(v.c>upper?1:v.c<lower?-1:0):(side*(v.c-levelAt(v.i,side))>0?side:0);
  if(dir){cross=v;direction=dir;break;}
 }
 const confirmed=!!cross,finish=cross?.i??end;
 // Compare the breakout bar with up to 20 preceding contiguous, closed bars.
 // Missing or invalid volume is not zero. Require five valid preceding bars.
 let breakout=null;
 if(cross){
  const prior=data.slice(Math.max(0,cross.i-20),cross.i).filter(v=>Number.isFinite(v.v)&&v.v>=0);
  const mean=prior.length>=5?avg(prior.map(v=>v.v)):0;
  const ratio=mean>0&&Number.isFinite(cross.v)&&cross.v>=0?cross.v/mean:null;
  const usable=Number.isFinite(ratio);
  breakout={direction:direction>0?'up':'down',volumeRatio:usable?ratio:null,volumeStatus:!usable?'unavailable':ratio>=1.5?'elevated':'not-elevated',volumeSamples:prior.length};
 }
 add(id,points,start,finish,{kind:'chart',confirmed,lines,level:levelAt(finish,direction||1),breakout});
 }
 for(let j=2;j<piv.length;j++){
 const three=piv.slice(j-2,j+1),[a,b,c]=three,side=-a.type,amp=Math.min(Math.abs(a.p-b.p),Math.abs(c.p-b.p));
 if(c.i-a.i>=5&&c.i-a.i<=40&&amp>Math.abs(a.p)*.002&&Math.abs(c.p-a.p)<=amp*.24){
 const line=[pt(b.i,b.p),pt(Math.min(c.i+10,tail.i),b.p)];emitGeometry(a.type===1?'dt':'db',three,[line],side,c.i,()=>b.p);}
 if(j<4)continue;
 const five=piv.slice(j-4,j+1),[u,v,m,n,r]=five,sign=u.type,height=Math.min(Math.abs(u.p-v.p),Math.abs(r.p-n.p));
 if(r.i-u.i<9||r.i-u.i>55||height<=Math.abs(u.p)*.002)continue;
 const near=Math.abs(u.p-r.p)<=height*.35,neckNear=Math.abs(v.p-n.p)<=height*.5,neck=fit([v,n]),neckline=[pt(v.i,v.p),pt(Math.min(r.i+10,tail.i),neck.at(Math.min(r.i+10,tail.i)))];
 if(near&&neckNear&&sign*(m.p-Math.max(sign===1?u.p:-u.p,sign===1?r.p:-r.p)*sign)>height*.25&&Math.min(m.i-u.i,r.i-m.i)>=3){
 emitGeometry(sign===1?'hs':'ihs',five,[neckline],-sign,r.i,i=>neck.at(i));
 }else if(near&&neckNear&&Math.max(Math.abs(m.p-u.p),Math.abs(m.p-r.p))<=height*.28){emitGeometry(sign===1?'tt':'tb',five,[neckline],-sign,r.i,i=>neck.at(i));}
 }

 // Fibonacci-ratio families, using a declared 8% relative tolerance around fixed ratios.
 const nearRatio=(a,b)=>Math.abs(a-b)<=b*.08,rangeRatio=(a,l,h)=>a>=l*.92&&a<=h*1.08;
 for(let j=3;j<piv.length;j++){
 const four=piv.slice(j-3,j+1),[a,b,c,d]=four,ab=Math.abs(a.p-b.p),bc=Math.abs(c.p-b.p),cd=Math.abs(d.p-c.p),span=d.i-a.i;
 if(span>=9&&span<=55&&ab>Math.abs(a.p)*.003&&rangeRatio(bc/ab,.382,.886)&&nearRatio(cd/ab,1)){
 const side=-d.type;emitGeometry('abcd',four,[[pt(c.i,c.p),pt(Math.min(tail.i,d.i+8),c.p)]],side,d.i,()=>c.p);
 }
 if(j<4)continue;
 const five=piv.slice(j-4,j+1),[X,A,B,C,D]=five,xa=Math.abs(A.p-X.p),ab1=Math.abs(B.p-A.p),bc1=Math.abs(C.p-B.p),cd1=Math.abs(D.p-C.p),duration=D.i-X.i;
 if(duration<12||duration>59||xa<Math.abs(X.p)*.003||ab1<=0||bc1<=0)continue;
 const sign=A.type,br=ab1/xa,cr=bc1/ab1,dr=Math.abs(D.p-A.p)/xa,ex=cd1/bc1;
 if(sign*(B.p-X.p)<=0||sign*(A.p-B.p)<=0||sign*(C.p-B.p)<=0||sign*(C.p-D.p)<=0)continue;
 let id=null;
 if(sign*(C.p-A.p)<0&&rangeRatio(cr,.382,.886)){
 if(nearRatio(br,.618)&&nearRatio(dr,.786)&&rangeRatio(ex,1.13,1.618))id='gartley';
 else if(rangeRatio(br,.382,.50)&&nearRatio(dr,.886)&&rangeRatio(ex,1.618,2.618))id='bat';
 else if(nearRatio(br,.786)&&rangeRatio(dr,1.27,1.618)&&rangeRatio(ex,1.618,2.618))id='butterfly';
 else if(rangeRatio(br,.382,.618)&&nearRatio(dr,1.618)&&rangeRatio(ex,2.24,3.618))id='crab';
 else if(nearRatio(br,.886)&&nearRatio(dr,1.618)&&rangeRatio(ex,2,3.618))id='deepcrab';
 }else if(sign*(C.p-A.p)>0&&rangeRatio(br,.382,.618)&&rangeRatio(Math.abs(C.p-X.p)/xa,1.272,1.414)&&nearRatio(cd1/Math.abs(C.p-X.p),.786)&&sign*(D.p-X.p)>0)id='cypher';
 if(id){emitGeometry(id,five,[[pt(C.i,C.p),pt(Math.min(tail.i,D.i+8),C.p)]],-D.type,D.i,()=>C.p);}
 }
 // Regression through alternating swing highs/lows, with residual and width checks.
 for(let j=5;j<piv.length;j++){
 const pts=piv.slice(j-5,j+1),start=pts[0].i,end=pts.at(-1).i,span=end-start;if(span<10||span>55)continue;
 const tops=pts.filter(v=>v.type===1),bottoms=pts.filter(v=>v.type===-1);if(tops.length<3||bottoms.length<3)continue;
 const U=fit(tops),D=fit(bottoms),w0=U.at(start)-D.at(start),w1=U.at(end)-D.at(end),width=(w0+w1)/2;
 if(w0<=0||w1<=0||width<Math.abs(pts[0].p)*.002)continue;
 if([...tops.map(p=>Math.abs(p.p-U.at(p.i))),...bottoms.map(p=>Math.abs(p.p-D.at(p.i)))].some(e=>e>width*.22))continue;
 const us=U.s*span/width,ds=D.s*span/width,flat=x=>Math.abs(x)<.18,conv=w1<w0*.75,div=w1>w0*1.3;
 let id=null,side=0;
 if(conv){if(flat(us)&&ds>.2){id='asc';side=1}else if(flat(ds)&&us<-.2){id='desc';side=-1}else if(us<-.15&&ds>.15){id='sym'}else if(us>.15&&ds>us+.15){id='rw';side=-1}else if(ds<-.15&&us<ds-.15){id='fw';side=1}}
 else if(div&&us>.12&&ds<-.12)id='broad';
 else if(Math.abs(w1-w0)<width*.28){if(flat(us)&&flat(ds))id='rect';else if(us>.25&&ds>.25)id='upch';else if(us<-.25&&ds<-.25)id='dnch'}
 if(!id)continue;
 const before=barByIndex.get(start-6),first=barByIndex.get(start);
 if(before&&first&&span<=24){const impulse=first.c-before.c;if(Math.abs(impulse)>width*1.7){if(id==='sym'){id=impulse>0?'bp':'sp';side=Math.sign(impulse)}else if(impulse>0&&(id==='dnch'||id==='rect')){id='bf';side=1}else if(impulse<0&&(id==='upch'||id==='rect')){id='sf';side=-1}}}
 const stop=Math.min(tail.i,end+8),lines=[[pt(start,U.at(start)),pt(stop,U.at(stop))],[pt(start,D.at(start)),pt(stop,D.at(stop))]];
 emitGeometry(id,pts,lines,side,end,(i,s)=>s<0?D.at(i):U.at(i));
 }
 // Broad rounded formations: require a rounded central zone, comparable rims and depth.
 for(let j=23;j<data.length;j++){
 const arr=data.slice(j-23,j+1),first=arr[0],last=arr.at(-1);
 if(last.i-first.i!==23)continue;
 for(const sign of [1,-1]){
 const v=arr.map(c=>sign*c.c),left=avg(v.slice(0,3)),right=avg(v.slice(-3)),floor=Math.min(...v),depth=(left+right)/2-floor,mid=v.indexOf(floor);
 if(depth<Math.abs(left)*.004||Math.abs(left-right)>depth*.25||mid<7||mid>16)continue;
 if(avg(v.slice(7,17))>floor+depth*.32||avg(v.slice(3,7))>left-depth*.2||avg(v.slice(17,21))>right-depth*.2)continue;
 const points=[0,4,8,mid,15,19,23].sort((a,b)=>a-b).filter((n,i,a)=>i===0||n!==a[i-1]).map(i=>pt(arr[i].i,arr[i].c)),rim=(left+right)/2*sign;
 const after=data.slice(j+1,j+6),handle=after.length>=3&&after.length<=5&&after.every(c=>sign*(c.c-rim)<depth*.15&&sign*(c.c-rim)>-depth*.45)&&after.some(c=>sign*(c.c-rim)<-depth*.1);
 const end=handle?after.at(-1).i:last.i,curve=handle?[...points,...after.map(c=>pt(c.i,c.c))]:points;
 emitGeometry(handle?(sign===1?'cup':'icup'):(sign===1?'roundb':'roundt'),curve,[[pt(first.i,rim),pt(Math.min(tail.i,end+8),rim)]],sign,end,()=>rim);
 }
 }

 // Extended chart/harmonic families. Geometry candidates only; no automatic trade execution.
 const geom=(id,pts,lines=[],level=null)=>add(id,pts,pts[0].i,pts.at(-1).i,{kind:'chart',confirmed:false,geometryOnly:true,lines,level});
 for(let j=1;j<piv.length;j++){
 const p=piv[j-1],q=piv[j];
 if(j>=2){const [a,b,c]=piv.slice(j-2,j+1),sign=a.type,leg1=Math.abs(a.p-b.p),leg2=Math.abs(c.p-b.p),d1=b.i-a.i,d2=c.i-b.i;
 if(d1>=2&&d2>=2&&d1<=8&&d2<=8&&leg1>Math.abs(b.p)*.005&&leg2>leg1*.72&&leg2<leg1*1.5&&Math.min(d1,d2)/Math.max(d1,d2)>.5&&Math.abs(a.p-c.p)<leg1*.35){
 const path=data.filter(v=>v.i>=a.i&&v.i<=c.i),rough=path.slice(1).reduce((sum,v,k)=>sum+Math.abs(v.c-path[k].c),0);
 if(rough<(leg1+leg2)*1.25)geom(sign===1?'vbottom':'vtop',[a,b,c]);}}
 if(j>=3){const pts=piv.slice(j-3,j+1),[a,b,c,d]=pts,dir=b.type,ab=Math.abs(b.p-a.p),bc=Math.abs(c.p-b.p),cd=Math.abs(d.p-c.p);
 if(d.i-a.i>=9&&ab>Math.abs(a.p)*.003&&bc/ab>=.25&&bc/ab<=.75&&cd/ab>=.8&&cd/ab<=1.2&&dir*(d.p-b.p)>0)geom(dir===1?'moveup':'movedn',pts);
 if(d.i-a.i>=9&&ab>Math.abs(a.p)*.004&&rangeRatio(bc/ab,.382,.786)&&rangeRatio(cd/ab,.618,1.618)&&dir*(d.p-b.p)>0)geom(dir===1?'zigzagup':'zigzagdn',pts);
 // Dragon: a dominant head, similar feet and a hump between them.
 const sign=a.type,depth=Math.abs(a.p-b.p),hump=sign*(c.p-b.p);
 if(d.i-a.i>=9&&depth>Math.abs(a.p)*.004&&Math.abs(b.p-d.p)<depth*.15&&hump>depth*.38&&hump<depth*.65&&sign*(a.p-c.p)>0){
 const line=[pt(c.i,c.p),pt(Math.min(tail.i,d.i+10),c.p)];emitGeometry(sign===1?'dragonb':'dragons',pts,[line],sign,d.i,()=>c.p);}
 }
 if(j>=4){const pts=piv.slice(j-4,j+1),[O,X,A,B,C]=pts,ox=Math.abs(X.p-O.p),xa=Math.abs(A.p-X.p),ab=Math.abs(B.p-A.p),bc=Math.abs(C.p-B.p),dir=X.type;
 if(ox>Math.abs(O.p)*.003&&xa>0&&ab>0&&C.i-O.i>=12&&C.i-O.i<=59){
 if(rangeRatio(ab/xa,1.13,1.618)&&rangeRatio(bc/ab,1.618,2.24)&&rangeRatio(Math.abs(C.p-X.p)/ox,.886,1.13)&&dir*(B.p-X.p)>0&&dir*(C.p-O.p)<ox*.15)geom('shark',pts);
 // Alternate bat uses XABCD labels, here O,X,A,B,C.
 if(rangeRatio(xa/ox,.236,.382)&&rangeRatio(ab/xa,.382,.886)&&nearRatio(Math.abs(C.p-X.p)/ox,1.13)&&rangeRatio(bc/ab,2,3.618)&&dir*(C.p-O.p)<0)geom('altbat',pts);
 }}
 if(j>=5){const pts=piv.slice(j-5,j+1),[a,b,c,d,e,g]=pts,sign=b.type;
 const v=pts.map(q=>q.p*sign),len=[v[1]-v[0],v[3]-v[2],v[5]-v[4]];
 if(g.i-a.i>=15&&len.every(x=>x>Math.abs(a.p)*.002)&&v[2]>v[0]&&v[3]>v[1]&&v[4]>v[1]&&v[5]>v[3]&&len[1]>=Math.min(len[0],len[2]))geom(sign===1?'impulseup':'impulsedn',pts);
 const r1=(v[1]-v[2])/len[0],r2=(v[3]-v[4])/len[1],p1=len[1]/(v[1]-v[2]),p2=len[2]/(v[3]-v[4]),times=[b.i-a.i,d.i-c.i,g.i-e.i];
 if(g.i-a.i>=15&&len.every(x=>x>0)&&v[3]>v[1]&&v[5]>v[3]&&rangeRatio(r1,.618,.786)&&rangeRatio(r2,.618,.786)&&[1.13,1.272,1.618].some(r=>nearRatio(p1,r)&&nearRatio(p2,r))&&Math.min(...times)/Math.max(...times)>=.65)geom('threedrives',pts);
 // O-X-A-B-C-D: a failed initial swing, extended BC, half retracement.
 const ox=Math.abs(a.p-b.p),xa=Math.abs(c.p-b.p),ab=Math.abs(d.p-c.p),bc=Math.abs(e.p-d.p),cd=Math.abs(g.p-e.p);
 if(ox>0&&xa>0&&ab>0&&bc>0&&rangeRatio(ab/xa,1.13,1.618)&&rangeRatio(bc/ab,1.618,2.24)&&nearRatio(cd/bc,.5)&&sign*(d.p-b.p)>0&&sign*(e.p-c.p)<0)geom('fivezero',pts);
 }
 if(j>=5){const pts=piv.slice(j-5,j+1),tops=pts.filter(v=>v.type===1),bottoms=pts.filter(v=>v.type===-1),start=pts[0].i,end=pts.at(-1).i;
 const U=fit(tops),D=fit(bottoms),w0=U.at(start)-D.at(start),w1=U.at(end)-D.at(end),span=end-start;
 if(span>=10&&w0>0&&w1>w0*1.35&&[...tops.map(q=>Math.abs(q.p-U.at(q.i))),...bottoms.map(q=>Math.abs(q.p-D.at(q.i)))].every(e=>e<(w0+w1)*.10)){
 const us=U.s*span/w0,ds=D.s*span/w0;let id=us>.2&&ds>.12?'broadup':us<-.12&&ds<-.2?'broaddown':us>.25&&Math.abs(ds)<.15?'broadflatup':ds<-.25&&Math.abs(us)<.15?'broadflatdown':null;
 if(id)emitGeometry(id,pts,[[pt(start,U.at(start)),pt(end,U.at(end))],[pt(start,D.at(start)),pt(end,D.at(end))]],0,end,(i,side)=>side>0?U.at(i):D.at(i));}
 }
 if(j>=7){const pts=piv.slice(j-7,j+1),top=pts.filter(v=>v.type===1),bot=pts.filter(v=>v.type===-1),start=pts[0].i,end=pts.at(-1).i;
 const w0=top[0].p-bot[0].p,wm=Math.max(top[1].p,top[2].p)-Math.min(bot[1].p,bot[2].p),we=top[3].p-bot[3].p;
 if(end-start>=18&&w0>0&&we>0&&wm>1.45*Math.max(w0,we)&&top[1].p>top[0].p&&top[3].p<top[2].p&&bot[1].p<bot[0].p&&bot[3].p>bot[2].p){const prior=barByIndex.get(start-5),first=barByIndex.get(start);if(prior&&first&&Math.abs(first.c-prior.c)>wm*.35){const upper=[top[0],top[1],top[2],top[3]],lower=[bot[0],bot[1],bot[2],bot[3]],dir=first.c>prior.c?-1:1;emitGeometry(dir<0?'diamondtop':'diamondbottom',pts,[upper,lower],dir,end,()=>dir<0?bot[3].p:top[3].p);}}
 }
 }
 for(let i=1;i<data.length;i++){const c=data[i],p=data[i-1],tr=context(i);if(c.time-p.time!==intervalMs)continue;
 if(tr<0&&c.l<p.l&&c.c>p.h)geom('keyup',[pt(p.i,p.l),pt(c.i,c.l),pt(c.i,c.c)]);
 if(tr>0&&c.h>p.h&&c.c<p.l)geom('keydn',[pt(p.i,p.h),pt(c.i,c.h),pt(c.i,c.c)]);
 for(let k=1;k<=5;k++){const first=data[i-k],prev=data[i-k-1],mid=data.slice(i-k,i);if(!prev||mid.length!==k||c.i-prev.i!==k+1)continue;const lo=Math.min(...mid.map(v=>v.l)),hi=Math.max(...mid.map(v=>v.h));if(lo>Math.max(prev.h,c.h))geom('islandtop',[pt(prev.i,prev.h),...mid.map(v=>pt(v.i,v.h)),pt(c.i,c.h)]);if(hi<Math.min(prev.l,c.l))geom('islandbottom',[pt(prev.i,prev.l),...mid.map(v=>pt(v.i,v.l)),pt(c.i,c.l)]);}
 if(i>=14){const range=data.slice(i-14,i),hi=Math.max(...range.map(v=>v.h)),lo=Math.min(...range.map(v=>v.l)),width=hi-lo,atr=avg(range.map(v=>v.h-v.l)),near=width*.15;
 const lows=range.filter(v=>v.l<lo+near),highs=range.filter(v=>v.h>hi-near);
 if(width>atr*2&&lows.length>=2&&highs.length>=2&&Math.abs(range.at(-1).c-range[0].c)<width*.5){
 const start=range[0].i,lines=[[pt(start,hi),pt(c.i,hi)],[pt(start,lo),pt(c.i,lo)]];
 if(c.l<lo-atr*.1&&c.l>lo-width*.5&&c.c>lo&&c.c<hi)geom('spring',[pt(lows[0].i,lo),pt(c.i,c.l),pt(c.i,c.c)],lines,lo);
 if(c.h>hi+atr*.1&&c.h<hi+width*.5&&c.c<hi&&c.c>lo)geom('upthrust',[pt(highs[0].i,hi),pt(c.i,c.h),pt(c.i,c.c)],lines,hi);}
 }
 }
 const unique=new Map();for(const r of result){const key=r.id+':'+r.start+':'+r.end;unique.set(key,r);}
 return [...unique.values()].sort((a,b)=>b.end-a.end||(b.kind==='chart')-(a.kind==='chart')||Number(b.confirmed)-Number(a.confirmed));
}
// Scan only contiguous runs of valid, closed OHLC bars. Preserve original chart indices.
function scan(candles,intervalMs,now=Date.now()){
 if(!Array.isArray(candles)||!Number.isFinite(intervalMs)||intervalMs<=0||!Number.isFinite(now))return [];
 const out=[];let run=[],offset=0;
 const flush=()=>{
  if(!run.length)return;
  const shift=q=>({...q,i:q.i+offset});
  for(const p of scanSegment(run,intervalMs,now))out.push({...p,start:p.start+offset,end:p.end+offset,points:p.points.map(shift),lines:p.lines.map(line=>line.map(shift))});
  run=[];
 };
 for(let i=0;i<candles.length;i++){
  const c=candles[i],valid=c&&Number.isFinite(c.time)&&c.time+intervalMs<=now&&[c.o,c.h,c.l,c.c].every(Number.isFinite)&&c.h>=Math.max(c.o,c.c)&&c.l<=Math.min(c.o,c.c);
  if(!valid){flush();continue;}
  if(run.length&&c.time-run.at(-1).time!==intervalMs)flush();
  if(!run.length)offset=i;
  run.push(c);
 }
 flush();
 return out.sort((a,b)=>b.end-a.end||(b.kind==='chart')-(a.kind==='chart')||Number(b.confirmed)-Number(a.confirmed));
}
// In-memory journal: merge the same formation across scans, upgrade confirmed status,
// preserve the first observation and cap the history. No account data is stored.
function mergeHistory(previous,patterns,candles,intervalMs,observedAt,limit=150){
 const map=new Map((Array.isArray(previous)?previous:[]).map(v=>[v.key,v]));
 for(const p of patterns){
  const start=candles[p.start]?.time,formation=candles[p.points.at(-1)?.i]?.time,end=candles[p.end]?.time;
  if(![start,formation,end,observedAt].every(Number.isFinite))continue;
  const key=[intervalMs,p.id,start,formation].join(':');
  const old=map.get(key);
  if(old?.confirmed&&!p.confirmed)continue;
  const confirmedAt=p.confirmed?(old?.confirmedAt??observedAt):null;
  const live=p.confirmed&&((old?.confirmed?old.live:undefined)??(confirmedAt>=end+intervalMs&&confirmedAt<=end+2*intervalMs));
  map.set(key,{key,id:p.id,intervalMs,start,formation,end,firstSeen:old?.firstSeen??observedAt,kind:p.kind,geometryOnly:p.geometryOnly,confirmed:p.confirmed,fit:p.fit,breakout:p.breakout,confirmedAt,live,outcome:old?.outcome??null});
 }
 return [...map.values()].sort((a,b)=>b.formation-a.formation||b.end-a.end||a.key.localeCompare(b.key)).slice(0,limit);
}
// Prospective demo outcome: first full candle after live confirmation, five closed
// consecutive bars, open-to-close directional move. No synthetic gap filling.
function evaluateHistory(history,candles,intervalMs,now=Date.now()){
 const byTime=new Map(candles.filter(c=>c&&Number.isFinite(c.time)&&c.time+intervalMs<=now&&[c.o,c.h,c.l,c.c].every(Number.isFinite)&&c.o>0&&c.c>0&&c.h>=Math.max(c.o,c.c)&&c.l<=Math.min(c.o,c.c)).map(c=>[c.time,c]));
 return history.map(z=>{
  if(z.intervalMs!==intervalMs||!z.confirmed||!z.breakout||!z.live||z.outcome)return z;
  const start=Math.ceil(z.confirmedAt/intervalMs)*intervalMs,horizon=5,finish=start+horizon*intervalMs;
  if(now<finish)return z;
  const bars=Array.from({length:horizon},(_,i)=>byTime.get(start+i*intervalMs));
  if(bars.some(c=>!c))return {...z,outcome:{status:'missing',horizon}};
  const raw=(bars.at(-1).c-bars[0].o)/bars[0].o*100,move=raw*(z.breakout.direction==='up'?1:-1);
  return {...z,outcome:{status:Math.abs(move)<1e-9?'flat':move>0?'aligned':'opposed',horizon,move,start,finish}};
 });
}
function outcomeStats(history,intervalMs){
 const rows=history.filter(z=>z.intervalMs===intervalMs&&z.confirmed&&z.breakout&&z.live),counts={aligned:0,opposed:0,flat:0,missing:0,pending:0};
 for(const z of rows)counts[z.outcome?.status??'pending']++;
 const evaluated=counts.aligned+counts.opposed+counts.flat;
 return {...counts,evaluated,rate:evaluated?100*counts.aligned/evaluated:null};
}
// Per-model statistics use the same eligible live observations as the aggregate.
// Rank by the Wilson lower bound (95% interval), not the raw percentage.
function modelStats(history,intervalMs,minSamples=20){
 const byId=new Map();for(const z of history){if(z.intervalMs!==intervalMs||!catalog[z.id])continue;if(!byId.has(z.id))byId.set(z.id,[]);byId.get(z.id).push(z);}
 return Object.keys(catalog).map(id=>{
  const rows=byId.get(id)||[],stats=outcomeStats(rows,intervalMs),n=stats.evaluated,p=n?stats.aligned/n:0,z=1.959963984540054;
  const lower=n?(p===0?0:(p+z*z/(2*n)-z*Math.sqrt((p*(1-p)+z*z/(4*n))/n))/(1+z*z/n)):null;
  return {id,detected:rows.length,...stats,lower:lower===null?null:Math.max(0,lower*100),ranked:n>=minSamples&&n>0};
 }).sort((a,b)=>Number(b.ranked)-Number(a.ranked)||(a.ranked?(b.lower-a.lower||b.evaluated-a.evaluated):b.evaluated-a.evaluated||b.detected-a.detected)||a.id.localeCompare(b.id));
}
// Current learning feed: all distinct detections ending in the latest three
// closed candles of the displayed viewport, not a persistent signal history.
function recentPatterns(patterns,candles,intervalMs,now=Date.now(),count=3){
 if(!Array.isArray(patterns)||!Array.isArray(candles)||!Number.isFinite(intervalMs)||intervalMs<=0||!Number.isFinite(now))return [];
 const closed=candles.map((c,i)=>({c,i})).filter(({c})=>c&&Number.isFinite(c.time)&&c.time+intervalMs<=now);
 const ends=new Set(closed.slice(-Math.max(1,Math.min(10,Math.floor(count)||3))).map(v=>v.i)),seen=new Set();
 return patterns.filter(p=>p&&catalog[p.id]&&ends.has(p.end)&&Number.isInteger(p.start)&&p.start>=0&&p.start<=p.end).sort((a,b)=>b.end-a.end||Number(!!b.confirmed)-Number(!!a.confirmed)||Number(b.kind==='chart')-Number(a.kind==='chart')||a.id.localeCompare(b.id)||b.start-a.start).filter(p=>{const key=[p.id,p.start,p.end].join(':');if(seen.has(key))return false;seen.add(key);return true;});
}
// A formation's identity survives the transition from candidate to confirmed breakout.
function formationKey(p,candles){
 const start=candles[p?.start]?.time,finish=candles[p?.points?.at(-1)?.i??p?.end]?.time;
 return p&&catalog[p.id]&&Number.isFinite(start)&&Number.isFinite(finish)?[p.id,start,finish].join(':'):'';
}
function selectLearningPattern(patterns,candles,intervalMs,now=Date.now(),selected=''){
 const recent=recentPatterns(patterns,candles,intervalMs,now),seen=new Map();
 for(const p of [...recent,...patterns]){const k=formationKey(p,candles);if(!k)continue;const old=seen.get(k);if(!old||(!old.confirmed&&p.confirmed)||!!old.confirmed===!!p.confirmed&&p.end>old.end)seen.set(k,p);}
 const list=[...seen.values()],active=recent.map(p=>seen.get(formationKey(p,candles))).filter((p,i,a)=>p&&a.indexOf(p)===i);
 const pinned=selected?seen.get(selected):null;
 return {list,recent:active,current:pinned||active[0]||null,selected:pinned?selected:''};
}
global.SunMarketPatterns=Object.freeze({catalog,scan,scanLevels,mergeHistory,evaluateHistory,outcomeStats,modelStats,recentPatterns,formationKey,selectLearningPattern});
})(window);
