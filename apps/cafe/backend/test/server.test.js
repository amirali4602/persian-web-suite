import test from "node:test";
import assert from "node:assert/strict";
import {createApp} from "../src/server.js";
async function withServer(run,db,rateLimitOptions){const server=createApp({prismaClient:db,rateLimitOptions}).listen(0);await new Promise(r=>server.once("listening",r));try{await run("http://127.0.0.1:"+server.address().port);}finally{await new Promise((r,j)=>server.close(e=>e?j(e):r()));}}
const latte={id:"latte",name:"لاته",category:"قهوه گرم",description:"قهوه",note:"کلاسیک",price:155000,modifiers:[{id:"medium",group:"size",name:"متوسط",priceDelta:0,isAvailable:true},{id:"large",group:"size",name:"بزرگ",priceDelta:35000,isAvailable:true},{id:"oat",group:"milk",name:"شیر جو دوسر",priceDelta:35000,isAvailable:true},{id:"shot",group:"extras",name:"شات اضافه",priceDelta:45000,isAvailable:true}]};
function db(){const state={created:null};return {state,$queryRawUnsafe:async()=>[1],cafeTable:{findUnique:async({where,include})=>where.qrToken==="ok"?(include?{id:"t4",cafeId:"c1",label:"04",cafe:{name:"کافه‌نگار",slug:"cafe-negar",menuItems:[latte]}}:{id:"t4",cafeId:"c1",label:"04"}):null},$transaction:async fn=>fn({cafeTable:{findUnique:async({where})=>where.qrToken==="ok"?{id:"t4",cafeId:"c1",label:"04"}:null},cafeMenuItem:{findMany:async({where})=>where.id.in.includes("latte")?[latte]:[]},cafeOrder:{create:async({data})=>{state.created=data;return {id:"o1",...data,createdAt:new Date(),items:data.items.create};}}})};}
test("health endpoints",async()=>withServer(async base=>{assert.equal((await fetch(base+"/api/health")).status,200);assert.equal((await fetch(base+"/api/health/ready")).status,200);},db()));
test("QR token resolves menu",async()=>withServer(async base=>{const r=await fetch(base+"/api/v1/tables/ok/menu"),b=await r.json();assert.equal(r.status,200);assert.equal(b.table.label,"04");assert.equal(b.menuItems[0].modifiers.length,4);},db()));
test("unknown QR token returns 404",async()=>withServer(async base=>{const r=await fetch(base+"/api/v1/tables/no/menu");assert.equal(r.status,404);assert.deepEqual(await r.json(),{error:"TABLE_NOT_FOUND"});},db()));
test("server calculates price and persists snapshots",async()=>{const d=db();await withServer(async base=>{const r=await fetch(base+"/api/v1/orders",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tableToken:"ok",items:[{menuItemId:"latte",quantity:2,modifierIds:["large","oat","shot"]}]})}),b=await r.json();assert.equal(r.status,201);assert.equal(b.order.total,540000);assert.equal(b.order.paymentStatus,"unpaid");assert.equal(d.state.created.items.create[0].basePrice,155000);},d);});
test("client prices are ignored and invalid modifiers rejected",async()=>withServer(async base=>{const r=await fetch(base+"/api/v1/orders",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tableToken:"ok",total:1,items:[{menuItemId:"latte",quantity:1,modifierIds:["foreign"]}]})});assert.equal(r.status,409);assert.deepEqual(await r.json(),{error:"INVALID_MODIFIER"});},db()));
test("invalid quantity and duplicate item lines rejected",async()=>withServer(async base=>{const bad=await fetch(base+"/api/v1/orders",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tableToken:"ok",items:[{menuItemId:"latte",quantity:0,modifierIds:[]}]})});const duplicate=await fetch(base+"/api/v1/orders",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({tableToken:"ok",items:[{menuItemId:"latte",quantity:1,modifierIds:[]},{menuItemId:"latte",quantity:1,modifierIds:[]}]})});assert.equal(bad.status,400);assert.equal(duplicate.status,400);},db()));

test("public cafe orders are rate limited", async () => withServer(async base => {
  const url=base+"/api/v1/orders";
  const send=()=>fetch(url,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({})});
  assert.equal((await send()).status,400);
  assert.equal((await send()).status,400);
  const limited=await send();
  assert.equal(limited.status,429);
  assert.equal((await limited.json()).error,"RATE_LIMITED");
},db(),{maxRequests:2,windowMs:60000}));
