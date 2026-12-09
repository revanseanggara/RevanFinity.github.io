/* Asisten RevanFinity: pakai AI di /api/chat bila tersedia, jika tidak pakai jawaban bawaan */
const FAQ = [
  [/preset/, 'Klik ikon roda gigi di samping PRESET untuk tambah, ubah nama, duplikat, hapus, ekspor, impor, atau reset preset.'],
  [/effect|efek|overlay|tiktok|studio/, 'Buka menu Effect, pilih effect, lalu salin link. Di TikTok LIVE Studio pilih Add source > Link. Projek harus di-hosting (https) dulu. Effect belum bereaksi ke gift atau komentar.'],
  [/log ?in|daftar|akun|password|logout|keluar/, 'Klik Login di kanan atas. Login masih mode demo. Setelah masuk, klik profil untuk Logout.'],
  [/sidebar|panel|menu|tutup/, 'Tombol kiri atas atau Ctrl+B menutup dan membuka panel fitur.'],
  [/tema|terang|gelap/, 'Tombol tema ada di kanan atas.'],
  [/apa itu|revanfinity|fitur/, 'RevanFinity adalah dashboard tools streaming. Yang sudah jalan: effect overlay, preset, dan cari fitur. Banyak halaman lain masih "segera hadir".']
];
const lokal = q => (FAQ.find(([r]) => r.test(q.toLowerCase())) || [0, 'Saya belum punya jawabannya. Coba tanya soal preset, effect, login, panel, atau tema.'])[1];
const riwayat = [];

document.body.insertAdjacentHTML('beforeend', `<button id="aib" title="Tanya AI" aria-label="Tanya AI"><i data-lucide="bot"></i></button>
  <section id="aip" hidden aria-label="Asisten RevanFinity">
    <header><b>Asisten RevanFinity</b><button id="aix" aria-label="Tutup">✕</button></header>
    <div id="ail" aria-live="polite"></div>
    <form id="aif"><input id="aiq" maxlength="500" placeholder="Tanya soal RevanFinity…" autocomplete="off"><button class="lg">Kirim</button></form>
  </section>`);
function pesan(teks, siapa) {
  const el = document.createElement('p'); el.className = siapa; el.textContent = teks;
  $('#ail').appendChild(el); $('#ail').scrollTop = 1e9; return el;
}
pesan('Halo! Mau tanya apa tentang RevanFinity?', 'bot');
$('#aib').onclick = () => { $('#aip').hidden = !$('#aip').hidden; if (!$('#aip').hidden) $('#aiq').focus() };
$('#aix').onclick = () => { $('#aip').hidden = true };
let sibuk = false;
$('#aif').onsubmit = async e => {
  e.preventDefault();
  const q = $('#aiq').value.trim(); if (!q || sibuk) return;
  sibuk = true; $('#aiq').value = ''; pesan(q, 'me');
  const el = pesan('Mengetik…', 'bot');
  let a = '';
  if (location.protocol !== 'file:') {
    try {
      const r = await fetch('api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: [...riwayat.slice(-6), { role: 'user', content: q }] }) });
      if (r.ok) a = (await r.json()).jawaban || '';
    } catch (err) {}
  }
  if (a) riwayat.push({ role: 'user', content: q }, { role: 'assistant', content: a });
  el.textContent = a || '(Jawaban bawaan) ' + lokal(q);
  $('#ail').scrollTop = 1e9; sibuk = false;
};
icons();
