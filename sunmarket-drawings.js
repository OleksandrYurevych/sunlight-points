/* Chart annotations are local to the current session and never change trades. */
(function(root){'use strict';
const tools=Object.freeze({trend:2,horizontal:1,channel:3,rectangle:2,arrow:2,ruler:2});
const valid=p=>p&&Number.isFinite(p.time)&&Number.isFinite(p.price)&&p.price>0;
function create(type,points){
 if(!Object.hasOwn(tools,type)||!Array.isArray(points)||points.length!==tools[type]||!points.every(valid))return null;
 const p=points.map(v=>({time:v.time,price:v.price}));
 if(type==='channel'&&p[0].time===p[1].time)return null;
 if(type!=='horizontal'&&p[0].time===p[1].time&&p[0].price===p[1].price)return null;
 return {type,points:p};
}
function measure(a,b,ms){if(!valid(a)||!valid(b)||!Number.isFinite(ms)||ms<=0)return null;return {change:b.price-a.price,percent:100*(b.price-a.price)/a.price,intervals:Math.abs(b.time-a.time)/ms};}
function project(mark,x,y,left,right){
 const shape=create(mark?.type,mark?.points);if(!shape)return null;
 const p=shape.points.map(v=>({x:x(v.time),y:y(v.price)}));if(!p.every(v=>Number.isFinite(v.x)&&Number.isFinite(v.y)))return null;
 const [a,b,c]=p;
 if(shape.type==='horizontal')return {lines:[[left,a.y,right,a.y]],labelAt:{x:right,y:a.y}};
 if(shape.type==='channel'){
  if(a.x===b.x)return null;const offset=c.y-(a.y+(b.y-a.y)*(c.x-a.x)/(b.x-a.x));
  return {lines:[[a.x,a.y,b.x,b.y],[a.x,a.y+offset,b.x,b.y+offset]],polygon:[[a.x,a.y],[b.x,b.y],[b.x,b.y+offset],[a.x,a.y+offset]]};
 }
 if(shape.type==='rectangle')return {rect:{x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),width:Math.abs(b.x-a.x),height:Math.abs(b.y-a.y)}};
 return {lines:[[a.x,a.y,b.x,b.y]],end:b};
}
const api=Object.freeze({tools,create,measure,project});if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SunMarketDrawings=api;
})(typeof window!=='undefined'?window:globalThis);