/* Animasi: latar partikel, cahaya kursor, progress scroll, muncul saat digulir, riak klik */
(function () {
  const fx = document.createElement('div'); fx.id = 'fx';
  for (let i = 0; i < 28; i++) {
    const p = document.createElement('span'), z = 2 + Math.random() * 4;
    p.style.cssText = `left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${9 + Math.random() * 12}s;animation-delay:${-Math.random() * 20}s`;
    fx.appendChild(p);
  }
  document.body.prepend(fx);
  const bar = document.createElement('div'); bar.id = 'sprog'; document.body.appendChild(bar);
  const R = document.documentElement.style;
  addEventListener('pointermove', e => { R.setProperty('--mx', e.clientX + 'px'); R.setProperty('--my', e.clientY + 'px') }, { passive: true });
  addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    $('#hd').classList.toggle('sc', scrollY > 8);
  }, { passive: true });
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.it,.pri,#tn button,.ib,.lg,.ef'); if (!b) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height), s = document.createElement('span');
    s.className = 'rp'; s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 600);
  });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { threshold: .06 }) : null;
  window.animasi = () => {
    document.querySelectorAll('.grp').forEach(g => g.querySelectorAll('.it').forEach((e, i) => e.style.setProperty('--j', i)));
    document.querySelectorAll('.top,.stats,.grp,.panel,.pset,.rvx').forEach(e => { e.classList.add('rv'); io ? io.observe(e) : e.classList.add('in') });
  };
  const _r = renderView; renderView = function () { _r(); animasi() };
  animasi();
})();

/* Animasi pembuka */
(function () {
  const iv = $('#intro'); if (!iv) return;
  const root = document.documentElement;
  $('.itx').innerHTML = [...'RevanFinity'].map((c, k) => `<span style="--k:${k}">${c}</span>`).join('');
  root.classList.add('intro-on');
  const selesai = () => { iv.classList.add('go'); setTimeout(() => { iv.remove(); root.classList.remove('intro-on') }, 950) };
  const t = setTimeout(selesai, 2800);
  iv.onclick = () => { clearTimeout(t); selesai() };
})();
