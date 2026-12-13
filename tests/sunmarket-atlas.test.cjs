const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8');
const html=read('index.html'),window={};vm.runInNewContext(read('sunmarket-patterns.js'),{window});
const start=html.indexOf(' const lessonLines='),end=html.indexOf(' let lessonId=',start);
const {lessonLines,lessonCandles}=new Function(html.slice(start,end)+'return {lessonLines,lessonCandles};')();
const ids=Object.keys(window.SunMarketPatterns.catalog),actual=[...Object.keys(lessonLines),...Object.keys(lessonCandles)];
let checks=0;const check=(ok,msg)=>{assert.ok(ok,msg);checks++};
check(actual.length===141&&new Set(actual).size===141,'unique complete atlas');
for(const id of ids){check(actual.includes(id),'catalog coverage '+id);
 if(lessonLines[id])check(lessonLines[id].length>=3&&lessonLines[id].every(v=>Number.isFinite(v)&&v>=0&&v<=100),'line geometry '+id);
 else check(lessonCandles[id].length>0&&lessonCandles[id].every(b=>b.length===4&&b.every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&b[2]>=Math.max(b[0],b[1])&&b[3]<=Math.min(b[0],b[1])),'OHLC validity '+id);}
for(const [a,b] of [['pierce','dark'],['kickb','kicks'],['rising3','falling3'],['hikkb','hikks'],['islandtop','islandbottom']])check(JSON.stringify(lessonCandles[a].map(([o,c,h,l])=>[100-o,100-c,100-l,100-h]))===JSON.stringify(lessonCandles[b]),'mirrored '+a);
console.log('PASS: '+checks+' atlas structural checks');