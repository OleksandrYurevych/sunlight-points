/* Read-only synthetic pair feed. The SP/MV bot feed stays separate. */
(function(){
'use strict';
const MARKET_FIELDS='symbol,base_asset,quote_asset,price,mark_price,index_price,funding_rate,updated_at,spread_bps,lot_size,tick_size,depth';
const BAR_FIELDS='symbol,bucket,open,high,low,close,volume,ticks';
const valid=n=>Number.isFinite(n)&&n>0,num=v=>Number(v);
function normalizeMarket(r){
 const price=num(r?.price),time=Date.parse(r?.updated_at);if(typeof r?.symbol!=='string'||!valid(price)||!Number.isFinite(time))return null;
 const levels=k=>(Array.isArray(r.depth?.[k])?r.depth[k]:[]).map(x=>({price:num(x.price??x[0]),qty:num(x.qty??x[1])})).filter(x=>valid(x.price)&&valid(x.qty)).sort((a,b)=>k==='bids'?b.price-a.price:a.price-b.price).slice(0,20);
 return {...r,price,mark_price:valid(num(r.mark_price))?num(r.mark_price):price,index_price:valid(num(r.index_price))?num(r.index_price):price,funding_rate:Number.isFinite(num(r.funding_rate))?num(r.funding_rate):0,updated_at:r.updated_at,time,depth:{bids:levels('bids'),asks:levels('asks')}};
}
function normalizeBar(r){
 const time=Date.parse(r.bucket),o=num(r.open),h=num(r.high),l=num(r.low),c=num(r.close),v=num(r.volume);if(!Number.isFinite(time)||![o,h,l,c].every(valid)||!Number.isFinite(v)||v<0||h<Math.max(o,c)||l>Math.min(o,c)||h<l)return null;
 return {time,o,h,l,c,qty:v,v:v*c,turnover:v*c,ticks:num(r.ticks)||0};
}
function aggregate(bars,minutes){
 if(!Number.isFinite(minutes)||minutes<1)return [];const buckets=new Map(),ms=minutes*60000;
 for(const b of bars){const t=Math.floor(b.time/ms)*ms,c=buckets.get(t);if(!c)buckets.set(t,{...b,time:t});else{c.h=Math.max(c.h,b.h);c.l=Math.min(c.l,b.l);c.c=b.c;c.v+=b.v;c.qty+=b.qty;c.turnover+=b.turnover;c.ticks+=b.ticks;}}
 return [...buckets.values()].sort((a,b)=>a.time-b.time);
}
function mount(client,{onQuotes,onCandles,onStatus}={}){
 let active=false,busy=false,barBusy=false,selected=null,seq=0,markets={},bars=[],lastFetch=0;
 function fresh(m){return !!m&&Date.now()-m.time<120000&&m.time<=Date.now()+60000}
 async function quotes(){
 if(!active||busy||!client)return;busy=true;
 try{const r=await client.from('sunpaper_demo_markets').select(MARKET_FIELDS).order('symbol',{ascending:true});if(r.error)throw Error(r.error.message);const result={};for(const row of r.data||[]){const m=normalizeMarket(row);if(m)result[m.symbol]=m;}markets=result;onQuotes?.(markets);onStatus?.('ready');}
 catch{onStatus?.('offline');}finally{busy=false;}
 }
 async function load(){
 const symbol=selected,e=seq;if(!active||barBusy||!symbol||!client)return;barBusy=true;
 try{let q=client.from('sunpaper_demo_candles').select(BAR_FIELDS).eq('symbol',symbol);const full=!bars.length||Date.now()-lastFetch>300000;if(full)q=q.order('bucket',{ascending:false}).limit(500);else q=q.gte('bucket',new Date(bars.at(-1).time).toISOString()).order('bucket',{ascending:true}).limit(50);const r=await q;if(e!==seq)return;if(r.error)throw Error(r.error.message);const mapped=(r.data||[]).map(normalizeBar).filter(Boolean),merged=new Map((full?[]:bars).map(b=>[b.time,b]));for(const b of mapped)merged.set(b.time,b);bars=[...merged.values()].sort((a,b)=>a.time-b.time).slice(-500);lastFetch=Date.now();onCandles?.(symbol,bars.length);}
 catch{if(e===seq)onStatus?.('offline');}finally{barBusy=false;if(e!==seq&&active&&selected)load();}
 }
 function select(symbol){if(symbol===selected)return;selected=symbol||null;++seq;bars=[];lastFetch=0;if(selected&&active)load();}
 function setActive(v){active=!!v;if(active){quotes();load();}}
 setInterval(()=>{if(active&&!document.hidden){quotes();load();}},10000);
 return {setActive,select,markets:()=>markets,get:s=>markets[s]||null,fresh,selected:()=>selected,bars:()=>bars.slice(),candles:minutes=>aggregate(bars,minutes)};
}
window.SunPaperMarkets=Object.freeze({mount,normalizeMarket,normalizeBar,aggregate});
})();