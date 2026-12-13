const assert=require('node:assert/strict');
const {tools,create,measure,project}=require('../sunmarket-drawings.js');
let checks=0;const check=(v,m)=>{assert.ok(v,m);checks++};
const a={time:0,price:100},b={time:60000,price:110},c={time:120000,price:120},d={time:120000,price:140};
const x=t=>t/60000*20,y=p=>200-p;
check(Object.keys(tools).length===6,'six drawing tools');
check(create('unknown',[a])===null,'invalid tool');
check(create('trend',[a])===null,'incomplete tool');
check(create('trend',[a,a])===null,'degenerate line');
check(create('horizontal',[{time:0,price:0}])===null,'invalid price');
check(create('channel',[a,{...b,time:0},c])===null,'vertical channel rejected');
check(measure(a,b,60000).percent===10&&measure(a,b,60000).intervals===1,'ruler rise');
check(Math.abs(measure(b,a,60000).percent+100/11)<1e-10,'ruler fall');
check(measure(a,b,0)===null,'invalid interval');
check(project(create('horizontal',[a]),x,y,0,100).lines[0].join(',')==='0,100,100,100','horizontal line');
check(project(create('rectangle',[b,a]),x,y,0,100).rect.width===20,'rectangle order');
check(project(create('channel',[a,b,d]),x,y,0,100).lines[1].join(',')==='0,80,20,70','parallel channel');
check(project(create('arrow',[a,b]),x,y,0,100).end.x===20,'arrow endpoint');
check(project(create('trend',[a,b]),()=>NaN,y,0,100)===null,'invalid projection');
for(let i=1;i<=200;i++){
 const p={time:i*60000,price:100+i},q={time:(i+1)*60000,price:102+i},z={time:(i+2)*60000,price:106+i};
 for(const [id,n] of Object.entries(tools)){const mark=create(id,[p,q,z].slice(0,n)),geom=project(mark,x,y,0,100);check(!!geom,'valid '+id+' '+i);}
 check(Math.abs(measure(p,q,60000).percent-200/p.price)<1e-10,'ruler percent '+i);
 const lines=project(create('channel',[p,q,z]),x,y,0,100).lines;
 check(Math.abs((lines[0][3]-lines[0][1])-(lines[1][3]-lines[1][1]))<1e-10,'parallel '+i);
}
console.log('PASS: '+checks+' drawing checks');