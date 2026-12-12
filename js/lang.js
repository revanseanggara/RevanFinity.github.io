/* Bahasa ID/EN: ganti langsung tanpa reload (teks asli disimpan, jadi bisa dikembalikan) */
let bahasa = 'id';
try { bahasa = localStorage.getItem('rf_lang') || 'id' } catch (e) {}
const EN = Object.fromEntries(`Selamat Datang=Welcome|Tutorial Penggunaan=User Guide|Paket & Harga=Plans & Pricing|Saldo & Riwayat Transaksi=Balance & Transactions|Saldo & Riwayat=Balance & History|Pusat Interaksi=Interaction Hub|Antrian UID GI, HSR, ZZZ=UID Queue GI, HSR, ZZZ|Baca Komentar=Read Comments|Integrasi Donasi=Donation Integration|Game Eliminasi=Elimination Game|Lelang=Auction|Leaderboard Donasi=Donation Leaderboard|Pengaturan=Settings|Profil Saya=My Profile|Akun=Account|Baru=New|API Lokal Desktop=Desktop Local API|Segera hadir=Coming soon|Halaman isian segera hadir=Page coming soon
Tools Streaming Indonesia=Streaming Tools Indonesia|Bikin live TikTok kamu=Make your TikTok LIVE|lebih hidup=more alive|Effect, overlay, game interaktif, dan alat bantu streaming dalam satu dashboard. Hubungkan akun, pilih fitur, lalu tempel link ke TikTok LIVE Studio.=Effects, overlays, interactive games, and streaming helpers in one dashboard. Connect your account, pick a feature, then paste the link into TikTok LIVE Studio.|Mulai Sekarang=Get Started|Mulai Connection=Start Connection|Coba Effect=Try Effects|effect siap pakai=effects ready to use|menu fitur=feature menus|Langsung di browser=Right in your browser|Gift masuk=Gift received|Like bertambah=Likes increasing|Komentar baru=New comment
Fitur unggulan=Featured tools|Semua yang kamu butuhkan untuk live=Everything you need to go live|Sebagian fitur masih dalam pengembangan dan ditandai “Segera hadir” di halamannya.=Some features are still in development and marked “Coming soon” on their pages.|Partikel emas, konfeti, kembang api, salju, dan lainnya. Salin link, tempel di LIVE Studio.=Gold particles, confetti, fireworks, snow, and more. Copy the link and paste it in LIVE Studio.|Coba gift, like, dan komentar tanpa harus live dulu.=Try gifts, likes, and comments without going live first.|Bar pertarungan yang bergerak sesuai dukungan penonton.=A battle bar that moves with viewer support.|Undi pemenang dari komentar penonton secara adil.=Draw winners from viewer comments fairly.|Biarkan penonton memilih lewat komentar atau gift.=Let viewers vote through comments or gifts.|Timer yang bertambah setiap ada dukungan masuk.=A timer that grows with every support received.|Buka=Open
Cara kerja=How it works|Mulai dalam tiga langkah=Start in three steps|Hubungkan akun=Connect your account|Catat username TikTok kamu di header, lalu mulai dari menu Connection.=Add your TikTok username in the header, then start from the Connection menu.|Pilih fitur & effect=Pick features & effects|Buka Setup, Tools, atau Effect dan atur sesuai gaya live kamu.=Open Setup, Tools, or Effect and adjust to your live style.|Tempel ke LIVE Studio=Paste into LIVE Studio|Salin link overlay, lalu pilih Add source > Link di TikTok LIVE Studio.=Copy the overlay link, then choose Add source > Link in TikTok LIVE Studio.|Fitur ini sudah terdaftar di menu. Isi halamannya dibuat di tahap berikutnya.=This feature is already listed in the menu. Its page will be built in the next stage.
Cari fitur…=Search features…|Notifikasi=Notifications|Layar penuh=Fullscreen|Menu profil=Profile menu|Akun TikTok=TikTok account|Tema=Theme|Tambah akun TikTok=Add TikTok account|Tanya AI=Ask AI
Effect TikTok LIVE Studio=TikTok LIVE Studio Effects|Partikel emas=Gold particles|Cahaya latar=Background glow|Percikan=Sparks|Konfeti=Confetti|Hati melayang=Floating hearts|Kembang api=Fireworks|Salju=Snow|Kepadatan=Density|Salin link overlay=Copy overlay link|Link ini masih file di komputer. Upload projek ke hosting (https) dulu, baru salin linknya.=This link is still a local file. Upload the project to https hosting first, then copy the link.|Tambah preset=Add preset|Ubah nama=Rename|Duplikat=Duplicate|Hapus=Delete|Ekspor=Export|Impor=Import|Nama tampilan=Display name|Simpan nama=Save name|Kamu belum login.=You are not logged in.
Masukkan username TikTok yang sedang live.=Enter the TikTok username that is live.|Username TikTok=TikTok username|Alamat server perantara (WebSocket)=Relay server address (WebSocket)|Belum terhubung=Not connected|Terhubung=Connected|Menghubungkan…=Connecting…|Putuskan=Disconnect|Tutup=Close|terkunci — butuh paket yang lebih tinggi=locked — requires a higher plan
Belum ada notifikasi baru=No new notifications|Fitur tidak ditemukan=Feature not found|Layar penuh tidak didukung=Fullscreen not supported|Nama minimal 3 huruf=Name must be at least 3 letters|Nama disimpan=Name saved|Kamu sudah keluar=You have logged out|Link overlay disalin=Overlay link copied|Salin manual dari kotak link=Copy manually from the link box|Username tidak valid=Invalid username|Akun disimpan. Isi alamat server perantara untuk terhubung.=Account saved. Enter a relay server address to connect.|Terhubung ke server=Connected to server|Gagal terhubung ke server=Failed to connect to server|Alamat server tidak valid=Invalid server address|Preset diganti=Preset switched|Preset ditambahkan=Preset added|Preset diduplikat=Preset duplicated|Nama diubah=Name changed|Preset dihapus=Preset deleted|Preset direset=Preset reset|Preset diimpor=Preset imported
Terputus=Disconnected|Pilih atau tambah akun TikTok dulu di profil TikTok=Pick or add a TikTok account in the TikTok profile first|Terhubung ke=Connected to|mode lokal, server perantara belum diatur=local mode, relay server not set|Asisten RevanFinity=RevanFinity Assistant|Kirim=Send|Tanya soal RevanFinity…=Ask about RevanFinity…`.split(/[|\n]/).filter(Boolean).map(p => { const i = p.indexOf('='); return [p.slice(0, i), p.slice(i + 1)] }));
const T = s => bahasa === 'en' && Object.hasOwn(EN, s) ? EN[s] : s;
const asliT = new WeakMap(), asliA = new WeakMap(), ATR = ['placeholder', 'title', 'aria-label'];
const SKIP = 'option,#ail,.pf summary,input,textarea,script,style';
function terjemah(root) {
  if (root.nodeType !== 1 && root.nodeType !== 3) return;
  const en = bahasa === 'en', w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n = root.nodeType === 3 ? root : w.nextNode();
  for (; n; n = w.nextNode()) {
    if (en) {
      const t = n.nodeValue.trim();
      if (t && Object.hasOwn(EN, t) && !(n.parentElement && n.parentElement.closest(SKIP))) { asliT.set(n, n.nodeValue); n.nodeValue = n.nodeValue.replace(t, () => EN[t]) }
    } else if (asliT.has(n)) { n.nodeValue = asliT.get(n); asliT.delete(n) }
  }
  if (root.nodeType !== 1) return;
  [root, ...root.querySelectorAll('[placeholder],[title],[aria-label]')].forEach(e => ATR.forEach(a => {
    const v = e.getAttribute(a); if (v === null) return;
    if (en) { if (Object.hasOwn(EN, v)) { let o = asliA.get(e); if (!o) asliA.set(e, o = {}); o[a] = v; e.setAttribute(a, EN[v]) } }
    else { const o = asliA.get(e); if (o && a in o) { e.setAttribute(a, o[a]); delete o[a] } }
  }));
}
function gantiBahasa(v) {
  bahasa = v; try { localStorage.setItem('rf_lang', v) } catch (e) {}
  document.documentElement.lang = v;
  document.title = v === 'en' ? 'RevanFinity — Streaming Tools Indonesia' : 'RevanFinity — Tools Streaming Indonesia';
  renderHd(); renderView(); terjemah(document.body);
}
new MutationObserver(m => { if (bahasa === 'en') m.forEach(r => r.addedNodes.forEach(terjemah)) }).observe(document.body, { childList: true, subtree: true });
if (bahasa === 'en') { document.documentElement.lang = 'en'; document.title = 'RevanFinity — Streaming Tools Indonesia'; terjemah(document.body) }
