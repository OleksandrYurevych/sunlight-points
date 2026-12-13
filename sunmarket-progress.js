/* Account-bound lesson progress. Guest progress stays on this browser. */
(function(root){'use strict';
const course=root.SunMarketCourse,client=root.sunMarketDemoClient;if(!course||!client)return;
const key='sunmarket-course-foundations-v1',valid=new Set(course.lessons('en','all').map(l=>l.id));let guest=new Set(),saved=new Set(),account=null,ready=false,failed=false,epoch=0,request=0,pending=false;
try{const a=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(a))guest=new Set(a.filter(x=>valid.has(x)));}catch{}
const notify=()=>document.dispatchEvent(new Event('sun-crypto-course-progress'));
const state=()=>({account,ready,failed,pending,completed:[...(account?saved:guest)],finished:ready&&!!account&&saved.size===valid.size});
function merge(a){if(!Array.isArray(a))throw Error('Invalid progress response');for(const x of a)if(valid.has(x))saved.add(x);}
async function refresh(){
 const req=++request;
 try{const r=await client.auth.getSession();if(req!==request)return;if(r.error)throw r.error;const uid=r.data.session?.user?.id||null;
 if(uid!==account){epoch++;account=uid;saved=new Set();ready=false;pending=false;failed=false;notify();}
 if(!uid){ready=true;failed=false;notify();return;}
 const e=epoch,res=await client.rpc('sun_crypto_progress_v1');if(e!==epoch||req!==request)return;if(res.error)throw res.error;merge(res.data);ready=true;failed=false;notify();
 }catch{if(req===request){failed=true;notify();}}
}
async function record(id,choice){
 if(!ready||pending||!valid.has(id)||!Number.isInteger(choice)||choice<0||choice>2)return null;
 if(!account){const correct=course.checkAnswer(id,choice,'en')?.correct===true;if(correct){guest.add(id);try{localStorage.setItem(key,JSON.stringify([...guest]));}catch{}}notify();return correct;}
 const e=epoch;pending=true;failed=false;notify();
 try{const r=await client.rpc('sun_crypto_complete_lesson_v1',{p_lesson:id,p_choice:choice});if(e!==epoch)return null;if(r.error)throw r.error;merge(r.data?.completed);return r.data.correct===true;}
 catch{if(e===epoch)failed=true;return null;}
 finally{if(e===epoch){pending=false;notify();}}
}
root.SunCryptoProgress=Object.freeze({state,record,refresh});client.auth.onAuthStateChange((_event,session)=>{const uid=session?.user?.id||null;if(uid!==account){epoch++;request++;account=uid;saved=new Set();ready=false;pending=false;failed=false;notify();}setTimeout(refresh,0);});refresh();
})(window);
