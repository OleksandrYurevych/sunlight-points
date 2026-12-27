/*
 * SunPaper V2: deterministic local educational practice; never submits real orders.
 * A market snapshot's depth can be consumed only once per revision per account.
 * Object quotes simulate finite liquidity; numeric SP/MV compatibility is exact-price.
 * Forced risk liquidation settles the simulated position at its mark, outside L2 execution.
 */
(function(global){
'use strict';
const START=10000,FEE=.0005,MAX=100,MAINT=.005,FUNDING_INTERVAL=8*60*60*1000;
const EPS=1e-8,round=n=>Math.round(n*1e8)/1e8,valid=n=>Number.isFinite(n)&&n>0;
const num=n=>Number(n),finite=n=>Number.isFinite(n),copy=x=>JSON.parse(JSON.stringify(x));
const TYPES=['market','limit','stop-limit'],SIDES=['long','short'],MODES=['isolated','cross'];
const direction=side=>side==='long'?1:-1;
const caps=(x,n)=>Math.max(0,Math.min(x,n));
const clean=x=>typeof x==='string'?x.trim().toUpperCase():'';
function options(config={}){
 const currency=config.currency==='USD'?'USD':'SP';
 const defaultSymbol=clean(config.defaultSymbol)||(currency==='USD'?'BTC/USD':'SP/MV');
 function allowed(symbol){return currency==='SP'?symbol==='SP/MV':/^[A-Z0-9][A-Z0-9._-]{0,29}\/USD$/.test(symbol);}
 if(!allowed(defaultSymbol))throw Error('symbol');
 return {currency,defaultSymbol,allowed};
}
function initial(c){return {v:2,currency:c.currency,defaultSymbol:c.defaultSymbol,cash:START,positions:[],orders:[],history:[],orderHistory:[],fundingHistory:[],marks:{},next:1,realized:0,funding:0,fees:0};}
function restore(saved,c){
 if(!saved||![1,2].includes(saved.v)||saved.v===1&&c.currency!=='SP'||saved.v===2&&(saved.currency!==c.currency||saved.defaultSymbol!==c.defaultSymbol)||!finite(saved.cash)||saved.cash<0||!Number.isInteger(saved.next)||saved.next<1||!['positions','orders','history'].every(k=>Array.isArray(saved[k])))return initial(c);
 let s={...initial(c),...copy(saved),v:2,currency:c.currency,defaultSymbol:c.defaultSymbol};
 function position(p){return {...p,symbol:saved.v===1?'SP/MV':clean(p.symbol),marginMode:saved.v===1?'isolated':p.marginMode||'isolated',funding:finite(p.funding)?p.funding:0};}
 function check(p){return p&&Number.isInteger(p.id)&&SIDES.includes(p.side)&&valid(p.entry)&&finite(p.margin)&&p.margin>=0&&valid(p.qty)&&valid(p.lev)&&Number.isInteger(p.lev)&&p.lev<=MAX&&finite(p.fee)&&p.fee>=0&&[p.tp,p.sl].every(x=>x===null||valid(x))&&TYPES.includes(p.type)&&(p.type!=='stop-limit'||valid(p.trigger))&&c.allowed(p.symbol)&&MODES.includes(p.marginMode);}
 if(s.positions.length>100||s.orders.length>100||s.positions.some(p=>!p)||s.orders.some(p=>!p))return initial(c);
 s.positions=s.positions.map(position);s.orders=s.orders.map(position);
 if(!s.positions.every(check)||!s.orders.every(p=>check(p)&&valid(p.margin)))return initial(c);
 if(new Set(s.positions.map(p=>p.id)).size!==s.positions.length||new Set(s.orders.map(p=>p.id)).size!==s.orders.length)return initial(c);
 // Legacy histories retain their original economics and IDs.
 s.history=s.history.filter(h=>h&&Number.isInteger(h.id)&&SIDES.includes(h.side)&&valid(h.entry)&&valid(h.exit)&&valid(h.qty)&&finite(h.pnl)&&finite(h.fees)&&finite(h.time)).map(h=>({...h,symbol:saved.v===1?'SP/MV':clean(h.symbol),marginMode:saved.v===1?'isolated':h.marginMode||'isolated'})).filter(h=>c.allowed(h.symbol)).slice(0,200);
 s.orderHistory=(Array.isArray(s.orderHistory)?s.orderHistory:[]).filter(o=>o&&Number.isInteger(o.id)&&valid(o.entry)&&finite(o.qty)&&o.qty>=0&&SIDES.includes(o.side)&&['pending','triggered','partial','filled','cancelled'].includes(o.state)&&finite(o.time)).map(o=>({...o,symbol:saved.v===1?'SP/MV':clean(o.symbol),marginMode:saved.v===1?'isolated':o.marginMode||'isolated'})).filter(o=>c.allowed(o.symbol)).slice(0,200);
 s.fundingHistory=(Array.isArray(s.fundingHistory)?s.fundingHistory:[]).filter(f=>f&&c.allowed(clean(f.symbol))&&finite(f.amount)&&finite(f.time)).slice(0,200);
 s.realized=finite(s.realized)?s.realized:s.history.reduce((n,h)=>n+h.pnl,0);
 s.funding=finite(s.funding)?s.funding:0;s.fees=saved.v===1?s.history.reduce((n,h)=>n+h.fees,0)+s.positions.reduce((n,p)=>n+p.fee,0):finite(s.fees)?s.fees:s.history.reduce((n,h)=>n+h.fees,0);
 s.marks=Object.fromEntries(Object.entries(s.marks||{}).filter(([k,m])=>c.allowed(k)&&m&&valid(m.price)&&valid(m.mark_price)));
 s.next=Math.max(s.next,1,...s.positions.map(p=>p.id+1),...s.orders.map(o=>o.id+1),...s.orderHistory.map(o=>o.id+1),...s.history.map(h=>h.id+1));
 return s;
}
function create(saved,config={}){
 const c=options(config); let s=restore(saved,c),books=new Map();
 function assertSymbol(x){const symbol=clean(x)||c.defaultSymbol;if(!c.allowed(symbol))throw Error('symbol');return symbol;}
 function normalize(q,expected){
  if(typeof q==='number'){if(c.currency!=='SP'||!valid(q)||expected&&expected!=='SP/MV')throw Error('offline');return {symbol:'SP/MV',price:q,mark_price:q,index_price:q,funding_rate:0,updated_at:null,legacy:true};}
  if(!q||typeof q!=='object')throw Error('offline');
  const symbol=assertSymbol(q.symbol||expected);if(expected&&symbol!==expected)throw Error('symbol');
  const price=num(q.price),mark=num(q.mark_price??q.price),index=num(q.index_price??q.mark_price??q.price);
  if(!valid(price)||!valid(mark)||!valid(index))throw Error('offline');
  const rate=Number(q.funding_rate??0);const updated=typeof q.updated_at==='number'?q.updated_at:typeof q.updated_at==='string'?Date.parse(q.updated_at):null;
  const depth=q.depth&&typeof q.depth==='object'?q.depth:null;
  const parse=a=>Array.isArray(a)?a.filter(x=>x&&valid(num(x.price))&&valid(num(x.qty))).map(x=>({price:num(x.price),qty:num(x.qty)})).slice(0,100):[];
  let bids=parse(depth?.bids),asks=parse(depth?.asks),source='provided';
  // No supplied book: finite synthetic, prices around the quote and increasing quantities.
  if(!depth){source='synthetic';const spread=price*.0008;for(let i=0;i<8;i++){const delta=spread*(i+1);bids.push({price:Math.max(price*.001,price-delta),qty:(1000+i*750)/price});asks.push({price:price+delta,qty:(1000+i*750)/price});}}
  bids.sort((a,b)=>b.price-a.price);asks.sort((a,b)=>a.price-b.price);
  // Filter crossed/inconsistent books to avoid invented arbitrage.
  if(bids.length&&asks.length&&bids[0].price>asks[0].price+EPS)throw Error('depth');
  return {symbol,price,mark_price:mark,index_price:index,funding_rate:finite(rate)?Math.max(-.05,Math.min(.05,rate)):0,updated_at:finite(updated)?updated:null,depth:{bids,asks},source,legacy:false};
 }
 function bookFor(m){
  if(m.legacy)return null;
  // Revision is snapshot timestamp when supplied, otherwise entire book content.
  const rev=m.updated_at!==null?String(m.updated_at):JSON.stringify([m.price,m.depth.bids,m.depth.asks]);
  let b=books.get(m.symbol);
  // A stale asynchronous market update must not resurrect already-consumed volume.
  if(b&&m.updated_at!==null&&b.updated_at!==null&&m.updated_at<b.updated_at)return b;
  if(!b||b.rev!==rev){b={rev,updated_at:m.updated_at,price:m.price,bids:copy(m.depth.bids),asks:copy(m.depth.asks),source:m.source};books.set(m.symbol,b);}
  return b;
 }
 function rememberMark(m){
  const old=s.marks[m.symbol];if(old&&finite(old.updated_at)&&finite(m.updated_at)&&m.updated_at<old.updated_at)return old;
  const value={price:m.price,mark_price:m.mark_price,index_price:m.index_price,funding_rate:m.funding_rate,updated_at:m.updated_at,source:m.legacy?'legacy':m.source};s.marks[m.symbol]=value;return value;
 }
 function market(q,symbol){const m=normalize(q,symbol);const old=s.marks[m.symbol];if(old&&finite(old.updated_at)&&finite(m.updated_at)&&m.updated_at<old.updated_at)throw Error('stale');rememberMark(m);bookFor(m);return m;}
 function quotePrice(p,q){if(typeof q==='number')return valid(q)?q:null;if(q){const m=normalize(q,p.symbol);return m.mark_price;}return s.marks[p.symbol]?.mark_price??null;}
 function pnl(p,q){const price=quotePrice(p,q);return valid(price)?direction(p.side)*(price-p.entry)*p.qty:null;}
 function feeAt(p,price){return p.qty*price*FEE;}
 function positionNet(p,price){return direction(p.side)*(price-p.entry)*p.qty-feeAt(p,price);}
 function liq(p){if(p.marginMode==='cross')return null;return p.side==='long'?Math.max(0,(p.entry-p.margin/p.qty)/(1-FEE)):(p.entry+p.margin/p.qty)/(1+FEE);}
 function record(p,state,time=Date.now(),action='open',extra={}){
  const old=s.orderHistory.find(o=>o.id===p.id),entry={id:p.id,side:p.side,type:p.type,entry:p.entry,qty:p.requestedQty??old?.qty??p.qty,trigger:p.trigger??null,state,time:old?.time??p.time??time,updated:time,action:old?.action??action,symbol:p.symbol,marginMode:p.marginMode,filledQty:p.filledQty??old?.filledQty??0,remainingQty:p.qty,cancelledQty:p.budgetCancelledQty??old?.cancelledQty??0,...extra};
  s.orderHistory=s.orderHistory.filter(o=>o.id!==p.id);s.orderHistory.unshift(entry);s.orderHistory=s.orderHistory.slice(0,200);
 }
 function checkProtection(side,entry,tp,sl){
  if(tp!==null&&(!valid(tp)||(side==='long'?tp<=entry:tp>=entry)))throw Error('protection');
  if(sl!==null&&(!valid(sl)||(side==='long'?sl>=entry:sl<=entry)))throw Error('protection');
 }
 function optional(x){return x==null||x===''?null:Number(x);}
 // Walk marketable L2 quotes with finite liquidity. The budget cap applies to opening trades.
 function walk(m,side,wanted,priceLimit=null,budget=Infinity,consume=true){
  if(wanted<=EPS)return {qty:0,notional:0,avgPrice:null,remainingQty:wanted,slippage:null,levels:0};
  if(m.legacy){const price=priceLimit===null?m.price:priceLimit;const eligible=priceLimit===null||(side==='buy'?m.price<=priceLimit:m.price>=priceLimit);
   const qty=eligible?Math.min(wanted,budget/price):0;return {qty,notional:qty*price,avgPrice:qty?price:null,remainingQty:Math.max(0,wanted-qty),slippage:qty?direction(side==='buy'?'long':'short')*(price/m.price-1):null,levels:qty?1:0};}
  const book=bookFor(m),list=side==='buy'?book.asks:book.bids;let qty=0,notional=0,levels=0;
  for(const level of list){if(level.qty<=EPS)continue;if(priceLimit!==null&&(side==='buy'?level.price>priceLimit+EPS:level.price<priceLimit-EPS))break;
   const take=Math.min(wanted-qty,level.qty,(budget-notional)/level.price);
   if(take<=EPS)break;qty+=take;notional+=take*level.price;levels++;if(consume)level.qty=Math.max(0,level.qty-take);if(wanted-qty<=EPS)break;
  }
  const avgPrice=qty>EPS?notional/qty:null;
  return {qty,notional,avgPrice,remainingQty:Math.max(0,wanted-qty),slippage:avgPrice===null?null:(side==='buy'?1:-1)*(avgPrice/m.price-1),levels};
 }
 function preview(o,quote){
  const symbol=assertSymbol(o.symbol||((quote&&typeof quote==='object')?quote.symbol:c.defaultSymbol)),m=normalize(quote,symbol);
  const {side,type}=o,margin=num(o.margin),lev=num(o.lev),entry=type==='market'?m.price:num(o.price),trigger=type==='stop-limit'?num(o.trigger):null,tp=optional(o.tp),sl=optional(o.sl),marginMode=o.marginMode||'isolated';
  if(!SIDES.includes(side)||!TYPES.includes(type)||!MODES.includes(marginMode)||!valid(entry)||type==='stop-limit'&&!valid(trigger)||!valid(margin)||margin<1||margin>1e9||!Number.isInteger(lev)||lev<1||lev>MAX)throw Error('invalid');
  checkProtection(side,entry,tp,sl);
  const qty=margin*lev/entry,fee=margin*lev*FEE;
  const p={side,type,entry,margin,lev,qty,fee,tp,sl,trigger,triggered:type!=='stop-limit',symbol,marginMode,requestedQty:qty,filledQty:0,funding:0};
  const fill=type==='market'?walk(m,side==='long'?'buy':'sell',qty,null,margin*lev,false):null;
  return {...p,estimatedFill:fill,simulated:true};
 }
 function openFill(o,m,time,marketOrder=false){
  const wanted=o.qty,totalReserved=o.margin+o.fee,budget=o.margin*o.lev;
  const f=walk(m,o.side==='long'?'buy':'sell',wanted,marketOrder?null:o.entry,budget,true);
  if(f.qty<=EPS)return {filled:false,detail:f};
  const proportion=Math.min(1,f.qty/wanted);
  // Market remainder is cancelled. Limit reservation is valued at its limit; price
  // improvement refunds excess, and the remaining reservation is kept intact.
  const actualMargin=f.notional/o.lev,actualFee=f.notional*FEE;
  const existing=s.positions.find(p=>p.id===o.id);
  if(existing){const q=existing.qty+f.qty;existing.entry=(existing.entry*existing.qty+f.notional)/q;existing.qty=q;existing.margin+=actualMargin;existing.fee+=actualFee;existing.filledQty=(existing.filledQty||0)+f.qty;existing.lastFill=f;}
  else{s.positions.push({...o,entry:f.avgPrice,qty:f.qty,margin:actualMargin,fee:actualFee,filledQty:f.qty,funding:0,lastFundingBucket:Math.floor(time/FUNDING_INTERVAL),lastFill:f});}
  s.fees=round(s.fees+actualFee);o.filledQty=(o.filledQty||0)+f.qty;
  if(marketOrder){s.cash=round(s.cash+Math.max(0,totalReserved-actualMargin-actualFee));o.qty=0;o.margin=0;o.fee=0;}
  else{
   const spent=actualMargin+actualFee,available=Math.max(0,totalReserved-spent),unitCost=o.entry*(1/o.lev+FEE);
   const rawRemaining=Math.max(0,wanted-f.qty);
   o.qty=Math.min(rawRemaining,available/unitCost);o.margin=o.qty*o.entry/o.lev;o.fee=o.qty*o.entry*FEE;
   o.budgetCancelledQty=(o.budgetCancelledQty||0)+Math.max(0,rawRemaining-o.qty);
   s.cash=round(Math.max(0,s.cash+available-o.margin-o.fee));

  }
  o.lastFill=f;return {filled:true,detail:f};
 }
 function release(o,state,time){s.cash=round(s.cash+o.margin+o.fee);const unfilled=o.qty;o.margin=0;o.fee=0;o.qty=0;record(o,state,time,'open',{cancelledQty:unfilled+(o.budgetCancelledQty||0),remainingQty:0});}
 function submit(o,quote,time=Date.now()){
  const p=preview(o,quote);const m=market(quote,p.symbol);delete p.estimatedFill;delete p.simulated;
  if(s.positions.length+s.orders.length>=100)throw Error('capacity');
  if(p.margin+p.fee>s.cash+EPS)throw Error('balance');
  s.cash=round(Math.max(0,s.cash-p.margin-p.fee));p.id=s.next++;p.time=time;
  if(p.type==='stop-limit')p.triggered=p.side==='long'?m.price>=p.trigger:m.price<=p.trigger;
  if(p.type==='market'){
   const r=openFill(p,m,time,true),unfilled=r.detail.remainingQty;
   if(!r.filled){release(p,'cancelled',time);throw Error('liquidity');}
   record(p,unfilled>EPS?'partial':'filled',time,'open',{cancelledQty:unfilled,remainingQty:0,lastFill:r.detail});
  }else{
   if(p.triggered){const r=openFill(p,m,time,false);if(r.filled){if(p.qty<=EPS){p.qty=0;record(p,'filled',time,'open',{remainingQty:0,lastFill:r.detail});return p.id;}record(p,'partial',time,'open',{lastFill:r.detail});}}
   if(p.qty>EPS){s.orders.push(p);if(!p.filledQty)record(p,p.type==='stop-limit'&&p.triggered?'triggered':'pending',time);}
  }
  enforceRisk(time);return p.id;
 }
 function removePart(whole,qty){
  const fraction=Math.min(1,qty/whole.qty),part={...whole,qty:whole.qty*fraction,margin:whole.margin*fraction,fee:whole.fee*fraction,funding:(whole.funding||0)*fraction};
  if(fraction>=1-EPS)s.positions.splice(s.positions.indexOf(whole),1);
  else{whole.qty-=part.qty;whole.margin-=part.margin;whole.fee-=part.fee;whole.funding=(whole.funding||0)-part.funding;}
  return part;
 }
 function history(p,exit,real,exitFee,reason,time,portion,execution){
  s.history.unshift({id:p.id,side:p.side,entry:p.entry,exit,qty:p.qty,margin:p.margin,lev:p.lev,portion,pnl:round(real-p.fee),fees:round(p.fee+exitFee),reason,time,symbol:p.symbol,marginMode:p.marginMode,funding:p.funding||0,execution});
  s.history=s.history.slice(0,200);s.realized=round(s.realized+real-p.fee);s.fees=round(s.fees+exitFee);
  record({id:s.next++,type:'market',side:p.side==='long'?'short':'long',entry:exit,qty:p.qty,requestedQty:p.qty,filledQty:p.qty,time,symbol:p.symbol,marginMode:p.marginMode},'filled',time,'close',{remainingQty:0,execution});
 }
 function crossAccount(){
  const ps=s.positions.filter(p=>p.marginMode==='cross');
  let margin=0,net=0,raw=0,maintenance=0,complete=true;
  for(const p of ps){margin+=p.margin;const price=s.marks[p.symbol]?.mark_price;if(!valid(price)){complete=false;continue;}net+=positionNet(p,price);raw+=direction(p.side)*(price-p.entry)*p.qty;maintenance+=p.qty*price*MAINT;}
  return {ps,margin,net,raw,maintenance,equity:s.cash+margin+net,complete};
 }
 // Cross basket settles together. Shared cash absorbs losses; isolated and orders
 // remain segregated. If raw loss exceeds the shared pool, write off the excess.
 function settleCross(reason,time,overrides={},carry=0){
  const a=crossAccount();if(!a.ps.length||!a.complete)return false;
  const parts=a.ps.map(p=>{const exit=overrides[p.id]||s.marks[p.symbol].mark_price,raw=positionNet(p,exit);return {p,exit,raw,fee:feeAt(p,exit)};});
  const total=s.cash+carry+parts.reduce((n,x)=>n+x.p.margin+x.raw,0);
  s.cash=round(Math.max(0,total));
  const shortfall=Math.max(0,-total),losses=parts.reduce((n,x)=>n+Math.max(0,-x.raw),0);
  for(const x of parts){const adjust=losses?shortfall*Math.max(0,-x.raw)/losses:shortfall/parts.length;removePart(x.p,x.p.qty);history(x.p,x.exit,x.raw+adjust,x.fee,reason,time,1,{source:'simulated-mark',slippage:null,shortfallWrittenOff:round(adjust)});}
  return true;
 }
 function closePart(whole,qty,exit,reason,time,execution){
  const fraction=Math.min(1,qty/whole.qty),margin=whole.margin*fraction,raw=direction(whole.side)*(exit-whole.entry)*qty-qty*exit*FEE;
  const exitFeeCalc=qty*exit*FEE;
  if(whole.marginMode==='cross'&&s.cash+margin+raw<-EPS){
   // No negative virtual balances: if a realized loss cannot be paid from cash,
   // settle the cross basket together at current marks, recording the actual trade
   // price for the requested position when fully closed by the book.
   if(fraction>=1-EPS){if(!settleCross('cross-settlement',time,{[whole.id]:exit}))throw Error('offline');return raw;}
   // First realize the actual partial fill, then settle the remaining shared
   // basket with the debit carried into the simultaneous settlement.
   if(!crossAccount().complete)throw Error('offline');
   const p=removePart(whole,qty),carry=s.cash+p.margin+raw;s.cash=0;
   history(p,exit,raw,exitFeeCalc,reason,time,fraction,execution);
   settleCross('cross-settlement',time,{},carry);return raw;

  }
  const p=removePart(whole,qty);
  const exitFee=p.marginMode==='isolated'?Math.min(exitFeeCalc,Math.max(0,p.margin+direction(p.side)*(exit-p.entry)*p.qty)):exitFeeCalc;
  const real=p.marginMode==='isolated'?Math.max(-p.margin,raw):raw;
  s.cash=round(Math.max(0,s.cash+p.margin+real));history(p,exit,real,exitFee,reason,time,fraction,execution);return real;
 }
 function close(id,quote,reason='manual',time=Date.now(),portion=1){
  const p=s.positions.find(x=>x.id===id);if(!p)throw Error('invalid');
  if(!finite(portion)||portion<=0||portion>1)throw Error('invalid');
  const m=market(quote,p.symbol);
  const wanted=p.qty*portion;
  const fill=walk(m,p.side==='long'?'sell':'buy',wanted,null,Infinity,true);
  if(!fill.qty)throw Error('liquidity');
  const result=closePart(p,fill.qty,fill.avgPrice,reason,time,{source:m.legacy?'legacy':'depth',...fill});
  enforceRisk(time);return result;
 }
 function cancel(id,time=Date.now()){const i=s.orders.findIndex(o=>o.id===id);if(i<0)throw Error('invalid');const o=s.orders.splice(i,1)[0];release(o,'cancelled',time);}
 function protect(id,tp,sl,quote){
  const p=s.positions.find(x=>x.id===id);if(!p)throw Error('invalid');
  const m=market(quote,p.symbol);tp=optional(tp);sl=optional(sl);checkProtection(p.side,m.mark_price,tp,sl);p.tp=tp;p.sl=sl;
 }
 function funding(m,time){
  if(m.legacy)return false;
  const bucket=Math.floor(time/FUNDING_INTERVAL);let changed=false;
  for(const p of s.positions.filter(p=>p.symbol===m.symbol)){
   if(!s.positions.includes(p))continue;
   const last=Number.isInteger(p.lastFundingBucket)?p.lastFundingBucket:Math.floor((p.time||time)/FUNDING_INTERVAL);
   if(bucket<=last)continue;p.lastFundingBucket=bucket;changed=true;
   // Only assess one observed 8-hour boundary; missing historical rates are not inferred.
   const requested=-direction(p.side)*p.qty*m.mark_price*m.funding_rate;
   let amount=requested;
   if(p.marginMode==='isolated'){amount=Math.max(-p.margin,requested);p.margin=Math.max(0,p.margin+amount);}
   else if(requested>=0)s.cash=round(s.cash+requested);
   else{
    const a=crossAccount(),debit=a.complete?Math.min(-requested,Math.max(0,a.equity)):-requested;let left=debit;const taken=Math.min(left,s.cash);s.cash=round(s.cash-taken);left-=taken;
    for(const cp of s.positions.filter(x=>x.marginMode==='cross')){const use=Math.min(left,cp.margin);cp.margin-=use;left-=use;if(left<=EPS)break;}
    amount=-debit;
    if(left>EPS&&crossAccount().complete)settleCross('cross-funding',time,{},-left);else if(left>EPS)amount=-(debit-left);
   }
   p.funding=(p.funding||0)+amount;s.funding=round(s.funding+amount);s.realized=round(s.realized+amount);
   s.fundingHistory.unshift({id:p.id,symbol:p.symbol,marginMode:p.marginMode,side:p.side,amount:round(amount),requested:round(requested),rate:m.funding_rate,time,bucket,mark:m.mark_price,skipped:Math.max(0,bucket-last-1),simulated:true});s.fundingHistory=s.fundingHistory.slice(0,200);
  }return changed;
 }
 function enforceRisk(time){
  let changed=false;for(const p of [...s.positions]){if(p.marginMode!=='isolated')continue;const price=s.marks[p.symbol]?.mark_price;if(valid(price)&&positionNet(p,price)<=-p.margin+EPS){closePart(p,p.qty,price,'liquidation',time,{source:'simulated-mark',slippage:null});changed=true;}}
  const a=crossAccount();if(a.ps.length&&a.complete&&a.equity<=a.maintenance+EPS){settleCross('cross-liquidation',time);changed=true;}return changed;
 }
 function tick(quote,time=Date.now()){
  let m;try{m=market(quote);}catch{return false;}
  let changed=funding(m,time);changed=enforceRisk(time)||changed;
  for(const o of [...s.orders.filter(x=>x.symbol===m.symbol)]){
   if(o.type==='stop-limit'&&!o.triggered&&(o.side==='long'?m.price>=o.trigger:m.price<=o.trigger)){o.triggered=true;record(o,'triggered',time);changed=true;}
   if(!o.triggered&&o.type==='stop-limit')continue;
   const r=openFill(o,m,time,false);if(!r.filled)continue;changed=true;
   if(o.qty<=EPS){s.orders.splice(s.orders.indexOf(o),1);o.qty=0;record(o,'filled',time,'open',{remainingQty:0,lastFill:r.detail});}else record(o,'partial',time,'open',{lastFill:r.detail});
  }
  changed=enforceRisk(time)||changed;
  for(const p of [...s.positions.filter(x=>x.symbol===m.symbol)]){
   const price=m.mark_price,stop=p.sl!==null&&(p.side==='long'?price<=p.sl:price>=p.sl),take=p.tp!==null&&(p.side==='long'?price>=p.tp:price<=p.tp);
   if(stop||take){try{close(p.id,quote,stop?'sl':'tp',time);changed=true;}catch(e){if(e.message!=='liquidity'&&e.message!=='invalid')throw e;}}
  }
  return changed;
 }
 function reverse(id,quote,time=Date.now()){
  const p=s.positions.find(x=>x.id===id);if(!p)throw Error('invalid');const m=market(quote,p.symbol);
  const next={side:p.side==='long'?'short':'long',type:'market',lev:p.lev,margin:p.margin,tp:null,sl:null,symbol:p.symbol,marginMode:p.marginMode};
  const possible=walk(m,p.side==='long'?'sell':'buy',p.qty,null,Infinity,false);
  if(possible.qty<p.qty-EPS)throw Error('liquidity');
  if(!valid(next.margin)||next.margin<1)throw Error('balance');
  if(!m.legacy){const b=bookFor(m),available=(p.side==='long'?b.bids:b.asks).reduce((n,x)=>n+x.qty,0);if(available<=p.qty+EPS)throw Error('liquidity');}
  const net=positionNet(p,possible.avgPrice);const after=s.cash+(p.marginMode==='isolated'?Math.max(0,p.margin+net):p.margin+net);
  if(next.margin*(1+next.lev*FEE)>after+EPS)throw Error('balance');
  close(id,quote,'reverse',time);return submit(next,quote,time);
 }
 function stats(quote){
  if(quote!==undefined&&quote!==null){try{if(typeof quote==='object'&&!('price'in quote)&&!('symbol'in quote)){for(const [symbol,q] of Object.entries(quote)){rememberMark(normalize(q,symbol));}}else rememberMark(normalize(quote));}catch{}}
  const held=s.positions.reduce((n,p)=>n+p.margin,0),reserved=s.orders.reduce((n,o)=>n+o.margin+o.fee,0);let upnl=0,isolated=0,complete=true,bySymbol={};
  for(const p of s.positions){const price=s.marks[p.symbol]?.mark_price;if(!valid(price)){complete=false;continue;}const gain=direction(p.side)*(price-p.entry)*p.qty;upnl+=gain;if(p.marginMode==='isolated')isolated+=Math.max(0,p.margin+gain-feeAt(p,price));const one=bySymbol[p.symbol]||(bySymbol[p.symbol]={mark:price,upnl:0,held:0,positions:0});one.upnl+=gain;one.held+=p.margin;one.positions++;}
  const a=crossAccount();
  return {cash:s.cash,held,reserved,upnl:complete?upnl:null,equity:complete?reserved+isolated+Math.max(0,a.equity):null,realized:s.realized,currency:c.currency,funding:s.funding,fees:s.fees,cross:{margin:a.margin,upnl:a.complete?a.raw:null,netUpnl:a.complete?a.net:null,equity:a.complete?a.equity:null,maintenance:a.complete?a.maintenance:null},bySymbol,marks:copy(s.marks),simulated:true};
 }
 function closeAll(q,time=Date.now()){
  const failures=[];let closed=0;
  // Validate every relevant market before mutating any balance or position.
  const positionList=[...s.positions],isMap=q&&typeof q==='object'&&!('price'in q)&&!('symbol'in q),quotes=new Map();
  if(!positionList.length)return {closed:0,failures:[]};
  for(const p of positionList){if(quotes.has(p.symbol))continue;const quote=isMap?q[p.symbol]:q;const m=normalize(quote,p.symbol),old=s.marks[m.symbol];if(old&&finite(old.updated_at)&&finite(m.updated_at)&&m.updated_at<old.updated_at)throw Error('stale');quotes.set(p.symbol,quote);}
  for(const [symbol,quote] of quotes)rememberMark(normalize(quote,symbol));
  for(const p of positionList){
   if(!s.positions.includes(p))continue;
   try{const original=p.qty;close(p.id,quotes.get(p.symbol),'manual',time);const left=s.positions.find(x=>x.id===p.id)?.qty??0;if(left>EPS)failures.push({id:p.id,symbol:p.symbol,reason:'partial',remainingQty:left});closed+=original-left;}catch(e){failures.push({id:p.id,symbol:p.symbol,reason:e.message});}
  }return {closed,failures};
 }

 return {snapshot:()=>copy(s),depth:quote=>{try{const m=normalize(quote),b=bookFor(m);return b?{bids:copy(b.bids),asks:copy(b.asks)}:null;}catch{return null;}},preview,submit,close,closeAll,cancel,protect,tick,reverse,stats,pnl,liq,reset:()=>{s=initial(c);books=new Map();}};
}
global.SunPaperEngineV2=Object.freeze({create,START,FEE,MAX,MAINT,FUNDING_INTERVAL,valid});
})(typeof window==='undefined'?globalThis:window);
