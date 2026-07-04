# Robotexnika — o'quv sayti

Robotexnika o'rgatish metodikasi, videodarslar va jihozlarni o'qituvchilarga to'plamlar shaklida sotuvchi platforma. Loyiha bosqichma-bosqich quriladi:

1. **Loyiha skeleti + ma'lumotlar tuzilmasi** ✅
2. **Admin panel** (to'plam/dars/jihoz boshqaruvi) ✅
3. **Asosiy sayt** (o'qituvchilar uchun) ✅ (hozirgi bosqich)
4. To'lov oqimi (naqd + karta)
5. Telegram bot
6. Dizayn (oq/qora/qizil/yashil, header animatsiyalari)

## Texnologiyalar

- **Next.js** (TypeScript, App Router, Tailwind CSS)
- **Prisma ORM** + **PostgreSQL**

## Ma'lumotlar tuzilmasi

`prisma/schema.prisma` faylida asosiy modellar:

- `Package` — to'plam (nomi, yosh guruhi: bog'cha/maktab, davomiylik, narx)
- `Lesson` — to'plamdagi video darslar (tartib raqami, nomi, video havolasi)
- `Equipment` — jihozlar (nomi, rasmi, birlik narxi)
- `LessonEquipment` — har bir darsga biriktirilgan jihoz va uning 1 o'quvchiga mo'ljallangan miqdori (masalan 4 g'ildirak/1 o'quvchi). Jami kerakli jihoz soni bazada saqlanmaydi — `studentsCount * quantityPerStudent` orqali ilova darajasida hisoblanadi
- `Teacher` — o'qituvchi (telefon + parol bilan kiradi, telegram ID keyingi bosqichda bog'lanadi, o'quvchilar soni)
- `Order` — buyurtma (to'plam, o'quvchilar soni, to'lov usuli: naqd/karta, holati: kutilmoqda/tasdiqlangan/yetkazilgan/bekor qilingan)
- `Admin` — admin panelga kiruvchilar

## Lokal ishga tushirish

### 1. Bog'liqliklarni o'rnatish

```bash
npm install
```

### 2. Ma'lumotlar bazasini tanlash

**Variant A — Docker (tavsiya etiladi):**

Docker Desktop o'rnating: https://www.docker.com/products/docker-desktop/

```bash
docker compose up -d
```

Bu `docker-compose.yml`dagi sozlamalar bilan mos keladigan `.env` allaqachon repo ichida bor (`robotexnika`/`robotexnika`/`robotexnika`).

**Variant B — Prisma'ning o'rnatilgan lokal serveri:**

```bash
npx prisma dev
```

> Eslatma: bu buyruq hozircha ba'zi Windows muhitlarida (PGlite'ning fayl tizimi bilan bog'liq "Cross-device link" xatosi) ishlamasligi mumkin. Agar xatolik chiqsa, Variant A (Docker) dan foydalaning.

### 3. `.env` faylini sozlash

`.env.example` faylidan nusxa oling (agar `.env` mavjud bo'lmasa):

```bash
cp .env.example .env
```

### 4. Migratsiyani ishga tushirish

```bash
npx prisma migrate dev --name init
```

Bu `prisma/schema.prisma`dagi jadvallarni bazada yaratadi.

### 5. Standart admin hisobini yaratish

```bash
npx prisma db seed
```

`.env`dagi `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD` bilan (standart: `admin@robotexnika.uz` / `robotexnika2026`) admin yaratiladi. Buyruq idempotent — qayta ishga tushirsangiz xato bermaydi.

### 6. Dasturni ishga tushirish

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) manzilida ochiladi. Admin panel: [http://localhost:3000/admin/login](http://localhost:3000/admin/login).

## Admin panel

- `/admin/login` — kirish (email + parol)
- `/admin/packages` — barcha to'plamlar ro'yxati
- `/admin/packages/new` — yangi to'plam: sarlavha, yosh guruhi, davomiylik, narx + video darslar + har bir darsga jihoz biriktirish (mavjud jihozdan tanlash yoki yangisini rasm bilan yuklash)
- `/admin/packages/[id]/edit` — mavjud to'plamni tahrirlash

Jihoz rasmlari `public/uploads/equipment/` papkasiga saqlanadi (git'ga kiritilmaydi — `.gitignore`da). Bu vaqtinchalik yechim: production hostingga chiqarilganda bulutli fayl saqlash xizmatiga almashtiriladi.

Dars videolari havola emas, to'g'ridan-to'g'ri fayl sifatida yuklanadi va `public/uploads/videos/` papkasiga saqlanadi (mp4/webm, maksimal 300MB — `src/lib/uploads.ts`da sozlanadi). Yuklash `src/app/api/admin/upload-video/route.ts` Route Handler orqali diskka **stream** qilinadi (Server Action orqali emas — u standart holda 1MB body chegarasiga ega). O'qituvchi videoni saytning o'zida `<video>` tegi orqali ko'radi, boshqa saytga (masalan YouTube) yo'naltirilmaydi.

`.env`da qo'shimcha o'zgaruvchilar kerak: `SESSION_SECRET` (sessiya JWT imzosi uchun maxfiy kalit — har bir muhit uchun o'zingiz generatsiya qiling: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`), `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`.

## Asosiy sayt (o'qituvchilar uchun)

- `/` — bosh sahifa
- `/packages` — e'lon qilingan (`isPublished: true`) to'plamlar ro'yxati, yosh guruhi bo'yicha filtr
- `/packages/[slug]` — to'plam tafsiloti: video darslar (hozircha hammaga ochiq, to'lov tekshiruvi keyingi bosqichda qo'shiladi) + o'quvchilar soniga qarab jihoz/narxni jonli hisoblovchi kalkulyator
- `/register`, `/login` — o'qituvchi hisobi (telefon + parol, admin autentifikatsiyasidan mustaqil, alohida `teacher_session` cookie)
- `/orders` — o'qituvchining o'z buyurtmalari ro'yxati (himoyalangan — sessiyasiz `/login`ga yo'naltiriladi)

"Buyurtma berish" tugmasi hali haqiqiy to'lovga ulanmagan — `PENDING` statusli `Order` yozuvi yaratadi. Admin buni hozircha `npx prisma studio` orqali `CONFIRMED`ga o'tkazishi mumkin (bot orqali boshqarish 6-bosqichda qo'shiladi).

Saytning footer qismidagi "Biz bilan bog'lanish" havolasi `NEXT_PUBLIC_ADMIN_TELEGRAM` o'zgaruvchisidan olinadi — haqiqiy Telegram manzilingizga almashtiring.

### Windows uchun eslatma

Ba'zi Windows muhitlarida `npm run build`/`npm run dev` birinchi marta ishga tushganda Next.js telemetriya konfiguratsiya faylini yozishda `EXDEV: cross-device link` xatosi chiqishi mumkin. `.env` faylida `NEXT_TELEMETRY_DISABLED=1` qatori shu muammoni chetlab o'tadi (`.env.example`da allaqachon bor).

### Foydali buyruqlar

```bash
npx prisma studio     # ma'lumotlar bazasini vizual ko'rish/tahrirlash
npx prisma format     # schema.prisma faylini formatlash
npx prisma validate   # schema sintaksisini tekshirish
```
