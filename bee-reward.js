/* Light of the Sun — account-bound honeybee ELcoin challenge. */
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
:is(#sl-home-bee,#sl-center-bee) .sl-bee-reward-tap:focus-visible{outline:2px solid #ffe6a0;outline-offset:2px;box-shadow:0 0 10px #ffd475}
:is(#sl-home-bee,#sl-center-bee) .sl-bee-reward-count{
 position:absolute;top:2px;left:0;transform:translateX(-50%);color:#ffdc86;
 background:#11151dda;border:1px solid #e4bc6c;border-radius:10px;
 font:700 10px/1.15 system-ui,sans-serif;padding:3px 6px;white-space:nowrap;
 box-shadow:0 0 6px #e4bc6c66;pointer-events:none;user-select:none;z-index:3;
}
:is(#sl-home-bee,#sl-center-bee) .sl-bee-reward-count[data-win=true]{color:#fff1af;background:#503516ed;box-shadow:0 0 14px #ffd467;border-color:#ffdf92}
.sl-bee-reward-notice{position:fixed;z-index:1200;inset:auto 12px calc(max(46px,env(safe-area-inset-bottom)) + 5px) auto;
 max-width:min(310px,calc(100% - 24px));padding:9px 12px;border:1px solid #e5bc63;
 border-radius:12px;background:#151926ed;color:#ffe6a7;font:650 13px/1.4 system-ui,sans-serif;
 box-shadow:0 4px 16px #0009;pointer-events:none;overflow-wrap:anywhere}
.sl-bee-reward-notice[hidden]{display:none!important}
`;document.head.append(style);
layer.removeAttribute('aria-hidden');bee.removeAttribute('aria-hidden');
const click=document.createElement('button');click.type='button';click.className='sl-bee-reward-tap';
const count=document.createElement('span');count.className='sl-bee-reward-count';count.setAttribute('aria-hidden','true');
const notice=document.createElement('div');notice.className='sl-bee-reward-notice';notice.setAttribute('role','status');notice.setAttribute('aria-live','polite');notice.hidden=true;
bee.append(click,count);document.body.append(notice);
const words={
 en:['Tap the bee','Sign in','Try again','Daily limit','Saving'],ru:['Коснитесь пчёлки','Войдите в аккаунт','Повторите касание','Дневной лимит','Сохраняю'],uk:['Торкніться бджілки','Увійдіть в акаунт','Спробуйте ще раз','Денний ліміт','Зберігаю'],pl:['Dotknij pszczółki','Zaloguj się','Spróbuj ponownie','Limit dzienny','Zapisywanie'],ro:['Atinge albina','Autentifică-te','Încearcă din nou','Limită zilnică','Se salvează'],de:['Biene antippen','Anmelden','Erneut versuchen','Tageslimit','Speichern'],fr:['Touchez l’abeille','Connectez-vous','Réessayez','Limite quotidienne','Enregistrement'],es:['Toca la abeja','Inicia sesión','Inténtalo de nuevo','Límite diario','Guardando'],it:['Tocca l’ape','Accedi','Riprova','Limite giornaliero','Salvataggio'],pt:['Toque na abelha','Inicie sessão','Tente novamente','Limite diário','A guardar'],ar:['المس النحلة','سجّل الدخول','حاول مجددًا','الحد اليومي','جارٍ الحفظ'],hy:['Հպվեք մեղվին','Մուտք գործեք','Փորձեք կրկին','Օրական սահմանաչափ','Պահպանում'],ka:['შეეხეთ ფუტკარს','შედით ანგარიშზე','სცადეთ ხელახლა','დღიური ლიმიტი','ინახება'],tr:['Arıya dokun','Giriş yap','Tekrar dene','Günlük sınır','Kaydediliyor'],el:['Αγγίξτε τη μέλισσα','Συνδεθείτε','Δοκιμάστε ξανά','Ημερήσιο όριο','Αποθήκευση'],nl:['Tik op de bij','Log in','Probeer opnieuw','Daglimiet','Opslaan'],cs:['Klepněte na včelu','Přihlaste se','Zkuste znovu','Denní limit','Ukládání'],sk:['Ťuknite na včelu','Prihláste sa','Skúste znova','Denný limit','Ukladanie'],hu:['Érintse meg a méhet','Jelentkezzen be','Próbálja újra','Napi korlát','Mentés'],sv:['Tryck på biet','Logga in','Försök igen','Dagsgräns','Sparar'],bg:['Докоснете пчелата','Влезте','Опитайте пак','Дневен лимит','Запазване'],az:['Arıya toxunun','Daxil olun','Yenidən cəhd edin','Gündəlik limit','Saxlanılır'],zh:['点击小蜜蜂','请登录','请重试','每日上限','正在保存'],ja:['ミツバチをタップ','ログイン','再試行','1日の上限','保存中'],ko:['벌을 탭하세요','로그인','다시 시도','일일 한도','저장 중'],he:['געו בדבורה','היכנסו לחשבון','נסו שוב','מגבלה יומית','שומר'],hi:['मधुमक्खी पर टैप करें','लॉग इन करें','फिर कोशिश करें','दैनिक सीमा','सहेज रहे हैं'],id:['Ketuk lebah','Masuk','Coba lagi','Batas harian','Menyimpan'],vi:['Chạm vào ong','Đăng nhập','Thử lại','Giới hạn ngày','Đang lưu'],sw:['Gusa nyuki','Ingia','Jaribu tena','Kikomo cha siku','Inahifadhi'],fa:['زنبور را لمس کنید','وارد شوید','دوباره تلاش کنید','محدودیت روزانه','در حال ذخیره'],ur:['شہد کی مکھی کو چھوئیں','لاگ ان کریں','دوبارہ کوشش کریں','روزانہ حد','محفوظ ہو رہا ہے'],bn:['মৌমাছিতে ট্যাপ করুন','লগ ইন করুন','আবার চেষ্টা করুন','দৈনিক সীমা','সংরক্ষণ হচ্ছে'],th:['แตะผึ้ง','เข้าสู่ระบบ','ลองอีกครั้ง','ขีดจำกัดรายวัน','กำลังบันทึก'],ms:['Ketik lebah','Log masuk','Cuba lagi','Had harian','Menyimpan'],fil:['I-tap ang bubuyog','Mag-sign in','Subukang muli','Arawang limitasyon','Sine-save'],nb:['Trykk på bien','Logg inn','Prøv igjen','Daglig grense','Lagrer'],da:['Tryk på bien','Log ind','Prøv igen','Daglig grænse','Gemmer'],fi:['Napauta mehiläistä','Kirjaudu','Yritä uudelleen','Päiväraja','Tallennetaan'],sr:['Додирните пчелу','Пријавите се','Покушајте поново','Дневно ограничење','Чување']
};
let client=null,owner=null,epoch=0,queue=[],busy=false,quota=0,progress=0,known=false,noticeTimer=0,winTimer=0,failed=false,loading=false;
const w=()=>words[(document.documentElement.lang||'en').toLowerCase().split('-')[0]]||words.en;
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
function render(){
 const t=w(),label=owner&&known?progress+'/100':'100 → 1 ELcoin';
 if(count.dataset.win!=='true')count.textContent=label+(queue.length?' · …':'');
 const title=t[0]+' · 100 → 1 ELcoin'+(owner&&known?' · '+progress+'/100':'')+' · '+t[3]+': 1000 / 10 ELcoin';
 click.setAttribute('aria-label',title);click.title=title;
}
function speak(message,ms=2200){clearTimeout(noticeTimer);notice.textContent=message;notice.hidden=false;noticeTimer=setTimeout(()=>{notice.hidden=true},ms)}
function reward(){clearTimeout(winTimer);count.dataset.win='true';count.textContent='+1 ELcoin';speak('☀ +1 ELcoin',4000);winTimer=setTimeout(()=>{delete count.dataset.win;render()},3000);}
function update(d){if(!d?.ok)return;progress=Math.max(0,Math.min(99,Number(d.progress)||0));quota=Math.max(0,Number(d.daily_taps)||0);known=true;render();}
async function refresh(){if(!owner||!client||busy||queue.length||loading||document.hidden)return;const e=epoch;loading=true;try{const r=await client.rpc('bee_reward_status');if(e===epoch&&!busy&&!queue.length&&!r.error)update(r.data);}catch{}finally{if(e===epoch)loading=false}}
function session(s){const u=s?.user?.is_anonymous?null:s?.user?.id||null;
 if(u!==owner){owner=u;epoch++;queue=[];busy=loading=failed=known=false;quota=progress=0;clearTimeout(winTimer);delete count.dataset.win;render();}
 if(u)refresh();
}
async function boot(){for(let i=0;i<60;i++){if(window.slCourseAccountClient?.auth){client=window.slCourseAccountClient;break}await wait(250)}
 if(!client){render();return}
 client.auth.onAuthStateChange((_event,s)=>setTimeout(()=>session(s),0));
 try{const r=await client.auth.getSession();session(r.data?.session)}catch{}
}
async function pump(){
 if(busy||!owner||!client||!queue.length)return;
 const e=epoch;busy=true;failed=false;render();
 try{
  while(e===epoch&&queue.length){
   const request=queue[0];let r;
   try{r=await client.rpc('bee_reward_tap',{p_request:request.id})}catch{r={error:true}}
   if(e!==epoch)return;
   if(r?.error||!r?.data?.ok){
    if(request.retries++<1){await wait(550);continue;}
    failed=true;speak(w()[2]);break;
   }
   const d=r.data;update(d);
   if(d.accepted){
    queue.shift();if(Number(d.awarded)===1){reward();window.dispatchEvent(new Event('mv-wallet-refresh'));window.dispatchEvent(new Event('sl-bee-elcoin-reward'));}
    else if(!count.dataset.win)speak(progress+'/100 · ELcoin',1200);
    render();if(queue.length)await wait(300);continue;
   }
   if(d.code==='rate_limit'&&request.throttle++<12){await wait(Math.max(300,Math.min(1500,Number(d.retry_ms)||300)));continue;}
   if(d.code==='daily_limit'){queue=[];speak(w()[3]+': 1000/1000 · 10 ELcoin',4000);render();break;}
   failed=true;speak(w()[2]);break;
  }
 }finally{if(e===epoch){busy=false;render();}}
}
click.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')try{click.setPointerCapture(e.pointerId)}catch{}});
click.addEventListener('click',e=>{
 e.preventDefault();e.stopPropagation();
 if(!e.isTrusted)return;
 if(!owner||!client){speak(w()[1]+' · 100 → 1 ELcoin',3500);return}
 if(failed&&queue.length){queue[0].retries=0;queue[0].throttle=0;pump();return}
 if(queue.length>=30){speak(w()[4]+' · '+progress+'/100');return}
 if(document.hidden)return;
 if(!window.crypto?.randomUUID){speak(w()[2]);return}
 queue.push({id:crypto.randomUUID(),retries:0,throttle:0});render();pump();
});
new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});window.addEventListener('focus',refresh);
window.addEventListener('sunflow-auth-change',()=>{if(client)client.auth.getSession().then(r=>session(r.data?.session)).catch(()=>{})});
render();boot();
})();
