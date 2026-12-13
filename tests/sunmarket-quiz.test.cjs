const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const api=require('../sunmarket-quiz.js'),read=n=>fs.readFileSync(path.join(__dirname,'..',n),'utf8');
const html=read('index.html'),window={};vm.runInNewContext(read('sunmarket-patterns.js'),{window});
const start=html.indexOf(' const lessonLines='),end=html.indexOf(' let lessonId=',start);
const {lessonLines,lessonCandles}=new Function(html.slice(start,end)+'return {lessonLines,lessonCandles};')();
const catalog=window.SunMarketPatterns.catalog,bank=api.bank(lessonLines,lessonCandles,catalog),byId=new Map(bank.map(b=>[b.id,b]));
let checks=0,seed=42;const check=(v,m)=>{assert.ok(v,m);checks++},rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
check(bank.length===141,'complete question bank');
const seen=new Set();
for(let k=0;k<90;k++){const n=[10,20,30][k%3];let state=api.create(lessonLines,lessonCandles,catalog,n,rand);
check(state.questions.length===n,'requested length');check(new Set(state.questions.map(q=>q.id)).size===n,'no repeated questions');
for(const q of state.questions){seen.add(q.id);check(q.options.length===4&&new Set(q.options).size===4&&q.options.includes(q.id),'four unique choices');check(new Set(q.options.map(id=>byId.get(id).signature)).size===4,'no identical shape alternatives');check(q.options.every(id=>byId.get(id).kind===byId.get(q.id).kind),'same category choices');}
check(api.next(state)===state,'cannot skip question');check(api.answer(state,'invalid')===state,'invalid answer ignored');
for(let i=0;i<n;i++){const q=state.questions[i],chosen=i%2?q.id:q.options.find(id=>id!==q.id);state=api.answer(state,chosen);check(api.answer(state,q.id)===state,'cannot score twice');state=api.next(state);}
const r=api.result(state);check(state.finished&&r.correct===n/2&&r.percent===50&&r.mistakes.length===n/2,'final score and mistakes');check(api.next(state)===state,'finished state stable');}
check(seen.size===141,'all patterns sampled');

const levelCounts=api.levelCounts(catalog);
check(Object.values(levelCounts).reduce((s,v)=>s+v,0)===141,'all topics assigned');
for(const level of api.levels){
 const n=levelCounts[level],session=api.create(lessonLines,lessonCandles,catalog,n,rand,level);
 check(session.questions.length===n,'full level available '+level);
 check(session.questions.every(q=>api.levelOf(q.id)===level),'only selected difficulty '+level);
 for(const question of session.questions)check(new Set(question.options.map(id=>byId.get(id).signature)).size===4,'distinct level distractors '+question.id);
}

console.log('PASS: '+checks+' quiz checks');