/* Light of the Sun — honeybee. */
(()=>{
'use strict';
const bee=document.querySelector('#sl-home-bee,#sl-center-bee');if(!bee||bee.querySelector('.sl-bee-reward-tap'))return;
const layer=bee.parentElement;
const style=document.createElement('style');style.textContent=`
:is(#sl-home-bee,#sl-center-bee) .sl-bee-reward-tap{
 all:unset;box-sizing:border-box;display:none;position:absolute;z-index:2;left:0;
 bottom:calc(var(--bee-size,48px)*.07);width:calc(var(--bee-size,48px)*.85);
 height:calc(var(--bee-size,48px)*.72);transform:translateX(-50%);
 border-radius:48%;pointer-events:auto;cursor:pointer;touch-action:manipulation;
 -webkit-tap-highlight-color:transparent;
}
:is(#sl-home-bee,#sl-center-bee)[data-phase=flight] .sl-bee-reward-tap,
:is(#sl-home-bee,#sl-center-bee)[data-phase=landed] .sl-bee-reward-tap{display:block}
:is(#sl-home-bee,#sl-center-bee) .sl-bee-reward-tap:focus-visible{outline:2px solid #ffe6a0;outline-offset:2px;}
:is(#sl-home-bee,#sl-center-bee)[data-bee-aura] .sl-bee-art{filter:drop-shadow(0 3px 3px #24171399) drop-shadow(0 0 3px #ffe39e) drop-shadow(0 0 6px #ffbf48a0)!important}
`;document.head.append(style);
layer.removeAttribute('aria-hidden');bee.removeAttribute('aria-hidden');
const click=document.createElement('button');click.type='button';click.className='sl-bee-reward-tap';bee.append(click);
const words={"en":"Tap the bee","ru":"Коснитесь пчёлки","uk":"Торкніться бджілки","pl":"Dotknij pszczółki","ro":"Atinge albina","de":"Biene antippen","fr":"Touchez l’abeille","es":"Toca la abeja","it":"Tocca l’ape","pt":"Toque na abelha","ar":"المس النحلة","hy":"Հպվեք մեղվին","ka":"შეეხეთ ფუტკარს","tr":"Arıya dokun","el":"Αγγίξτε τη μέλισσα","nl":"Tik op de bij","cs":"Klepněte na včelu","sk":"Ťuknite na včelu","hu":"Érintse meg a méhet","sv":"Tryck på biet","bg":"Докоснете пчелата","az":"Arıya toxunun","zh":"点击小蜜蜂","ja":"ミツバチをタップ","ko":"벌을 탭하세요","he":"געו בדבורה","hi":"मधुमक्खी पर टैप करें","id":"Ketuk lebah","vi":"Chạm vào ong","sw":"Gusa nyuki","fa":"زنبور را لمس کنید","ur":"شہد کی مکھی کو چھوئیں","bn":"মৌমাছিতে ট্যাপ করুন","th":"แตะผึ้ง","ms":"Ketik lebah","fil":"I-tap ang bubuyog","nb":"Trykk på bien","da":"Tryk på bien","fi":"Napauta mehiläistä","sr":"Додирните пчелу"};
let client=null,owner=null,epoch=0,queue=[],busy=false,quota=0,failed=false,loading=false,day='',auraTimer=0,animation=null;
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const utcDay=()=>new Date().toISOString().slice(0,10);
function label(){const key=(document.documentElement.lang||'en').toLowerCase().split('-')[0];click.setAttribute('aria-label',words[key]||words.en);}
function flash(){const art=bee.querySelector('.sl-bee-art');if(!art)return;clearTimeout(auraTimer);bee.removeAttribute('data-bee-aura');try{animation?.cancel();if(art.animate){const base=getComputedStyle(art).filter;const clean=base==='none'?'drop-shadow(0 0 0 transparent)':base;animation=art.animate([{filter:clean+' drop-shadow(0 0 2px #ffd07700)'},{filter:clean+' drop-shadow(0 0 3px #ffe5a1) drop-shadow(0 0 6px #ffc75f88)',offset:.21},{filter:clean+' drop-shadow(0 0 2px #ffd07700)'}],{duration:190,easing:'ease-out'});return}}catch{}bee.setAttribute('data-bee-aura','');auraTimer=setTimeout(()=>bee.removeAttribute('data-bee-aura'),150)}
function update(d){if(!d?.ok)return;day=utcDay();quota=Math.max(0,Number(d.daily_taps)||0);}
async function refresh(){if(!owner||!client||busy||queue.length||loading||document.hidden)return;const e=epoch;loading=true;try{const r=await client.rpc('bee_reward_status');if(e===epoch&&!busy&&!queue.length&&!r.error)update(r.data);}catch{}finally{if(e===epoch)loading=false}}
function session(s){const u=s?.user?.is_anonymous?null:s?.user?.id||null;if(u!==owner){owner=u;epoch++;queue=[];busy=loading=failed=false;quota=0;day=utcDay();}if(u)refresh();}
async function boot(){for(let i=0;i<60;i++){if(window.slCourseAccountClient?.auth){client=window.slCourseAccountClient;break}await wait(250)}
 if(!client)return;client.auth.onAuthStateChange((_event,s)=>setTimeout(()=>session(s),0));try{const r=await client.auth.getSession();session(r.data?.session)}catch{}
}
async function pump(){
 if(busy||!owner||!client||!queue.length)return;
 const e=epoch;busy=true;failed=false;
 try{
  while(e===epoch&&queue.length){
   const request=queue[0];let r;
   try{r=await client.rpc('bee_reward_tap',{p_request:request.id})}catch{r={error:true}}
   if(e!==epoch)return;
   if(r?.error||!r?.data?.ok){if(request.retries++<1){await wait(550);continue;}failed=true;break;}
   const d=r.data;update(d);
   if(d.accepted){queue.shift();if(Number(d.awarded)===1){window.dispatchEvent(new Event('mv-wallet-refresh'));window.dispatchEvent(new Event('sl-bee-elcoin-reward'));}
    if(quota>=100){queue=[];break;}if(queue.length)await wait(300);continue;}
   if(d.code==='rate_limit'&&request.throttle++<12){await wait(Math.max(300,Math.min(1500,Number(d.retry_ms)||300)));continue;}
   if(d.code==='daily_limit'){quota=100;queue=[];break;}
   failed=true;break;
  }
 }finally{if(e===epoch)busy=false;}
}
click.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')try{click.setPointerCapture(e.pointerId)}catch{}});
click.addEventListener('click',e=>{
 e.preventDefault();e.stopPropagation();if(!e.isTrusted)return;
 flash();
 if(!owner||!client||document.hidden)return;
 if(day!==utcDay()){quota=0;day=utcDay();}
 if(quota>=100)return;
 if(failed&&queue.length){queue[0].retries=0;queue[0].throttle=0;pump();return}
 if(queue.length>=100||!window.crypto?.randomUUID)return;
 queue.push({id:crypto.randomUUID(),retries:0,throttle:0});pump();
});
new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});window.addEventListener('focus',refresh);
window.addEventListener('sunflow-auth-change',()=>{if(client)client.auth.getSession().then(r=>session(r.data?.session)).catch(()=>{})});
label();boot();
})();
