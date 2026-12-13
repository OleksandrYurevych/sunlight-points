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
console.log('PASS: '+checks+' foundations course checks');