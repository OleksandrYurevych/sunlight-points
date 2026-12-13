/* SunMarket educational pattern scanner. Heuristic geometry, not predictions. */
(function(global){'use strict';
const definitions=[["hs","Head and shoulders","Голова и плечи","Голова і плечі","Three peaks; the middle peak is higher. A neckline break is checked."],["ihs","Inverse head and shoulders","Перевёрнутые голова и плечи","Перевернута голова і плечі","Three troughs; the middle trough is lower. A neckline break is checked."],["dt","Double top","Двойная вершина","Подвійна вершина","Two similar peaks separated by a trough."],["db","Double bottom","Двойное дно","Подвійне дно","Two similar troughs separated by a peak."],["tt","Triple top","Тройная вершина","Потрійна вершина","Three comparable peaks with intervening pullbacks."],["tb","Triple bottom","Тройное дно","Потрійне дно","Three comparable troughs with intervening rebounds."],["asc","Ascending triangle","Восходящий треугольник","Висхідний трикутник","Flat resistance and rising support."],["desc","Descending triangle","Нисходящий треугольник","Низхідний трикутник","Falling resistance and flat support."],["sym","Symmetrical triangle","Симметричный треугольник","Симетричний трикутник","Converging support and resistance."],["rw","Rising wedge","Восходящий клин","Висхідний клин","Both boundaries rise and converge."],["fw","Falling wedge","Нисходящий клин","Низхідний клин","Both boundaries fall and converge."],["rect","Rectangle","Прямоугольник","Прямокутник","Nearly horizontal parallel boundaries."],["upch","Ascending channel","Восходящий канал","Висхідний канал","Approximately parallel rising boundaries."],["dnch","Descending channel","Нисходящий канал","Низхідний канал","Approximately parallel falling boundaries."],["broad","Broadening formation","Расширяющаяся формация","Розширювана формація","Diverging boundaries with expanding swings."],["bf","Bull flag","Бычий флаг","Бичачий прапор","Upward impulse followed by a short downward or flat channel."],["sf","Bear flag","Медвежий флаг","Ведмежий прапор","Downward impulse followed by a short upward or flat channel."],["bp","Bull pennant","Бычий вымпел","Бичачий вимпел","Upward impulse followed by a small converging triangle."],["sp","Bear pennant","Медвежий вымпел","Ведмежий вимпел","Downward impulse followed by a small converging triangle."],["cup","Cup and handle","Чашка с ручкой","Чашка з ручкою","Rounded trough, comparable rims and a shallow pullback."],["icup","Inverted cup and handle","Перевёрнутая чашка с ручкой","Перевернута чашка з ручкою","Rounded peak, comparable rims and a shallow rebound."],["roundb","Rounding bottom","Закруглённое дно","Округлене дно","Broad U-shaped reversal."],["roundt","Rounding top","Закруглённая вершина","Округлена вершина","Broad inverted U-shaped reversal."],["doji","Doji","Доджи","Доджі","Opening and closing prices are very close."],["dragon","Dragonfly doji","Доджи-стрекоза","Доджі-бабка","Tiny body near the high with a long lower shadow."],["grave","Gravestone doji","Доджи-надгробие","Доджі-надгробок","Tiny body near the low with a long upper shadow."],["longdoji","Long-legged doji","Длинноногий доджи","Довгоногий доджі","Tiny body with substantial upper and lower shadows."],["spin","Spinning top","Волчок","Дзиґа","Small body between two substantial shadows."],["hammer","Hammer","Молот","Молот","Long lower shadow after a decline."],["hang","Hanging man","Повешенный","Повішений","Long lower shadow after an advance."],["invhammer","Inverted hammer","Перевёрнутый молот","Перевернутий молот","Long upper shadow after a decline."],["shoot","Shooting star","Падающая звезда","Падаюча зірка","Long upper shadow after an advance."],["marub","Bullish marubozu","Бычья марубозу","Бичача марубозу","Long rising body with very small shadows."],["marus","Bearish marubozu","Медвежья марубозу","Ведмежа марубозу","Long falling body with very small shadows."],["engb","Bullish engulfing","Бычье поглощение","Бичаче поглинання","Rising body engulfs the preceding falling body after a decline."],["engs","Bearish engulfing","Медвежье поглощение","Ведмеже поглинання","Falling body engulfs the preceding rising body after an advance."],["harb","Bullish harami","Бычье харами","Бичаче харамі","Small rising body inside a preceding long falling body."],["hars","Bearish harami","Медвежье харами","Ведмеже харамі","Small falling body inside a preceding long rising body."],["harcross","Harami cross","Крест харами","Хрест харамі","Doji body inside a preceding long body."],["pierce","Piercing line","Просвет в облаках","Просвіт у хмарах","A rising candle opens below the prior low and closes above the midpoint of its falling body."],["dark","Dark cloud cover","Завеса из тёмных облаков","Завіса з темних хмар","A falling candle opens above the prior high and closes below the midpoint of its rising body."],["toptw","Tweezer top","Пинцет — вершина","Пінцет — вершина","Similar highs and opposite candle directions after an advance."],["bottomtw","Tweezer bottom","Пинцет — дно","Пінцет — дно","Similar lows and opposite candle directions after a decline."],["inside","Inside bar","Внутренний бар","Внутрішній бар","The full range lies within the previous bar."],["outside","Outside bar","Внешний бар","Зовнішній бар","The full range exceeds the previous bar on both sides."],["morning","Morning star","Утренняя звезда","Ранкова зірка","Long falling body, separated small body, then a rising recovery."],["evening","Evening star","Вечерняя звезда","Вечірня зірка","Long rising body, separated small body, then a falling recovery."],["soldiers","Three white soldiers","Три белых солдата","Три білі солдати","Three strong rising bodies with progressively higher closes."],["crows","Three black crows","Три чёрные вороны","Три чорні ворони","Three strong falling bodies with progressively lower closes."],["insideup","Three inside up","Три внутри вверх","Три всередині вгору","Bullish harami followed by a close above the first body."],["insidedn","Three inside down","Три внутри вниз","Три всередині вниз","Bearish harami followed by a close below the first body."],["outsideup","Three outside up","Три снаружи вверх","Три ззовні вгору","Bullish engulfing followed by a higher close."],["outsidedn","Three outside down","Три снаружи вниз","Три ззовні вниз","Bearish engulfing followed by a lower close."],["rising3","Rising three methods","Метод трёх восходящих","Метод трьох висхідних","Long rising candle, three small contained pullback candles, then a new high close."],["falling3","Falling three methods","Метод трёх нисходящих","Метод трьох низхідних","Long falling candle, three small contained rebound candles, then a new low close."],["gapup","Upward gap","Гэп вверх","Геп вгору","The candle low is above the preceding high."],["gapdn","Downward gap","Гэп вниз","Геп вниз","The candle high is below the preceding low."],["matchlow","Matching low","Совпадающие минимумы закрытия","Однакові мінімуми закриття","Two falling candles with nearly equal closes."],["beltb","Bullish belt hold","Бычий захват за пояс","Бичаче захоплення за пояс","Long rising body opens near its low after a decline."],["belts","Bearish belt hold","Медвежий захват за пояс","Ведмеже захоплення за пояс","Long falling body opens near its high after an advance."],["gartley","Gartley","Гартли","Гартлі","Five alternating pivots; B near 0.618 of XA and D near 0.786 of XA."],["bat","Bat","Летучая мышь","Кажан","Five pivots; B retraces 0.382–0.50 of XA and D is near 0.886 of XA."],["butterfly","Butterfly","Бабочка","Метелик","B near 0.786 of XA and D extends beyond X near 1.27–1.618."],["crab","Crab","Краб","Краб","B retraces 0.382–0.618 of XA and D extends near 1.618 of XA."],["deepcrab","Deep crab","Глубокий краб","Глибокий краб","B near 0.886 of XA and D near 1.618 of XA."],["abcd","AB=CD","AB=CD","AB=CD","Four alternating pivots with similar absolute AB and CD lengths."],["cypher","Cypher","Сайфер","Сайфер","C extends beyond A and D retraces approximately 0.786 of XC."]];

const catalog=Object.freeze(Object.fromEntries(definitions.map(([id,en,ru,uk,description])=>[id,{id,en,ru,uk,description}])));
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const fit=points=>{const mx=avg(points.map(p=>p.i)),my=avg(points.map(p=>p.p)),den=points.reduce((s,p)=>s+(p.i-mx)**2,0);const slope=den?points.reduce((s,p)=>s+(p.i-mx)*(p.p-my),0)/den:0;return {s:slope,at:i=>my+slope*(i-mx)};};
const pt=(i,p)=>({i,p});
function scan(candles,intervalMs,now=Date.now()){
 const data=candles.map((c,i)=>({...c,i})).filter(c=>Number.isFinite(c.time)&&c.time+intervalMs<=now&&[c.o,c.h,c.l,c.c].every(Number.isFinite)&&c.h>=Math.max(c.o,c.c)&&c.l<=Math.min(c.o,c.c));
 const result=[],add=(id,points,start,end,opts={})=>{if(!catalog[id]||!points.length)return;result.push({id,points,start,end,kind:opts.kind||'candle',confirmed:opts.confirmed??null,lines:opts.lines||[],level:opts.level??null});};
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
 // Swing points with two closed bars on either side. No synthetic prices.
 const piv=[];
 for(let i=2;i<data.length-2;i++){const c=data[i],around=data.slice(i-2,i+3).filter(v=>v!==c);let high=around.every(v=>c.h>v.h),low=around.every(v=>c.l<v.l);if(high===low)continue;let v={i:c.i,p:high?c.h:c.l,type:high?1:-1};let last=piv.at(-1);if(last&&last.type===v.type){if((v.p-last.p)*v.type>0)piv[piv.length-1]=v}else piv.push(v);}
 const tail=data.at(-1);
 if(!tail)return result;
 const barByIndex=new Map(data.map(v=>[v.i,v])),closedAfter=i=>data.filter(v=>v.i>i);
 function emitGeometry(id,points,lines,side,end,levelAt){
 const start=points[0].i,after=closedAfter(end),lastCheck=after.slice(0,12),cross=side===0?lastCheck.find(v=>v.c>levelAt(v.i,1)||v.c<levelAt(v.i,-1)):lastCheck.find(v=>side*(v.c-levelAt(v.i,side))>0);
 const confirmed=!!cross,finish=cross?.i??end;
 add(id,points,start,finish,{kind:'chart',confirmed,lines,level:levelAt(finish,side||1)});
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
 const unique=new Map();for(const r of result){const key=r.id+':'+r.start+':'+r.end;unique.set(key,r);}
 return [...unique.values()].sort((a,b)=>b.end-a.end||(b.kind==='chart')-(a.kind==='chart')||Number(b.confirmed)-Number(a.confirmed));
}
global.SunMarketPatterns=Object.freeze({catalog,scan});
})(window);
