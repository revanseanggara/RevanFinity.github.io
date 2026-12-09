/* Preset: tiap preset menyimpan pilihan effect dan kepadatannya */
const rapi = d => {
  const list = (Array.isArray(d && d.list) ? d.list : []).filter(p => p && typeof p.nama === 'string')
    .map(p => ({ nama: p.nama.slice(0, 30), efek: EFEK.some(e => e[0] === p.efek) ? p.efek : 'emas', jumlah: Math.min(200, Math.max(10, +p.jumlah || 60)) }));
  if (!list.length) list.push({ nama: 'default', efek: 'emas', jumlah: 60 });
  return { list, aktif: Math.min(list.length - 1, Math.max(0, Math.floor(+d?.aktif) || 0)) };
};
let PS = rapi(store.get('rf_presets', null));
const kini = () => PS.list[PS.aktif];
function muat() { efek = kini().efek; jumlah = kini().jumlah }
function simpanPS() { store.set('rf_presets', PS) }
function segarkan(pesan) {
  muat(); simpanPS(); renderSb();
  if (page === 'effect') renderView();
  if (pesan) toast(pesan);
}
function presetUI() {
  const b = (ic, t, f) => `<button onclick="${f}()"><i data-lucide="${ic}"></i>${t}</button>`;
  return `<div class="pr"><span><i data-lucide="layers"></i>PRESET</span>
      <button class="ib s" title="Pengaturan preset" onclick="const m=document.getElementById('pm');m.hidden=!m.hidden"><i data-lucide="settings"></i></button></div>
    <select class="sel" aria-label="Pilih preset" onchange="PS.aktif=+this.value;segarkan('Preset diganti')">${PS.list.map((p, i) => `<option value="${i}" ${i === PS.aktif ? 'selected' : ''}>${esc(p.nama)}</option>`).join('')}</select>
    <div id="pm" class="pm" hidden>
      ${b('plus', 'Tambah preset', 'tambahPS')}${b('pencil', 'Ubah nama', 'namaPS')}${b('copy', 'Duplikat', 'duplikatPS')}
      ${b('trash-2', 'Hapus', 'hapusPS')}${b('download', 'Ekspor', 'eksporPS')}${b('upload', 'Impor', 'imporPS')}${b('rotate-ccw', 'Reset', 'resetPS')}
    </div>`;
}
function mintaNama(awal) {
  const v = (prompt('Nama preset:', awal) || '').trim().slice(0, 30);
  if (v && PS.list.some(p => p.nama.toLowerCase() === v.toLowerCase())) { toast('Nama itu sudah dipakai'); return '' }
  return v;
}
function baru(p, pesan) { PS.list.push(p); PS.aktif = PS.list.length - 1; segarkan(pesan) }
function tambahPS() { const n = mintaNama(''); if (n) baru({ nama: n, efek: 'emas', jumlah: 60 }, 'Preset ditambahkan') }
function duplikatPS() { const n = mintaNama(kini().nama + ' salinan'); if (n) baru({ ...kini(), nama: n }, 'Preset diduplikat') }
function namaPS() { const n = mintaNama(kini().nama); if (n) { kini().nama = n; segarkan('Nama diubah') } }
function hapusPS() {
  if (PS.list.length === 1) return toast('Minimal harus ada satu preset');
  if (!confirm(`Hapus preset "${kini().nama}"?`)) return;
  PS.list.splice(PS.aktif, 1); PS.aktif = 0; segarkan('Preset dihapus');
}
function resetPS() { if (confirm('Kembalikan effect preset ini ke awal?')) { kini().efek = 'emas'; kini().jumlah = 60; segarkan('Preset direset') } }
function eksporPS() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(PS, null, 2)], { type: 'application/json' }));
  a.download = 'revanfinity-preset.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function imporPS() {
  const f = document.createElement('input'); f.type = 'file'; f.accept = '.json';
  f.onchange = () => f.files[0].text().then(t => {
    const d = JSON.parse(t);
    if (!Array.isArray(d.list) || !d.list.length) throw 0;
    if (!confirm('Impor akan mengganti semua preset. Lanjutkan?')) return;
    PS = rapi(d); segarkan('Preset diimpor');
  }).catch(() => toast('File preset tidak valid'));
  f.click();
}
muat();
