'use strict';
const W=SunPoints,$=id=>document.getElementById(id), names={driving:'Sunlight Driving',languages:'Sunlight Languages'};
const ru={wallet:'Мои SunPoints',notice:'Тестовые балансы. Денежной стоимости нет. Балансы действующих приложений пока не подключены.',exchange:'Конвертация',from:'Отдаёте',to:'Получаете',amount:'Количество',confirm:'Подтвердить обмен',chart:'История коэффициента',test:'Локальный тест (не защищённая администрация)',project:'Проект',adjust:'Изменение баланса (+ / −)',apply:'Изменить тестовый баланс',weight:'Коэффициент ценности одного SP',saveRate:'Сохранить коэффициент',history:'История операций',backup:'Резервная копия и восстановление',warning:'Храните копию вне браузера. Удаление данных сайта может уничтожить все балансы. Восстановление заменяет тестовый кошелёк и не защищено от подделки.',download:'Скачать копию',restore:'Восстановить копию',support:'Проекты и поддержка',future:'Другие проекты, награды и пополнение — в будущем. Без платежей и вывода денег.',contact:'Связаться с поддержкой',marketTitle:'Биржа Light of the Sun',marketSubtitle:'Демонстрационная рыночная панель для внутренней игровой монеты SunPoints.',badgeDemo:'Демо-рынок',badgeGame:'Игровая монета',badgeNoCash:'Без денежной стоимости',liquidity:'Ликвидность',buyPressure:'Покупка',sellPressure:'Продажа',dayChange:'Изменение за период',legendBuy:'Зелёные свечи роста',legendSell:'Красные свечи снижения',legendLiq:'Объём',marketDisclaimer:'Только визуальная концепция. Реальной торговли и настоящей цены нет.'};
Object.assign(ru,{walletShort:'Активы',marketShort:'Рынок',exchangeShort:'Обмен',supportShort:'Поддержка'});
const en={};
document.querySelectorAll('[data-t]').forEach(e=>en[e.dataset.t]=e.textContent);
let lang='en', period='15m';
Object.assign(ru,{buyDemo:'Покупка SP (демо)',sellDemo:'Продажа SP (демо)'});
const pl={wallet:'Moje SunPoints',notice:'Salda testowe. Bez wartości pieniężnej. Aplikacje nie są jeszcze połączone.',exchange:'Wymiana',from:'Oddajesz',to:'Otrzymujesz',amount:'Ilość',confirm:'Potwierdź wymianę',chart:'Historia kursu',test:'Lokalne ustawienia testowe',project:'Projekt',adjust:'Zmiana salda (+ / −)',apply:'Zmień saldo testowe',weight:'Waga przeliczeniowa',saveRate:'Zapisz wagę',history:'Historia operacji',backup:'Kopia i odzyskiwanie',warning:'Zachowaj kopię poza przeglądarką. Usunięcie danych może skasować saldo. Kopia nie jest zabezpieczona przed modyfikacją.',download:'Pobierz kopię',restore:'Przywróć kopię',support:'Projekty i wsparcie',future:'Nagrody i doładowania w przyszłości. Bez płatności i wypłat.',contact:'Kontakt ze wsparciem',marketTitle:'Giełda Light of the Sun',marketSubtitle:'Panel demonstracyjny wewnętrznych punktów gry.',badgeDemo:'Rynek demo',badgeGame:'Punkty gry',badgeNoCash:'Bez wartości pieniężnej',liquidity:'Płynność',buyPressure:'Kupno',sellPressure:'Sprzedaż',dayChange:'Zmiana w okresie',legendBuy:'Zielone świece',legendSell:'Czerwone świece',legendLiq:'Wolumen',marketDisclaimer:'Dane przykładowe. Bez prawdziwego handlu.',walletShort:'Aktywa',marketShort:'Rynek',exchangeShort:'Wymiana',supportShort:'Wsparcie',buyDemo:'Kup SP (demo)',sellDemo:'Sprzedaj SP (demo)'};
const ar={wallet:'رصيد SunPoints',notice:'أرصدة تجريبية بلا قيمة نقدية. التطبيقات غير مرتبطة بعد.',exchange:'التحويل',from:'من',to:'إلى',amount:'الكمية',confirm:'تأكيد التحويل',chart:'سجل المعامل',test:'إعدادات الاختبار المحلية',project:'المشروع',adjust:'تعديل الرصيد (+ / −)',apply:'تعديل الرصيد التجريبي',weight:'وزن التحويل',saveRate:'حفظ الوزن',history:'سجل العمليات',backup:'النسخ الاحتياطي والاستعادة',warning:'احتفظ بنسخة خارج المتصفح. حذف بيانات الموقع قد يمحو الرصيد. النسخة غير محمية من التعديل.',download:'تنزيل النسخة',restore:'استعادة النسخة',support:'المشاريع والدعم',future:'المكافآت والشحن مستقبلاً. لا دفع ولا سحب نقدي.',contact:'اتصل بالدعم',marketTitle:'منصة Light of the Sun',marketSubtitle:'لوحة تجريبية لنقاط اللعبة الداخلية.',badgeDemo:'سوق تجريبي',badgeGame:'نقاط اللعبة',badgeNoCash:'بلا قيمة نقدية',liquidity:'السيولة',buyPressure:'شراء',sellPressure:'بيع',dayChange:'التغير خلال الفترة',legendBuy:'شموع خضراء',legendSell:'شموع حمراء',legendLiq:'الحجم',marketDisclaimer:'بيانات توضيحية فقط. لا تداول حقيقي.',walletShort:'الأرصدة',marketShort:'السوق',exchangeShort:'التحويل',supportShort:'الدعم',buyDemo:'شراء SP (تجريبي)',sellDemo:'بيع SP (تجريبي)'};
const dict={en,ru,pl,ar};
for(const [k,label] of Object.entries({en:'🇬🇧 🇺🇸 English',ru:'🇷🇺 Русский',pl:'🇵🇱 Polski',ar:'🌐 العربية'})){const o=document.createElement('option');o.value=k;o.textContent=label;$('lang').append(o)}
function tr(){document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=dict[lang][e.dataset.t]||en[e.dataset.t]);$('lang').value=lang;render()}
$('lang').onchange=()=>{lang=$('lang').value;localStorage.setItem('sunpoints.center.language',lang);tr()};
for(const e of document.querySelectorAll('[data-period]'))e.onclick=()=>{period=e.dataset.period;render()};
$('buyDemo').onclick=()=>{ $('from').value='languages';$('to').value='driving';render();$('exchangeSection').scrollIntoView({behavior:'smooth'})};
$('sellDemo').onclick=()=>{ $('from').value='driving';$('to').value='languages';render();$('exchangeSection').scrollIntoView({behavior:'smooth'})};
for(const id of ['from','to','project'])for(const k of W.ids){const o=document.createElement('option');o.value=k;o.textContent=names[k];$(id).append(o)}
$('to').value='languages';
function fmtPct(n){return (n>0?'+':'')+n.toFixed(2)+'%'}
function renderMarket(s,a,b){
const pair=`SP-${a==='driving'?'DRV':'LNG'} / SP-${b==='driving'?'DRV':'LNG'}`; $('pairLabel').textContent=pair;
const minutes={'5m':5,'15m':15,'1h':60,'4h':240,'1D':1440,'1W':10080}[period];
const base=s.weights[a]/s.weights[b], data=[]; let prev=base;
for(let i=0;i<140;i++){let open=prev,close=open*Math.exp(.009*Math.sin(i*1.7+Math.log(minutes))+.012*Math.sin(i*.23+Math.log(minutes))+.0005);data.push({open,close,high:Math.max(open,close)*1.005,low:Math.min(open,close)*.995,volume:Math.round(300+Math.abs(Math.sin(i*1.23))*3500)});prev=close}
const visible=data.slice(-40),last=visible.at(-1),first=visible[0],change=(last.close/first.open-1)*100, total=visible.reduce((v,d)=>v+d.volume,0),buy=Math.round(100*visible.filter(d=>d.close>=d.open).reduce((v,d)=>v+d.volume,0)/total);
$('marketNow').textContent=`DEMO · ${last.close.toPrecision(5)} · ${period}`;$('liquidityValue').textContent=total.toLocaleString()+' SP';$('buyValue').textContent=buy+'%';$('sellValue').textContent=(100-buy)+'%';$('dayValue').textContent=fmtPct(change);$('dayValue').className=change>=0?'up':'down';$('pressureBar').children[0].style.width=buy+'%';$('pressureBar').children[1].style.width=(100-buy)+'%';for(const e of document.querySelectorAll('[data-period]'))e.setAttribute('aria-pressed',String(e.dataset.period===period));
const averages=[7,25,99].map(n=>visible.map((_,i)=>data.slice(100+i-n+1,101+i).reduce((v,d)=>v+d.close,0)/n));const min=Math.min(...visible.map(d=>d.low),...averages.flat()),max=Math.max(...visible.map(d=>d.high),...averages.flat()),y=v=>15+(max-v)/(max-min||1)*280,x=i=>12+i*13.6,maxV=Math.max(...visible.map(d=>d.volume));$('marketLow').textContent='L: '+min.toPrecision(5);$('marketHigh').textContent='H: '+max.toPrecision(5);
let svg='';for(let i=0;i<=5;i++){let yy=15+i*56;svg+=`<path d="M0 ${yy}H550" stroke="#39414e"/><text x="558" y="${yy+4}" fill="#a3aab5" font-size="12">${(max-(max-min)*i/5).toPrecision(5)}</text>`}for(let i=0;i<6;i++)svg+=`<path d="M${i*110} 15V375" stroke="#39414e"/>`;
visible.forEach((d,i)=>{let c=d.close>=d.open?'#2ebd85':'#f6465d',xx=x(i),h=d.volume/maxV*60;svg+=`<path d="M${xx} ${y(d.high)}V${y(d.low)}" stroke="${c}"/><rect x="${xx-4}" y="${Math.min(y(d.open),y(d.close))}" width="8" height="${Math.max(2,Math.abs(y(d.open)-y(d.close)))}" fill="${c}"/><rect x="${xx-4}" y="${375-h}" width="8" height="${h}" fill="${c}" opacity=".7"/>`});averages.forEach((a,i)=>svg+=`<polyline points="${a.map((v,j)=>x(j)+','+y(v)).join(' ')}" fill="none" stroke="${['#e7b94c','#d46ca8','#9a83d3'][i]}" stroke-width="1.4"/>`);svg+=`<path d="M0 ${y(last.close)}H550" stroke="#a3aab5" stroke-dasharray="4 4"/><rect x="550" y="${y(last.close)-10}" width="88" height="20" rx="3" fill="#414b58"/><text x="555" y="${y(last.close)+4}" fill="white" font-size="12">${last.close.toPrecision(5)}</text>`;for(let i=0;i<4;i++)svg+=`<text x="${i*145+5}" y="398" fill="#a3aab5" font-size="12">−${(39-i*10)*minutes}m</text>`;$('marketChart').setAttribute('viewBox','0 0 640 410');$('marketChart').innerHTML=svg;
}
function render(){
  let s=W.read();
  $('balances').replaceChildren(...W.ids.map(k=>{let e=document.createElement('div');e.className='balance';e.textContent=names[k]+' — '+s.balances[k].toLocaleString()+' SP';return e}));
  let a=$('from').value,b=$('to').value,n=Number($('amount').value),q=W.quote(s,a,b,n);
  $('rate').textContent='× '+(s.weights[a]/s.weights[b]).toFixed(4);
  $('result').textContent=q.toLocaleString()+' SP';
  $('exchange').disabled=!q||n>s.balances[a];
  $('history').replaceChildren(...s.history.slice(0,30).map(x=>{let e=document.createElement('li');e.textContent=new Date(x.date).toLocaleString()+' · '+x.text;return e}));
  let r=s.rates.map(x=>x.rate);if(!r.length)r=[s.weights.driving/s.weights.languages];
  let lo=Math.min(...r),hi=Math.max(...r),pts=r.map((v,i)=>`${r.length===1?160:10+300*i/(r.length-1)},${hi===lo?60:110-100*(v-lo)/(hi-lo)}`).join(' ');
  $('chart').innerHTML='<polyline fill="none" stroke="#ffdc78" stroke-width="3" points="'+pts+'"/>';
  $('chartText').textContent=(lang==='ru'?'История коэффициента':'Rate history')+': ×'+r.at(-1).toFixed(4)+' · '+r.length+' '+(lang==='ru'?'записей':'records');
  renderMarket(s,a,b);
}
async function act(fn){try{await fn();$('status').textContent=lang==='ru'?'Операция выполнена':'Completed';render()}catch(e){$('status').textContent=e.message}}
for(const id of ['from','to','amount'])$(id).oninput=render;
$('exchange').onclick=()=>{let a=$('from').value,b=$('to').value,n=Number($('amount').value),q=W.quote(W.read(),a,b,n);if(confirm(`${names[a]} −${n} SP → ${names[b]} +${q} SP?`))act(()=>W.exchange(a,b,n,q))};
$('apply').onclick=()=>act(()=>W.adjust($('project').value,Number($('adjust').value)));
$('saveRate').onclick=()=>act(()=>W.weight($('project').value,Number($('weight').value)));
$('project').onchange=()=>{$('weight').value=W.read().weights[$('project').value]};
$('backup').onclick=()=>{let u=URL.createObjectURL(new Blob([JSON.stringify(W.read(),null,2)],{type:'application/json'}));let a=document.createElement('a');a.href=u;a.download='sunpoints-test-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('restore').onclick=()=>$('file').click();
$('file').onchange=async()=>{let f=$('file').files[0];if(f&&confirm('Replace current test wallet? / Заменить тестовый кошелёк?'))await act(async()=>W.restore(JSON.parse(await f.text())));$('file').value=''};
addEventListener('storage',render);
lang=dict[localStorage.getItem('sunpoints.center.language')]?localStorage.getItem('sunpoints.center.language'):'en';tr();
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(console.warn);
