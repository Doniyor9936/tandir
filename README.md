# Tandir Pizza — React ilovasi

Pitsaxona uchun onlayn buyurtma platformasi. Mijoz menyudan taom tanlab buyurtma beradi,
buyurtma raqami orqali holatini kuzatadi; admin panel orqali xodim buyurtma holatini o'zgartiradi.

## Texnologiyalar
- React 18 + Vite
- React Router (HashRouter)
- Oddiy CSS (Tailwind emas), CSS-o'zgaruvchilar orqali rang palitrasi
- Ma'lumotlar `localStorage`'da saqlanadi (backend yo'q — demo/MVP maqsadida)

## Papka strukturasi
```
tandir-pizza-react/
├── index.html
├── package.json
├── vite.config.js
├── TZ.md                     ← texnik topshiriq
├── src/
│   ├── main.jsx               ← kirish nuqtasi
│   ├── App.jsx                ← routing
│   ├── index.css              ← barcha uslublar
│   ├── data/
│   │   └── menu.js             ← menyu, status ro'yxati, admin parol
│   ├── utils/
│   │   └── orderStorage.js     ← localStorage bilan ishlash funksiyalari
│   ├── hooks/
│   │   └── useOrdersWatch.js   ← buyurtmalarni real-vaqt kuzatish (polling)
│   ├── context/
│   │   ├── CartContext.jsx     ← savat holati
│   │   └── ToastContext.jsx    ← bildirishnoma (toast)
│   ├── components/
│   │   ├── Header.jsx
│   │   └── CartDrawer.jsx
│   └── pages/
│       ├── MenuPage.jsx        ← bosh sahifa / menyu
│       ├── CheckoutPage.jsx    ← buyurtma berish formasi
│       ├── ConfirmPage.jsx     ← buyurtma tasdiqlandi
│       ├── TrackPage.jsx       ← buyurtmani kuzatish
│       └── AdminPage.jsx       ← admin panel
```

## O'rnatish va ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda ko'rsatilgan manzilni (odatda `http://localhost:5173`) oching.

Production build uchun:
```bash
npm run build
npm run preview
```

## Foydalanish

1. **Mijoz:** bosh sahifadan taom tanlang → savatga qo'shing → "Buyurtma berish" → forma to'ldiring →
   buyurtma raqami (masalan `TP-260710-4821`) beriladi.
2. **Kuzatish:** "Buyurtmani kuzatish" bo'limida buyurtma raqami yoki telefon raqamini kiriting.
   Sahifa har 8 soniyada avtomatik yangilanadi va status o'zgarsa ekranda bildirishnoma chiqadi.
3. **Admin:** "Admin" bo'limiga o'ting, parolni kiriting (demo parol: `tandir2026`),
   buyurtmalar ro'yxatini ko'ring va statusni bosqichma-bosqich o'zgartiring.

> **Eslatma:** Admin va mijoz oynalarini bitta brauzerda ikkita alohida tabda oching —
> `localStorage` shu brauzer ichida umumiy bo'lgani uchun statusni admin o'zgartirganda
> mijoz tomonidagi kuzatish sahifasi avtomatik yangilanadi.

## Keyingi qadamlar (production uchun tavsiya)
- `src/utils/orderStorage.js` faylini haqiqiy backend API (masalan Node/Express + PostgreSQL yoki Firebase)
  bilan almashtirish, chunki hozirgi holatda ma'lumotlar faqat bitta brauzerda saqlanadi.
- Admin autentifikatsiyasini xavfsiz login tizimi (JWT/sessiya) bilan almashtirish.
- SMS yoki Telegram bot orqali bildirishnoma yuborishni qo'shish.
- Onlayn to'lov (Payme, Click, Uzcard) integratsiyasi.
# tandir
