const assert=require('node:assert/strict');
require('./sunpaper-engine-v2.js');
const E=global.SunPaperEngineV2;
const closeTo=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<tol,`${a} != ${b}`);
const O=(side='long',type='market',margin=100,lev=1,extra={})=>({side,type,margin,lev,...extra});
const M=(symbol,price,t=1,{bids=[{price,qty:1e5}],asks=[{price,qty:1e5}],rate=0,mark=price}={})=>({symbol,price,mark_price:mark,index_price:price,funding_rate:rate,updated_at:t,depth:{bids,asks}});
const USD=(saved)=>E.create(saved,{currency:'USD',defaultSymbol:'BTC/USD'});
const SP=(saved)=>E.create(saved,{currency:'SP',defaultSymbol:'SP/MV'});
let tests=0;function test(name,fn){fn();tests++;console.log('PASS',name);}
test('legacy v1 migration preserves cash, history, IDs and isolated label',()=>{
 const saved={v:1,cash:9899.95,positions:[{id:7,side:'long',type:'market',entry:10,margin:100,qty:10,lev:1,fee:.05,tp:null,sl:null,trigger:null,triggered:true,time:1}],orders:[],history:[],orderHistory:[],next:8,realized:0};
 const e=SP(saved);assert.equal(e.snapshot().positions[0].symbol,'SP/MV');assert.equal(e.snapshot().positions[0].marginMode,'isolated');
 closeTo(e.stats(10).equity,9999.9);e.close(7,11);closeTo(e.stats(11).cash,10009.895);assert.equal(e.snapshot().next,9);assert.equal(USD(saved).snapshot().cash,10000);
});
test('legacy long and short P&L consistent; no mixing currency',()=>{
 const s=SP();let id=s.submit(O('long','market',100,2),10);closeTo(s.pnl(s.snapshot().positions[0],11),20);s.close(id,11);closeTo(s.stats(11).cash,10019.79);
 const u=USD();assert.throws(()=>u.submit(O('long','market',100,1,{symbol:'SP/MV'}),10));assert.throws(()=>s.submit(O('long','market',100,1,{symbol:'BTC/USD'}),M('BTC/USD',100)));
 let sid=u.submit(O('short','market',100,1),M('BTC/USD',100));closeTo(u.pnl(u.snapshot().positions[0],M('BTC/USD',80,2)),20);u.close(sid,M('BTC/USD',80,2));closeTo(u.snapshot().cash,10019.91);
});
test('finite market fills: weighted average, partial remainder refunded and no replenishment on same timestamp',()=>{
 const u=USD(),m=M('BTC/USD',100,1,{bids:[{price:99,qty:.2}],asks:[{price:101,qty:.2},{price:102,qty:.3}]});
 const id=u.submit(O('long','market',100,1),m);
 const p=u.snapshot().positions[0];closeTo(p.qty,.5);closeTo(p.entry,101.6);closeTo(p.margin,50.8);closeTo(u.snapshot().cash,10000-50.8-50.8*.0005);
 const h=u.snapshot().orderHistory.find(x=>x.id===id);assert.equal(h.state,'partial');closeTo(h.cancelledQty,.5);closeTo(h.lastFill.slippage,.016);
 assert.throws(()=>u.submit(O('long','market',100,1),m),/liquidity/);closeTo(u.snapshot().cash,10000-50.8-50.8*.0005);
});
test('finite limit order partial fills retain reservation, price improvement refunded, same tick not replenished',()=>{
 const u=USD(),m=M('BTC/USD',100,1,{bids:[{price:98,qty:10}],asks:[{price:99,qty:.2},{price:101,qty:10}]});
 const id=u.submit(O('long','limit',100,1,{price:100}),m);let o=u.snapshot().orders[0],p=u.snapshot().positions[0];closeTo(o.qty,.8);closeTo(o.margin,80);closeTo(p.entry,99);closeTo(p.margin,19.8);const cash=u.snapshot().cash;
 u.tick(m);closeTo(u.snapshot().positions[0].qty,.2);closeTo(u.snapshot().cash,cash);
 u.tick(M('BTC/USD',100,2,{bids:[{price:98,qty:10}],asks:[{price:99,qty:.3},{price:101,qty:10}]}));
 closeTo(u.snapshot().positions[0].qty,.5);closeTo(u.snapshot().orders[0].qty,.5);u.cancel(id);assert.equal(u.snapshot().orders.length,0);closeTo(u.snapshot().cash,10000-49.5-49.5*.0005);
});
test('sell limit better price never overspends reserved budget',()=>{
 const u=USD();let id=u.submit(O('short','limit',100,1,{price:100}),M('BTC/USD',100,1,{bids:[{price:101,qty:.2}],asks:[{price:102,qty:10}]}));
 closeTo(u.snapshot().positions[0].qty,.2);assert.ok(u.snapshot().orders[0].qty<.8);closeTo(u.snapshot().cash+u.snapshot().positions[0].margin+u.snapshot().positions[0].fee+u.snapshot().orders[0].margin+u.snapshot().orders[0].fee,10000);
 u.cancel(id);closeTo(u.snapshot().cash,10000-20.2-20.2*.0005);
});
test('stop-limit triggers then rests until limit eligible; partial execution',()=>{
 const u=USD();let id=u.submit(O('long','stop-limit',100,1,{price:105,trigger:110}),M('BTC/USD',100,1));
 assert.equal(u.snapshot().orders[0].triggered,false);u.tick(M('BTC/USD',110,2));assert.equal(u.snapshot().orders[0].triggered,true);assert.equal(u.snapshot().positions.length,0);
 u.tick(M('BTC/USD',104,3,{bids:[{price:103,qty:4}],asks:[{price:104,qty:.2}]}));closeTo(u.snapshot().positions[0].qty,.2);assert.equal(u.snapshot().orderHistory.find(x=>x.id===id).state,'partial');assert.ok(u.snapshot().orders[0].qty>0);
});
test('partial close consumes finite bids and retains remaining position',()=>{
 const u=USD();let id=u.submit(O(),M('BTC/USD',100,1));u.close(id,M('BTC/USD',110,2,{bids:[{price:108,qty:.2},{price:110,qty:.3}],asks:[{price:111,qty:10}]}));
 closeTo(u.snapshot().positions[0].qty,.5);closeTo(u.snapshot().history[0].exit,109.2);assert.throws(()=>u.close(id,M('BTC/USD',110,2,{bids:[{price:108,qty:.2},{price:110,qty:.3}],asks:[{price:111,qty:10}]})),/liquidity/);
});
test('isolated liquidation caps loss at own margin and preserves free cash',()=>{
 const u=USD();u.submit(O('long','market',100,10),M('BTC/USD',100,1));u.tick(M('BTC/USD',80,2));
 assert.equal(u.snapshot().positions.length,0);assert.equal(u.snapshot().history[0].reason,'liquidation');closeTo(u.snapshot().cash,9899.5);closeTo(u.snapshot().history[0].pnl,-100.5);
});
test('cross equity across symbols; mark map and selective ticks; shared collateral',()=>{
 const u=USD();u.submit(O('long','market',100,2,{symbol:'BTC/USD',marginMode:'cross'}),M('BTC/USD',100,1));u.submit(O('short','market',200,2,{symbol:'ETH/USD',marginMode:'cross'}),M('ETH/USD',50,1));
 assert.equal(u.liq(u.snapshot().positions[0]),null);u.tick(M('BTC/USD',110,2));u.tick(M('ETH/USD',40,2));const st=u.stats();closeTo(st.upnl,100);closeTo(st.bySymbol['BTC/USD'].upnl,20);closeTo(st.bySymbol['ETH/USD'].upnl,80);assert.equal(st.cross.margin,300);
 const r=u.closeAll({'BTC/USD':M('BTC/USD',110,3),'ETH/USD':M('ETH/USD',40,3)});assert.equal(r.failures.length,0);assert.equal(u.snapshot().positions.length,0);closeTo(u.snapshot().cash,10000+100-.3-.27);
});
test('cross liquidation clears basket, preserves isolated collateral and no negative cash',()=>{
 const u=USD();u.submit(O('long','market',1000,50,{symbol:'BTC/USD',marginMode:'cross'}),M('BTC/USD',100,1));u.submit(O('long','market',100,1,{symbol:'ETH/USD',marginMode:'isolated'}),M('ETH/USD',50,1));
 u.tick(M('BTC/USD',75,2));assert.equal(u.snapshot().positions.length,1);assert.equal(u.snapshot().positions[0].symbol,'ETH/USD');closeTo(u.snapshot().cash,0);assert.equal(u.snapshot().history[0].reason,'cross-liquidation');assert.ok(u.stats().equity>99);assert.ok(u.snapshot().history[0].execution.shortfallWrittenOff>0);
});
test('funding assessed once at 8h observed boundary; signed receipts and charges',()=>{
 const u=USD(),day=E.FUNDING_INTERVAL;u.submit(O('long','market',100,1,{marginMode:'cross'}),M('BTC/USD',100,1),1);u.submit(O('short','market',100,1,{marginMode:'isolated'}),M('BTC/USD',100,1),1);let before=u.snapshot().cash;
 u.tick(M('BTC/USD',100,2,{rate:.01}),day);let s=u.snapshot();assert.equal(s.fundingHistory.length,2);assert.equal(s.funding,0);closeTo(s.cash,before-1);closeTo(s.positions.find(p=>p.side==='short').margin,101);u.tick(M('BTC/USD',100,2,{rate:.01}),day);assert.equal(u.snapshot().fundingHistory.length,2);
});
test('restoring v2 preserves balances and never accepts alternate currency',()=>{
 const u=USD();u.submit(O(),M('BTC/USD',100,1));const saved=u.snapshot();const r=USD(saved);assert.deepEqual(r.snapshot(),saved);assert.equal(SP(saved).snapshot().positions.length,0);
});
console.log('All',tests,'engine tests passed.');
test('closeAll validates every required quote first, no partial mutation on missing quote',()=>{
 const u=USD();u.submit(O(),M('BTC/USD',100,1));u.submit(O('short','market',100,1),M('ETH/USD',50,1));const snapshot=u.snapshot();assert.throws(()=>u.closeAll({'BTC/USD':M('BTC/USD',110,2)}),/offline/);assert.deepEqual(u.snapshot(),snapshot);closeTo(u.pnl(snapshot.positions[0],110),10);
});
test('reverse refuses to close when same-side finite book has no depth left to open',()=>{
 const u=USD(),id=u.submit(O(),M('BTC/USD',100,1)),snapshot=u.snapshot();assert.throws(()=>u.reverse(id,M('BTC/USD',100,2,{bids:[{price:100,qty:1}],asks:[{price:101,qty:10}]})),/liquidity/);assert.deepEqual(u.snapshot().positions,snapshot.positions);
});
console.log('Total',tests,'tests passed after edge-case additions.');
