// BFY · Sakin çizim: sahnede hiçbir şey değişmediyse kare yeniden çizilmez.
// Eskiden ekran duruyorken de saniyede 60 kez bütün sahne çiziliyor, telefon ısınıp yavaşlıyordu.
// Ayrıca gölge haritası yalnız gölge düşüren nesne ya da ışık değişince yenilenir (kamera dönerken gerekmez).
const SURE = 7 * 864e5, AD = 'bfy_sim_kalite';
// Yavaş çıkan cihaz bir hafta hatırlanır: her sayfada baştan takılarak ölçülmez
export const kaliteOku = () => { try { const k = JSON.parse(localStorage.getItem(AD)); return k && Date.now() - k.t < SURE ? k.l : null; } catch (e) { return null; } };
export const kaliteYaz = l => { try { localStorage.setItem(AD, JSON.stringify({ l, t: Date.now() })); } catch (e) { } };

export function sakinCizim({ renderer, scene, camera, composer }) {
  let gSon = NaN, sSon = NaN, son = -1e9, uyanik = 0, h = 0, g = 0, ilk = true;
  const kat = v => { h = Math.imul(h ^ Math.round(v * 8192), 16777619); }, gkat = v => { g = Math.imul(g ^ Math.round(v * 8192), 16777619); };
  const mat = m => {
    kat(m.id); if (!(m.transparent && m.side === 2)) kat(m.version); // çift yüzlü saydamların sürümünü three.js her çizimde kendisi artırır
    kat(m.opacity);
    if (m.color) { kat(m.color.r); kat(m.color.g); kat(m.color.b); }
    if (m.emissive) { kat(m.emissive.r * m.emissiveIntensity); kat(m.emissive.g * m.emissiveIntensity); kat(m.emissive.b * m.emissiveIntensity); }
    if (m.rotation) kat(m.rotation);
    for (const t of [m.map, m.normalMap]) if (t) { kat(t.id); kat(t.version); kat(t.offset.x); kat(t.offset.y); }
    if (m.uniforms) for (const a in m.uniforms) { const v = m.uniforms[a].value; if (typeof v === 'number') kat(v); else if (v && v.isTexture) { kat(v.id); kat(v.version); } else if (v && v.isVector2) { kat(v.x); kat(v.y); } }
  };
  function imza() {
    scene.updateMatrixWorld(); h = g = 7;
    const w = renderer.domElement; kat(w.width); kat(w.height); kat(renderer.toneMappingExposure); kat(scene.backgroundIntensity); kat(scene.environmentIntensity); kat(scene.environment ? scene.environment.id : 0);
    for (const e of camera.matrixWorld.elements) kat(e); kat(camera.fov);
    scene.traverseVisible(o => {
      if (o.name === 'bfy-sky') { const t = o.material.uniforms.tSky.value; kat(t ? t.id : 0); return; }
      const e = o.matrixWorld.elements, gol = o.castShadow || o.isLight;
      if (!o.isMesh && !o.isLight && !o.isLine && !o.isSprite && !o.isPoints) return;
      for (let i = 0; i < 15; i++) { kat(e[i]); if (gol) gkat(e[i]); }
      if (o.isLight) { kat(o.intensity); kat(o.color.r); kat(o.color.b); if (o.target) { const t = o.target.matrixWorld.elements; for (let i = 12; i < 15; i++) { kat(t[i]); gkat(t[i]); } } return; }
      if (gol) gkat(o.id);
      if (o.isInstancedMesh) { kat(o.count); kat(o.instanceMatrix.version); if (gol) { gkat(o.count); gkat(o.instanceMatrix.version); } }
      const G = o.geometry; if (G) { kat(G.id); if (gol) gkat(G.id); const p = G.attributes.position; if (p) { const n = p.isInterleavedBufferAttribute ? p.data.version : p.version; kat(n); if (gol) gkat(n); } kat(G.drawRange.count); }
      const m = o.material; if (Array.isArray(m)) m.forEach(mat); else if (m) mat(m);
    });
  }
  const uyan = () => { uyanik = performance.now() + 400; };
  ['pointerdown', 'pointermove', 'wheel', 'input', 'change', 'click', 'keydown', 'resize'].forEach(o => addEventListener(o, uyan, { passive: true, capture: true }));
  // Çizdiyse true döner. Emniyet: gözden kaçan bir değişiklik olsa bile kare saniyede en az bir kez yenilenir.
  return function ciz(dt, zorla) {
    const t = performance.now(); if (ilk) { ilk = false; uyanik = t + 1500; }
    imza(); const degisti = h !== sSon, golge = g !== gSon, nabiz = t - son > 1000;
    if (!degisti && !golge && !nabiz && !zorla && t > uyanik) return false;
    renderer.shadowMap.autoUpdate = false; if (golge || nabiz) renderer.shadowMap.needsUpdate = true;
    sSon = h; gSon = g; if (golge || nabiz) son = t;
    composer.render(dt); return true;
  };
}
