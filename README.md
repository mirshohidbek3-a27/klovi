# KeyNova — klaviaturalar internet-do‘koni

## Muhim
Arxivingizdagi 28 ta rasm optimallashtirilib `assets/images/keyboard-01.webp` ... `keyboard-28.webp` ko‘rinishida joylandi. Mahsulot nomi va tavsiflar rasm ko‘rinishiga qarab berilgan; tasdiqlanmagan switch, ulanish yoki boshqa texnik xususiyatlar fakt sifatida yozilmadi. Narxlar namunaviy — haqiqiy narxlarni `assets/products.json` ichida almashtiring. Kirish/ro‘yxatdan o‘tish hozircha demo validatsiya, haqiqiy autentifikatsiya emas.

## GitHub + Vercel
1. GitHub’da yangi repository yarating.
2. ZIP ichidagi fayllarni repository root’ga joylashtirib push qiling.
3. Vercel’da **Add New → Project** orqali GitHub repository’ni import qiling.
4. Framework preset: **Other**. Build command bo‘sh, Output Directory `./` bo‘lsin.
5. Deploy qiling.

## Telegram bot
1. Telegram’da `@BotFather` ga `/newbot` yuborib bot yarating va token oling.
2. Yangi botga `/start` yuboring.
3. `https://api.telegram.org/bot<BOT_TOKEN>/getUpdates` manzilini oching va `message.chat.id` qiymatini oling. Tokenni hech kimga bermang.
4. Vercel Dashboard → Project → **Settings → Environment Variables** bo‘limida:
   - `TELEGRAM_BOT_TOKEN` = BotFather tokeni
   - `TELEGRAM_CHAT_ID` = olingan chat ID
5. Production muhitini tanlab Save qiling.
6. Deployments bo‘limidan **Redeploy** qiling.
7. Saytda savatchaga mahsulot qo‘shib, buyurtma yuborib, Telegram xabarini tekshiring.

Tokenni HTML, CSS, `script.js` yoki GitHub’ga yozmang. Faqat Vercel Environment Variables’da saqlang. `.env.local` Git’ga kiritilmaydi.

## Mahalliy ishga tushirish
`index.html` ni brauzerda ochib katalog, qidiruv, savatcha va dizaynni ko‘rish mumkin. Telegram API oddiy `file://` yoki statik Live Server’da ishlamaydi; u Vercel serverless `/api/order` funksiyasi orqali ishlaydi. `.env.example` dan `.env.local` nusxa oling va qiymatlarni faqat mahalliy serverless muhitida ishlating.

## Katalogni o‘zgartirish
`assets/products.json` ichidagi `name`, `category`, `description`, `price`, `oldPrice`, `rating`, `image`, `new`, `sale` maydonlarini tahrirlash mumkin. Rasm yo‘li mavjud faylga mos bo‘lishi kerak.

## Funksiyalar
- 28 mahsulotli katalog, qidiruv, kategoriya filtri, narx saralash, chegirma va sevimlilar.
- Savatcha, miqdor +/- , o‘chirish, tozalash, jami hisoblash va LocalStorage.
- Mahsulot tafsiloti modal oynasi.
- 4 til: o‘zbek lotin, o‘zbek kirill, ingliz, rus.
- Dark/light rejimi va LocalStorage.
- Checkout va Vercel API orqali Telegram buyurtma yuborish.
- Kirish/ro‘yxatdan o‘tish — demo validatsiya.

Ishga tushirishdan oldin katalog narxlari, yetkazib berish shartlari, aloqa ma’lumotlari va biznes siyosatini yangilang. Ishlab chiqarish savdosi uchun qo‘shimcha rate limiting/CAPTCHA, buyurtmalar bazasi va monitoring qo‘shish tavsiya qilinadi.


## KeyNova yangilanishi

- `Biz haqimizda` bo‘limi 30 ta mavzuli qismdan iborat va asosiy matni 3 000 ta so‘zga teng.
- `Xaridorlar fikri` bo‘limi qo‘shildi. Ko‘rsatilgan boshlang‘ich sharhlar namuna ekanligi alohida belgilangan.
- Foydalanuvchi sharhlari brauzerning `localStorage` xotirasida saqlanadi. Bu demo saqlash usuli bo‘lib, boshqa qurilmalarga yoki serverga yuborilmaydi.
- Navbar ichidagi `Biz haqimizda` va `Fikrlar` havolalari tegishli bo‘limlarga olib boradi.
- Mahsulot katalogidagi 28 ta rasm fayli mavjudligi tekshirildi.
