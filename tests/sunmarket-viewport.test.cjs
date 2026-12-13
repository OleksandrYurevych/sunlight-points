// node tests/sunmarket-viewport.test.cjs
const assert=require('node:assert/strict');
const {windowOf,move,zoom}=require('../sunmarket-viewport.js');
let checks=0;const check=(v,m)=>{assert.ok(v,m);checks++};
const bars=Array.from({length:200},(_,i)=>({time:i*60000}));
const live=windowOf(bars);check(live.start===140&&live.end===200&&live.anchor===null,'default live window');
const old=move(bars,60,null,-20);check(old.start===120&&old.end===180&&old.anchor===bars[179].time,'earlier window');
const appended=[...bars,{time:200*60000}];check(windowOf(appended,60,old.anchor).end===180,'new trade does not shift history');
check(windowOf(appended,60,null).end===201,'live follows new candle');
check(move(bars,60,old.anchor,1000).anchor===null,'return to live');
check(move(bars,60,null,-1000).start===0,'oldest boundary');
check(zoom(bars,60,null,.75).count===45,'zoom in');
check(zoom(bars,60,old.anchor,.75).end===180,'zoom retains historical right edge');
check(zoom(bars,15,null,.5).count===15,'minimum zoom');
check(zoom(bars,120,null,2).count===120,'maximum zoom');
check(windowOf([],60).end===0,'empty data');
check(windowOf(bars.slice(0,5),60).start===0,'short data');
check(windowOf(bars.slice(100),60,old.anchor).end===80,'timestamp stable when old rows removed');
for(let k=0;k<500;k++){
 const n=k%201,series=bars.slice(0,n),count=15+(k*13)%106,anchor=k%2?null:(k*19%200)*60000;
 const v=windowOf(series,count,anchor),p=move(series,count,anchor,k%47-23),z=zoom(series,count,anchor,k%2?.75:1.5);
 check([v,p,z].every(q=>q.start>=0&&q.end<=n&&q.end>=q.start&&q.end-q.start<=q.count&&q.count>=15&&q.count<=120),'bounded window '+k);
 check([v,p,z].every(q=>q.anchor===null?q.end===n:q.anchor===series[q.end-1].time),'stable anchor '+k);
}
console.log('PASS: '+checks+' viewport checks');