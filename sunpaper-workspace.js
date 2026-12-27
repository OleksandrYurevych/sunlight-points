/* Local visual workspace preferences; never touches trading, orders, or balances. */
(function(){
'use strict';
const KEY='sun.paper.workspace.v1',NAMES=['chart','market','order'],DEFAULT={order:NAMES,book:17,form:23};
const copy={
en:{title:'Workspace layout',help:'Drag the panel grips or use the arrow buttons to change the order. Adjust side panel widths. Preferences are saved on this browser.',chart:'Chart',market:'Order book',order:'Order form',left:'Move earlier',right:'Move later',drag:'Drag panel',book:'Order book width',form:'Order form width',reset:'Reset layout',preset:'Chart first',align:'Trading controls first',moved:'Panel order',resize:'Width controls apply on wide screens'},
uk:{title:'Робоча область',help:'Перетягуйте панелі за ручки або змінюйте порядок стрілками. Налаштуйте ширину бічних панелей. Налаштування збережено в цьому браузері.',chart:'Графік',market:'Книга ордерів',order:'Форма ордера',left:'Перемістити раніше',right:'Перемістити пізніше',drag:'Перетягнути панель',book:'Ширина книги ордерів',form:'Ширина форми ордера',reset:'Скинути вигляд',preset:'Графік першим',align:'Торгівельні інструменти першими',moved:'Порядок панелей',resize:'Ширина застосовується на широких екранах'},
ru:{title:'Рабочая область',help:'Перетаскивайте панели за ручки или меняйте порядок стрелками. Настройте ширину боковых панелей. Настройки сохраняются в этом браузере.',chart:'График',market:'Стакан',order:'Форма ордера',left:'Переместить раньше',right:'Переместить позже',drag:'Перетащить панель',book:'Ширина стакана',form:'Ширина формы ордера',reset:'Сбросить вид',preset:'График первым',align:'Торговые инструменты первыми',moved:'Порядок панелей',resize:'Ширина применяется на широких экранах'}
};
const uiLang=()=> (document.documentElement.lang||'en').toLowerCase().split('-')[0],getWords=()=>copy[uiLang()]||window.SunPaperWorkspaceLocales?.[uiLang()]||copy.en;
function sanitize(s){const order=Array.isArray(s?.order)&&s.order.length===3&&new Set(s.order).size===3&&s.order.every(x=>NAMES.includes(x))?[...s.order]:[...DEFAULT.order];const num=(v,min,max,fallback)=>Number.isFinite(v)?Math.round(Math.max(min,Math.min(max,v))):fallback;return {order,book:num(s?.book,15,25,DEFAULT.book),form:num(s?.form,20,30,DEFAULT.form)};}
function shifted(s,name,delta){const next=sanitize(s),i=next.order.indexOf(name),j=i+delta;if(i<0||j<0||j>=3)return next;[next.order[i],next.order[j]]=[next.order[j],next.order[i]];return next;}
function swapped(s,from,to){const next=sanitize(s),i=next.order.indexOf(from),j=next.order.indexOf(to);if(i>=0&&j>=0&&i!==j){next.order.splice(i,1);next.order.splice(j,0,from);}return next;}
const el=(t,c,txt)=>{const n=document.createElement(t);if(c)n.className=c;if(txt!==undefined)n.textContent=txt;return n;};
function mount(panel,ui){
 const grid=panel?.querySelector('.paper-grid');if(!grid||!ui)return {setActive(){}};
 if(grid._workspace)return grid._workspace;
 const pieces=Object.fromEntries(NAMES.map(x=>[x,grid.querySelector('.paper-'+x)]));if(NAMES.some(x=>!pieces[x]))return {setActive(){}};
 let state;try{state=sanitize(JSON.parse(localStorage.getItem(KEY)||'null'));}catch(_){state=sanitize(null);}
 let active=false,first=true,drag=null;
 const controls=el('details','paper-workspace-controls'),summary=el('summary'),help=el('p','paper-workspace-help'),presetRow=el('div','paper-workspace-presets'),sizeRow=el('div','paper-workspace-sizes'),note=el('small','paper-workspace-note'),status=el('span','paper-workspace-status');status.setAttribute('role','status');
 controls.append(summary,help,presetRow,sizeRow,note,status);grid.before(controls);
 function button(fn){const b=el('button');b.type='button';b.addEventListener('click',fn);return b;}
 const chartPreset=button(()=>{state.order=[...NAMES];apply(true,true);}),tradePreset=button(()=>{state.order=['order','chart','market'];apply(true,true);}),reset=button(()=>{state=sanitize(null);apply(true,true);});presetRow.append(chartPreset,tradePreset,reset);
 const sliders={};for(const [key,min,max] of [['book',15,25],['form',20,30]]){const label=el('label'),title=el('span'),amount=el('output'),input=el('input');input.type='range';input.min=min;input.max=max;input.step=1;input.id='paper-workspace-'+key;amount.htmlFor=input.id;label.append(title,amount,input);label.className='paper-workspace-size';sizeRow.append(label);sliders[key]={input,title,amount};input.addEventListener('input',()=>{state[key]=Number(input.value);apply(false,false);});input.addEventListener('change',()=>{save();notifyResize();});}
 const handles={};for(const name of NAMES){
 const p=pieces[name],bar=el('div','paper-workspace-grip'),dragHandle=el('span','paper-workspace-drag','⋮⋮'),title=el('span','paper-workspace-panel-name'),left=button(()=>{state=shifted(state,name,-1);apply(true,true);}),right=button(()=>{state=shifted(state,name,1);apply(true,true);});left.textContent='←';right.textContent='→';dragHandle.draggable=true;dragHandle.setAttribute('aria-hidden','true');bar.append(dragHandle,title,left,right);p.prepend(bar);handles[name]={left,right,title,dragHandle};
 dragHandle.addEventListener('dragstart',e=>{drag=name;try{e.dataTransfer.setData('text/plain',name);e.dataTransfer.effectAllowed='move';}catch(_){}grid.classList.add('paper-workspace-dragging');});
 dragHandle.addEventListener('dragend',clearDrag);
 p.addEventListener('dragover',e=>{if(drag&&drag!==name){e.preventDefault();p.classList.add('paper-workspace-target');if(e.dataTransfer)e.dataTransfer.dropEffect='move';}});
 p.addEventListener('dragleave',e=>{if(!p.contains(e.relatedTarget))p.classList.remove('paper-workspace-target');});
 p.addEventListener('drop',e=>{if(!drag)return;e.preventDefault();const from=drag;clearDrag();state=swapped(state,from,name);apply(true,true);});
 }
 function clearDrag(){drag=null;grid.classList.remove('paper-workspace-dragging');NAMES.forEach(x=>pieces[x].classList.remove('paper-workspace-target'));}
 function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(_){}}
 let resizeId;function notifyResize(){clearTimeout(resizeId);resizeId=setTimeout(()=>{if(active)window.dispatchEvent(new Event('resize'));},100);}
 function labels(){const w=getWords();summary.textContent=w.title;help.textContent=w.help;chartPreset.textContent=w.preset;tradePreset.textContent=w.align;reset.textContent=w.reset;note.textContent=w.resize;for(const key of ['book','form'])sliders[key].title.textContent=w[key];for(const name of NAMES){const h=handles[name];h.title.textContent=w[name];h.dragHandle.title=w.drag+' · '+w[name];h.left.setAttribute('aria-label',w.left+' · '+w[name]);h.right.setAttribute('aria-label',w.right+' · '+w[name]);} }
 function apply(persist,announce){state=sanitize(state);const focus=document.activeElement;let changed=false;for(let i=0;i<3;i++){const panelNode=pieces[state.order[i]];if(grid.children[i]!==panelNode){grid.insertBefore(panelNode,grid.children[i]||null);changed=true;}}if(changed&&focus&&grid.contains(focus)&&document.activeElement!==focus)focus.focus({preventScroll:true});
 grid.style.setProperty('--pw-areas','"'+state.order.join(' ')+'"');grid.style.setProperty('--pw-tablet-areas','"'+state.order[0]+' '+state.order[0]+'" "'+state.order[1]+' '+state.order[2]+'"');grid.style.setProperty('--pw-mobile-areas',state.order.map(s=>'"'+s+'"').join(' '));
 const width={chart:100-state.book-state.form,market:state.book,order:state.form};grid.style.setProperty('--pw-columns',state.order.map(x=>'minmax(0,'+width[x]+'fr)').join(' '));
 for(const key of ['book','form']){sliders[key].input.value=state[key];sliders[key].amount.textContent=state[key]+'%';}
 for(const name of NAMES){const i=state.order.indexOf(name);handles[name].left.disabled=i===0;handles[name].right.disabled=i===2;}
 if(announce){const w=getWords();status.textContent=w.moved+': '+state.order.map(x=>w[x]).join(' · ');}
 if(persist)save();notifyResize();}
 function setActive(value){active=!!value;refreshVisibility();if(active&&first){const t=panel.querySelector('.paper-chart-tools');if(t){t.open=false;first=false;}}if(active)notifyResize();else clearDrag();}
 function refreshVisibility(){const visible=active&&!panel.hidden&&!ui.hidden&&!ui.closest('#marketSection')?.hidden&&!ui.closest('.center-pane')?.hidden;document.documentElement.classList.toggle('sp-paper-workspace',visible);}
 const observer=new MutationObserver(refreshVisibility);for(const n of [panel,ui,ui.closest('#marketSection'),ui.closest('.center-pane')])if(n)observer.observe(n,{attributes:true,attributeFilter:['hidden']});
 new MutationObserver(labels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 labels();apply(false,false);const api={setActive};grid._workspace=api;return api;
}
window.SunPaperWorkspace=Object.freeze({mount,sanitize,shifted,swapped});
})();
