# VidYou

SerpApi (YouTube engine) asosida ishlaydigan video-ko'rish sayti (klon). Node.js/Express backend + React frontend.

**Bu sayt faqat O'QISH uchun (read-only):** video, izoh, layk/ko'rish sonlarini ko'rsatadi, lekin
layk bosish, izoh yozish, obuna bo'lish kabi YouTube'ga real ta'sir qiladigan amallarni BAJARA OLMAYDI.
Buning sababi quyida tushuntirilgan.

## Tuzilishi

```
vidyou/
├── backend/     ← Express server, API kalitni shu yerda saqlaydi
├── frontend/    ← React ilova (Vite)
└── package.json ← ikkalasini bitta buyruq bilan ishga tushiradi
```

**Muhim:** API kalit faqat `backend/.env` faylida saqlanadi va hech qachon frontendga yoki brauzerga yuborilmaydi.

---

## Tezkor boshlash (VS Code)

1. Zip faylni oching va `vidyou` papkasini VS Code'da oching (`File → Open Folder`)
2. Terminal oching (`Terminal → New Terminal`) va quyidagilarni ketma-ket bajaring:

```bash
npm run install:all
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

3. `backend/.env` faylini VS Code'da ochib, `SERPAPI_KEY=` qatoriga haqiqiy SerpApi kalitingizni yozib saqlang (kalitni qayerdan olish — pastda, "SerpApi kalitini olish" bo'limida)

4. Endi **bitta buyruq** bilan ikkalasini ham ishga tushirasiz:

```bash
npm run dev
```

Terminalda `[BACKEND]` (yashil) va `[FRONTEND]` (moviy) loglari birga ko'rinadi. Frontend tayyor bo'lganda brauzerda `http://localhost:5173` manzilini ochasiz.

To'xtatish uchun terminalda `Ctrl + C` bosing — bu ikkala serverni ham bir vaqtda yopadi.

---

## SerpApi kalitini olish

1. https://serpapi.com ga kirib ro'yxatdan o'ting (oyiga 100-250 ta bepul so'rov beriladi)
2. https://serpapi.com/manage-api-key sahifasidan API kalitingizni nusxalab oling

## Nega layk/izoh yozish ishlamaydi?

SerpApi — YouTube'ning rasmiy API'si emas. U YouTube sahifasini ochib, undagi ma'lumotni
o'qib (scrape qilib), JSON formatda qaytaradi — xuddi siz brauzerda YouTube'ni ochib
ko'rganingizdek. Bu xizmat hech qaysi foydalanuvchining Google hisobi bilan bog'lanmagan,
shuning uchun hech kimning nomidan layk bosish, izoh yozish yoki video yuklash imkoniyatiga
ega emas.

Bunday "yozish" amallari faqat **YouTube Data API v3**'ning rasmiy **OAuth 2.0** orqali
mumkin — bu holda har bir foydalanuvchi o'zining haqiqiy Google hisobi bilan login qilishi
va ruxsat berishi shart, va bosilgan layk uning haqiqiy YouTube profilida ko'rinadi.

---

## Qanday ishlaydi

- **Bosh sahifa** — keng tarqalgan so'rov bo'yicha video ro'yxati (`/api/youtube/trending`)
- **Qidiruv** — yuqoridagi qidiruv paneli orqali video qidirish (`/api/youtube/search`)
- **Video sahifa** (`/watch/:id`):
  - Videoni YouTube'ning rasmiy `iframe` playeri orqali ko'rsatadi (bu API kalit talab qilmaydi)
  - Ko'rishlar, layklar, kanal ma'lumotini ko'rsatadi (`/api/youtube/video/:id`)
  - Izohlarni ko'rsatadi, "Yana ko'rsat" tugmasi bilan keyingi sahifalarni yuklaydi (`/api/youtube/comments/:id`)
  - O'xshash videolar ro'yxatini ko'rsatadi (`/api/youtube/related/:id`)

Izoh va layk sonlari **faqat ko'rsatish** uchun — ularga bosib, real YouTube ma'lumotini
o'zgartirib bo'lmaydi (tugmalar yo'q, faqat raqam va matn ko'rinadi).

## API limitlari haqida

SerpApi bepul reja oyiga 100-250 ta so'rov beradi (vaqt o'tishi bilan o'zgarishi mumkin,
aniq sonni https://serpapi.com/pricing sahifasidan tekshiring). Har bir video sahifasini
ochish kamida 2-3 ta so'rov sarflaydi (video ma'lumoti + izohlar + o'xshash videolar),
shuning uchun bepul limit tez tugashi mumkin. Agar "running out of searches" yoki shunga
o'xshash xato ko'rsangiz, SerpApi dashboard'ida balansingizni tekshiring.

## Alohida ishga tushirish (agar kerak bo'lsa)

Agar backend va frontendni alohida terminallarda ishga tushirishni xohlasangiz:

```bash
# 1-terminal
cd backend && npm start

# 2-terminal
cd frontend && npm run dev
```

## Production'ga chiqarish

Agar saytni internetga chiqarmoqchi bo'lsangiz:
- Backend'ni Render, Railway yoki shunga o'xshash xost'ga joylashtiring va `.env` o'rniga shu platformaning "Environment Variables" bo'limiga kalitni kiriting
- Frontend'ni Vercel/Netlify'ga joylashtiring, `VITE_API_URL`ni production backend manzilingizga o'zgartiring
- Backend'dagi `FRONTEND_URL`ni production frontend domeningizga o'zgartiring (CORS uchun)
- Kalitni hech qachon GitHub'ga commit qilmang — `.gitignore` buni oldini oladi, lekin tekshirib turing
# VidYou
