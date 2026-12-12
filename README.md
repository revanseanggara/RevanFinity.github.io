# RevanFinity — Tools Streaming

Kerangka dashboard dengan menu sidebar lengkap (menu fitur lengkap). Isi halaman tiap fitur masih placeholder dan akan dibuat bertahap.

## Cara menjalankan

1. Simpan semua file dengan struktur folder seperti di bawah.
2. Buka `index.html` di browser (klik dua kali, atau pakai Live Server di VS Code).
3. Butuh internet saat pertama dibuka, karena ikon dimuat dari CDN (lucide 0.469.0).

## Struktur file

```
revanfinity-app/
├── index.html      (kerangka HTML)
├── css/style.css   (tema emas + animasi)
├── js/app.js       (menu, router, efek)
└── README.md
```

## Struktur menu

| Grup | Fitur |
|---|---|
| Selamat Datang | Dashboard, Tutorial Penggunaan, Analytics, Paket & Harga, Saldo & Riwayat Transaksi |
| Setup | Connection, Pusat Interaksi, TikTok Gift & Stickers, Soundboards, Simulator |
| Tools | Antrian UID GI/HSR/ZZZ, Stream Avatar, Giveaway Bot, YouTube Music, Baca Komentar, Integrasi Donasi, Gift Tracker, Subathon Timer, Voting, Spin Roulette 🔒, Game Eliminasi 🔒, Lelang 🔒, Gifter Winner 🔒, Win/Lose Bar |
| Overlays | Like Leaderboard, Leaderboard Donasi, Chat, Top Gifter, Goals, Gallery Gift |
| Advanced | Application Logs, WebSocket API, API Lokal Desktop |
| Tautan | Profil, Pengaturan, Support, Download Aplikasi, Ketentuan Layanan, Kebijakan Privasi, Tentang |

Item bertanda 🔒 menampilkan pesan "terkunci" saat diklik. Badge **Baru** dan **Update** ditampilkan di sebelah label menu.

## Menambah atau mengubah menu

Semua menu ada di array `MENU` di `js/app.js`. Format tiap item:

```js
[id, 'Label', 'nama-ikon-lucide', 'new' | 'update' | null, terkunci?]
```

Contoh: `['spin', 'Spin Roulette', 'disc-3', null, true]`. Daftar ikon: https://lucide.dev/icons

## Membuat isi halaman

Fungsi `renderView()` saat ini menampilkan placeholder untuk semua halaman. Untuk membuat isi satu fitur, tambahkan objek `PAGES = { 'winlose': () => '<div>...</div>' }` lalu pakai `PAGES[page]` di `renderView()` bila ada.

## Rencana tahap berikutnya

- Isi halaman per fitur (mulai dari Connection, Simulator, Win/Lose Bar).
- Halaman overlay untuk OBS.
- Server perantara TikTok Live (WebSocket), karena browser tidak bisa terhubung langsung ke TikTok.

## Tema & animasi

Tema default sekarang emas/kuning di atas latar hitam hangat (mode terang juga tersedia lewat tombol di header). Warna diatur lewat variabel CSS di bagian atas `css/style.css`: `--ac` (emas utama), `--ac2` (emas muda), `--ac3` (emas tua), dan `--gl` (RGB untuk efek glow).

Animasi yang ada: partikel emas melayang dan cahaya latar bergerak, cahaya yang mengikuti kursor, menu muncul bertahap, garis penanda dan ikon bergerak saat hover, efek riak saat klik, logo berkilau, judul bergradasi, border kartu berputar, badge berdenyut, serta toast dan transisi halaman. Semua otomatis nonaktif bagi pengguna dengan pengaturan "reduced motion".

## Buka-tutup panel fitur

Tombol di kiri header, atau Ctrl+B, menutup panel fitur ke kiri dan memunculkannya lagi. Di HP bisa digeser: ke kiri untuk menutup, dari tepi kiri ke kanan untuk membuka.

## Tambahan

- `login.html`: halaman login/daftar (demo, tanpa server, bukan pengaman).
- `js/extra.js`: cari fitur, notifikasi, salin tautan, layar penuh, dan halaman Effect.

## Effect untuk TikTok LIVE Studio

1. Upload seluruh folder ke hosting https (Netlify, Vercel, atau GitHub Pages).
2. Buka menu Effect dari alamat hosting, pilih effect, salin link.
3. Di TikTok LIVE Studio: Add source > Link, tempel link, letakkan di atas sumber video.

## Menu profil

Setelah login, header menampilkan profil. Klik untuk membuka Profil, Saldo, Paket, Pengaturan, Support, dan Logout. Grup Tautan sudah dihapus dari sidebar.

## Preset

Ikon roda gigi di samping PRESET: tambah, ubah nama, duplikat, hapus, ekspor, impor, reset. Tiap preset menyimpan pilihan effect dan kepadatan (`js/preset.js`).

## Asisten AI

Tanpa server, asisten memakai jawaban bawaan (`js/ai.js`). Untuk AI sungguhan: deploy ke Vercel, tambahkan Environment Variable `ANTHROPIC_API_KEY`, lalu deploy ulang. Atur batas pemakaian di akun API karena endpoint ini terbuka untuk umum.

## Perubahan header

Tombol salin tautan dan Timer Live dihapus. Ditambah akun TikTok (username dicatat manual di browser) dan bahasa ID/EN (`js/lang.js`).

## Tampilan aplikasi (mobile app)

Menu atas ala dropdown (Home, Setup, Tools, Overlays, Advanced, Effect), animasi pembuka, halaman Home ala landing page. Layar penuh kiri-kanan dengan animasi (js/fx.js: partikel, cahaya kursor, progress scroll, muncul saat digulir, riak klik). Tampilan profesional: tanpa panel kiri, semua fitur langsung terlihat di beranda per grup, navigasi atas, preset ada di halaman Effect. splash screen, beranda dengan kartu sambutan, statistik, akses cepat, grid semua fitur berwarna per grup, bottom navigation (Beranda, Fitur, Effect, Akun), dan sheet pencarian fitur. File baru: `css/app.css`, ``manifest.json`, `icon.svg`. Semua fitur lama tetap jalan (effect, preset, login, akun TikTok, bahasa, asisten AI).

## Jadi file APK (Capacitor)

Butuh Node.js dan Android Studio.

```
mkdir www && cp -r index.html login.html overlay.html css js manifest.json icon.svg www/
npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap add android && npx cap sync && npx cap open android
```

Di Android Studio: Build > Build APK(s). Catatan: asisten AI (`api/chat`) dan link overlay butuh hosting https, jadi di dalam APK asisten memakai jawaban bawaan.
