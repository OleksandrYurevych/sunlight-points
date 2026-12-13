/* Stable candle viewport, independent of market data and indicator calculation. */
(function(root){'use strict';
const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
function windowOf(bars,count=60,anchor=null){
 const total=bars.length,n=clamp(Math.round(count)||60,15,120);
 let end=total;
 if(Number.isFinite(anchor)){const i=bars.findIndex(b=>b.time>anchor);end=i<0?total:i;}
 end=clamp(end,Math.min(n,total),total);
 return {start:Math.max(0,end-n),end,count:n,anchor:end===total?null:bars[end-1]?.time??null};
}
function move(bars,count,anchor,delta){
 const v=windowOf(bars,count,anchor),end=clamp(v.end+Math.round(delta),Math.min(v.count,bars.length),bars.length);
 return windowOf(bars,v.count,end===bars.length?null:bars[end-1]?.time??null);
}
function zoom(bars,count,anchor,factor){
 const v=windowOf(bars,count,anchor),n=clamp(Math.round(v.count*factor),15,120);
 return windowOf(bars,n,v.anchor);
}
const api=Object.freeze({windowOf,move,zoom});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SunMarketViewport=api;
})(typeof window!=='undefined'?window:globalThis);
