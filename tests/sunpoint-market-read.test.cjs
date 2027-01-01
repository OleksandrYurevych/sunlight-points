const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'../app.js'),'utf8');
const start=source.indexOf('const MARKET_TIMEOUT_MS='),end=source.indexOf('function render(){',start);
assert.ok(start>=0&&end>start);
test('read-only live market: dedupe, timeout abort, retry, adaptive throttle, hidden page',async()=>{
 let now=100000,visible=true,calls=[],timers=new Map(),id=0,mode='hang',abortSignal;
 const ctx=vm.createContext({
   AbortController,Promise,Date:{now:()=>now},Math,Error,Number,
   window:{sunflowPinRpc(name,args,signal){calls.push({name,args});abortSignal=signal;return mode==='hang'?new Promise(()=>{}):Promise.resolve({data:{ok:true}})}},
   setTimeout(fn,ms){timers.set(++id,{fn,ms});return id;},clearTimeout(i){timers.delete(i);},
   realMarketVisible:()=>visible,renderMarket:()=>{},period:'15m',marketPair:'MV:SP',
   periodSeconds:{'15m':900},liveBusy:false,livePeriod:null,livePair:null,liveRetryAt:0,liveFailures:0,liveError:false,liveData:null
 });
 vm.runInContext(source.slice(start,end),ctx);
 const first=ctx.loadLiveMarket();await Promise.resolve();await ctx.loadLiveMarket();
 assert.equal(calls.length,1);assert.equal(calls[0].name,'sp_mv_market_live');assert.equal(ctx.liveBusy,true);
 const timeout=[...timers.values()][0];assert.equal(timeout.ms,12000);timeout.fn();await first;
 assert.equal(abortSignal.aborted,true);assert.equal(ctx.liveBusy,false);assert.equal(ctx.liveError,true);
 assert.equal(ctx.liveRetryAt,110000);await ctx.loadLiveMarket();assert.equal(calls.length,1);
 now=110001;mode='success';await ctx.loadLiveMarket();assert.equal(ctx.liveError,false);assert.equal(ctx.liveBusy,false);assert.equal(ctx.liveRetryAt,125001);
 now=115000;await ctx.loadLiveMarket();assert.equal(calls.length,2);now=125002;visible=false;await ctx.loadLiveMarket();assert.equal(calls.length,2);
 visible=true;ctx.marketPair='DC:SP';await ctx.loadLiveMarket();assert.equal(calls.length,3);assert.equal(calls[2].name,'asset_market_live');assert.equal(calls[2].args.p_base,'DC');
});
test('public demo gate and read-only lottery keep auth controls and hide inactive jackpot previews',()=>{
 const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),lottery=fs.readFileSync(path.join(__dirname,'../sun-lottery-public.js'),'utf8');
 assert.match(html,/supabase-js@2\.121\.0" integrity="sha384-[A-Za-z0-9+/]+" crossorigin="anonymous"/);
 assert.match(html,/demoRoute=new URLSearchParams\(location.search\).get\('trade'\)==='demo'/);
 assert.match(html,/if\(!document.documentElement.classList.contains\('lp-signed-in'\)\)mode='world'/);
 assert.equal((html.match(/data-lottery-legacy-preview hidden inert aria-hidden="true"/g)||[]).length,3);
 assert.match(lottery,/host\.insertBefore\(randomCard,official\)/);
 assert.match(lottery,/sunflow_published_draws/);
 assert.doesNotMatch(lottery,/sunflow_(?:deposit|withdraw|participate|place_bet)/);
});
