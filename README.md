# Happy Birthday — Puput Silva Rosiana

Kartu ucapan ulang tahun interaktif berbasis HTML5, CSS3/LESS, Bootstrap 3, dan jQuery yang dikustomisasi khusus untuk **Puput Silva Rosiana**.

## Fitur

- Efek lampu bohlam warna-warni dan perubahan latar belakang bertahap.
- Pemutar musik latar (`hbd.mp3`).
- Animasi banner ucapan dan 26 balon terbang yang tersusun membentuk tulisan **HAPPY BIRTH DAY SAYANGKU PUPUT**.
- Kue ulang tahun beranimasi CSS/LESS lengkap dengan nyala api lilin.
- Tampilan pesan ucapan romantis yang muncul bergantian secara berurutan.

## Teknologi yang Digunakan

- HTML5 & CSS3 / LESS (`cake.less` dikompilasi oleh `less.js`)
- Bootstrap 3.3.1
- jQuery 1.11.2

## Struktur File Utama

- `index.html` — Struktur halaman, susunan balon, kue, dan daftar pesan ucapan.
- `effect.js` — Logika alur tombol interaktif, tata letak balon responsif, dan loop pesan.
- `stylesheet.css` — Styling utama, animasi lampu, banner, balon, dan pesan.
- `cake.less` — Desain kue ulang tahun dan animasi api lilin.
- `loading.css` — Animasi spinner saat aset halaman dimuat.

## Cara Menjalankan

> **Catatan:** Halaman ini menggunakan `cake.less` yang dimuat oleh `less.js`, sehingga harus dijalankan melalui web server (bukan dibuka langsung dengan `file://`).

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

## Kredit

Berbasis template asli [ayusharma/birthday](https://github.com/ayusharma/birthday) oleh Ayush Sharma, kemudian dikustomisasi dan diperbarui untuk versi pribadi.
