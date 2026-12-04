'use strict';
const W=SunPoints,$=id=>document.getElementById(id), names={driving:'Sunlight Driving',languages:'Sunlight Languages'};
const ru={wallet:'Мои SunPoints',notice:'Тестовые балансы. Денежной стоимости нет. Балансы действующих приложений пока не подключены.',exchange:'Конвертация',from:'Отдаёте',to:'Получаете',amount:'Количество',confirm:'Подтвердить обмен',chart:'История коэффициента',test:'Локальный тест (не защищённая администрация)',project:'Проект',adjust:'Изменение баланса (+ / −)',apply:'Изменить тестовый баланс',weight:'Коэффициент ценности одного SP',saveRate:'Сохранить коэффициент',history:'История операций',backup:'Резервная копия и восстановление',warning:'Храните копию вне браузера. Удаление данных сайта может уничтожить все балансы. Восстановление заменяет тестовый кошелёк и не защищено от подделки.',download:'Скачать копию',restore:'Восстановить копию',support:'Проекты и поддержка',future:'Другие проекты, награды и пополнение — в будущем. Без платежей и вывода денег.',contact:'Связаться с поддержкой',marketTitle:'Биржа Light of the Sun',marketSubtitle:'Демонстрационная рыночная панель для внутренней игровой монеты SunPoints.',badgeDemo:'Демо-рынок',badgeGame:'Игровая монета',badgeNoCash:'Без денежной стоимости',liquidity:'Ликвидность',buyPressure:'Покупка',sellPressure:'Продажа',dayChange:'Изменение за 24ч',legendBuy:'Зелёные свечи покупки',legendSell:'Красные свечи продажи',legendLiq:'Столбики ликвидности',marketDisclaimer:'Только визуальная концепция. Реальной торговли и настоящей цены нет.'};
const en={};
document.querySelectorAll('[data-t]').forEach(e=>en[e.dataset.t]=e.textContent);
let lang='en';
$('lang').onclick=()=>{lang=lang==='en'?'ru':'en';document.documentElement.lang=lang;$('lang').textContent=lang==='en'?'Русский':'English';document.querySelectorAll('[data-t]').forEach(e=>e.textContent=(lang==='ru'?ru:en)[e.dataset.t]);render()};
for(const id of ['from','to','project'])for(const k of W.ids){const o=document.createElement('option');o.value=k;o.textContent=names[k];$(id).append(o)}
$('to').value='languages';
function fmtPct(n){return (n>0?'+':'')+n.toFixed(2)+'%'}
function buildMarketSeries(s,a,b){
  const base=s.weights[a]/s.weights[b];
  const seed=Math.round(base*1000)+a.length*17+b.length*29;
  let prev=base*100;
  const out=[];
  for(let i=0;i<24;i++){
    const wave=Math.sin((i+seed/7)/2.6)*1.8 + Math.cos((i+seed/11)/3.9)*1.1;
    const drift=(i-12)*0.08;
    const open=prev;
    const close=Math.max(5, open + wave + drift*0.15 + ((i%5)-2)*0.18);
    const high=Math.max(open,close)+(0.8+(i%3)*0.45);
    const low=Math.max(1, Math.min(open,close)-(0.9+((i+1)%4)*0.35));
    const liquidity=Math.round(3500 + Math.abs(close-open)*420 + (Math.sin(i/1.7+seed)+1)*1800 + i*65);
    out.push({open,close,high,low,liquidity});
    prev=close;
  }
  return out;
}
function renderMarket(s,a,b){
  const pair=`SP-${a==='driving'?'DRV':'LNG'} / SP-${b==='driving'?'DRV':'LNG'}`;
  $('pairLabel').textContent=pair;
  const data=buildMarketSeries(s,a,b);
  const last=data.at(-1), first=data[0];
  const change=(last.close-first.open)/first.open*100;
  const buyCount=data.filter(x=>x.close>=x.open).length;
  const sellCount=data.length-buyCount;
  const buyPressure=Math.round(buyCount/data.length*100);
  const sellPressure=100-buyPressure;
  const liquidity=data.reduce((sum,x)=>sum+x.liquidity,0);
  $('marketNow').textContent=`${lang==='ru'?'Пара':'Pair'}: ${pair}`;
  $('liquidityValue').textContent=liquidity.toLocaleString()+' SP';
  $('buyValue').textContent=buyPressure+'%';
  $('sellValue').textContent=sellPressure+'%';
  $('dayValue').textContent=fmtPct(change);
  $('dayValue').className=change>=0?'up':'down';
  const lows=data.map(x=>x.low), highs=data.map(x=>x.high), vols=data.map(x=>x.liquidity);
  const min=Math.min(...lows), max=Math.max(...highs), maxVol=Math.max(...vols);
  $('marketLow').textContent=(lang==='ru'?'Минимум':'Low')+': '+min.toFixed(2);
  $('marketHigh').textContent=(lang==='ru'?'Максимум':'High')+': '+max.toFixed(2);
  const w=640,h=280,left=42,right=10,top=15,bottom=28,volH=52,plotH=h-top-bottom-volH;
  let svg=`<rect x="0" y="0" width="640" height="280" fill="transparent"/>`;
  for(let i=0;i<5;i++){const y=top+i*(plotH/4);svg+=`<line x1="${left}" y1="${y}" x2="${w-right}" y2="${y}" stroke="#ffffff18"/>`;}
  for(let i=0;i<8;i++){const x=left+i*((w-left-right)/7);svg+=`<line x1="${x}" y1="${top}" x2="${x}" y2="${h-bottom}" stroke="#ffffff10"/>`;}
  const candleStep=(w-left-right)/data.length;
  data.forEach((d,i)=>{
    const x=left+i*candleStep+candleStep/2;
    const y=v=> top + (max-v)/(max-min||1)*plotH;
    const color=d.close>=d.open?'#3be477':'#ff6767';
    const bodyTop=Math.min(y(d.open),y(d.close));
    const bodyBottom=Math.max(y(d.open),y(d.close));
    const bodyHeight=Math.max(3,bodyBottom-bodyTop);
    const bodyWidth=Math.max(8,candleStep*0.55);
    const volHeight=(d.liquidity/maxVol)*volH;
    svg+=`<line x1="${x}" y1="${y(d.high)}" x2="${x}" y2="${y(d.low)}" stroke="${color}" stroke-width="2"/>`;
    svg+=`<rect x="${x-bodyWidth/2}" y="${bodyTop}" width="${bodyWidth}" height="${bodyHeight}" rx="2" fill="${color}" opacity="0.95"/>`;
    svg+=`<rect x="${x-bodyWidth/2}" y="${h-bottom-volHeight}" width="${bodyWidth}" height="${volHeight}" rx="1" fill="#ffdc78" opacity="0.7"/>`;
  });
  const lastLine=data.map((d,i)=>{const x=left+i*candleStep+candleStep/2;const y=top + (max-d.close)/(max-min||1)*plotH; return `${x},${y}`;}).join(' ');
  svg+=`<polyline points="${lastLine}" fill="none" stroke="#ffecad55" stroke-width="1.5"/>`;
  $('marketChart').innerHTML=svg;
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
render();
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn);
