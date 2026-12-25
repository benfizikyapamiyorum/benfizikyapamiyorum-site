// BFY oyunları · Ay, Mars ve Dünya arazisi: gökyüzü, ışık, kraterli yüzey, dağlar, kayalar (Roket İnişi sahnesinden alındı)
// z = 0 çevresindeki |z| < 11 m şerit düzdür; oyun orada geçer.
import { THREE, worldUVMaterial, ENVS, clamp, rng, Noise, isMobile } from '../sim3d/bfy3d-core.js?v=7';
export function createArazi(W) {
const { scene, renderer, sun, hemi } = W;
Object.assign(ENVS, { r_earth: { ...ENVS.alps }, r_mars: { bg: 'env/mars_bg.jpg', hdr: 'env/earth_1k.hdr', sunUV: [.6172, .2129], rot: 2.2, exposure: 1.0, sunI: 2.8, sunC: '#ffe2c8', hemi: .45 } });
let cur = null, tok = 0;
const stars = (() => { const n = 2600, p = new Float32Array(n * 3), c = new Float32Array(n * 3), r = rng(3); for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u); p.set([s * Math.cos(a) * 4000, u * 4000, s * Math.sin(a) * 4000], i * 3); const b = .5 + r() * .8; c.set([b, b, b * (.9 + r() * .2)], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ size: 2, sizeAttenuation: false, vertexColors: true, toneMapped: false, fog: false })); m.frustumCulled = false; scene.add(m); return m; })();
const skyBody = new THREE.Mesh(new THREE.SphereGeometry(160, 64, 48), new THREE.MeshStandardMaterial({ roughness: .8, fog: false })); scene.add(skyBody);
// sis hep aynı nesne: null ↔ FogExp2 geçişi tüm gölgelendiricileri yeniden derletiyordu; sissiz gezegende yoğunluk 0
scene.fog = new THREE.FogExp2('#000000', 0);

const texC = {}; // dokular yol başına bir kez yüklenir (Ay ve Titan aynı dokuları paylaşır)
const tx = (path, srgb = true) => texC[path] || (texC[path] = W.tex(path, srgb));
function groundTex(key) { const P = { moon: 'moon', mars: 'mars' }[key]; return P ? { col: tx(`tex/${P}_col.jpg`), nor: tx(`tex/${P}_nor.jpg`, false), arm: tx(`tex/${P}_arm.jpg`, false) } : { col: tx('tex/grass_col.jpg'), nor: tx('tex/grass_nor.jpg', false), arm: tx('tex/grass_rough.jpg', false) }; }
// yüzey yüksekliği: pistin çevresi düz, uzaklaştıkça tümsek, krater ve ufukta dağlar
const KRATER = {}; const kraterler = seed => KRATER[seed] || (KRATER[seed] = (() => { const r = rng(seed * 100 | 0), a = [];
  for (let i = 0; i < 34; i++) a.push([(r() - .5) * 1400, -70 - r() * 900, 8 + r() * 40]);
  for (let i = 0; i < 90; i++) { const z = (r() < .7 ? -1 : 1) * (17 + r() * 100), cr = 1.6 + r() * r() * 9; if (Math.abs(z) - cr * 1.5 > 10) a.push([(r() - .5) * 340, z, cr]); } return a; })());
const DAG = { 1.1: 70, 2.3: 22 };
const craterH = (x, z, seed) => { const az = Math.abs(z), yak = clamp((az - 11) / 22, 0, 1), uzak = clamp((-z - 20) / 70, 0, 1);
  let h = Noise.fbm(x * .008 + seed, z * .008, 4) * 9 * uzak * uzak + (Noise.fbm(x * .045 + seed * 3, z * .045, 3) * 1.5 + Noise.fbm(x * .19, z * .19 + seed, 2) * .32) * yak;
  const r = clamp((-z - 230) / 620, 0, 1); if (r > 0) h += Math.max(0, Noise.fbm(x * .0032 + seed * 7, z * .0032, 5) + .28) * (DAG[seed] || 0) * r * 2;
  for (const [cx, cz, cr] of kraterler(seed)) { const dx = x - cx, dz = z - cz; if (Math.abs(dx) > cr * 1.5 || Math.abs(dz) > cr * 1.5) continue; const d = Math.hypot(dx, dz) / cr; if (d < 1.5) h += (d < 1 ? (d * d - 1) * cr * .2 + cr * .07 * Math.exp((d - 1) * 9) : Math.exp(-(d - 1) * 6) * cr * .07) * (cr > 12 ? uzak : yak); }
  return h; };
let ground = null;
const grounds = {}; // gezegen başına zemin + kayalar bir kez kurulur, sonra yalnızca sahneye takılıp çıkarılır
const PL = {
  Ay:      { key: 'moon', sky: 'space', tint: '#a9b0bd', tile: 6, fog: null, sunDir: [-.78, .34, .42], sunI: 5.4, hemi: .05, envI: .1, exp: 1.08, pad: '#f2c230', body: 'earth' },
  Mars:    { key: 'mars', env: 'r_mars', tint: '#f0b48a', tile: 5, fog: ['#c79570', .0022], sunI: 2.8, hemi: .45, envI: 1, exp: 1, pad: '#ffffff' },
  'Dünya': { key: 'earth', env: 'r_earth', tint: '#aab87e', tile: 3.2, fog: null, sunI: 3.4, hemi: .5, envI: 1, exp: .95, pad: '#f2c230' },
};
/* gökyüzü / ortam önbelleği: her gezegenin {arka plan, ortam, dönüş, güneş} değeri bir kez üretilir.
   W.loadEnv her çağrıda 4096×2048 arka planı ve yeni PMREM'i baştan yüklüyordu (GPU belleği sızıyordu). */
const skyC = {}, BLACK = new THREE.Color('#000');
let envQ = Promise.resolve();
const withTimeout = (p, ms) => Promise.race([p, new Promise(res => setTimeout(res, ms))]);
function loadEnvKey(key) { // W.loadEnv sahneye doğrudan yazar: aynı anda tek yükleme olsun ki doğru sonuç yakalansın
  const k = 'env:' + key; if (skyC[k]) return Promise.resolve(skyC[k]);
  const job = envQ.then(() => skyC[k] || W.loadEnv(key).then(() => {
    skyC[k] = { bg: scene.background, env: scene.environment, rot: scene.backgroundRotation.y, sunDir: W.sunDir.clone(), sunC: sun.color.clone() };
    resync(); return skyC[k];
  }));
  envQ = job.catch(() => {});
  return withTimeout(job, 20000);
}
async function loadSky(P) {
  const k = P.env ? 'env:' + P.env : P.sky; if (skyC[k]) return skyC[k];
  if (P.env) return loadEnvKey(P.env);
  if (P.sky === 'space') { const e = await loadEnvKey('r_earth'); if (!e) return null; return (skyC[k] = { ...e, bg: BLACK }); }
}
let earthMat = null;
function setLook(P) { // gezegene ait ışık, sis ve gök cisimleri (senkron, derleme gerektirmez)
  stars.visible = P.sky === 'space'; skyBody.visible = !!P.body;
  if (P.sunDir) W.sunDir.set(...P.sunDir).normalize();
  sun.intensity = P.sunI; hemi.intensity = P.hemi; scene.environmentIntensity = P.envI; renderer.toneMappingExposure = P.exp; scene.backgroundIntensity = 1; scene.backgroundBlurriness = 0;
  if (P.fog) { scene.fog.color.set(P.fog[0]); scene.fog.density = P.fog[1]; } else scene.fog.density = 0;
  // dokulu/dokusuz iki ayrı malzeme: tek malzemede map değiştirmek programı silip her geçişte yeniden derletiyordu
  if (P.body === 'earth') { skyBody.material = earthMat || (earthMat = new THREE.MeshStandardMaterial({ roughness: .8, fog: false, map: W.tex('tex/earth_day.jpg') })); skyBody.scale.setScalar(1); }
}
function setSky(P, S) {
  if (!S) return;
  scene.background = S.bg; scene.environment = S.env;
  scene.backgroundRotation.set(0, S.rot, 0); scene.environmentRotation.set(0, S.rot, 0);
  if (S.sunDir) W.sunDir.copy(S.sunDir); sun.color.copy(S.sunC);
  setLook(P); // gezegenin kendi güneş yönü/şiddeti ortamınkinin üstüne yazılır
}
// sırada bekleyen bir W.loadEnv geç çalışıp sahneyi başka gezegenin ortamıyla bırakırsa düzelt
function resync() { const P = PL[cur]; if (!P) return; const S = skyC[P.env ? 'env:' + P.env : P.sky]; if (S) setSky(P, S); }

const YX = 380, YD = 260, YZ = 105; // yakın yüzey: 1,3 m aralıklı ayrıntılı örgü (z = YZ − YD … YZ)
function buildGround(P) {
  const g = new THREE.Group(), rocks = new THREE.Group(); g.add(rocks); g.userData.key = P.key;
  const T = groundTex(P.key), N = isMobile ? 160 : 240;
  const geo = new THREE.PlaneGeometry(2400, 1600, N, N).rotateX(-Math.PI / 2); geo.translate(0, 0, -400);
  if (P.key !== 'earth') { const p = geo.attributes.position, seed = P.key === 'mars' ? 2.3 : 1.1; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, craterH(x, z, seed) - .02 - (Math.abs(x) < YX / 2 - 12 && z > YZ - YD + 12 && z < YZ - 12 ? 3.5 : 0)); } geo.computeVertexNormals(); }
  const m = worldUVMaterial({ map: T.col, normalMap: T.nor, roughnessMap: T.arm, tile: P.tile, tint: P.tint, normalScale: P.key === 'earth' ? 1 : 1.4, envMapIntensity: P.key === 'earth' ? .22 : .7 });
  if (P.key === 'earth') { m.roughnessMap = null; m.roughness = 1; } // çim dokusunun parlaklık haritası yüzeyi ıslak gibi yansıtıyordu
  { const ob = m.onBeforeCompile, fade = P.key === 'earth'; m.transparent = fade; m.onBeforeCompile = sh => { ob(sh);
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
        void main() {`).replace('#include <color_fragment>', `#include <color_fragment>
        { float n = vn(vWPos.xz / 9.) * .55 + vn(vWPos.xz / 37. + 7.) * .45; diffuseColor.rgb *= mix(.62, 1.25, n);${P.key === 'earth' ? ' float ot = vn(vWPos.xz * 1.7) * .5 + vn(vWPos.xz * 4.3) * .5; diffuseColor.rgb *= mix(.55, 1.5, ot); diffuseColor.r *= 1. + .25 * (vn(vWPos.xz / 3.1) - .5);' : ''} }`)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>' + (fade ? '\n gl_FragColor.a *= 1.0 - smoothstep(170.0, 420.0, length(vWPos.xz - cameraPosition.xz));' : '')); };
    m.customProgramCacheKey = () => 'rg' + P.key; }
  const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; g.add(mesh);
  if (P.key !== 'earth') { const nx = isMobile ? 190 : 292, nz = isMobile ? 130 : 200, seed = P.key === 'mars' ? 2.3 : 1.1, yg = new THREE.PlaneGeometry(YX, YD, nx, nz).rotateX(-Math.PI / 2); yg.translate(0, 0, YZ - YD / 2); const p = yg.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, craterH(p.getX(i), p.getZ(i), seed)); yg.computeVertexNormals();
    for (let i = 0; i < p.count; i++) if (i % (nx + 1) === 0 || i % (nx + 1) === nx || i < nx + 1 || i >= p.count - nx - 1) p.setY(i, p.getY(i) - 4); // kenar eteği: iki örgü arasında boşluk görünmesin
    const ym = new THREE.Mesh(yg, m); ym.receiveShadow = true; g.add(ym); }
  // kayalar (kaynak malzeme başına tek kopya; eskiden her kaya için ayrı klon)
  const file = P.key === 'earth' ? 'boulder_01' : 'namaqualand_boulder_02';
  g.userData.rocks = W.gltf(`models/${file}/${file}_lo.gltf`).then(o => { const r = rng(7), src = []; o.traverse(q => { if (q.isMesh) src.push(q); });
    const mats = src.map(q => { const k = q.material.clone(); if (P.key === 'moon') { k.map = null; k.color.set('#77756f'); k.metalness = 0; k.roughness = 1; } else k.color.set(P.tint); return k; });
    for (let i = 0; i < (P.key === 'earth' ? 10 : isMobile ? 40 : 70); i++) { let x = (r() - .5) * 320, z = -r() * 160 + 34; if (Math.abs(z) < 15) z -= 32; const s = P.key === 'earth' ? .8 + r() * 2.4 : .25 + r() * r() * 2.6;
      const c = new THREE.Group(); src.forEach((q, j) => { const k = new THREE.Mesh(q.geometry, mats[j]); k.castShadow = k.receiveShadow = true; c.add(k); });
      c.position.set(x, (P.key === 'earth' ? 0 : craterH(x, z, P.key === 'mars' ? 2.3 : 1.1)) - .2, z); c.scale.setScalar(s); c.rotation.y = r() * 6; rocks.add(c); } })
    .catch(e => console.warn('kayalar yüklenemedi', e));
  return g;
}
function makeGround(P) {
  const g = grounds[P.key] || (grounds[P.key] = buildGround(P));
  if (ground && ground !== g) scene.remove(ground);
  ground = g; if (!g.parent) scene.add(g);
}

// yer adını verir, sahneyi kurar; aynı anda yeni bir yer istenirse eskisi false döner
async function kur(ad) {
  const P = PL[ad]; cur = ad; const t = ++tok, k = P.env ? 'env:' + P.env : P.sky; let S = skyC[k];
  if (!S) { S = await loadSky(P); if (t !== tok) return false; }
  makeGround(P); if (S) setSky(P, S); else setLook(P);
  await withTimeout(ground.userData.rocks, 8000); return t === tok;
}
function kare(dt) { if (skyBody.visible) { skyBody.position.set(-900, 620, -2900); skyBody.rotation.y += dt * .01; } }
return { kur, kare, yukseklik: (x, z) => cur === 'Dünya' || !cur ? 0 : craterH(x, z, cur === 'Mars' ? 2.3 : 1.1), PL };
}
