import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
import {pathToFileURL} from "node:url";
import {prisma} from "./database.js";
const groups=new Set(["size","milk","sweetness","extras"]);
const valid=body=>body&&typeof body==="object"&&typeof body.tableToken==="string"&&Array.isArray(body.items)&&body.items.length>0&&body.items.length<=30&&body.items.every(item=>item&&typeof item.menuItemId==="string"&&Number.isInteger(item.quantity)&&item.quantity>=1&&item.quantity<=20&&Array.isArray(item.modifierIds)&&item.modifierIds.every(id=>typeof id==="string"));
export function createApp({prismaClient=prisma}={}){
 const app=express();app.use(helmet());app.use(cors({origin:process.env.CORS_ORIGIN?.split(",")??true}));app.use(express.json({limit:"1mb"}));
 app.get("/api/health",(_req,res)=>res.json({status:"ok",application:"cafe",timestamp:new Date().toISOString()}));
 app.get("/api/health/ready",async(_req,res)=>{try{await prismaClient.$queryRawUnsafe("SELECT 1");return res.json({status:"ready",application:"cafe",database:"connected",timestamp:new Date().toISOString()});}catch(error){console.error("cafe PostgreSQL readiness check failed:",error);return res.status(503).json({status:"not_ready",application:"cafe",database:"disconnected",timestamp:new Date().toISOString()});}});
 app.get("/api/v1",(_req,res)=>res.json({name:"کافه‌نگار",version:"0.2.0",locale:"fa-IR",direction:"rtl"}));
 app.get("/api/v1/tables/:qrToken/menu",async(req,res)=>{try{const table=await prismaClient.cafeTable.findUnique({where:{qrToken:req.params.qrToken},include:{cafe:{include:{menuItems:{where:{isAvailable:true},orderBy:[{category:"asc"},{name:"asc"}],include:{modifiers:{where:{isAvailable:true},orderBy:[{group:"asc"},{name:"asc"}]}}}}}}});if(!table)return res.status(404).json({error:"TABLE_NOT_FOUND"});return res.json({cafe:{name:table.cafe.name,slug:table.cafe.slug},table:{id:table.id,label:table.label},menuItems:table.cafe.menuItems.map(item=>({id:item.id,name:item.name,category:item.category,description:item.description,note:item.note,price:item.price,modifiers:item.modifiers.filter(m=>groups.has(m.group)).map(({id,group,name,priceDelta})=>({id,group,name,priceDelta}))}))});}catch(error){console.error("cafe menu retrieval failed:",error);return res.status(500).json({error:"MENU_UNAVAILABLE"});}});
 app.post("/api/v1/orders",async(req,res)=>{
  if(!valid(req.body))return res.status(400).json({error:"INVALID_ORDER"});const {tableToken,items}=req.body;
  if(new Set(items.map(item=>item.menuItemId)).size!==items.length)return res.status(400).json({error:"DUPLICATE_MENU_ITEM_LINES"});
  try{const result=await prismaClient.$transaction(async tx=>{
   const table=await tx.cafeTable.findUnique({where:{qrToken:tableToken}});if(!table)return {error:"TABLE_NOT_FOUND",status:404};
   const records=await tx.cafeMenuItem.findMany({where:{id:{in:items.map(item=>item.menuItemId)},cafeId:table.cafeId,isAvailable:true},include:{modifiers:{where:{isAvailable:true}}}});
   if(records.length!==items.length)return {error:"MENU_ITEM_UNAVAILABLE",status:409};
   const byId=new Map(records.map(item=>[item.id,item])),snapshots=[];let total=0;
   for(const requested of items){const item=byId.get(requested.menuItemId),ids=requested.modifierIds;if(new Set(ids).size!==ids.length)return {error:"DUPLICATE_MODIFIERS",status:400};const allowed=new Map(item.modifiers.filter(m=>groups.has(m.group)).map(m=>[m.id,m]));if(ids.some(id=>!allowed.has(id)))return {error:"INVALID_MODIFIER",status:409};const selected=ids.map(id=>allowed.get(id)),counts=new Map();for(const m of selected)counts.set(m.group,(counts.get(m.group)||0)+1);if([...counts.values()].some(count=>count>1))return {error:"MULTIPLE_MODIFIERS_IN_GROUP",status:400};const unitPrice=item.price+selected.reduce((sum,m)=>sum+m.priceDelta,0);if(unitPrice<0)return {error:"INVALID_CONFIGURED_PRICE",status:409};const lineTotal=unitPrice*requested.quantity;total+=lineTotal;snapshots.push({menuItemId:item.id,itemName:item.name,basePrice:item.price,quantity:requested.quantity,unitPrice,lineTotal,configuration:selected.map(({group,name,priceDelta})=>({group,name,priceDelta}))});}
   const order=await tx.cafeOrder.create({data:{tableId:table.id,status:"received",paymentStatus:"unpaid",total,items:{create:snapshots}},include:{items:true}});return {order,table};
  });if(result.error)return res.status(result.status).json({error:result.error});return res.status(201).json({order:{id:result.order.id,tableLabel:result.table.label,status:result.order.status,paymentStatus:result.order.paymentStatus,total:result.order.total,createdAt:result.order.createdAt,items:result.order.items.map(item=>({itemName:item.itemName,quantity:item.quantity,unitPrice:item.unitPrice,lineTotal:item.lineTotal,configuration:item.configuration}))}});
  }catch(error){console.error("cafe order creation failed:",error);return res.status(500).json({error:"ORDER_CREATION_FAILED"});}
 });
 app.use((req,res)=>res.status(404).json({error:"NOT_FOUND",path:req.path}));return app;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){const port=Number(process.env.PORT??41002);createApp().listen(port,"0.0.0.0",()=>console.log("cafe API listening on "+port));}
