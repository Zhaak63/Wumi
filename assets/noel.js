/**
 * Decembre : neige legere et bandeau de l'event de Noel sur l'accueil.
 * Charge par index.html et fr/index.html. Ne fait rien hors decembre.
 */
(function () {
  const SUPPORT = 'https://discord.gg/VaGrXgnAHS';
  const langue = () => (/^fr/i.test(document.documentElement.lang || '') ? 'fr' : 'en');
  /**
   * Decembre : neige legere et bandeau de l'event de Noel sur l'accueil.
   * Rien en dehors de decembre, rien d'anime si l'utilisateur reduit les
   * animations.
   */
function noel() {
    if (new Date().getMonth() !== 11) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const txt = () => (langue() === 'fr'
      ? ['❄️ Event de Noël en cours sur Wumi Hangout', "attrape la neige jusqu'au 31 décembre", 'Rejoindre →']
      : ['❄️ Christmas event live on Wumi Hangout', 'catch the snow until December 31', 'Join →']);
    const b = document.createElement('a');
    b.className = 'sw-noel';
    b.href = SUPPORT; b.target = '_blank'; b.rel = 'noopener';
    const rendre = () => { const [a, c, d] = txt(); b.innerHTML = `<b>${a}</b><span>${c}</span><i>${d}</i>`; };
    rendre();
    hero.before(b);
    new MutationObserver(rendre).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = document.createElement('canvas');
    cv.className = 'sw-neige'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');
    let L = 0; let H = 0; let flocons = [];
    const taille = () => {
      const r = Math.min(devicePixelRatio || 1, 2);
      L = innerWidth; H = innerHeight;
      cv.width = L * r; cv.height = H * r; ctx.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.round(Math.min(70, L / 18));
      flocons = Array.from({ length: n }, () => ({ x: Math.random() * L, y: Math.random() * H, r: 1 + Math.random() * 2.4, v: 0.3 + Math.random() * 0.8, d: Math.random() * 6 }));
    };
    taille();
    addEventListener('resize', taille);
    let t = 0;
    const pas = () => {
      t += 0.01;
      ctx.clearRect(0, 0, L, H);
      const clair = document.documentElement.dataset.theme === 'light';
      ctx.fillStyle = clair ? 'rgba(140,160,200,.55)' : 'rgba(244,248,255,.7)';
      // la neige s'efface en descendant sous l'accueil
      const fin = Math.max(0, hero.getBoundingClientRect().bottom);
      if (fin <= 0) { requestAnimationFrame(pas); return; }
      for (const f of flocons) {
        f.y += f.v; f.x += Math.sin(t + f.d) * 0.3;
        if (f.y > fin) { f.y = -5; f.x = Math.random() * L; }
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(pas);
    };
    requestAnimationFrame(pas);
  }


  function demarrer() {
    if (new Date().getMonth() !== 11) return;
    const st = document.createElement('style');
    st.textContent = '.sw-noel{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;width:fit-content;max-width:100%;margin:28px auto -40px;padding:9px 16px;border-radius:999px;font-size:14px;line-height:1.35;text-decoration:none;color:#f4f8ff!important;background:linear-gradient(90deg,#b81f35,#e8394f);box-shadow:0 10px 30px -10px rgba(232,57,79,.6);position:relative;z-index:2;transition:transform .2s}\n.sw-noel span{opacity:.85}.sw-noel i{font-style:normal;font-weight:700;color:#fff}.sw-noel:hover{transform:translateY(-1px)}\n@media(max-width:600px){.sw-noel{border-radius:16px;margin:20px 0 -30px}}\n.sw-neige{position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:55}';
    document.head.appendChild(st);
    noel();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
