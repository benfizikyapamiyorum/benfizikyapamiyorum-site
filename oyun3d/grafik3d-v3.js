// BFY · Grafik Yarışı — 3B görüntü katmanı (dağ yolunda gerçek ölçekli sürüş). Fizik grafik-fizik.js, akış grafik-oyun.js.
import { createSinema } from '../sim3d/sinema.js?v=1';
import { createOt, createAgac } from './cevre.js?v=1';
import { THREE, createWorld, worldUVMaterial, canvasTex, clamp, lerp, rng, isMobile } from '../sim3d/bfy3d-core.js?v=7';
import { macroGround } from './ortak.js?v=4';
const G = window.BFY_GAME; if (!G) throw new Error('oyun yok');
const stage = document.getElementById('stage'), canvas = document.createElement('canvas'); canvas.id = 'g3d'; stage.insertBefore(canvas, stage.firstChild);
canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s';
const W = createWorld({ stage, canvas, fov: 34, near: .1, far: 6000, shadowBox: 22, shadowFar: 220, bloom: [.22, .4, 1.15] });
const { scene, camera, sun } = W; W.orbit.enabled = false; const V3 = THREE.Vector3;
const mat = (color, roughness = .6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const SZ = 2.05, KZ = -2.05;   // sağ şerit (oyuncu) ve sol şerit (öndeki araç)

/* ---------- yol ve çevre: araba x = 0'da durur, dünya kayar ---------- */
const cim = new THREE.Mesh(new THREE.PlaneGeometry(1400, 900).rotateX(-Math.PI / 2).translate(0, -.03, -300), macroGround(worldUVMaterial({ map: W.tex('tex/grass_col.jpg'), normalMap: W.tex('tex/grass_nor.jpg', false), tile: 3, tint: '#a2b374', normalScale: 1, envMapIntensity: .45 }), { fade: [220, 520], key: 'gr2' }));
cim.material.roughness = 1; cim.receiveShadow = true; scene.add(cim);
const TILE = 20, UZ = 400, asfT = canvasTex(2048, 1024, (g, w, h) => {   // 20 m'lik asfalt karesi: agrega, tekerlek izi, şeritler
  g.fillStyle = '#4b4d50'; g.fillRect(0, 0, w, h); const r = rng(7); for (let i = 0; i < 46000; i++) { const v = 50 + r() * 70; g.fillStyle = `rgba(${v},${v},${v + 3},${.16 + r() * .3})`; g.fillRect(r() * w, r() * h, 1 + r() * 2.4, 1 + r() * 2.4); }
  for (const y of [.17, .33, .67, .83]) { const q = g.createLinearGradient(0, (y - .05) * h, 0, (y + .05) * h); q.addColorStop(0, 'rgba(20,20,22,0)'); q.addColorStop(.5, 'rgba(20,20,22,.26)'); q.addColorStop(1, 'rgba(20,20,22,0)'); g.fillStyle = q; g.fillRect(0, (y - .05) * h, w, .1 * h); }
  g.fillStyle = '#e4e1d6'; g.fillRect(0, .035 * h, w, 15); g.fillRect(0, .965 * h - 15, w, 15); for (let i = 0; i < 2; i++) g.fillRect(i * w / 2 + 90, h / 2 - 8, w / 4 + 60, 16);
  for (let i = 0; i < 2600; i++) { g.fillStyle = 'rgba(70,72,75,.55)'; g.fillRect(r() * w, r() < .5 ? .03 * h + r() * 26 : h / 2 - 14 + r() * 28, 2 + r() * 5, 1 + r() * 2); }
}, { repeat: [UZ / TILE, 1] }); asfT.wrapS = THREE.RepeatWrapping; asfT.anisotropy = 16;
const yol = new THREE.Mesh(new THREE.PlaneGeometry(UZ, 8.4).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: asfT, roughness: .92, envMapIntensity: .5 })); yol.position.x = 60; yol.receiveShadow = true; scene.add(yol);
const cakil = new THREE.Mesh(new THREE.PlaneGeometry(UZ, 11.4).rotateX(-Math.PI / 2).translate(0, -.012, 0), worldUVMaterial({ map: W.tex('tex/concrete_col.jpg'), tile: 2.4, tint: '#a99f8b', envMapIntensity: .4 })); cakil.position.x = 60; cakil.receiveShadow = true; scene.add(cakil);

/* 10 m'de bir levha; bariyer direkleri 2,5 m arayla */
const kayan = new THREE.Group(); scene.add(kayan);
const direkM = mat('#c9cdd2', .4, .7), ND = 72, direk = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .8, .12), direkM, ND); direk.castShadow = true; direk.frustumCulled = false; scene.add(direk);
const ray = mesh(new THREE.BoxGeometry(UZ, .3, .05), mat('#c4c9cf', .34, .85), 60, .68, -5.3), ray2 = mesh(new THREE.BoxGeometry(UZ, .07, .09), mat('#aab0b7', .4, .8), 60, .68, -5.26); scene.add(ray, ray2);
const sayiT = {}, sayi = n => sayiT[n] || (sayiT[n] = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#17553f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = '#fff'; g.font = '800 70px "Plus Jakarta Sans",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(n).replace('-', '−') + ' m', w / 2, h / 2 + 4, w - 40); }));
const LV = Array.from({ length: 14 }, () => { const o = new THREE.Group(), y = mesh(new THREE.BoxGeometry(1.7, .85, .05), [direkM, direkM, direkM, direkM, new THREE.MeshStandardMaterial({ roughness: .5, map: sayi(0) }), direkM], 0, 1.75, 0); o.add(mesh(new THREE.CylinderGeometry(.045, .045, 1.75, 12), direkM, 0, .87, -.05), y); o.position.z = -5.75; o.userData = { y, n: null }; scene.add(o); return o; });

/* çizgi + trafik ışığı ya da durak */
const hedefG = new THREE.Group(); scene.add(hedefG); const isikG = new THREE.Group(), durakG = new THREE.Group(); hedefG.add(isikG, durakG);
const cizgi = new THREE.Mesh(new THREE.PlaneGeometry(.45, 4).rotateX(-Math.PI / 2), mat('#f4f2ea', .8)); cizgi.position.set(2.35, .012, SZ); cizgi.receiveShadow = true; hedefG.add(cizgi);   // arabanın burnu çizgiye gelir
const kirmiziM = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, .22, .12), toneMapped: false });
{ const d = mat('#33383c', .5, .5), k = mat('#121416', .5); isikG.add(mesh(new THREE.CylinderGeometry(.07, .09, 3.6, 18), d, 0, 1.8, 0), mesh(new THREE.BoxGeometry(.42, 1.2, .36), k, 0, 3.1, .1)); for (const [i, m] of [[0, kirmiziM], [1, mat('#3a2f10', .4)], [2, mat('#0f3318', .4)]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.13, 24, 16), m); l.scale.z = .4; l.position.set(0, 3.46 - i * .36, .29); isikG.add(l); } isikG.position.set(3, 0, -4.75); isikG.scale.setScalar(.64); }
{ const d = mat('#5b646b', .4, .7), cam = new THREE.MeshPhysicalMaterial({ color: '#cfe0e4', roughness: .06, transparent: true, opacity: .3, depthWrite: false }); for (const x of [-1.5, 1.5]) durakG.add(mesh(new THREE.BoxGeometry(.09, 2.4, .09), d, x, 1.2, -.6)); durakG.add(mesh(new THREE.BoxGeometry(3.5, .1, 1.7), mat('#1d5a45', .5), 0, 2.45, -.1), mesh(new THREE.BoxGeometry(2.9, 1.7, .03), cam, 0, 1.3, -.6), mesh(new THREE.BoxGeometry(2.2, .07, .4), mat('#a9793f', .6), 0, .5, -.3)); for (const x of [-.9, .9]) durakG.add(mesh(new THREE.BoxGeometry(.07, .5, .3), d, x, .25, -.3)); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .42), new THREE.MeshStandardMaterial({ roughness: .5, map: canvasTex(384, 108, (g, w, h) => { g.fillStyle = '#f1ca75'; g.fillRect(0, 0, w, h); g.fillStyle = '#173f36'; g.font = '800 72px "Plus Jakarta Sans",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DURAK', w / 2, h / 2 + 4); }) })); t.position.set(0, 2.72, .72); durakG.add(t); durakG.position.set(2, 0, -6.6); durakG.scale.setScalar(.74); }

/* ---------- arabalar (aynı model, iki renk) ---------- */
const CS = 108, golgeT = canvasTex(128, 64, g => { const q = g.createRadialGradient(64, 32, 4, 64, 32, 60); q.addColorStop(0, 'rgba(0,0,0,.6)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 64); });
function araba(z) { const o = new THREE.Group(); o.position.z = z; const kasa = new THREE.Group(); o.add(kasa); const s = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 2.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: golgeT, transparent: true, depthWrite: false })); s.position.y = .014; o.add(s); scene.add(o); return { o, kasa, teker: [], fren: new THREE.MeshBasicMaterial({ color: new THREE.Color(.25, .02, .02), toneMapped: false }) }; }
const ben = araba(SZ), onde = araba(KZ); onde.o.visible = false;
const arabaHazir = Promise.all([W.gltf('models/ToyCar/car.glb'), fetch(new URL('../sim3d/models/ToyCar/wheels_meta.json', import.meta.url)).then(r => r.json())]).then(([sc, meta]) => {
  let body = null, glass = null; sc.traverse(o => { if (o.isMesh && o.material.name === 'ToyCar') body = o; if (o.isMesh && o.material.name === 'Glass') glass = o; });
  const idx = body.geometry.index.array, geoFor = (a, b) => { const g = new THREE.BufferGeometry(); for (const n in body.geometry.attributes) g.setAttribute(n, body.geometry.attributes[n]); g.setIndex(new THREE.BufferAttribute(idx.subarray(a * 3, b * 3), 1)); g.boundingSphere = body.geometry.boundingSphere; return g; };
  const geo = []; let q = 0; for (const c of meta.groups) { geo.push(geoFor(q, q + c)); q += c; }
  for (const [A, renk] of [[ben, null], [onde, '#ff8a5c']]) {
    const root = new THREE.Group(); root.rotation.y = Math.PI / 2; root.scale.setScalar(CS); root.position.y = -9.6e-4 * CS; A.kasa.add(root); const raw = new THREE.Group(); raw.quaternion.set(.7071068, 0, 0, .7071067); raw.scale.setScalar(1e-4); root.add(raw);
    const m = body.material.clone(); m.envMapIntensity = 1.25; if (renk) RENK(m); const bm = new THREE.Mesh(geo[0], m); bm.frustumCulled = false; bm.castShadow = bm.receiveShadow = true; raw.add(bm);
    for (let i = 0; i < 4; i++) { const c = meta.centers[i], piv = new THREE.Group(); piv.position.set(c[0], c[1], c[2]); raw.add(piv); const w = new THREE.Mesh(geo[i + 1], m); w.frustumCulled = false; w.castShadow = true; w.position.set(-c[0], -c[1], -c[2]); piv.add(w); A.teker.push(piv); }
    if (glass) raw.add(new THREE.Mesh(glass.geometry, glass.material)); for (const z of [-.55, .55]) { const b = new THREE.Mesh(new THREE.BoxGeometry(.06, .12, .32), A.fren); b.position.set(-2.12, .72, z); A.kasa.add(b); }
  }
});
// öndeki araç: yeşil boya kırmızıya döner (dokunun yeşil kanalı baskın yerlerinde)
function RENK(m) { m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n { float y = diffuseColor.g - max(diffuseColor.r, diffuseColor.b); if (y > 0.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(diffuseColor.g * 1.9 + .06, diffuseColor.g * .28, diffuseColor.b * .4), clamp(y * 14., 0., 1.)); }'); }; m.customProgramCacheKey = () => 'kirmizi'; }

/* ---------- kamera: araba, grafik ile kol arasındaki boşlukta kalır ---------- */
let kamA = '', bak = 0, uzak = 15, camY = 2.5, yanX = 2.4;
function kamera(q) {
  const a = G.alan(), h = stage.clientHeight || 1, w = stage.clientWidth || 1, key = [w, h, a.gy | 0, a.alt | 0].join(); if (key !== kamA) { kamA = key; const th = Math.tan(camera.fov * Math.PI / 360), bos = a.alt - a.gy; uzak = Math.max(12, 9.6 / (2 * th * camera.aspect), 3.3 * h / (bos * 2 * th)); camY = 1.9 + uzak * .06; const orta = 1 - 2 * ((a.gy + a.alt) / 2 + bos * .1) / h; bak = Math.atan((.75 - camY) / uzak) - Math.atan(orta * th); yanX = Math.min(3.2, uzak * th * camera.aspect * .3); }
  camera.position.set(yanX - 1.2, camY, SZ + uzak); camera.lookAt(yanX, camY + Math.tan(bak) * uzak, SZ);
}

/* ---------- film katmanı: akşam ışığı, ot, ağaç; hız dünyayı kaydırır, araba net kalır ---------- */
const F = createSinema(W, { kutu: [2.6, 1.7, 1.1] }), KR = new THREE.Group(); scene.add(KR); cim.material.color.set('#dbe596');
const bitki = createAgac(KR, { n: 130, x0: -90, en: 520, z: y => -17 - y * y * 110 }), OT = createOt(KR, { z: r => { const on = r() < .32, y = r(); return on ? 6.3 + y * 7 : -6.6 - y * y * 15; } }), bitkiH = bitki.load(W.renderer).catch(e => console.warn(e));
let kayma = 0; const goz = { position: new V3() };
F.bagla(() => { KR.position.x = -sonX; OT.kare(sonX, zam); if (bitki.ready) { goz.position.copy(camera.position); goz.position.x += sonX; bitki.update(goz, performance.now()); } const L = camera.position.z; return { hava: 'arazi', cisim: ben.o, kay: kayma, hiz: G.s.faz === 'sur' ? .3 : 0, odak: [L * .45, L + 9, .005] }; });

/* ---------- kare ---------- */
const O3 = new THREE.Object3D(), _a = new V3(), _b = new V3(); let sonX = 0, zam = 0, sonG = null;
const mod = (v, m) => ((v % m) + m) % m;
function frame(dt) {
  zam += dt; const q = G.an(), g = G.g, x = q.x, dx = Math.abs(x - sonX) > 40 ? 0 : x - sonX; sonX = x; kayma = dx;
  if (g !== sonG) { sonG = g; hedefG.visible = !!g.D; isikG.visible = g.tabela === 'isik'; durakG.visible = g.tabela === 'durak'; onde.o.visible = g.tur === 'yakala'; }
  asfT.offset.x = mod(x / TILE, 1); cim.material.userData.uOff.value.x = x; cakil.material.userData.uOff.value.x = x;
  for (let i = 0; i < ND; i++) { O3.position.set(mod(i * 2.5 - x, ND * 2.5) - 60, .4, -5.36); O3.updateMatrix(); direk.setMatrixAt(i, O3.matrix); } direk.instanceMatrix.needsUpdate = true;
  LV.forEach((o, i) => { const T = LV.length * 10, k = mod(i * 10 - x, T) - 40, n = Math.round((k + x) / 10) * 10; o.position.x = k; if (o.userData.n !== n) { o.userData.n = n; o.userData.y.material[4].map = sayi(n); } });
  if (g.D) hedefG.position.x = g.D - x;
  const v = q.v, r = .36; ben.teker.forEach(t => t.rotation.x -= dx / r); ben.kasa.rotation.z = lerp(ben.kasa.rotation.z, clamp(q.a, -5, 5) * .0042, 1 - Math.exp(-dt * 6)); ben.kasa.position.y = Math.sin(zam * 21) * .004 * clamp(Math.abs(v) / 15, 0, 1);
  const fr = q.a * v < -.5 && G.durum === 'play' || (v === 0 && G.s.kol <= 0 && g.mod === 'a'); ben.fren.color.setRGB(...(fr ? [4, .25, .15] : [.25, .02, .02]));
  if (q.onde !== null) { onde.o.position.x = q.onde - x; if (G.durum !== 'start' && G.s.faz !== 'hazir' && G.s.faz !== 'say') onde.teker.forEach(t => t.rotation.x -= g.vr * dt / r); }
  if (G.s.faz === 'sur' && q.a > 1 && Math.random() < dt * 9) W.puff(_a.set(-2.35, .32, SZ + .45), _b.set(-1.5 - v * .12, .35, 0), { color: '#d4d3cf', size: .22, grow: 2.4, life: .7, drag: 2, op: .2 });
  if (G.s.faz === 'sur' && q.a < -3 && v > 10 && Math.random() < dt * 16) for (const z of [-.8, .8]) W.puff(_a.set(-1.4, .08, SZ + z), _b.set(-v * .3, .3, 0), { color: '#a9a59d', size: .24, grow: 2.2, life: .6, drag: 2, op: .22 });
  kamera(q); sun.target.position.set(0, 0, 0); sun.position.copy(W.sunDir).multiplyScalar(90); W.frame(dt);
}
W.loadEnv('alps').then(async () => {
  await bitkiH;
  for (let n = -40; n <= 160; n += 10) W.renderer.initTexture(sayi(n)); kamera({ x: 0 });
  try { await Promise.race([arabaHazir.catch(e => console.error(e)), new Promise(r => setTimeout(r, 7000))]); onde.o.visible = hedefG.visible = isikG.visible = durakG.visible = true; if (W.prewarm) await W.prewarm([]); } catch (e) { console.warn(e); } sonG = null;
  canvas.style.opacity = 1; window.BFY_R3D = { ready: true, frame };
}).catch(e => console.error(e));
window.__r3d = { W, scene, camera, ben, onde };
