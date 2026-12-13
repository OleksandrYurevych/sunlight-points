/* Educational indicators calculated from actual closed, consecutive demo candles. */
(function(root){'use strict';
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
function ema(values,n){
 const out=Array(values.length).fill(null);let seed=[],prev=null;
 for(let i=0;i<values.length;i++){const v=values[i];if(!Number.isFinite(v)){seed=[];prev=null;continue;}
 if(prev===null){seed.push(v);if(seed.length===n)prev=mean(seed);}else prev+=2/(n+1)*(v-prev);
 out[i]=prev;}return out;
}
function segment(c){
 const close=c.map(v=>v.c),len=c.length,ema20=ema(close,20),ema50=ema(close,50),fast=ema(close,12),slow=ema(close,26);
 const macd=fast.map((v,i)=>v===null||slow[i]===null?null:v-slow[i]),signal=ema(macd,9),hist=macd.map((v,i)=>v===null||signal[i]===null?null:v-signal[i]);
 const rsi=Array(len).fill(null),middle=Array(len).fill(null),upper=Array(len).fill(null),lower=Array(len).fill(null);
 let gain=0,loss=0;
 for(let i=0;i<len;i++){
 if(i>0){const d=close[i]-close[i-1],g=Math.max(0,d),l=Math.max(0,-d);
 if(i<=14){gain+=g;loss+=l;if(i===14){gain/=14;loss/=14;}}else{gain=(gain*13+g)/14;loss=(loss*13+l)/14;}
 if(i>=14)rsi[i]=gain===0&&loss===0?50:loss===0?100:100-100/(1+gain/loss);}
 if(i>=19){const window=close.slice(i-19,i+1),m=mean(window),sd=Math.sqrt(mean(window.map(v=>(v-m)**2)));middle[i]=m;upper[i]=m+2*sd;lower[i]=m-2*sd;}
 }
 const empty=()=>Array(len).fill(null),sma7=empty(),sma25=empty(),sma99=empty(),atr=empty(),stochK=empty(),stochD=empty(),rawK=empty(),tenkan=empty(),kijun=empty(),spanA=empty(),spanB=empty(),chikou=empty(),vwap=empty();
 const validHL=v=>Number.isFinite(v.h)&&Number.isFinite(v.l)&&v.h>=v.c&&v.l<=v.c;
 const midpoint=(i,n)=>{if(i<n-1)return null;const w=c.slice(i-n+1,i+1);return w.every(validHL)?(Math.max(...w.map(v=>v.h))+Math.min(...w.map(v=>v.l)))/2:null;};
 let trs=[],a=null;
 for(let i=0;i<len;i++){
  for(const [n,out] of [[7,sma7],[25,sma25],[99,sma99]])if(i>=n-1)out[i]=mean(close.slice(i-n+1,i+1));
  const v=c[i];if(validHL(v)){
   const tr=i&&validHL(c[i-1])?Math.max(v.h-v.l,Math.abs(v.h-c[i-1].c),Math.abs(v.l-c[i-1].c)):v.h-v.l;
   if(a===null){trs.push(tr);if(trs.length===14)a=mean(trs);}else a=(a*13+tr)/14;atr[i]=a;
  }else{trs=[];a=null;}
  if(i>=13){const w=c.slice(i-13,i+1);if(w.every(validHL)){const h=Math.max(...w.map(v=>v.h)),l=Math.min(...w.map(v=>v.l));rawK[i]=h===l?50:100*(v.c-l)/(h-l);}}
  if(i>=2&&rawK.slice(i-2,i+1).every(Number.isFinite))stochK[i]=mean(rawK.slice(i-2,i+1));
  if(i>=2&&stochK.slice(i-2,i+1).every(Number.isFinite))stochD[i]=mean(stochK.slice(i-2,i+1));
  tenkan[i]=midpoint(i,9);kijun[i]=midpoint(i,26);const b=midpoint(i,52);
  if(i+26<len){if(tenkan[i]!==null&&kijun[i]!==null)spanA[i+26]=(tenkan[i]+kijun[i])/2;if(b!==null)spanB[i+26]=b;}
  if(i>=26)chikou[i-26]=v.c;
  if(i>=19){const w=c.slice(i-19,i+1);if(w.every(q=>Number.isFinite(q.qty)&&q.qty>=0&&Number.isFinite(q.turnover)&&q.turnover>=0)){const q=w.reduce((sum,b)=>sum+b.qty,0);if(q>0)vwap[i]=w.reduce((sum,b)=>sum+b.turnover,0)/q;}}
 }
 return {ema20,ema50,macd,signal,hist,rsi,middle,upper,lower,sma7,sma25,sma99,atr,stochK,stochD,tenkan,kijun,spanA,spanB,chikou,vwap};
}
function calculate(candles,ms,now=Date.now()){
 const keys=['ema20','ema50','macd','signal','hist','rsi','middle','upper','lower','sma7','sma25','sma99','atr','stochK','stochD','tenkan','kijun','spanA','spanB','chikou','vwap'];
 if(!Array.isArray(candles))return Object.fromEntries(keys.map(k=>[k,[]]));
 const out=Object.fromEntries(keys.map(k=>[k,Array(candles.length).fill(null)]));if(!Number.isFinite(ms)||ms<=0||!Number.isFinite(now))return out;
 let run=[],start=0;
 const flush=()=>{if(!run.length)return;const result=segment(run);for(const k of keys)result[k].forEach((v,i)=>{out[k][start+i]=Number.isFinite(v)?v:null;});run=[];};
 for(let i=0;i<candles.length;i++){const c=candles[i];if(!c||!Number.isFinite(c.time)||!Number.isFinite(c.c)||c.c<=0||c.time+ms>now){flush();continue;}
 if(run.length&&c.time-run.at(-1).time!==ms)flush();if(!run.length)start=i;run.push(c);}
 flush();return out;
}
// Auto retracement of the latest 50 contiguous closed bars, anchored at the two extrema.
function fibonacci(candles,ms,now=Date.now()){
 if(!Array.isArray(candles)||!Number.isFinite(ms)||ms<=0||!Number.isFinite(now))return null;
 let run=[];
 for(let i=0;i<candles.length;i++){const c=candles[i];if(c&&Number.isFinite(c.time)&&c.time+ms>now)break;
 if(!c||![c.time,c.h,c.l,c.c].every(Number.isFinite)||c.h<c.c||c.l>c.c){run=[];continue;}
 if(run.length&&c.time-run.at(-1).time!==ms)run=[];run.push({...c,i});}
 run=run.slice(-50);if(run.length<5)return null;
 const high=run.reduce((a,b)=>b.h>=a.h?b:a),low=run.reduce((a,b)=>b.l<=a.l?b:a);
 if(high.i===low.i||high.h<=low.l)return null;const up=low.i<high.i,from=up?low.l:high.h,to=up?high.h:low.l;
 return {direction:up?'up':'down',start:up?low.i:high.i,end:up?high.i:low.i,levels:[0,.236,.382,.5,.618,.786,1].map(ratio=>({ratio,price:to+(from-to)*ratio}))};
}
const api=Object.freeze({calculate,fibonacci});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SunMarketIndicators=api;
})(typeof window!=='undefined'?window:globalThis);
