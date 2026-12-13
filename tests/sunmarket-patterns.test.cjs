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
console.log('PASS: '+checks+' scanner integrity checks');
