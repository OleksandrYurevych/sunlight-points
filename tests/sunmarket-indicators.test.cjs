// node tests/sunmarket-indicators.test.cjs
const assert=require('node:assert/strict');
const {calculate}=require('../sunmarket-indicators.js');
const ms=60000,now=1e12;
let checks=0;const check=(v,m)=>{assert.ok(v,m);checks++};
const mk=fn=>Array.from({length:100},(_,i)=>({time:i*ms,c:fn(i)}));
const flat=calculate(mk(()=>100),ms,now),up=calculate(mk(i=>100+i),ms,now),down=calculate(mk(i=>200-i),ms,now);
check(flat.rsi[14]===50,'flat RSI');check(up.rsi[14]===100,'rising RSI');check(down.rsi[14]===0,'falling RSI');
check(flat.ema20[19]===100&&flat.ema20[18]===null,'EMA20 warmup');
check(flat.ema50[49]===100&&flat.ema50[48]===null,'EMA50 warmup');
check(flat.upper[19]===100&&flat.lower[19]===100,'constant Bollinger bands');
check(up.macd[25]===7&&up.signal[33]===7&&up.hist[33]===0,'linear MACD');
check(up.signal[32]===null,'signal warmup');
const gap=mk(i=>100+i).map((v,i)=>({...v,time:v.time+(i>=50?ms:0)})),g=calculate(gap,ms,now);
check(g.ema20[50]===null&&g.ema20[69]!==null,'EMA resets after gap');
check(g.rsi[63]===null&&g.rsi[64]===100,'RSI resets after gap');
check(calculate(mk(()=>100),ms,99*ms).rsi[99]===null,'open candle excluded');
const alternating=calculate(mk(i=>100+i%2),ms,now);
check(Math.abs(alternating.middle[19]-100.5)<1e-12&&Math.abs(alternating.upper[19]-101.5)<1e-12&&Math.abs(alternating.lower[19]-99.5)<1e-12,'population standard deviation');
const bad=mk(i=>100+i);bad[40].c=NaN;const b=calculate(bad,ms,now);
check(b.ema20[40]===null&&b.ema20[59]===null&&b.ema20[60]!==null,'invalid close resets EMA');
check(Object.values(calculate([],ms,now)).every(x=>x.length===0),'empty data');
check(Object.values(calculate(mk(()=>100),0,now)).every(x=>x.every(v=>v===null)),'invalid interval');
let seed=16;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
for(let k=0;k<100;k++){const c=mk(()=>100+rand()*30),v=calculate(c,ms,now);
check(Object.values(v).every(a=>a.length===c.length&&a.every(x=>x===null||Number.isFinite(x))),'finite and aligned '+k);
check(v.rsi.every(x=>x===null||x>=0&&x<=100),'RSI bounds '+k);
check(v.upper.every((x,i)=>x===null||x>=v.middle[i]&&v.middle[i]>=v.lower[i]),'band ordering '+k);
check(v.hist.every((x,i)=>x===null||Math.abs(x-v.macd[i]+v.signal[i])<1e-10),'histogram identity '+k);}

const {fibonacci}=require('../sunmarket-indicators.js');
const ohlc=Array.from({length:100},(_,i)=>({time:i*ms,c:100+i,h:102+i,l:98+i,qty:2,turnover:2*(100+i)}));
const indicators=calculate(ohlc,ms,now);
check(indicators.atr[12]===null&&indicators.atr[13]===4,'ATR initialization');
check(indicators.stochK[14]===null&&indicators.stochK[15]>80&&indicators.stochD[17]>80,'slow stochastic warmup');
check(indicators.tenkan[8]===104&&indicators.kijun[25]===112.5,'Ichimoku midpoints');
check(indicators.spanA[50]===null&&indicators.spanA[51]===116.75,'Senkou A displacement');
check(indicators.spanB[76]===null&&indicators.spanB[77]===125.5,'Senkou B displacement');
check(indicators.chikou[0]===126&&indicators.chikou[74]===null,'Chikou displacement');
check(indicators.vwap[18]===null&&indicators.vwap[19]===109.5,'rolling VWAP');
check(indicators.sma99[97]===null&&indicators.sma99[98]===149,'SMA warmup');
const weighted=ohlc.map((b,i)=>({...b,qty:i+1,turnover:(i+1)*b.c}));
check(Math.abs(calculate(weighted,ms,now).vwap[19]-weighted.slice(0,20).reduce((s,b)=>s+b.turnover,0)/210)<1e-10,'quantity weighted VWAP');
const invalidVolume=ohlc.map((b,i)=>i===10?{...b,qty:NaN}:b);
check(calculate(invalidVolume,ms,now).vwap[19]===null,'missing volume not fabricated');
const f=fibonacci(ohlc,ms,now);
check(f.direction==='up'&&f.start===50&&f.end===99&&f.levels.length===7&&f.levels[0].price===201&&f.levels[6].price===148,'ascending Fibonacci');
const mirrored=ohlc.map(b=>({...b,c:400-b.c,h:400-b.l,l:400-b.h}));
const falling=fibonacci(mirrored,ms,now);
check(falling.direction==='down'&&falling.levels[0].price===199&&falling.levels[6].price===252,'descending Fibonacci');
check(fibonacci(ohlc,ms,99*ms).end===98,'open candle excluded from Fibonacci');
const gapOhlc=ohlc.map((b,i)=>({...b,time:b.time+(i>=50?ms:0)}));
const reset=calculate(gapOhlc,ms,now);
check(reset.atr[62]===null&&reset.atr[63]===4&&reset.spanA[99]===null,'ATR and cloud gap reset');
check(fibonacci(gapOhlc.slice(0,54),ms,now)===null,'Fibonacci short contiguous run');
const noVol=ohlc.map(b=>({...b,qty:0,turnover:0}));
check(calculate(noVol,ms,now).vwap.every(v=>v===null),'zero volume undefined');
for(let k=0;k<100;k++){
 const bars=ohlc.map((b,i)=>{const c=100+rand()*30;return {...b,c,h:c+rand()*4,l:c-rand()*4,turnover:c*b.qty};});
 const v=calculate(bars,ms,now);
 check(v.atr.every(x=>x===null||x>=0),'ATR nonnegative '+k);
 check([v.stochK,v.stochD].every(a=>a.every(x=>x===null||x>=0&&x<=100)),'stochastic bounds '+k);
 check(v.vwap.every((x,i)=>x===null||x>=Math.min(...bars.slice(i-19,i+1).map(b=>b.c))-1e-10&&x<=Math.max(...bars.slice(i-19,i+1).map(b=>b.c))+1e-10),'VWAP in price range '+k);
}

console.log('PASS: '+checks+' indicator checks');