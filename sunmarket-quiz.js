/* Educational quiz: no account, balance or trading side effects. */
(function(root){'use strict';
function shuffle(values,random){const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.min(i,Math.max(0,Math.floor(random()*(i+1))));[a[i],a[j]]=[a[j],a[i]];}return a;}
function bank(lines,candles,catalog){
 return Object.keys(catalog).filter(id=>Array.isArray(lines[id])||Array.isArray(candles[id])).map(id=>{
 const kind=lines[id]?'line':'candle',values=lines[id]||candles[id],flat=values.flat(),min=Math.min(...flat),range=Math.max(...flat)-min||1;
 const signature=kind+':'+JSON.stringify(values.map(v=>Array.isArray(v)?v.map(x=>Math.round((x-min)/range*20)):Math.round((v-min)/range*20)));
 return {id,kind,length:values.length,signature};});
}
const levels=Object.freeze(['beginner','intermediate','advanced','expert']);
const groups={beginner:new Set(["hs","ihs","dt","db","tt","tb","asc","desc","sym","rect","upch","dnch","doji","dragon","grave","longdoji","spin","hammer","hang","invhammer","shoot","marub","marus","engb","engs","harb","hars","harcross","inside","outside","gapup","gapdn","longline","shortline"]),intermediate:new Set(["rw","fw","broad","bf","sf","bp","sp","cup","icup","roundb","roundt","pierce","dark","toptw","bottomtw","morning","evening","soldiers","crows","insideup","insidedn","outsideup","outsidedn","rising3","falling3","matchlow","beltb","belts","closemarub","highwave","rickshaw","takuri","dojistar","morningdoji","eveningdoji","abandonb","abandons","kickb","kicks","kicklen","counterb","counters","onneck","inneck","thrust","pigeon","sepb","seps","vbottom","vtop","keyup","keydn"]),expert:new Set(["gartley","bat","butterfly","crab","deepcrab","abcd","cypher","shark","fivezero","threedrives","altbat","impulseup","impulsedn","zigzagup","zigzagdn","spring","upthrust"])};
function levelOf(id){return groups.beginner.has(id)?'beginner':groups.intermediate.has(id)?'intermediate':groups.expert.has(id)?'expert':'advanced';}
function levelCounts(catalog){return Object.fromEntries(levels.map(level=>[level,Object.keys(catalog).filter(id=>levelOf(id)===level).length]));}
function create(lines,candles,catalog,count=10,random=Math.random,level='all'){
 const entries=bank(lines,candles,catalog),eligible=entries.filter(a=>level==='all'||levelOf(a.id)===level),n=Math.max(0,Math.min(eligible.length,Math.floor(count)||10));
 const questions=[];
 for(const a of shuffle(eligible,random)){
 if(questions.length>=n)break;
 const pool=entries.filter(b=>b.id!==a.id&&b.kind===a.kind&&b.signature!==a.signature);
 const near=shuffle(pool.filter(b=>b.length===a.length),random),far=shuffle(pool.filter(b=>b.length!==a.length),random),d=[],used=new Set([a.signature]);
 const preferred=[...near,...far].sort((a,b)=>Number(levelOf(b.id)===level)-Number(levelOf(a.id)===level));
 for(const b of preferred){if(used.has(b.signature))continue;used.add(b.signature);d.push(b.id);if(d.length===3)break;}
 if(d.length===3)questions.push({id:a.id,options:shuffle([a.id,...d],random)});
 }
 return {questions,index:0,answers:[],finished:questions.length===0,level};
}
function answer(state,id){
 const q=state.questions[state.index];if(state.finished||!q||state.answers.length!==state.index||!q.options.includes(id))return state;
 return {...state,answers:[...state.answers,{id:q.id,chosen:id,correct:q.id===id}]};
}
function next(state){if(state.finished||state.answers.length!==state.index+1)return state;
 const index=state.index+1;return {...state,index,finished:index>=state.questions.length};}
function result(state){const correct=state.answers.filter(a=>a.correct).length,total=state.questions.length;return {correct,total,answered:state.answers.length,percent:total?Math.round(correct*100/total):0,mistakes:state.answers.filter(a=>!a.correct)};}
const api=Object.freeze({bank,create,answer,next,result,levels,levelOf,levelCounts});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SunMarketQuiz=api;
})(typeof window!=='undefined'?window:globalThis);
