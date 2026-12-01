# Happy Birthday — Puput Silva Rosiana

Kartu ucapan ulang tahun interaktif berbasis HTML5, CSS3/LESS, Bootstrap 3, dan jQuery yang dikustomisasi khusus untuk **Puput Silva Rosiana**.

## Fitur

- Efek lampu bohlam warna-warni dan perubahan latar belakang bertahap.
- Pemutar musik latar (`hbd.mp3`).
- Animasi banner ucapan dan 13 balon terbang yang tersusun membentuk tulisan **SAYANGKU PUPUT**.
- Kue ulang tahun beranimasi CSS/LESS lengkap dengan nyala api lilin.
- Tampilan pesan ucapan romantis yang muncul bergantian secara berurutan.

## Teknologi yang Digunakan

- HTML5 & CSS3 (`cake.css` dikompilasi dari `cake.less`)
- Bootstrap 3.3.1
- jQuery 1.11.2

## Struktur File Utama

- `index.html` — Struktur halaman, susunan balon, kue, dan daftar pesan ucapan.
- `effect.js` — Logika alur tombol interaktif, tata letak balon responsif, dan loop pesan.
- `stylesheet.css` — Styling utama, animasi lampu, banner, balon, dan pesan.
- `cake.css` / `cake.less` — Desain kue ulang tahun dan animasi api lilin.
- `loading.css` — Animasi spinner saat aset halaman dimuat.

## Cara Menjalankan

### 1. Menggunakan XAMPP (Apache)

1. Pastikan folder proyek berada di `htdocs/happy_birthday`.
2. Jalankan layanan **Apache** di XAMPP Control Panel.
3. Buka `http://localhost/happy_birthday/` di browser.

### 2. Menggunakan Python 3

```bash
python -m http.server 8081
```

Lalu buka `http://localhost:8081` di browser.

### 3. Menggunakan Node.js

```bash
npm install
npm run server-node
```

Lalu buka `http://localhost:8081` di browser.
