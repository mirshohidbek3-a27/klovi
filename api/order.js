// Vercel Serverless Function. Token faqat Environment Variables'da saqlanadi.
const esc = v => String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
module.exports = async (req,res) => {
 res.setHeader("Content-Type","application/json; charset=utf-8");
 if(req.method!=="POST") return res.status(405).json({error:"Faqat POST so‘rovi qabul qilinadi."});
 const token=process.env.TELEGRAM_BOT_TOKEN, chat=process.env.TELEGRAM_CHAT_ID;
 if(!token||!chat) return res.status(503).json({error:"Telegram bot sozlanmagan. Administrator bilan bog‘laning."});
 const b=req.body||{},c=b.customer||{},items=b.items;
 if(!c.name||!c.phone||!c.address||!Array.isArray(items)||!items.length||items.length>30) return res.status(400).json({error:"Buyurtma ma’lumotlari to‘liq emas."});
 if([c.name,c.phone,c.address,c.note||""].some(x=>String(x).length>600)) return res.status(400).json({error:"Kiritilgan ma’lumot juda uzun."});
 let total=0,lines=[];
 for(const [i,x] of items.entries()){let q=Number(x.quantity),p=Number(x.price);if(!x.name||x.name.length>120||!Number.isInteger(q)||q<1||q>50||!Number.isFinite(p)||p<0||p>1e8)return res.status(400).json({error:"Mahsulot ma’lumotlari noto‘g‘ri."});total+=q*p;lines.push(`${i+1}. ${esc(x.name)}\\n   Soni: ${q} dona\\n   Narxi: ${new Intl.NumberFormat("uz-UZ").format(p)} so‘m`)}
 if(!Number.isFinite(total)||total!==Number(b.total))return res.status(400).json({error:"Buyurtma jami summasi mos emas."});
 const msg=`🛍️ <b>YANGI BUYURTMA — KEYNOVA</b>\\n\\n👤 Mijoz: ${esc(c.name)}\\n📞 Telefon: ${esc(c.phone)}\\n📍 Manzil: ${esc(c.address)}\\n\\n⌨️ <b>Mahsulotlar:</b>\\n${lines.join("\\n")}\\n\\n💰 <b>Jami: ${new Intl.NumberFormat("uz-UZ").format(total)} so‘m</b>\\n\\n📝 Izoh: ${esc(c.note||"—")}`;
 try{const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({chat_id:chat,text:msg,parse_mode:"HTML"})});const out=await r.json();if(!r.ok||!out.ok)return res.status(502).json({error:"Telegram buyurtmani qabul qilmadi. Keyinroq qayta urinib ko‘ring."});return res.status(200).json({ok:true})}catch(e){return res.status(502).json({error:"Telegram xizmatiga ulanishda xatolik."})}
};