# TEXNIK TOPSHIRIQ (TZ)
## "TANDIR PIZZA" — Pitsaxona uchun onlayn buyurtma platformasi

**Sana:** 2026-yil 10-iyul
**Hujjat versiyasi:** 1.0

---

## 1. Loyihaning maqsadi

Pitsaxona uchun web-platforma yaratish, unda:
- Mijoz saytga kirib, menyudan taom tanlab, buyurtma bera oladi;
- Mijoz o'z buyurtmasi holatini (statusini) real vaqtda kuzatib bora oladi;
- Pitsaxona xodimi (admin) tushgan buyurtmalarni ko'rib, ularning holatini o'zgartirib boradi;
- Buyurtma holati o'zgarganda mijozga bildirishnoma (ogohlantirish) ko'rsatiladi.

## 2. Foydalanuvchi rollari

| Rol | Tavsif |
|---|---|
| **Mijoz** | Ro'yxatdan o'tmasdan menyuni ko'radi, savatga taom qo'shadi, buyurtma beradi, telefon raqami yoki buyurtma raqami orqali holatni kuzatadi |
| **Admin (xodim)** | Parol orqali kiradi, barcha buyurtmalarni ko'radi, statusini o'zgartiradi (yangi → tayyorlanmoqda → yetkazilmoqda → yetkazildi) |

## 3. Funksional talablar

### 3.1 Mijoz uchun (asosiy sahifa)
1. **Menyu bo'limi** — kategoriyalarga bo'lingan (Pitsalar, Ichimliklar, Qo'shimchalar), har bir taom uchun: nomi, tasviri/belgisi, narxi, qisqacha tavsifi.
2. **Savat (Cart)** — tanlangan taomlar, miqdorini o'zgartirish (+/-), o'chirish, umumiy summa avtomatik hisoblanadi.
3. **Buyurtma berish formasi** — Ism, telefon raqami, yetkazib berish manzili, izoh (ixtiyoriy), yetkazib berish/olib ketish tanlovi.
4. **Buyurtmani tasdiqlash** — buyurtma yuborilgach, mijozga noyob **buyurtma raqami (ID)** beriladi.
5. **Buyurtma holatini kuzatish** — mijoz telefon raqami yoki buyurtma ID orqali qidiradi, joriy statusni va vaqt jadvalini (timeline) ko'radi.
6. **Bildirishnoma** — sahifa ochiq turganda status avtomatik yangilanib turadi (polling, 8 soniyada bir marta) va status o'zgarganda ekranda bildirishnoma (toast) chiqadi.

### 3.2 Admin uchun (boshqaruv paneli)
1. Parol bilan kirish (demo uchun oddiy parol).
2. Barcha tushgan buyurtmalar ro'yxati (eng yangisi tepada), filtrlash imkoniyati (status bo'yicha).
3. Har bir buyurtma kartochkasida: mijoz ma'lumotlari, taomlar ro'yxati, summa, joriy status.
4. Statusni bitta tugma bosish bilan keyingi bosqichga o'tkazish imkoniyati.
5. Buyurtmani bekor qilish imkoniyati.

### 3.3 Buyurtma statuslari (bosqichlar)
1. **Yangi** — buyurtma qabul qilindi
2. **Tayyorlanmoqda** — oshxonada tayyorlanmoqda
3. **Yetkazilmoqda / Olib ketishga tayyor** — yo'lda yoki olib ketishga tayyor
4. **Yetkazildi** — buyurtma yakunlandi
5. **Bekor qilindi** — (alohida holat, admin tomonidan)

## 4. Nofunksional talablar
- Mobil qurilmalarda to'liq ishlashi (responsive dizayn).
- Interfeys o'zbek tilida.
- Sahifa tezkor yuklanishi, ortiqcha murakkab bo'lmasligi.
- Ma'lumotlar buzilmasdan saqlanishi (buyurtmalar tizim xotirasida saqlanadi).

## 5. Texnologiyalar
- **Frontend:** HTML5, CSS3, JavaScript (bitta sahifali ilova — SPA uslubida)
- **Ma'lumotlar saqlash:** key-value storage (buyurtmalar va ularning holati)
- **Dizayn:** mos keladigan shrift va rang palitrasi, "tandir/olov" mavzusiga mos vizual uslub

## 6. Ma'lumotlar tuzilishi (Order model)
```json
{
  "id": "TP-240710-1234",
  "customerName": "Aziz Karimov",
  "phone": "+998901234567",
  "address": "Urganch sh., ...",
  "deliveryType": "yetkazib berish | olib ketish",
  "comment": "",
  "items": [
    {"name": "Margarita", "qty": 2, "price": 45000}
  ],
  "total": 90000,
  "status": "Yangi",
  "createdAt": "2026-07-10T10:00:00Z",
  "statusHistory": [
    {"status": "Yangi", "time": "2026-07-10T10:00:00Z"}
  ]
}
```

## 7. Kelajakda kengaytirish mumkin bo'lgan funksiyalar (MVP dan tashqari)
- SMS/Telegram orqali bildirishnoma yuborish
- Onlayn to'lov integratsiyasi (Payme, Click, Uzcard)
- Mijozlar uchun ro'yxatdan o'tish va buyurtmalar tarixi
- Kuryer uchun alohida ilova/interfeys
- Ko'p tilli interfeys (rus, ingliz)

---

**Eslatma:** Ushbu TZ MVP (Minimum Viable Product) darajasidagi platforma uchun tuzilgan. Quyida shu TZ asosida ishlab chiqilgan tayyor dastur ilova qilinadi.
