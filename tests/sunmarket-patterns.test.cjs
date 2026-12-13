// Run: node tests/sunmarket-patterns.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sandbox = {window:{}};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','sunmarket-patterns.js'),'utf8'),sandbox);
const engine = sandbox.window.SunMarketPatterns;
const ms=60000, now=1e12;
let seed=113, checks=0;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function bars(n){let p=100;return Array.from({length:n},(_,i)=>{const o=p,c=o+(rnd()-.5)*5,h=Math.max(o,c)+rnd(),l=Math.min(o,c)-rnd();p=c;return {time:i*ms,o,h,l,c};});}
function check(v,msg){assert.ok(v,msg);checks++;}
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
check(Object.keys(engine.catalog).length>=141,'catalog coverage');
check(same(engine.scan(null,ms,now),[]),'null input');
check(same(engine.scan([],0,now),[]),'invalid interval');
check(same(engine.scan([null],ms,now),[]),'null bar');
check(same(engine.scan(bars(8),ms,NaN),[]),'invalid clock');
for(let k=0;k<200;k++){
 const x=bars(60),split=15+k%30;
 const g=x.map((v,i)=>({...v,time:v.time+(i>=split?3*ms:0)}));
 const results=engine.scan(g,ms,now);
 check(results.every(p=>p.end<split||p.start>=split),'no cross-gap pattern '+k);
 const left=engine.scan(g.slice(0,split),ms,now);
 const shift=q=>({...q,i:q.i+split});
 const right=engine.scan(g.slice(split),ms,now).map(p=>({...p,start:p.start+split,end:p.end+split,points:p.points.map(shift),lines:p.lines.map(l=>l.map(shift))}));
 check(same(results,[...right,...left]),'original indices '+k);
 const invalid=x.map((v,i)=>i===split?{...v,h:-Infinity}:v);
 check(engine.scan(invalid,ms,now).every(p=>p.end<split||p.start>split),'invalid OHLC '+k);
 check(engine.scan(x,ms,x.at(-1).time+ms-1).every(p=>p.end<x.length-1),'open candle '+k);
 check(engine.scan(x,ms,now).every(p=>p.points.every(q=>Number.isFinite(q.p)&&Number.isInteger(q.i)&&q.i>=p.start&&q.i<=p.end)&&p.lines.every(l=>l.every(q=>Number.isFinite(q.p)&&Number.isInteger(q.i)&&q.i>=0&&q.i<x.length))),'finite geometry '+k);
}

// Deterministic double top/bottom and relative-volume boundary tests.
const prices=[98,99,101,104,108,112,108,104,100,98,100,104,108,112,109,105,101,97,96,95,96,97];
const fixture=(v=10)=>prices.map((p,i)=>({time:i*ms,o:p-.1,h:p+.2,l:p-.2,c:p,v}));
const target=engine.scan(fixture(),ms,now).find(p=>p.id==='dt'&&p.confirmed);
check(!!target,'double top confirmation');
check(target.breakout.direction==='down','downward breakout');
const get=x=>engine.scan(x,ms,now).find(p=>p.id==='dt'&&p.end===target.end);
check(target.breakout.volumeRatio===1&&target.breakout.volumeStatus==='not-elevated','ordinary volume');
for(const [v,expected] of [[14.99,'not-elevated'],[15,'elevated'],[20,'elevated'],[0,'not-elevated'],[-1,'unavailable'],[NaN,'unavailable']]){
 const x=fixture();x[target.end].v=v;check(get(x).breakout.volumeStatus===expected,'volume threshold '+v);
}
const missing=fixture();delete missing[target.end].v;check(get(missing).breakout.volumeStatus==='unavailable','missing volume');
check(get(fixture(0)).breakout.volumeRatio===null,'zero reference volume');
const insufficient=fixture();for(let i=0;i<target.end-4;i++)delete insufficient[i].v;
check(get(insufficient).breakout.volumeStatus==='unavailable','fewer than five samples');
const mirror=fixture().map(c=>({...c,o:220-c.o,h:220-c.l,l:220-c.h,c:220-c.c}));
check(engine.scan(mirror,ms,now).some(p=>p.id==='db'&&p.breakout?.direction==='up'),'upward breakout');
check(engine.scan(fixture().slice(0,target.end),ms,now).filter(p=>p.id==='dt').every(p=>!p.confirmed&&p.breakout===null),'no future breakout');

console.log('PASS: '+checks+' scanner integrity checks');
