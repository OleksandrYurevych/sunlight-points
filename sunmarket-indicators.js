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
 return {ema20,ema50,macd,signal,hist,rsi,middle,upper,lower};
}
function calculate(candles,ms,now=Date.now()){
 const keys=['ema20','ema50','macd','signal','hist','rsi','middle','upper','lower'];
 if(!Array.isArray(candles))return Object.fromEntries(keys.map(k=>[k,[]]));
 const out=Object.fromEntries(keys.map(k=>[k,Array(candles.length).fill(null)]));if(!Number.isFinite(ms)||ms<=0||!Number.isFinite(now))return out;
 let run=[],start=0;
 const flush=()=>{if(!run.length)return;const result=segment(run);for(const k of keys)result[k].forEach((v,i)=>{out[k][start+i]=Number.isFinite(v)?v:null;});run=[];};
 for(let i=0;i<candles.length;i++){const c=candles[i];if(!c||!Number.isFinite(c.time)||!Number.isFinite(c.c)||c.c<=0||c.time+ms>now){flush();continue;}
 if(run.length&&c.time-run.at(-1).time!==ms)flush();if(!run.length)start=i;run.push(c);}
 flush();return out;
}
const api=Object.freeze({calculate});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SunMarketIndicators=api;
})(typeof window!=='undefined'?window:globalThis);
