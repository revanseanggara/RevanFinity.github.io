// Fungsi server (Vercel). API key disimpan di Environment Variable ANTHROPIC_API_KEY, JANGAN di file frontend.
const INFO = `Kamu asisten RevanFinity, dashboard tools streaming. Jawab singkat dalam bahasa pengguna, hanya soal RevanFinity. Jika tidak tahu, katakan tidak tahu.
Fakta: Effect (partikel emas, cahaya, percikan, konfeti, hati, kembang api, salju) disalin sebagai link lalu ditambahkan di TikTok LIVE Studio lewat Add source > Link; butuh hosting https; belum bereaksi ke gift.
Preset: roda gigi di samping PRESET (tambah, ubah nama, duplikat, hapus, ekspor, impor, reset). Panel fitur: Ctrl+B. Login masih demo. Header punya akun TikTok (dicatat manual) dan pilihan bahasa ID/EN.
Halaman lain masih "segera hadir". Jangan mengarang harga atau fitur.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const m = req.body?.messages;
  const sah = Array.isArray(m) && m.length > 0 && m.length <= 7 && m.every(x => x && ['user', 'assistant'].includes(x.role) && typeof x.content === 'string' && x.content.length <= 2000);
  if (!sah) return res.status(400).end();
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: 'claude-haiku-5-5', max_tokens: 500, system: INFO, messages: m.map(({ role, content }) => ({ role, content })) })
    });
    if (!r.ok) return res.status(502).end();
    const d = await r.json();
    res.status(200).json({ jawaban: d.content.filter(c => c.type === 'text').map(c => c.text).join('\n') });
  } catch (e) { res.status(502).end() }
}
