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


const scored=engine.scan(fixture(),ms,now).find(p=>p.id==='dt'&&p.confirmed);
check(scored.fit.score===100&&scored.fit.metrics.price===100&&scored.fit.metrics.time===100,'symmetric double top');
const uneven=fixture();uneven[13]={...uneven[13],h:110.9,o:110.5,c:110.7,l:110.2};
const unevenTop=engine.scan(uneven,ms,now).find(p=>p.id==='dt'&&p.start===5);
check(!!unevenTop&&unevenTop.fit.score<100,'unequal tops reduce similarity');
const levelPrices=[98,99,101,104,108,112,108,104,100,98,100,104,108,112,109,105,101,97,96,95,96,97,100,103,108,112,107,103,99,98,100,103,105];
const levelBars=levelPrices.map((p,i)=>({time:i*ms,o:p-.1,h:p+.2,l:p-.2,c:p,v:10}));
const levels=engine.scanLevels(levelBars,ms,now);
check(levels.some(z=>z.type==='resistance'&&z.touches===3&&Math.abs(z.price-112.2)<1e-6),'repeated resistance');
check(levels.some(z=>z.type==='support'&&z.touches===2&&Math.abs(z.price-97.8)<1e-6),'repeated support');
check(same(engine.scanLevels(levelBars.slice(0,6),ms,now),[]),'insufficient bars for levels');
const broken=levelBars.map((b,i)=>({...b,time:b.time+(i>=27?3*ms:0)}));
check(same(engine.scanLevels(broken,ms,now),[]),'levels never bridge missing intervals');
const open=levelBars.concat({...levelBars.at(-1),time:levelBars.at(-1).time+ms,h:1000});
check(same(engine.scanLevels(open,ms,open.at(-1).time+ms-1),levels),'open bar cannot affect levels');
check(same(engine.scanLevels(null,ms,now),[]),'invalid level input');
for(let k=0;k<200;k++){
 const x=bars(60),last=x.at(-1).c,found=engine.scan(x,ms,now),zones=engine.scanLevels(x,ms,now);
 check(found.every(p=>p.fit===null||(Number.isInteger(p.fit.score)&&p.fit.score>=0&&p.fit.score<=100&&Object.values(p.fit.metrics).every(v=>Number.isInteger(v)&&v>=0&&v<=100))),'bounded similarity '+k);
 check(zones.length<=6&&zones.every(z=>z.touches>=2&&z.first<z.last&&Number.isFinite(z.price)&&(z.type==='support'?z.price<last:z.price>last)),'valid levels '+k);
}


const partial=fixture().slice(0,17),firstScan=engine.scan(partial,ms,now);
let journal=engine.mergeHistory([],firstScan,partial,ms,now);
const candidate=journal.find(z=>z.id==='dt'&&!z.confirmed);
check(!!candidate,'candidate in journal');
journal=engine.mergeHistory(journal,engine.scan(fixture(),ms,now),fixture(),ms,now+1);
const confirmed=journal.find(z=>z.key===candidate.key);
check(confirmed.confirmed&&confirmed.firstSeen===now&&confirmed.breakout.direction==='down','candidate upgrades without duplicate');
check(journal.filter(z=>z.key===candidate.key).length===1,'one record per formation');
const sameJournal=engine.mergeHistory(journal,engine.scan(fixture(),ms,now),fixture(),ms,now+2);
check(same(journal,sameJournal),'repeated scan idempotent');
const older=engine.mergeHistory(journal,firstScan,partial,ms,now+3);
check(older.find(z=>z.key===candidate.key).confirmed,'confirmed state not downgraded');
check(engine.mergeHistory(journal,[],[],ms,now,3).length===3,'journal capped');
const secondInterval=engine.mergeHistory(journal,engine.scan(fixture(),ms,now),fixture(),ms*5,now);
check(secondInterval.some(z=>z.intervalMs===ms*5)&&secondInterval.some(z=>z.intervalMs===ms),'timeframes separate');
const single=[{time:0,o:100,c:110,h:110,l:100,v:10}];
check(engine.scan(single,ms,now).some(p=>p.id==='marub'&&p.fit?.score===100),'marubozu geometry');
const interpolated=[104,102,100,105,110,115,120,116,112,109,107.64,109,111,113,114,112,109,106,104.28,106,109,112,115];
const harmonic=interpolated.map((p,i)=>({time:i*ms,o:p,h:p+.01,l:p-.01,c:p,v:10}));
check(engine.scan(harmonic,ms,now).some(p=>p.id==='gartley'&&p.fit&&Object.keys(p.fit.metrics).length===4),'Gartley ratios');
const covered=new Set();
for(let k=0;k<200;k++){
 const x=bars(60),found=engine.scan(x,ms,now);
 for(const p of found)if(p.fit)covered.add(p.id);
 check(found.every(p=>p.fit===null||(Number.isInteger(p.fit.score)&&p.fit.score>=0&&p.fit.score<=100&&Object.values(p.fit.metrics).every(v=>Number.isInteger(v)&&v>=0&&v<=100))),'expanded bounded score '+k);
}
console.log('Scored model IDs seen in random fixtures: '+covered.size);


const liveFixture=fixture(),detected=engine.scan(liveFixture,ms,now).find(p=>p.id==='dt'&&p.confirmed);
const liveAt=(detected.end+1)*ms+1;
const liveHistory=engine.mergeHistory([], [detected], liveFixture,ms,liveAt);
check(liveHistory[0].live&&liveHistory[0].confirmedAt===liveAt,'fresh confirmed observation');
check(!engine.mergeHistory([], [detected],liveFixture,ms,now)[0].live,'historical observation excluded');
const liveCandidate=engine.mergeHistory([],firstScan,partial,ms,liveAt-ms);
const upgraded=engine.mergeHistory(liveCandidate,[detected],liveFixture,ms,liveAt).find(z=>z.key===liveHistory[0].key);
check(upgraded.live&&upgraded.confirmedAt===liveAt,'candidate becomes live confirmation');
const start=Math.ceil(liveAt/ms)*ms,finish=start+5*ms;
const next=(direction)=>Array.from({length:5},(_,i)=>({time:start+i*ms,o:100,h:110,l:90,c:100+direction*5,v:10}));
check(engine.evaluateHistory(liveHistory,next(-1),ms,finish-1)[0].outcome===null,'wait for five closed bars');
const aligned=engine.evaluateHistory(liveHistory,next(-1),ms,finish);
check(aligned[0].outcome.status==='aligned'&&aligned[0].outcome.move===5,'downward alignment');
check(engine.evaluateHistory(liveHistory,next(1),ms,finish)[0].outcome.status==='opposed','opposed movement');
check(engine.evaluateHistory(liveHistory,next(0),ms,finish)[0].outcome.status==='flat','unchanged movement');
check(engine.evaluateHistory(liveHistory,next(-1).slice(1),ms,finish)[0].outcome.status==='missing','missing data not counted as loss');
check(same(engine.evaluateHistory(aligned,next(1),ms,finish+ms),aligned),'evaluated results not rewritten');
check(engine.outcomeStats(aligned,ms).rate===100&&engine.outcomeStats(aligned,ms).evaluated===1,'outcome rate');
check(engine.outcomeStats(liveHistory,ms).rate===null&&engine.outcomeStats(liveHistory,ms).pending===1,'no invented rate');
check(engine.outcomeStats(aligned,ms*5).evaluated===0,'timeframe separated');
const insideBars=[{time:0,o:100,c:105,h:110,l:95,v:10},{time:ms,o:102,c:104,h:106,l:101,v:10}];
check(engine.scan(insideBars,ms,now).some(p=>p.id==='inside'&&p.fit?.metrics.coverage>0),'inside bar coverage');
const moreCovered=new Set();
for(let k=0;k<200;k++){
 const x=bars(60),found=engine.scan(x,ms,now);
 for(const p of found)if(p.fit)moreCovered.add(p.id);
 check(found.every(p=>p.fit===null||(Number.isInteger(p.fit.score)&&p.fit.score>=0&&p.fit.score<=100&&Object.values(p.fit.metrics).every(v=>Number.isInteger(v)&&v>=0&&v<=100))),'expanded similarity '+k);
}
console.log('New random fixture scored IDs: '+moreCovered.size);


const observations=(id,n,wins,interval=ms)=>Array.from({length:n},(_,i)=>({id,intervalMs:interval,confirmed:true,breakout:{direction:'up'},live:true,outcome:{status:i<wins?'aligned':'opposed'}}));
const sample=[...observations('dt',20,16),...observations('db',2,2),...observations('hs',100,80),...observations('ihs',25,0),...observations('dt',10,10,ms*5),{id:'dt',intervalMs:ms,live:false,confirmed:true,breakout:{direction:'up'},outcome:{status:'aligned'}}];
const rank=engine.modelStats(sample,ms),model=id=>rank.find(v=>v.id===id);
check(rank.length===141&&new Set(rank.map(v=>v.id)).size===141,'all models included');
check(model('dt').evaluated===20&&model('dt').detected===21,'only eligible observations counted');
check(model('db').rate===100&&!model('db').ranked,'small sample excluded from ranking');
check(rank[0].id==='hs'&&model('hs').lower>model('dt').lower,'larger sample wins equal rate');
check(model('ihs').ranked&&model('ihs').lower===0,'zero aligned lower bound');
check(model('doji').rate===null&&model('doji').lower===null,'no fabricated empty statistics');
check(engine.modelStats(sample,ms*5).find(v=>v.id==='dt').evaluated===10,'isolated timeframe');
check(engine.modelStats(sample,ms,101).every(v=>!v.ranked),'minimum sample configurable');
const gapBars=[{time:0,o:100,c:101,h:102,l:99},{time:ms,o:105,c:106,h:107,l:104}];
check(engine.scan(gapBars,ms,now).some(p=>p.id==='gapup'&&p.fit?.metrics.gap>0),'gap-up metric');
const reflected=gapBars.map(c=>({...c,o:210-c.o,c:210-c.c,h:210-c.l,l:210-c.h}));
check(engine.scan(reflected,ms,now).some(p=>p.id==='gapdn'&&p.fit?.metrics.gap>0),'gap-down metric');
const scoredIds=new Set();
for(let k=0;k<200;k++){
 const found=engine.scan(bars(60),ms,now);
 for(const p of found)if(p.fit)scoredIds.add(p.id);
 check(found.every(p=>p.fit===null||(Number.isInteger(p.fit.score)&&p.fit.score>=0&&p.fit.score<=100&&Object.values(p.fit.metrics).every(v=>Number.isInteger(v)&&v>=0&&v<=100))),'additional bounded metrics '+k);
}
console.log('Latest random fixture scored IDs: '+scoredIds.size);


const source=fs.readFileSync(path.join(__dirname,'..','sunmarket-patterns.js'),'utf8');
const fitSource=source.slice(source.indexOf('function patternFit'),source.indexOf('// Repeated swing levels'));
for(const id of Object.keys(engine.catalog))check(fitSource.includes("'"+id+"'"),'explicit metric family '+id);
let gapSeed=527;
const gapRandom=()=>((gapSeed=(Math.imul(gapSeed,1664525)+1013904223)>>>0)/4294967296);
const allSeen=new Set();
for(let k=0;k<1000;k++){
 let price=100;
 const candles=Array.from({length:60},(_,i)=>{const o=price+(gapRandom()-.5)*(k%2?8:1),c=o+(gapRandom()-.5)*8,h=Math.max(o,c)+gapRandom()*2,l=Math.min(o,c)-gapRandom()*2;price=c;return {time:i*ms,o,h,l,c};});
 const found=engine.scan(candles,ms,now);
 for(const p of found)if(p.fit)allSeen.add(p.id);
 check(found.every(p=>p.fit&&Number.isInteger(p.fit.score)&&p.fit.score>=0&&p.fit.score<=100&&Object.values(p.fit.metrics).every(v=>Number.isInteger(v)&&v>=0&&v<=100)),'every detected formation has bounded metrics '+k);
}
const island=[{time:0,o:100,c:101,h:102,l:99},{time:ms,o:110,c:111,h:112,l:109},{time:2*ms,o:101,c:100,h:102,l:99}];
check(engine.scan(island,ms,now).some(p=>p.id==='islandtop'&&p.fit?.metrics.gap>0),'island top metric');
const islandMirror=island.map(c=>({...c,o:220-c.o,c:220-c.c,h:220-c.l,l:220-c.h}));
check(engine.scan(islandMirror,ms,now).some(p=>p.id==='islandbottom'&&p.fit?.metrics.gap>0),'island bottom metric');
const kick=[{time:0,o:110,c:100,h:110,l:100},{time:ms,o:115,c:125,h:125,l:115}];
const kickMirror=kick.map(c=>({...c,o:240-c.o,c:240-c.c,h:240-c.l,l:240-c.h}));
for(const [series,id] of [[kick,'kickb'],[kickMirror,'kicks']]){
 const found=engine.scan(series,ms,now);
 check(found.some(p=>p.id===id&&p.fit?.metrics.gap>0),'kicking metric '+id);
 check(found.some(p=>p.id==='kicklen'&&p.fit),'kicking length metric '+id);
 for(const p of found)if(p.fit)allSeen.add(p.id);
}
console.log('Final score IDs exercised by gap fixtures and kicking cases: '+allSeen.size);
console.log('Not exercised by these fixtures: '+Object.keys(engine.catalog).filter(id=>!allSeen.has(id)).join(', '));


const feedBars=Array.from({length:8},(_,i)=>({time:i*ms}));
const feedPatterns=[{id:'dt',start:1,end:6,kind:'chart',confirmed:true},{id:'doji',start:6,end:6,kind:'candle'},{id:'dt',start:1,end:6,kind:'chart',confirmed:false},{id:'hammer',start:7,end:7,kind:'candle'},{id:'db',start:0,end:3,kind:'chart'},{id:'engb',start:4,end:5,kind:'candle'}];
const feed=engine.recentPatterns(feedPatterns,feedBars,ms,7*ms);
check(feed.length===3,'current feed includes every distinct recent detection');
check(feed[0].id==='dt'&&feed[0].confirmed,'confirmed pattern first on same candle');
check(!feed.some(p=>p.end===7||p.end===3),'open and older candles excluded');
check(engine.recentPatterns(feedPatterns,feedBars,ms,8*ms)[0].id==='hammer','new closed candle comes first');
check(engine.recentPatterns(feedPatterns,feedBars,ms,7*ms,1).length===2,'one candle selection');
check(engine.recentPatterns([],feedBars,ms,7*ms).length===0,'empty feed');
check(engine.recentPatterns(feedPatterns,feedBars,0,7*ms).length===0,'invalid interval');


const studyBars=Array.from({length:10},(_,i)=>({time:i*ms}));
const studyCandidate={id:'dt',start:1,end:4,points:[{i:1},{i:4}],kind:'chart',confirmed:false};
const studyConfirmed={...studyCandidate,end:8,confirmed:true,breakout:{direction:'down'}};
const studyKey=engine.formationKey(studyCandidate,studyBars);
check(studyKey===engine.formationKey(studyConfirmed,studyBars),'stable learning key at breakout');
const pinned=engine.selectLearningPattern([studyCandidate,studyConfirmed],studyBars,ms,10*ms,studyKey);
check(pinned.current===studyConfirmed&&pinned.selected===studyKey,'pinned pattern survives confirmation');
check(pinned.list.length===1&&pinned.recent.length===1,'candidate and breakout deduplicate');
check(engine.selectLearningPattern([studyCandidate],studyBars,ms,10*ms).current===null,'auto does not show stale pattern');
check(engine.selectLearningPattern([studyCandidate],studyBars,ms,10*ms,studyKey).current===studyCandidate,'explicit older pin stays visible');
check(engine.selectLearningPattern([],studyBars,ms,10*ms,studyKey).selected==='','missing pin returns to auto');
const newStudy={id:'hammer',start:9,end:9,points:[{i:9}],kind:'candle'};
check(engine.selectLearningPattern([studyConfirmed,newStudy],studyBars,ms,10*ms).current===newStudy,'auto selects latest closed formation');
check(engine.selectLearningPattern([studyConfirmed,newStudy],studyBars,ms,10*ms,studyKey).current===studyConfirmed,'pin not interrupted by new formation');
check(engine.selectLearningPattern([studyConfirmed,newStudy],studyBars,ms,9*ms).current===studyConfirmed,'open candle excluded');

console.log('PASS: '+checks+' scanner integrity checks');
