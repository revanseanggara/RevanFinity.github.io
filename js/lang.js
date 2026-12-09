/* Bahasa: terjemahkan teks antarmuka ke Inggris */
let bahasa = 'id';
try { bahasa = localStorage.getItem('rf_lang') || 'id' } catch (e) {}
function gantiBahasa(v) { try { localStorage.setItem('rf_lang', v) } catch (e) {} location.reload() }
const EN = Object.fromEntries(`Selamat Datang=Welcome|Tutorial Penggunaan=User Guide|Paket & Harga=Plans & Pricing|Saldo & Riwayat Transaksi=Balance & Transactions|Saldo & Riwayat=Balance & History|Pusat Interaksi=Interaction Hub|Antrian UID GI, HSR, ZZZ=UID Queue GI, HSR, ZZZ|Baca Komentar=Read Comments|Integrasi Donasi=Donation Integration|Game Eliminasi=Elimination Game|Lelang=Auction|Leaderboard Donasi=Donation Leaderboard|Pengaturan=Settings|Profil Saya=My Profile|Ganti tema=Switch theme|Halaman isian segera hadir=Page coming soon|Tambah preset=Add preset|Ubah nama=Rename|Duplikat=Duplicate|Hapus=Delete|Ekspor=Export|Impor=Import|Tambah akun TikTok=Add TikTok account|Effect TikTok LIVE Studio=TikTok LIVE Studio Effects|Partikel emas=Gold particles|Cahaya latar=Background glow|Percikan=Sparks|Konfeti=Confetti|Hati melayang=Floating hearts|Kembang api=Fireworks|Salju=Snow|Kepadatan=Density|Salin link overlay=Copy overlay link|Asisten RevanFinity=RevanFinity Assistant|Kirim=Send`.split('|').map(p => p.split('=')));
if (bahasa === 'en') {
  document.documentElement.lang = 'en';
  const ubah = root => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n = root.nodeType === 3 ? root : w.nextNode();
    for (; n; n = w.nextNode()) {
      const t = n.nodeValue.trim();
      if (Object.hasOwn(EN, t) && !n.parentElement.closest('option,#ail,.pf summary')) n.nodeValue = n.nodeValue.replace(t, () => EN[t]);
    }
  };
  new MutationObserver(m => m.forEach(r => r.addedNodes.forEach(ubah))).observe(document.body, { childList: true, subtree: true });
}
