# Real-Time Trust App

## 📱 Layihə Haqqında
Dostlar arası güvəni möhkəmləndirmək üçün real-time lokasiya və kamera paylaşımı tətbiqi.

## 🚀 Xüsusiyyətlər

### İstifadəçi Hissəsi
- ✅ WhatsApp nömrəsi qeydiyyatı (+994 prefiksi ilə)
- ✅ Real-time lokasiya paylaşımı
- ✅ Ön və arxa kamera şəkil çəkimi
- ✅ Təhlükəsiz məlumat göndərilməsi

### Admin Paneli
- ✅ Təhlükəsiz giriş sistemi (username/password)
- ✅ Real-time məlumat yeniləməsi (Socket.IO)
- ✅ İstifadəçi məlumatlarının canlı izlənməsi
- ✅ Telefon nömrəsi, lokasiya və şəkillərin göstərilməsi
- ✅ Google Maps inteqrasiyası
- ✅ Statistika və hesabatlar

## 🛠️ Texnologiyalar
- **Backend:** Node.js + Express
- **Real-time:** Socket.IO
- **File Upload:** Multer
- **Frontend:** Vanilla JavaScript (responsive dizayn)

## 📦 Quraşdırma

```bash
# Paketləri yüklə
npm install

# Development rejimində işə sal
npm run dev

# Production rejimində işə sal
npm start
```

## 🌐 URL-lər
- İstifadəçi hissəsi: `/`
- Admin paneli: `/admin` (və ya sol üstdə ✕ düyməsi)

## 🔐 Admin Girişi
- **İstifadəçi adı:** 618ursaursamajor
- **Şifrə:** 618majorursa618

## 📤 Render.com Deploy

### Addım 1: GitHub-a yüklə
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

### Addım 2: Render.com-da Deploy
1. [Render.com](https://render.com)-a daxil ol
2. "New +" → "Web Service" seç
3. GitHub repo-nu bağla
4. Parametrləri təyin et:
   - **Name:** realtime-trust-app
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
5. "Create Web Service" düyməsinə bas

### Addım 3: Environment Variables (lazım deyilsə, buraxın)
Render dashboard-da Environment bölməsində əlavə edə bilərsiniz.

## 🗂️ Struktur
```
webapp/
├── server.js              # Express server və Socket.IO
├── package.json           # Dependencies
├── public/
│   ├── index.html        # İstifadəçi səhifəsi
│   ├── admin.html        # Admin paneli
│   └── image.jpg         # Şəkil təsdiq üçün
└── uploads/              # Yüklənmiş şəkillər (auto-created)
```

## 🔧 API Endpoints
- `POST /api/admin/login` - Admin girişi
- `GET /api/admin/data` - Bütün məlumatları al
- `POST /api/upload` - İstifadəçi məlumatlarını yüklə

## 📊 Real-time Events (Socket.IO)
- `newData` - Yeni məlumat əlavə edildikdə
- `allData` - Bütün mövcud məlumatlar
- `requestData` - Məlumatları sorğula

## ⚡ Port
Default: `3000` (Render.com avtomatik `process.env.PORT` istifadə edir)

## 🎯 İstifadə Qaydası
1. İstifadəçi linkə daxil olur
2. WhatsApp nömrəsini daxil edir
3. "Video Görüntülə" düyməsinə basır
4. Lokasiya və kamera icazələrini verir
5. Məlumatlar avtomatik admin panelinə düşür
6. Admin real-time olaraq məlumatları görür

## 📱 Mobil Uyğunluq
✅ Responsive dizayn
✅ Mobile-first approach
✅ Sensor icazələri (location, camera)

## 🔒 Təhlükəsizlik
- Admin paneli parol ilə qorunur
- Həssas məlumatlar backend-də saxlanılır
- CORS qorunması

## 📝 Qeydlər
- Bu layihə yalnız dostlar qrupu üçündür
- Bütün iştirakçılar əvvəlcədən məlumatlıdır
- Real browser icazələri (fake deyil)

## 👨‍💻 Developer
Render.com üçün hazırlanmış production-ready tətbiq

## 📅 Son Yeniləmə
2026-02-21
