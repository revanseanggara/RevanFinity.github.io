/* Format item: [id, label, ikon lucide, badge ('new'|'update'), terkunci(true)] */
const MENU = [
  { g: 'Selamat Datang', i: [
    ['home', 'Home', 'house'],
    ['dashboard', 'Dashboard', 'layout-dashboard'],
    ['tutorial', 'Tutorial Penggunaan', 'circle-play', 'new'],
    ['analytics', 'Analytics', 'trending-up'],
    ['paket', 'Paket & Harga', 'crown'],
    ['saldo', 'Saldo & Riwayat Transaksi', 'wallet']
  ]},
  { g: 'Setup', i: [
    ['connection', 'Connection', 'radio'],
    ['interaksi', 'Pusat Interaksi', 'server'],
    ['gift-stickers', 'TikTok Gift & Stickers', 'gift'],
    ['soundboards', 'Soundboards', 'volume-2'],
    ['simulator', 'Simulator', 'zap', 'new']
  ]},
  { g: 'Tools', i: [
    ['antrian-uid', 'Antrian UID GI, HSR, ZZZ', 'list'],
    ['stream-avatar', 'Stream Avatar', 'cat'],
    ['giveaway', 'Giveaway Bot', 'party-popper'],
    ['youtube-music', 'YouTube Music', 'youtube', 'update'],
    ['baca-komentar', 'Baca Komentar', 'ear'],
    ['donasi', 'Integrasi Donasi', 'hand-coins'],
    ['gift-tracker', 'Gift Tracker', 'gift'],
    ['subathon', 'Subathon Timer', 'timer', 'update'],
    ['voting', 'Voting', 'vote', 'update'],
    ['spin', 'Spin Roulette', 'disc-3', null, true],
    ['eliminasi', 'Game Eliminasi', 'square-x', null, true],
    ['lelang', 'Lelang', 'gavel', null, true],
    ['gifter-winner', 'Gifter Winner', 'trophy', null, true],
    ['winlose', 'Win/Lose Bar', 'swords', 'new']
  ]},
  { g: 'Overlays', i: [
    ['like-lb', 'Like Leaderboard', 'heart'],
    ['donasi-lb', 'Leaderboard Donasi', 'hand-coins', 'new'],
    ['chat', 'Chat', 'message-square'],
    ['top-gifter', 'Top Gifter', 'gift'],
    ['goals', 'Goals', 'target'],
    ['gallery-gift', 'Gallery Gift', 'images', 'update']
  ]},
  { g: 'Advanced', i: [
    ['logs', 'Application Logs', 'list'],
    ['websocket', 'WebSocket API', 'network'],
    ['api-lokal', 'API Lokal Desktop', 'plug', 'new']
  ]},
  { g: 'Akun', hide: true, i: [
    ['profil', 'Profil Saya', 'user'],
    ['pengaturan', 'Pengaturan', 'settings'],
    ['support', 'Support', 'headphones']
  ]},
  { g: 'Effect', i: [
    ['effect', 'Effect', 'sparkles', 'new']
  ]}
];
const FLAT = MENU.flatMap(g => g.i.map(x => ({ id: x[0], t: x[1], ic: x[2], b: x[3], lock: x[4], g: g.g })));
const BADGE = { new: 'Baru', update: 'Update' };

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const icons = () => window.lucide && lucide.createIcons();
let page = 'home', WS = null, konek = 'off';
const KL = { off: 'Connect', wait: 'Menghubungkan…', on: 'Terhubung' };
const NAVG = [['Home', 'house', 'Selamat Datang'], ['Setup', 'sliders-horizontal', 'Setup'], ['Tools', 'wrench', 'Tools'], ['Overlays', 'layers', 'Overlays'], ['Advanced', 'terminal', 'Advanced'], ['Effect', 'sparkles', 'Effect']];

function toast(m) {
  const el = document.createElement('div'); el.className = 'tt'; el.textContent = m;
  $('#toast').appendChild(el); setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300) }, 2600);
}
function setTheme() {
  const d = document.documentElement.classList.toggle('dark');
  try { localStorage.setItem('rf_theme', d ? 'dark' : 'light') } catch (e) {}
}
function renderSb() {} /* tidak ada panel kiri; preset ada di halaman Effect */

/* Menu turun */
function tutupMenu() { $('#mm').innerHTML = ''; document.querySelectorAll('.nt.open').forEach(b => b.classList.remove('open')) }
function menu(i, e) {
  e.stopPropagation();
  const b = e.currentTarget, its = FLAT.filter(x => x.g === NAVG[i][2]);
  if (its.length === 1) { tutupMenu(); return go(its[0].id) }
  const was = b.classList.contains('open'); tutupMenu(); if (was) return;
  b.classList.add('open'); const r = b.getBoundingClientRect();
  $('#mm').innerHTML = `<div class="mnu" style="top:${r.bottom + 8}px;left:${Math.max(8, Math.min(r.left, innerWidth - 248))}px">${its.map(x =>
    `<button class="mi${x.id === page ? ' on' : ''}" onclick="tutupMenu();go('${x.id}')"><i data-lucide="${x.ic}"></i><span>${esc(x.t)}</span>${x.b ? `<em class="nb ${x.b}">${x.b === 'new' ? 'NEW' : 'UPDATE'}</em>` : ''}${x.lock ? '<i data-lucide="lock" class="lk"></i>' : ''}</button>`).join('')}</div>`;
  icons();
}
addEventListener('click', tutupMenu);
addEventListener('keydown', e => e.key === 'Escape' && tutupMenu());
addEventListener('scroll', tutupMenu, { passive: true });
function markActive() {
  const cur = FLAT.find(x => x.id === page);
  document.querySelectorAll('#tn .nt').forEach((b, i) => b.classList.toggle('on', !!cur && cur.g === NAVG[i][2]));
}
function renderHd() {
  $('#hd').innerHTML = `<button class="br" onclick="go('home')"><i>R</i><b>RevanFinity</b></button>
    <nav id="tn">${NAVG.map(([t, ic, g], i) => `<button class="nt" onclick="menu(${i},event)"><i data-lucide="${ic}"></i>${t}${FLAT.filter(x => x.g === g).length > 1 ? '<i data-lucide="chevron-down" class="cv"></i>' : ''}</button>`).join('')}</nav>
    <div class="tl2">${tools()}<button class="cn ${konek}" onclick="toggleConnect()" title="Connect TikTok LIVE"><span>${KL[konek]}</span></button><button class="ib" onclick="setTheme()" title="Tema"><i data-lucide="sun-moon"></i></button></div>`;
  icons(); markActive();
}

/* Halaman Home */
const FEAT = [['effect', 'Effect TikTok LIVE Studio', 'Partikel emas, konfeti, kembang api, salju, dan lainnya. Salin link, tempel di LIVE Studio.'], ['simulator', 'Simulator', 'Coba gift, like, dan komentar tanpa harus live dulu.'], ['winlose', 'Win/Lose Bar', 'Bar pertarungan yang bergerak sesuai dukungan penonton.'], ['giveaway', 'Giveaway Bot', 'Undi pemenang dari komentar penonton secara adil.'], ['voting', 'Voting', 'Biarkan penonton memilih lewat komentar atau gift.'], ['subathon', 'Subathon Timer', 'Timer yang bertambah setiap ada dukungan masuk.']];
const STEP = [['link-2', 'Hubungkan akun', 'Catat username TikTok kamu di header, lalu mulai dari menu Connection.'], ['sliders-horizontal', 'Pilih fitur & effect', 'Buka Setup, Tools, atau Effect dan atur sesuai gaya live kamu.'], ['monitor-play', 'Tempel ke LIVE Studio', 'Salin link overlay, lalu pilih Add source > Link di TikTok LIVE Studio.']];
function homePage() {
  const u = store.get('rf_user', null), mulai = u ? "go('connection')" : "location.href='login.html'";
  return `<section class="hero2"><div class="hl">
      <span class="pill ha" style="--k:0"><i data-lucide="sparkles"></i>Tools Streaming Indonesia</span>
      <h1 class="ha" style="--k:1">Bikin live TikTok kamu <span class="gt2">lebih hidup</span></h1>
      <p class="lead ha" style="--k:2">Effect, overlay, game interaktif, dan alat bantu streaming dalam satu dashboard. Hubungkan akun, pilih fitur, lalu tempel link ke TikTok LIVE Studio.</p>
      <div class="cts ha" style="--k:3"><button class="pri" onclick="${mulai}">${u ? 'Mulai Connection' : 'Mulai Sekarang'}<i data-lucide="arrow-right"></i></button><button class="sec2" onclick="go('effect')"><i data-lucide="play"></i>Coba Effect</button></div>
      <ul class="trust ha" style="--k:4"><li><b>${EFEK.length}</b> effect siap pakai</li><li><b>${FLAT.length}</b> menu fitur</li><li>Langsung di browser</li></ul></div>
    <div class="hr ha" style="--k:2"><div class="mock"><div class="mb"><i></i><i></i><i></i></div><div class="mbody"><div class="ln w1"></div><div class="ln w2"></div><div class="wl"><span></span></div><div class="ln w3"></div></div></div>
      <div class="fcp f1"><i data-lucide="gift"></i>Gift masuk</div><div class="fcp f2"><i data-lucide="heart"></i>Like bertambah</div><div class="fcp f3"><i data-lucide="message-circle"></i>Komentar baru</div></div></section>
    <section class="sx rvx"><p class="eb2">Fitur unggulan</p><h2>Semua yang kamu butuhkan untuk live</h2><p class="sub">Sebagian fitur masih dalam pengembangan dan ditandai “Segera hadir” di halamannya.</p>
      <div class="g3">${FEAT.map(([id, t, d], i) => { const x = FLAT.find(y => y.id === id); return `<button class="fc2" style="--j:${i}" onclick="go('${id}')"><span class="ico"><i data-lucide="${x.ic}"></i></span><h3>${t}</h3><p>${d}</p><span class="mr">Buka <i data-lucide="arrow-right"></i></span></button>` }).join('')}</div></section>
    <section class="sx rvx"><p class="eb2">Cara kerja</p><h2>Mulai dalam tiga langkah</h2>
      <div class="g3 st3">${STEP.map(([ic, t, d], i) => `<div class="stp" style="--j:${i}"><span class="no">${i + 1}</span><i data-lucide="${ic}"></i><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></section>
    <footer class="ft"><div class="br"><i>R</i><b>RevanFinity</b></div><span>© ${new Date().getFullYear()} RevanFinity — <span>Tools Streaming Indonesia</span></span></footer>`;
}
const fiturPage = it => `<section class="top one"><div><button class="back" onclick="go('home')">← Home</button><p class="eb">${esc(it.g)}</p><h1>${esc(it.t)}</h1>
  <p class="eb">Fitur ini sudah terdaftar di menu. Isi halamannya dibuat di tahap berikutnya.</p></div><span class="chip">Segera hadir</span></section>`;
const _ef = effectPage; effectPage = () => `<div class="pset">${presetUI()}</div>` + _ef();
function renderView() {
  $('#view').innerHTML = page === 'home' ? homePage() : page === 'profil' ? profilPage() : page === 'effect' ? effectPage() : fiturPage(FLAT.find(x => x.id === page));
  icons(); scrollTo(0, 0);
}
function go(id) {
  const it = FLAT.find(x => x.id === id); if (!it) return;
  if (it.lock) { toast('🔒 ' + T(it.t) + ' ' + T('terkunci — butuh paket yang lebih tinggi')); return }
  page = id; location.hash = id; markActive(); renderView();
}
/* Connect: satu klik. Input username ada di fitur Connection (belum dibuat) */
function setKonek(st) { konek = st; renderHd() }
function toggleConnect() {
  if (konek === 'wait') return;
  if (konek === 'on') { if (WS) WS.close(); WS = null; setKonek('off'); return toast('Terputus') }
  const a = TT.list[TT.aktif];
  if (!a) return toast('Pilih atau tambah akun TikTok dulu di profil TikTok');
  const srv = store.get('rf_ws', '');
  setKonek('wait');
  if (/^wss?:\/\//.test(srv)) {
    try {
      WS = new WebSocket(srv);
      WS.onopen = () => { WS.send(JSON.stringify({ type: 'connect', username: a })); setKonek('on'); toast(T('Terhubung ke') + ' @' + a) };
      WS.onclose = () => setKonek('off');
      WS.onerror = () => { setKonek('off'); toast('Gagal terhubung ke server') };
    } catch (e) { setKonek('off'); toast('Alamat server tidak valid') }
  } else setTimeout(() => { setKonek('on'); toast(T('Terhubung ke') + ' @' + a + ' (' + T('mode lokal, server perantara belum diatur') + ')') }, 900);
}
(function boot() {
  try { if (localStorage.getItem('rf_theme') === 'dark') document.documentElement.classList.add('dark') } catch (e) {}
  const f = FLAT.find(x => x.id === location.hash.slice(1) && !x.lock); if (f) page = f.id;
  renderHd(); renderView();
  addEventListener('hashchange', () => { const x = location.hash.slice(1); if (x !== page) go(x) });
})();
