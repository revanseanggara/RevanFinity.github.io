/* Format item: [id, label, ikon lucide, badge ('new'|'update'), terkunci(true)] */
const MENU = [
  { g: 'Selamat Datang', i: [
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
let page = 'dashboard';

function toast(m) {
  const el = document.createElement('div'); el.className = 'tt'; el.textContent = m;
  $('#toast').appendChild(el); setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300) }, 2600);
}
function initFx() {
  const fx = document.createElement('div'); fx.id = 'fx';
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span'), z = 2 + Math.random() * 4;
    p.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
    fx.appendChild(p);
  }
  document.body.prepend(fx);
  addEventListener('pointermove', e => { const r = document.documentElement.style; r.setProperty('--mx', e.clientX + 'px'); r.setProperty('--my', e.clientY + 'px') }, { passive: true });
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.nv,.ib'); if (!b) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement('span');
    s.className = 'rp'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 600);
  });
}
function openSb(on) { $('#sb').classList.toggle('on', on); $('#ov').classList.toggle('on', on) }
const mobile = matchMedia('(max-width:860px)');
const isOpen = () => mobile.matches ? $('#sb').classList.contains('on') : !$('#app').classList.contains('hide');
function syncSb() {
  const open = isOpen();
  $('#sb').inert = !open;
  const b = $('#mb');
  if (!b) return;
  b.setAttribute('aria-expanded', open);
  b.title = (open ? 'Tutup fitur' : 'Buka fitur') + ' (Ctrl+B)';
  b.innerHTML = `<i data-lucide="${open ? 'panel-left-close' : 'panel-left-open'}"></i>`;
  icons();
}
function showSb(open) {
  if (mobile.matches) return openSb(open), syncSb();
  $('#app').classList.toggle('hide', !open);
  try { localStorage.setItem('rf_sb', open ? '1' : '0') } catch (e) {}
  syncSb();
}
function initSb() {
  try { if (localStorage.getItem('rf_sb') === '0') $('#app').classList.add('hide') } catch (e) {}
  addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') { e.preventDefault(); showSb(!isOpen()) }
    else if (e.key === 'Escape' && mobile.matches) showSb(false);
  });
  // Geser: ke kiri menutup, dari tepi kiri ke kanan membuka
  let x = null, y = 0;
  addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY }, { passive: true });
  addEventListener('touchend', e => {
    if (x === null) return;
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0 && isOpen()) showSb(false);
      else if (dx > 0 && x < 40) showSb(true);
    }
    x = null;
  }, { passive: true });
  mobile.addEventListener('change', () => { openSb(false); syncSb() });
}
function setTheme() {
  const light = document.documentElement.classList.toggle('light');
  try { localStorage.setItem('rf_theme', light ? 'light' : 'dark') } catch (e) {}
}

function renderSb() {
  $('#sb').innerHTML =
    `<div class="logo"><i>R</i><b>RevanFinity</b></div>
     ${presetUI()}` +
    MENU.filter(g => !g.hide).map(g => `<div class="gl">${g.g}</div>` + FLAT.filter(x => x.g === g.g).map(x =>
      `<button class="nv" data-id="${x.id}" style="--d:${FLAT.indexOf(x)*28}ms" onclick="go('${x.id}')"><i data-lucide="${x.ic}"></i>
        <span class="tx">${esc(x.t)}</span>
        ${x.id === 'dashboard' ? '<i data-lucide="star" style="width:15px;height:15px;color:var(--mu)"></i>' : ''}
        ${x.b ? `<span class="bg ${x.b}">${BADGE[x.b]}</span>` : ''}
        ${x.lock ? '<span class="lk"><i data-lucide="lock"></i></span>' : ''}</button>`).join('')).join('');
  icons(); markActive();
}
function markActive() {
  document.querySelectorAll('.nv').forEach(b => b.classList.toggle('on', b.dataset.id === page));
}
function renderHd() {
  const it = FLAT.find(x => x.id === page);
  $('#hd').innerHTML = `<button class="ib" id="mb" onclick="showSb(!isOpen())"><i data-lucide="menu"></i></button>
    <h1>${esc(it.t)}</h1>${tools()}<button class="ib" onclick="setTheme()" title="Tema"><i data-lucide="sun-moon"></i></button>`;
  syncSb();
  icons();
}
function renderView() {
  const it = FLAT.find(x => x.id === page);
  if (page === 'profil') { $('#view').innerHTML = profilPage(); icons(); return }
  if (page === 'effect') { $('#view').innerHTML = effectPage(); return }
  $('#view').innerHTML = `<div class="pg"><div class="crumb">${esc(it.g)}</div><h2>${esc(it.t)}</h2></div>
    <div class="card"><i data-lucide="${it.ic}"></i><h3>Halaman isian segera hadir</h3>
    <p>Fitur “${esc(it.t)}” sudah terdaftar di menu. Isi halamannya akan dibuat di tahap berikutnya.</p></div>`;
  icons(); $('#view').scrollTop = 0;
}
function go(id) {
  const it = FLAT.find(x => x.id === id); if (!it) return;
  if (it.lock) { toast('🔒 ' + it.t + ' terkunci — butuh paket yang lebih tinggi'); return }
  page = id; location.hash = id; openSb(false); markActive(); renderHd(); renderView();
}
(function boot() {
  try { if (localStorage.getItem('rf_theme') === 'light') document.documentElement.classList.add('light') } catch (e) {}
  const h = location.hash.slice(1);
  const f = FLAT.find(x => x.id === h && !x.lock); if (f) page = f.id;
  $('#ov').onclick = () => showSb(false);
  initSb();
  initFx();
  renderSb(); renderHd(); renderView();
  window.addEventListener('hashchange', () => { const x = location.hash.slice(1); if (x !== page) go(x) });
})();
