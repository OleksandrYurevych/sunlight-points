/* Isolated paper-trading engine. No real or participant wallet or order API. */
(function(global){
'use strict';
const START=10000,FEE=.0005,MAX=100,round=n=>Math.round(n*1e8)/1e8,valid=n=>Number.isFinite(n)&&n>0,limit=(n,a,b)=>Math.min(b,Math.max(a,n));
const initial=()=>({v:1,cash:START,positions:[],orders:[],history:[],orderHistory:[],next:1,realized:0});
function restore(s){
 if(!s||s.v!==1||!Number.isFinite(s.cash)||s.cash<0||!Number.isInteger(s.next)||s.next<1||!['positions','orders','history'].every(k=>Array.isArray(s[k])))return initial();
 const check=p=>p&&Number.isInteger(p.id)&&['long','short'].includes(p.side)&&valid(p.entry)&&valid(p.margin)&&valid(p.qty)&&valid(p.lev)&&p.lev<=MAX&&Number.isFinite(p.fee)&&p.fee>=0&&[p.tp,p.sl].every(x=>x===null||valid(x))&&['market','limit','stop-limit'].includes(p.type)&&(p.type!=='stop-limit'||valid(p.trigger));
 if(s.positions.length>100||s.orders.length>100||!s.positions.every(check)||!s.orders.every(check))return initial();
 return {...s,orderHistory:Array.isArray(s.orderHistory)?s.orderHistory.filter(o=>o&&Number.isInteger(o.id)&&valid(o.entry)&&valid(o.qty)&&['long','short'].includes(o.side)&&['pending','triggered','filled','cancelled'].includes(o.state)&&Number.isFinite(o.time)).slice(0,200):[],realized:Number.isFinite(s.realized)?s.realized:s.history.reduce((n,h)=>n+(Number.isFinite(h?.pnl)?h.pnl:0),0),history:s.history.filter(h=>h&&Number.isInteger(h.id)&&['long','short'].includes(h.side)&&valid(h.entry)&&valid(h.exit)&&valid(h.qty)&&Number.isFinite(h.pnl)&&Number.isFinite(h.fees)&&Number.isFinite(h.time)).slice(0,200)};
}
function create(saved){
 let s=restore(saved);
 const clone=()=>JSON.parse(JSON.stringify(s));function record(p,state,time=Date.now(),action='open'){const old=s.orderHistory.find(o=>o.id===p.id),entry={id:p.id,side:p.side,type:p.type,entry:p.entry,qty:p.qty,trigger:p.trigger??null,state,time:old?.time??p.time??time,updated:time,action:old?.action??action};s.orderHistory=s.orderHistory.filter(o=>o.id!==p.id);s.orderHistory.unshift(entry);s.orderHistory=s.orderHistory.slice(0,200);}
 const pnl=(p,price)=>(p.side==='long'?1:-1)*(price-p.entry)*p.qty;
 const liq=p=>p.side==='long'?Math.max(0,(p.entry-p.margin/p.qty)/(1-FEE)):(p.entry+p.margin/p.qty)/(1+FEE);
 const closeFee=(p,price)=>p.qty*price*FEE,net=(p,price)=>Math.max(-p.margin,pnl(p,price)-closeFee(p,price));
 function checkProtection(side,entry,tp,sl){
 if(tp!==null&&(!valid(tp)||(side==='long'?tp<=entry:tp>=entry)))throw Error('protection');
 if(sl!==null&&(!valid(sl)||(side==='long'?sl>=entry:sl<=entry)))throw Error('protection');
 }
 function preview(o,quote){
 const {side,type}=o,lev=Number(o.lev),margin=Number(o.margin),entry=type==='market'?Number(quote):Number(o.price),trigger=type==='stop-limit'?Number(o.trigger):null,tp=o.tp==null||o.tp===''?null:Number(o.tp),sl=o.sl==null||o.sl===''?null:Number(o.sl);
 if(!['long','short'].includes(side)||!['market','limit','stop-limit'].includes(type)||!valid(entry)||type==='stop-limit'&&!valid(trigger)||!valid(margin)||margin<1||margin>1e9||!Number.isInteger(lev)||lev<1||lev>MAX)throw Error('invalid');
 checkProtection(side,entry,tp,sl);
 const qty=margin*lev/entry,fee=margin*lev*FEE;
 if(!valid(qty)||!Number.isFinite(fee))throw Error('invalid');
 return {side,type,entry,margin,lev,qty,fee,tp,sl,trigger,triggered:type!=='stop-limit'};
 }
 function submit(o,quote,time=Date.now()){
 if(!valid(quote))throw Error('offline');
 const p=preview(o,quote);if(s.positions.length+s.orders.length>=100)throw Error('capacity');
 if(p.margin+p.fee>s.cash+1e-8)throw Error('balance');
 s.cash=Math.max(0,round(s.cash-p.margin-p.fee));p.id=s.next++;p.time=time;
 if(p.type==='stop-limit')p.triggered=p.side==='long'?quote>=p.trigger:quote<=p.trigger;
 if(p.type==='market'||p.triggered&&(p.side==='long'?quote<=p.entry:quote>=p.entry)){s.positions.push(p);record(p,'filled',time);}
 else{s.orders.push(p);record(p,p.type==='stop-limit'&&p.triggered?'triggered':'pending',time);}
 return p.id;
 }
 function close(id,price,reason='manual',time=Date.now(),portion=1){
 if(!valid(price))throw Error('offline');
 const i=s.positions.findIndex(p=>p.id===id);if(i<0)throw Error('invalid');
 if(!Number.isFinite(portion)||portion<=0||portion>1)throw Error('invalid');const whole=s.positions[i],p={...whole,qty:whole.qty*portion,margin:whole.margin*portion,fee:whole.fee*portion};if(portion===1)s.positions.splice(i,1);else{s.positions[i]={...whole,qty:whole.qty-p.qty,margin:whole.margin-p.margin,fee:whole.fee-p.fee};}const exitFee=Math.min(closeFee(p,price),Math.max(0,p.margin+pnl(p,price))),real=net(p,price);
 s.cash=round(s.cash+Math.max(0,p.margin+real));
 s.history.unshift({id:p.id,side:p.side,entry:p.entry,exit:price,qty:p.qty,margin:p.margin,lev:p.lev,portion,pnl:round(real-p.fee),fees:round(p.fee+exitFee),reason,time});
 record({id:s.next++,type:'market',side:p.side==='long'?'short':'long',entry:price,qty:p.qty,time},'filled',time,'close');s.realized=round(s.realized+real-p.fee);s.history=s.history.slice(0,200);return real;
 }
 function cancel(id){const i=s.orders.findIndex(o=>o.id===id);if(i<0)throw Error('invalid');const o=s.orders.splice(i,1)[0];s.cash=round(s.cash+o.margin+o.fee);record(o,'cancelled');}
 function protect(id,tp,sl,quote){const p=s.positions.find(p=>p.id===id);if(!p||!valid(quote))throw Error('offline');tp=tp==null||tp===''?null:Number(tp);sl=sl==null||sl===''?null:Number(sl);checkProtection(p.side,quote,tp,sl);p.tp=tp;p.sl=sl;}
 function tick(price,time=Date.now()){
 if(!valid(price))return false;let changed=false;
 // Limit fills assumed at stated limit, conservatively ignoring price improvement.
 for(const o of [...s.orders]){if(o.type==='stop-limit'&&!o.triggered&&(o.side==='long'?price>=o.trigger:price<=o.trigger)){o.triggered=true;record(o,'triggered',time);changed=true;}if((o.type!=='stop-limit'||o.triggered)&&(o.side==='long'?price<=o.entry:price>=o.entry)){s.orders.splice(s.orders.indexOf(o),1);s.positions.push(o);record(o,'filled',time);changed=true;}}
 for(const p of [...s.positions]){
 const liquidated=net(p,price)<=-p.margin+1e-8,stop=p.sl!==null&&(p.side==='long'?price<=p.sl:price>=p.sl),take=p.tp!==null&&(p.side==='long'?price>=p.tp:price<=p.tp);
 if(liquidated||stop||take){close(p.id,price,liquidated?'liquidation':stop?'sl':'tp',time);changed=true;}
 }return changed;
 }
 function reverse(id,quote,time=Date.now()){
 if(!valid(quote))throw Error('offline');const p=s.positions.find(p=>p.id===id);if(!p)throw Error('invalid');
 const next={side:p.side==='long'?'short':'long',type:'market',lev:p.lev,margin:p.margin,tp:null,sl:null};
 const cost=p.margin+p.margin*p.lev*FEE,after=s.cash+Math.max(0,p.margin+net(p,quote));if(cost>after+1e-8)throw Error('balance');
 close(id,quote,'reverse',time);return submit(next,quote,time);
 }
 function stats(price){const upnl=valid(price)?s.positions.reduce((n,p)=>n+pnl(p,price),0):null;
 const held=s.positions.reduce((n,p)=>n+p.margin,0),reserved=s.orders.reduce((n,o)=>n+o.margin+o.fee,0);
 return {cash:s.cash,held,reserved,upnl,equity:valid(price)?s.cash+reserved+s.positions.reduce((n,p)=>n+Math.max(0,p.margin+net(p,price)),0):null,realized:s.realized};
 }
 function closeAll(price,time=Date.now()){if(!valid(price))throw Error('offline');for(const p of [...s.positions])close(p.id,price,'manual',time);}
 return {snapshot:clone,preview,submit,close,closeAll,cancel,protect,tick,reverse,stats,pnl,liq,reset:()=>{s=initial();}};
}
global.SunPaperEngine=Object.freeze({create,START,FEE,MAX,valid});
})(typeof window==='undefined'?globalThis:window);
