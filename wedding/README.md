# 💍 Undangan Digital — Refan & Nabila

## Struktur Folder

```
wedding/
│
├── index.html              ← File utama (buka ini di browser)
│
├── css/
│   └── style.css           ← Semua tampilan & animasi
│
├── js/
│   └── main.js             ← Logika: countdown, RSVP, galeri, musik
│
└── assets/
    ├── photos/             ← 📸 Letakkan foto-foto di sini
    │   ├── refan.jpg           (opsional: foto profil mempelai pria)
    │   ├── nabila.jpg          (opsional: foto profil mempelai wanita)
    │   ├── foto1.jpg
    │   ├── foto2.jpg
    │   └── ...
    │
    └── music/              ← 🎵 Letakkan file musik di sini
        └── background.mp3      ← Ganti dengan file musik pilihan Anda
```

---

## 🖼️ Cara Menambah Foto Galeri

1. Salin file foto ke dalam folder **`assets/photos/`**
2. Buka file **`js/main.js`**
3. Cari baris `var photoFiles = [` (sekitar baris 15)
4. Tambahkan nama file foto, contoh:

```js
var photoFiles = [
  'foto1.jpg',
  'foto2.jpg',
  'foto3.jpg',
  'foto4.jpg',
  'foto5.jpg',
  'foto6.jpg',
  'foto7.jpg',
];
```

Format yang didukung: `.jpg` `.jpeg` `.png` `.webp`

---

## 👤 Cara Menambah Foto Profil Mempelai

Di **`index.html`**, cari bagian profil mempelai, lalu:
1. Salin foto ke `assets/photos/refan.jpg` dan `assets/photos/nabila.jpg`
2. Ganti `<div class="profile-initial">R</div>` dengan:
   ```html
   <img src="assets/photos/refan.jpg" alt="Refan Irzi">
   ```

---

## 🎵 Cara Menambah Musik Latar

1. Siapkan file musik format **MP3**
2. Rename menjadi **`background.mp3`**
3. Salin ke folder **`assets/music/`**
4. Musik akan otomatis diputar saat tamu membuka undangan

> Rekomendasi: pilih musik instrumental yang lembut, durasi minimal 3 menit, lalu aktifkan loop (sudah diatur otomatis).

---

## ✏️ Cara Edit Konten

| Yang ingin diubah | Buka file |
|---|---|
| Nama, tanggal, lokasi, teks | `index.html` |
| Warna, font, ukuran, animasi | `css/style.css` |
| Countdown, RSVP, musik, galeri | `js/main.js` |

---

## 📤 Kontak RSVP

Konfirmasi kehadiran dikirim ke:
- **WhatsApp:** 0899-2029-363
- **Email:** refanudin2106@gmail.com

---

## 🌐 Cara Membuka

Cukup buka **`index.html`** langsung di browser.  
Atau upload seluruh folder ke hosting seperti Netlify, Vercel, atau GitHub Pages.
