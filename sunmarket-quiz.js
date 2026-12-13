/* Educational quiz: no account, balance or trading side effects. */
(function(root){'use strict';
function shuffle(values,random){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(random()*(i+1))));[a[i],a[j]]=[a[j],a[i]];}return a;}
function bank(lines,candles,catalog){
 return Object.keys(catalog).filter(id=>Array.isArray(lines[id])||Array.isArray(candles[id])).map(id=>{
 const kind=lines[id]?'line':'candle',values=lines[id]||candles[id],flat=values.flat(),min=Math.min(...flat),range=Math.max(...flat)-min||1;
 const signature=kind+':'+JSON.stringify(values.map(v=>Array.isArray(v)?v.map(x=>Math.round((x-min)/range*20)):Math.round((v-min)/range*20)));
 return {id,kind,length:values.length,signature};});
}
function create(lines,candles,catalog,count=10,random=Math.random){
 const entries=bank(lines,candles,catalog),n=Math.max(0,Math.min(entries.length,Math.floor(count)||10));
 const questions=[];
 for(const a of shuffle(entries,random)){
 if(questions.length>=n)break;
 const pool=entries.filter(b=>b.id!==a.id&&b.kind===a.kind&&b.signature!==a.signature);
 const near=shuffle(pool.filter(b=>b.length===a.length),random),far=shuffle(pool.filter(b=>b.length!==a.length),random),d=[],used=new Set([a.signature]);
 for(const b of [...near,...far]){if(used.has(b.signature))continue;used.add(b.signature);d.push(b.id);if(d.length===3)break;}
 if(d.length===3)questions.push({id:a.id,options:shuffle([a.id,...d],random)});
 }
 return {questions,index:0,answers:[],finished:questions.length===0};
}
function answer(state,id){
 const q=state.questions[state.index];if(state.finished||!q||state.answers.length!==state.index||!q.options.includes(id))return state;
 return {...state,answers:[...state.answers,{id:q.id,chosen:id,correct:q.id===id}]};
}
function next(state){if(state.finished||state.answers.length!==state.index+1)return state;
 const index=state.index+1;return {...state,index,finished:index>=state.questions.length};}
function result(state){const correct=state.answers.filter(a=>a.correct).length,total=state.questions.length;return {correct,total,answered:state.answers.length,percent:total?Math.round(correct*100/total):0,mistakes:state.answers.filter(a=>!a.correct)};}
const api=Object.freeze({bank,create,answer,next,result});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SunMarketQuiz=api;
})(typeof window!=='undefined'?window:globalThis);
