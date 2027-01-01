const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');let checks=0;
const check=(v,m)=>{assert.ok(v,m);checks++};
// The current marketplace uses one shared navigation above all six areas.
// The chart belongs to the market pane, not to every unrelated area.
const chart=html.indexOf('id="marketChart"'),nav=html.indexOf('<nav class="center-tabs"'),navEnd=html.indexOf('</nav>',nav),anchor=html.indexOf('id="center-nav-anchor"'),market=html.indexOf('id="pane-market" class="center-pane"'),learning=html.indexOf('id="sm-demo-learning"');
check(anchor>=0&&anchor<nav&&nav<navEnd&&navEnd<market&&market<chart&&chart<learning,'shared navigation precedes market chart and follow-on learning content');
for(const id of ['pane-market','pane-deals','pane-flow-sun','pane-assets','pane-send','pane-support','pane-exchange']){
 check(html.indexOf('id="'+id+'"')>navEnd,'tab panel below shared nav '+id);
 check(html.slice(nav,navEnd).includes('data-panel="'+id+'"')&&html.slice(nav,navEnd).includes('aria-controls="'+id+'"'),'nav references correct panel '+id);
}
const terminal=html.slice(html.indexOf("ui.innerHTML='<h3 id=\"sm-demo-heading\""),html.indexOf('const realStats=root.querySelector'));
check(terminal.includes('id="sm-demo-chart"'),'demo chart exists');
check(terminal.includes('patternInfo.id="sm-pattern-info"')&&terminal.includes('ui.querySelector(".sm-terminal").append(patternInfo)'),'live pattern explanation stays in terminal');
const study=terminal.slice(terminal.indexOf('learning.innerHTML'),terminal.indexOf(';const patternInfo='));
check(study.includes('id="sm-pattern-academy"'),'atlas mounted in separate learning section');
check(study.includes('id="sm-pattern-quiz"'),'quiz mounted in separate learning section');
check(html.includes('realStats.before(switcher,...(fx?[fx.section]:[]),...(cryptoRates?[cryptoRates.section]:[]),ui)'),'market modes and public world rates precede chart');
for(const id of ['world','crypto','atlas','trade','demo','real'])check(html.includes('id="sm-mode-'+id+'"'),'mode exists '+id);
check(/src="\.\/sun-world-rates\.js\?v=[^"\s]+"/.test(html),'versioned world rates module loaded');
check(html.includes("initialMarket.get('trade')==='demo'&&paper?'trade'")&&html.includes("includes(savedMarket)?savedMarket:fx?'world':'demo'"),'world currencies default, deep link and saved mode retained');
check(html.includes('#sunmarket-demo[hidden],#sm-demo-learning[hidden]{display:none!important}'),'hidden learning respected');
check(!html.includes('id="sun-treasury-overview"'),'public treasury removed');
check(!html.includes("client.rpc('sun_treasury_status')"),'public treasury polling removed');
check(html.includes('id="lp-commission-total"'),'admin commissions retained');
// Exercise the actual one-line functions with isolated DOM/auth stubs, without
// signing in, connecting to Supabase, executing trades or touching real data.
const extract=(prefix)=>{const line=html.split('\n').find(l=>l.trimStart().startsWith(prefix));assert.ok(line,'function found: '+prefix);return line.trimStart();};
let signed=false;const paneIds=['pane-market','pane-support','pane-assets','pane-send','pane-exchange','pane-deals','pane-flow-sun'];
const node=(id)=>({id,dataset:{panel:id},hidden:false,inert:false,attrs:{},setAttribute(k,v){this.attrs[k]=v;}});
const tabs=paneIds.map(node),panes=paneIds.map(node),adminTab=node('pane-admin'),admin=node('pane-admin'),marketSection=node('marketSection');let scrolled=0;
const elements={marketSection,'center-nav-anchor':{scrollIntoView(opts){assert.equal(opts.block,'start');assert.equal(opts.behavior,'auto');scrolled++;}}};
const document={documentElement:{classList:{contains:c=>c==='lp-signed-in'&&signed}},getElementById:id=>elements[id]};
const navCtx={document,tabs,panes,admin,adminTab,active:'pane-market',pending:null,remember:()=>{navCtx.remembered=true;}};vm.createContext(navCtx);vm.runInContext(extract('function allowed(')+'\n'+extract('function show(id,scroll='),navCtx);
navCtx.show('pane-support',true,true);check(!panes[0].hidden&&panes[1].hidden&&!navCtx.remembered&&navCtx.pending==='pane-support','guest cannot navigate to protected pane; pending selection retained');
signed=true;navCtx.show('pane-support',true,true);check(!panes[1].hidden&&panes[0].hidden&&marketSection.hidden&&navCtx.remembered,'signed-in section switch hides unrelated market chart');
check(tabs[1].attrs['aria-pressed']==='true'&&scrolled===2,'selected tab marked and anchored');navCtx.show('pane-market');check(!panes[0].hidden&&!marketSection.hidden,'returning to Market restores chart section');
const ui=node('demo'),learningNode=node('learning'),modeNodes={};for(const id of ['world','crypto','atlas','trade','demo','real'])modeNodes['sm-mode-'+id]=node(id);modeNodes['sm-pattern-quiz']=node('quiz');modeNodes['sm-demo-trades']=node('trades');
const calls={world:0,crypto:0,refresh:0,atlas:0};const root={classList:{toggle(){}}};
const modeCtx={document:{...document,getElementById:id=>modeNodes[id]},ui,learning:learningNode,root,expanded:false,setExpanded(){},coach:{baseline(){}},marketMode:'demo',demoMode:true,fx:{activate(){calls.world++;},hide(){}},cryptoRates:{activate(){calls.crypto++;},hide(){}},paper:{setActive(v){modeCtx.paperActive=v;}},syncChartSource(){},modeLabels(){},draw(){},refresh(){calls.refresh++;},renderAcademy(){calls.atlas++;}};vm.createContext(modeCtx);vm.runInContext(extract('function setMode(mode)'),modeCtx);
signed=false;modeCtx.setMode('trade');check(modeCtx.marketMode==='world'&&ui.hidden&&learningNode.hidden&&!modeCtx.paperActive&&calls.refresh===0,'signed-out deep link stays on public rates; no demo refresh');
signed=true;modeCtx.setMode('trade');check(modeCtx.marketMode==='trade'&&!ui.hidden&&!learningNode.hidden&&modeCtx.paperActive&&calls.refresh===1,'signed-in demo display coordinates learning and chart');
modeCtx.setMode('atlas');check(ui.hidden&&!learningNode.hidden&&!modeCtx.paperActive&&modeNodes['sm-pattern-quiz'].hidden&&calls.atlas===1,'atlas displays education, not demo chart or quiz');
modeCtx.setMode('crypto');check(ui.hidden&&learningNode.hidden&&calls.crypto===1,'crypto rate mode hides unrelated learning');
console.log('PASS: '+checks+' navigation and market layout checks');
