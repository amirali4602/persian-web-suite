import "dotenv/config";
import { PrismaClient } from "@prisma/client";
const prisma=new PrismaClient();
const menu=[
["espresso","اسپرسو","قهوه گرم",95000,"قهوه‌ی تازه‌آسیاب‌شده با عصاره‌گیری کوتاه","تلخ و پرقدرت",["size","sweetness","extras"]],
["americano","آمریکانو","قهوه گرم",115000,"اسپرسو و آب داغ؛ ساده و متعادل","سبک و روزانه",["size","sweetness","extras"]],
["latte","لاته","قهوه گرم",155000,"اسپرسو با شیر بخار‌داده‌شده و فوم لطیف","نرم و شیری",["size","milk","sweetness","extras"]],
["cappuccino","کاپوچینو","قهوه گرم",145000,"ترکیب متعادل اسپرسو، شیر و فوم","کلاسیک",["size","milk","sweetness","extras"]],
["coldbrew","کلدبرو","قهوه سرد",165000,"دم‌آوری سرد و آرام برای طعمی شفاف","خنک و ملایم",["size","sweetness","extras"]],
["icedlatte","آیس لاته","قهوه سرد",175000,"اسپرسو، شیر سرد و یخ","خنک و خامه‌ای",["size","milk","sweetness","extras"]],
["matcha","ماچا لاته","چای و ماچا",185000,"ماچای ژاپنی با شیر انتخابی شما","گیاهی و لطیف",["size","milk","sweetness","extras"]],
["tea","چای ارل‌گری","چای و ماچا",85000,"چای سیاه معطر با رایحه‌ی برگاموت","معطر",["sweetness"]],
["brownie","براونی شکلاتی","شیرینی",125000,"براونی دست‌ساز با شکلات تلخ","پیشنهاد کنار قهوه",[]],
["croissant","کروسان کره‌ای","شیرینی",110000,"خمیر لایه‌ای با کره‌ی تازه","تازه از فر",[]]
];
const options={size:[["کوچک",-20000],["متوسط",0],["بزرگ",35000]],milk:[["شیر معمولی",0],["شیر جو دوسر",35000],["بدون لاکتوز",20000]],sweetness:[["بدون شکر",0],["کم",0],["معمولی",0],["شیرین",0]],extras:[["شات اضافه",45000],["سیروپ وانیل",25000]]};
async function main(){
 const cafe=await prisma.cafe.upsert({where:{slug:"cafe-negar"},update:{name:"کافه‌نگار"},create:{id:"cafe-negar",name:"کافه‌نگار",slug:"cafe-negar"}});
 for(let n=1;n<=8;n++){const label=String(n).padStart(2,"0"),qrToken="cafenegar-table-"+label+"-qr";await prisma.cafeTable.upsert({where:{cafeId_label:{cafeId:cafe.id,label}},update:{qrToken},create:{id:"cafe-table-"+label,cafeId:cafe.id,label,qrToken}});}
 for(const [key,name,category,price,description,note,groups] of menu){const id="cafe-menu-"+key;await prisma.cafeMenuItem.upsert({where:{id},update:{cafeId:cafe.id,name,category,price,description,note,isAvailable:true},create:{id,cafeId:cafe.id,name,category,price,description,note}});for(const group of groups)for(const [modifierName,priceDelta] of options[group])await prisma.modifier.upsert({where:{menuItemId_group_name:{menuItemId:id,group,name:modifierName}},update:{priceDelta,isAvailable:true},create:{menuItemId:id,group,name:modifierName,priceDelta}});}
 console.log("Seeded Cafe Negar, 8 tables, 10 menu items and allowed modifiers.");
}
main().catch(error=>{console.error("Cafe seed failed:",error);process.exitCode=1;}).finally(()=>prisma.$disconnect());
