# RevanFinity — Tools Streaming

Kerangka dashboard dengan layar awal berjudul per grup dan halaman fitur layar penuh (34 fitur dalam 6 grup). Isi halaman tiap fitur masih placeholder dan akan dibuat bertahap.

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

Item bertanda 🔒 menampilkan pesan "terkunci" saat diklik. Badge **Baru** dan **Update** tampil di dalam tombol fitur.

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

## Tata letak

- **Layar awal "Semua Fitur"**: panel rapi dengan judul tiap grup (Selamat Datang, Setup, Tools, Overlays, Advanced, Tautan) di kiri dan fitur-fiturnya berjejer di kanan.
- **Klik fitur** (misalnya Dashboard) dan halamannya terbuka **layar penuh**, menempel tepi ke tepi di bawah header, dengan bilah judul (tombol "Semua Fitur", ikon, grup, nama fitur, badge).
- Saat halaman terbuka, tombol **Menu Fitur** di header membuka daftar fitur sebagai dropdown untuk pindah halaman tanpa kembali ke layar awal. Klik logo atau "Semua Fitur" untuk kembali.
- **Pencarian cepat**: `Ctrl+K` (atau `/`), pilih dengan panah dan Enter, `Esc` untuk menutup.
- **Preset** dan tombol tema ada di kanan header.
