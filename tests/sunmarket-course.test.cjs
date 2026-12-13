const assert=require('node:assert/strict');
const api=require('../sunmarket-course.js');
let checks=0;const check=(v,m)=>{assert.ok(v,m);checks++};
const base=api.lessons('en');
check(base.length===12&&new Set(base.map(l=>l.id)).size===12,'twelve unique lessons');
check(api.languages.join(',')==='ru,uk,en','supported locales');
for(const lang of api.languages){
 const lessons=api.lessons(lang);
 check(lessons.map(l=>l.id).join(',')===base.map(l=>l.id).join(','),'matching lesson order '+lang);
 for(const l of lessons){
 check(['title','theory','example','question','explanation'].every(k=>typeof l[k]==='string'&&l[k].length>0),'complete content '+lang+' '+l.id);
 check(l.options.length===3&&new Set(l.options).size===3,'unique choices '+lang+' '+l.id);
 check(l.correct===base.find(b=>b.id===l.id).correct,'same answer across languages '+lang+' '+l.id);
 for(let i=0;i<3;i++)check(api.checkAnswer(l.id,i,lang).correct===(i===l.correct),'correct scoring '+lang+' '+l.id+' '+i);
 check(api.checkAnswer(l.id,99,lang)===null,'invalid choice '+lang+' '+l.id);
 }
}
check(JSON.stringify(api.lessons('fr'))===JSON.stringify(base),'English fallback');
check(api.checkAnswer('unknown',0,'en')===null,'unknown lesson');

const risk=api.lessons('en','risk'),all=api.lessons('en','all');
check(risk.length===10&&all.length===64&&new Set(all.map(l=>l.id)).size===64,'module counts');
for(const lang of api.languages){const lessons=api.lessons(lang,'risk');check(lessons.map(l=>l.id).join(',')===risk.map(l=>l.id).join(','),'risk localization');
 for(const l of lessons){check(['title','theory','example','question','explanation'].every(k=>typeof l[k]==='string'&&l[k].length>0),'risk content');check(l.options.length===3&&new Set(l.options).size===3,'risk options');check(l.correct===risk.find(b=>b.id===l.id).correct,'translation answer');for(let i=0;i<3;i++)check(api.checkAnswer(l.id,i,lang).correct===(i===l.correct),'risk scoring');}}
const sample={capital:10000,riskPercent:.5,entry:100,stop:95,target:110};
const calc=api.riskCalc(sample);check(calc.quantity===10&&calc.plannedLoss===50&&calc.potentialReward===100&&calc.ratio===2,'sample calculation');
const costs=api.riskCalc({...sample,entryCost:1,exitCost:1});check(costs.quantity===7&&costs.plannedLoss===49&&costs.potentialReward===56&&costs.capitalUsed===707,'cost inclusion');
check(api.riskCalc({...sample,riskPercent:100,stop:99}).quantity===100,'cash cap');
check(api.riskCalc({...sample,stop:100})===null,'invalid stop');
check(api.riskCalc({...sample,target:90})===null,'invalid target');
check(api.riskCalc({...sample,entryCost:-1})===null,'negative cost');
check(api.riskCalc({...sample,riskPercent:0})===null,'zero budget');
check(api.recovery(20)===25&&api.recovery(50)===100&&api.recovery(100)===null,'recovery formula');
for(let i=1;i<=300;i++){const capital=1000+i*53,entry=30+i*.4,stop=entry*.92,target=entry*1.2,riskPercent=.1+i/100,entryCost=.2,exitCost=.3;const v=api.riskCalc({capital,entry,stop,target,riskPercent,entryCost,exitCost});check(v.quantity>=0&&Number.isInteger(v.quantity)&&v.plannedLoss<=v.budget+1e-8&&v.capitalUsed<=capital+1e-8,'bounded position '+i);}


const capitalLessons=api.lessons('en','capital');
check(capitalLessons.length===8&&api.modules.includes('capital'),'capital module');
for(const lang of api.languages){const ls=api.lessons(lang,'capital');check(ls.map(l=>l.id).join(',')===capitalLessons.map(l=>l.id).join(','),'capital localization');
 for(const l of ls){check(['title','theory','example','question','explanation'].every(k=>typeof l[k]==='string'&&l[k].length>0),'capital content');check(l.options.length===3&&new Set(l.options).size===3,'capital choices');check(l.correct===capitalLessons.find(b=>b.id===l.id).correct,'capital translation answer');for(let i=0;i<3;i++)check(api.checkAnswer(l.id,i,lang).correct===(i===l.correct),'capital scoring');}}
check(Math.abs(api.compound({capital:1000,rate:10,periods:2}).value-1210)<1e-8,'compound example');
check(api.compound({capital:1000,rate:-100,periods:1}).value===0,'total loss');
check(api.compound({capital:1000,rate:-101,periods:1})===null,'invalid return');
check(api.compound({capital:1000,rate:10,periods:1.5})===null,'invalid periods');
check(Math.abs(api.realReturn(8,5)-2.857142857142857)<1e-8,'real return');
check(api.realReturn(8,-100)===null,'invalid inflation');
check(api.portfolioReturn([{weight:60,rate:10},{weight:40,rate:-5}])===4,'weighted return');
check(api.portfolioReturn([{weight:60,rate:10},{weight:30,rate:-5}])===null,'invalid weights');
for(let i=0;i<=100;i++){const w=i,r=api.portfolioReturn([{weight:w,rate:10},{weight:100-w,rate:-5}]);check(Math.abs(r-(.15*w-5))<1e-8,'weighted interpolation '+i);}


const psych=api.lessons('en','psychology');
check(psych.length===10&&api.modules.includes('psychology'),'psychology module');
for(const lang of api.languages){const ls=api.lessons(lang,'psychology');check(ls.map(l=>l.id).join(',')===psych.map(l=>l.id).join(','),'psychology localization');
 for(const l of ls){check(['title','theory','example','question','explanation'].every(k=>typeof l[k]==='string'&&l[k].length>0),'psychology content');check(l.options.length===3&&new Set(l.options).size===3,'psychology choices');check(l.correct===psych.find(b=>b.id===l.id).correct,'psychology translation answer');for(let i=0;i<3;i++)check(api.checkAnswer(l.id,i,lang).correct===(i===l.correct),'psychology scoring');}}


const fund=api.lessons('en','fundamental');
check(fund.length===12&&api.modules.includes('fundamental'),'fundamental module');
for(const lang of api.languages){const ls=api.lessons(lang,'fundamental');check(ls.map(l=>l.id).join(',')===fund.map(l=>l.id).join(','),'fundamental localization');
 for(const l of ls){check(['title','theory','example','question','explanation'].every(k=>typeof l[k]==='string'&&l[k].length>0),'fundamental content');check(l.options.length===3&&new Set(l.options).size===3,'fundamental choices');check(l.correct===fund.find(b=>b.id===l.id).correct,'fundamental translation answer');for(let i=0;i<3;i++)check(api.checkAnswer(l.id,i,lang).correct===(i===l.correct),'fundamental scoring');}}
const equity=api.equityMetrics({price:20,shares:100,earnings:200,revenue:1000});
check(equity.cap===2000&&equity.pe===10&&equity.margin===20,'equity example');
check(api.equityMetrics({price:20,shares:100,earnings:-50,revenue:1000}).pe===null,'negative earnings');
check(api.equityMetrics({price:20,shares:100,earnings:0,revenue:0}).margin===null,'zero revenue');
check(api.equityMetrics({price:-1,shares:100,earnings:200,revenue:1000})===null,'invalid share price');
const token=api.tokenMetrics({price:2,circulating:100,maximum:500});
check(token.cap===200&&token.fdv===1000&&token.circulatingPercent===20,'token example');
check(api.tokenMetrics({price:2,circulating:600,maximum:500})===null,'invalid supply');
check(Math.abs(api.presentValue({payment:121,rate:10,periods:2})-100)<1e-8,'discount example');
check(api.presentValue({payment:100,rate:-100,periods:1})===null,'invalid discount rate');
for(let i=1;i<=100;i++){const p=api.tokenMetrics({price:i,circulating:100,maximum:500});check(p.fdv>=p.cap&&p.circulatingPercent===20,'supply relationship');const x=api.presentValue({payment:100,rate:i,periods:2});check(x>0&&x<100,'positive discount');}


const cryptoLessons=api.lessons('en','crypto');
check(cryptoLessons.length===12&&api.modules.includes('crypto'),'crypto module');
for(const lang of api.languages){const ls=api.lessons(lang,'crypto');check(ls.map(l=>l.id).join(',')===cryptoLessons.map(l=>l.id).join(','),'crypto localization');
 for(const l of ls){check(['title','theory','example','question','explanation'].every(k=>typeof l[k]==='string'&&l[k].length>0),'crypto content');check(l.options.length===3&&new Set(l.options).size===3,'crypto choices');check(l.correct===cryptoLessons.find(b=>b.id===l.id).correct,'crypto translation answer');for(let i=0;i<3;i++)check(api.checkAnswer(l.id,i,lang).correct===(i===l.correct),'crypto scoring');}}

console.log('PASS: '+checks+' course checks');