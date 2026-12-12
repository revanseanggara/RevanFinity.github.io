/* Fitur header + halaman Effect */
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch (e) { return d } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
};
const EFEK = [['emas', 'Partikel emas'], ['cahaya', 'Cahaya latar'], ['percik', 'Percikan'], ['konfeti', 'Konfeti'], ['hati', 'Hati melayang'], ['kembang', 'Kembang api'], ['salju', 'Salju']];
let efek = 'emas', jumlah = 60;
const urlEfek = () => new URL(`overlay.html?fx=${efek}&n=${jumlah}`, location.href).href;
function pilih(k, n) {
  efek = k; jumlah = n;
  Object.assign(kini(), { efek: k, jumlah: n }); simpanPS();
  $('#pv').src = `overlay.html?fx=${k}&n=${n}`;
  $('#url').value = urlEfek();
  document.querySelectorAll('.ef').forEach(b => b.classList.toggle('on', b.dataset.k === k));
}
function salinEfek() {
  $('#url').select();
  navigator.clipboard ? navigator.clipboard.writeText(urlEfek()).then(() => toast('Link overlay disalin'), () => toast('Salin manual dari kotak link')) : toast('Salin manual dari kotak link');
}
function effectPage() {
  setTimeout(() => pilih(efek, jumlah));
  return `<div class="pg"><div class="crumb">Effect</div><h2>Effect TikTok LIVE Studio</h2></div><div class="panel">
    <div class="efs">${EFEK.map(([k, t]) => `<button class="ef" data-k="${k}" onclick="pilih('${k}', jumlah)">${t}</button>`).join('')}</div>
    <iframe id="pv" title="Pratinjau effect"></iframe>
    <label class="row"><span>Kepadatan</span><input type="range" min="10" max="200" value="${jumlah}" onchange="pilih(efek, +this.value)"></label>
    <input id="url" readonly aria-label="Link overlay"><button class="lg" onclick="salinEfek()">Salin link overlay</button>
    ${location.protocol === 'file:' ? '<p class="warn">Link ini masih file di komputer. Upload projek ke hosting (https) dulu, baru salin linknya.</p>' : ''}</div>`;
}

function tools() {
  const u = store.get('rf_user', null);
  return `<input id="cari" type="search" placeholder="Cari fitur…" list="daftar" aria-label="Cari fitur" onchange="cari(this)">
    <datalist id="daftar">${FLAT.filter(x => !x.lock).map(x => `<option value="${esc(x.t)}">`).join('')}</datalist>
    <button class="ib" onclick="toast('Belum ada notifikasi baru')" title="Notifikasi"><i data-lucide="bell"></i></button>
    <button class="ib x" onclick="penuh()" title="Layar penuh"><i data-lucide="maximize"></i></button>
    <select class="bhs" aria-label="Bahasa / Language" onchange="gantiBahasa(this.value)"><option value="id">ID</option><option value="en" ${bahasa === 'en' ? 'selected' : ''}>EN</option></select>
    ${u ? menuProfil(u) : `<a class="lg" href="login.html"><i data-lucide="log-in"></i><span>Login</span></a>`}
    ${menuTikTok()}`;
}
const inisial = u => esc(u.charAt(0).toUpperCase());
function menuProfil(u) {
  const item = (ic, t, aksi) => `<button onclick="this.closest('details').open=false;${aksi}"><i data-lucide="${ic}"></i>${t}</button>`;
  return `<details class="pf"><summary title="Menu profil"><b class="av">${inisial(u)}</b><span>${esc(u)}</span><i data-lucide="chevron-down"></i></summary>
    <div class="dd">
      ${item('user', 'Profil Saya', "go('profil')")}
      ${item('wallet', 'Saldo & Riwayat', "go('saldo')")}
      ${item('crown', 'Paket & Harga', "go('paket')")}
      ${item('settings', 'Pengaturan', "go('pengaturan')")}
      ${item('headphones', 'Support', "go('support')")}
      ${item('log-out', 'Logout', 'keluar()')}
    </div></details>`;
}
function profilPage() {
  const u = store.get('rf_user', null);
  const head = '<div class="pg"><div class="crumb">Akun</div><h2>Profil Saya</h2></div>';
  if (!u) return head + '<div class="panel">Kamu belum login. <a class="lg" href="login.html">Login</a></div>';
  return head + `<div class="panel"><b class="av big">${inisial(u)}</b>
    <label>Nama tampilan<input id="url" class="nama" value="${esc(u)}" maxlength="30"></label>
    <button class="lg" onclick="simpanNama()">Simpan nama</button> <button class="ef" onclick="keluar()">Logout</button></div>`;
}
function simpanNama() {
  const v = $('.nama').value.trim();
  if (v.length < 3) return toast('Nama minimal 3 huruf');
  store.set('rf_user', v); renderHd(); renderView(); toast('Nama disimpan');
}
addEventListener('click', e => { document.querySelectorAll('details[open]').forEach(d => { if (!d.contains(e.target)) d.open = false }) });
addEventListener('keydown', e => { const d = document.querySelector('details[open]'); if (d && e.key === 'Escape') d.open = false });

function cari(el) {
  const q = el.value.trim().toLowerCase(); if (!q) return;
  const it = FLAT.find(x => !x.lock && x.t.toLowerCase().includes(q));
  it ? go(it.id) : toast('Fitur tidak ditemukan');
}
function penuh() {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  else toast('Layar penuh tidak didukung');
}
function keluar() { try { localStorage.removeItem('rf_user') } catch (e) {} renderHd(); renderView(); toast('Kamu sudah keluar') }

/* Akun TikTok tertaut (dicatat manual) */
let TT = store.get('rf_tiktok', { list: [], aktif: 0 });
function menuTikTok() {
  const a = TT.list[TT.aktif];
  return `<details class="pf tt-akun"><summary title="Akun TikTok"><b class="av">${a ? inisial(a) : '♪'}</b><span>${a ? '@' + esc(a) : 'TikTok'}</span></summary>
    <div class="dd">${TT.list.map((u, i) => `<div class="akun${i === TT.aktif ? ' on' : ''}"><button onclick="pakaiTT(${i})">@${esc(u)}</button>
      <a href="https://www.tiktok.com/@${encodeURIComponent(u)}" target="_blank" rel="noopener" title="Buka profil">↗</a>
      <button onclick="hapusTT(${i})" title="Hapus">✕</button></div>`).join('')}
      <button onclick="tambahTT()"><i data-lucide="plus"></i>Tambah akun TikTok</button></div></details>`;
}
function simpanTT() { store.set('rf_tiktok', TT); renderHd() }
function tambahTT() {
  const u = (prompt('Username TikTok (tanpa @):') || '').trim().replace(/^@/, '').toLowerCase();
  if (!u) return;
  if (!/^[a-z0-9._]{2,24}$/.test(u)) return toast('Username tidak valid');
  let i = TT.list.indexOf(u);
  if (i < 0) i = TT.list.push(u) - 1;
  TT.aktif = i; simpanTT();
}
function pakaiTT(i) { TT.aktif = i; simpanTT() }
function hapusTT(i) { if (confirm(`Hapus @${TT.list[i]}?`)) { TT.list.splice(i, 1); TT.aktif = 0; simpanTT() } }
