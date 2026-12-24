// BFY · Düşüş Görevi — 3B görüntü katmanı. Fizik ve sorular dusus-gorevi.html içindeki Sim'de; burada yalnız çizim var.
// Sahne boyu her görevde aynı (25 birim = cetvelin tepesi); yükseklikler bu ölçeğe çevrilir.
import { THREE, worldUVMaterial, canvasTex, clamp, reduceMotion } from '../sim3d/bfy3d-core.js?v=7';
import { overlayWorld, macroGround } from './ortak.js?v=4';

const G = window.BFY_GAME; if (!G) throw new Error('oyun yok');
const BOY = 25, ALT = -4.4, UST = 28.6;
const { W, O, stage } = overlayWorld(G, { fov: 30, near: 1, shadowBox: 42, shadowFar: 260, bloom: [.12, .4, 1.3] });
const { scene, camera, sun } = W;
const std = (color, roughness = .6, metalness = 0, ek) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...ek });
const mesh = (geo, mat, x = 0, y = 0, z = 0, ust) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (ust || scene).add(m); return m; };
const kutu = (w, h, d) => new THREE.BoxGeometry(w, h, d), silindir = (r, h, n = 20, r2 = r) => new THREE.CylinderGeometry(r, r2, h, n);
const yatay = g => g.rotateX(Math.PI / 2);

// Güneş izleyicinin solundan gelir: cisimlerin ön yüzü aydınlık, gölgeler sağ arkaya düşer
const GUNES = new THREE.Vector3(-.5, .78, .62).normalize();

/* ---------- zemin ve yol ---------- */
const gm = macroGround(worldUVMaterial({ map: W.tex('tex/grass_col.jpg'), normalMap: W.tex('tex/grass_nor.jpg', false), roughnessMap: null, roughness: 1, tile: 9, tint: '#b9c48a', normalScale: .7, envMapIntensity: .38 }), { fade: [150, 420], key: 'dus' });
const zemin = mesh(new THREE.PlaneGeometry(1600, 1200).rotateX(-Math.PI / 2).translate(0, 0, -300), gm); zemin.castShadow = false;
const yol = new THREE.Group(); scene.add(yol);
{ const am = worldUVMaterial({ map: W.tex('../bfy-asphalt-color.jpg'), normalMap: W.tex('../bfy-asphalt-normal.jpg', false), roughnessMap: W.tex('../bfy-asphalt-rough.jpg', false), tile: 6, tint: '#c9ccd2', envMapIntensity: .5 });
  mesh(kutu(500, .1, 11), am, 0, 0, 0, yol).castShadow = false;
  for (const z of [-5.1, 5.1]) mesh(kutu(500, .02, .16), std('#e9ebee'), 0, .06, z, yol).castShadow = false; }
const cizgiler = Array.from({ length: 8 }, () => { const c = mesh(kutu(.14, .02, 2.2), std('#ffffff'), 0, .07, 3.6, yol); c.castShadow = false; return c; });

/* ---------- vinç: kafes direk + kol ---------- */
const sari = std('#e8a317', .45, .25), celik = std('#59636e', .4, .8), koyu = std('#22282f', .5, .5);
const vinc = new THREE.Group(); scene.add(vinc);   // y = 0: kolun alt yüzü
{ const N = 17, H = 2, E = .8, dik = new THREE.InstancedMesh(kutu(.16, H, .16), sari, N * 4), yan = new THREE.InstancedMesh(kutu(E * 2, .1, .1), sari, N * 4), cap = new THREE.InstancedMesh(kutu(Math.hypot(E * 2, H), .08, .08), sari, N * 4), o = new THREE.Object3D();
  let a = 0; for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++, a++) {
    const y = 1.4 - i * H - H / 2, t = k * Math.PI / 2, x = Math.cos(t) * E, z = Math.sin(t) * E;
    o.rotation.set(0, 0, 0); o.position.set(k < 2 ? -E : E, y, k % 2 ? -E : E); o.updateMatrix(); dik.setMatrixAt(a, o.matrix);
    o.rotation.set(0, t + Math.PI / 2, 0); o.position.set(x, y + H / 2, z); o.updateMatrix(); yan.setMatrixAt(a, o.matrix);
    o.rotation.set(0, t + Math.PI / 2, (i % 2 ? 1 : -1) * Math.atan2(H, E * 2), 'YXZ'); o.position.set(x, y, z); o.updateMatrix(); cap.setMatrixAt(a, o.matrix); }
  const direk = new THREE.Group(); direk.position.x = -4.2; vinc.add(direk);
  for (const m of [dik, yan, cap]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; direk.add(m); }
  for (const z of [-.5, .5]) for (const y of [.12, 1.3]) mesh(kutu(9.5, .16, .16), sari, -1.6, y, z, vinc);
  for (let i = 0; i < 8; i++) { const c = mesh(kutu(1.6, .09, .09), sari, -5.6 + i * 1.16, .71, .5, vinc); c.rotation.z = (i % 2 ? 1 : -1) * .8; const d = c.clone(); d.position.z = -.5; vinc.add(d); }
  mesh(kutu(1.7, 1.5, 1.6), std('#c0392b', .55), -7, .5, 0, vinc);          // denge ağırlığı
  mesh(kutu(.5, .5, 1.3), celik, 0, -.1, 0, vinc); }
// tutucu çeneler: bırakınca açılır
const ceneler = [-1, 1].map(y => { const g = new THREE.Group(); g.position.set(y * .55, -.3, 0); vinc.add(g); mesh(kutu(.14, 1, .5), koyu, 0, -.45, 0, g); g.userData.y = y; return g; });
const askilar = [-1.35, 1.25].map(x => { const g = new THREE.Group(); g.position.x = x; vinc.add(g); mesh(kutu(.5, .3, .5), koyu, 0, -.15, 0, g); return g; });

/* ---------- toplar ---------- */
const topTex = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#e8590c'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff3e0'; g.fillRect(0, h * .42, w, h * .16); });
const top = mesh(new THREE.SphereGeometry(.78, 40, 28), new THREE.MeshPhysicalMaterial({ map: topTex, roughness: .35, clearcoat: .6 }));
const bowling = mesh(new THREE.SphereGeometry(1.05, 44, 32), new THREE.MeshPhysicalMaterial({ color: '#16243c', roughness: .12, clearcoat: 1, clearcoatRoughness: .05 }));
for (const [x, y] of [[-.18, .28], [.18, .28], [0, -.05]]) { const d = new THREE.Vector3(x, y + .1, 1).normalize(), k = mesh(new THREE.CircleGeometry(.11, 16), std('#05070a', 1), 0, 0, 0, bowling); k.position.copy(d).multiplyScalar(1.052); k.lookAt(d.multiplyScalar(3)); k.castShadow = false; }
const tenis = mesh(new THREE.SphereGeometry(.56, 32, 24), std('#d3e33a', .95));
{ const p = []; for (let i = 0; i <= 80; i++) { const t = i / 80 * Math.PI * 2; p.push(new THREE.Vector3(Math.cos(t) + .3 * Math.cos(3 * t), Math.sin(t) - .3 * Math.sin(3 * t), 1.1 * Math.sin(2 * t)).normalize().multiplyScalar(.556)); }
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p, true), 100, .022, 6, true), std('#ffffff', .9), 0, 0, 0, tenis).castShadow = false; }
// eşit zaman aralıklı izler: aralıkların açılması hızlanmayı gösterir
const izM = new THREE.MeshBasicMaterial({ color: '#ff7a2e', transparent: true, opacity: .34, depthWrite: false });
const izler = Array.from({ length: 10 }, () => { const m = mesh(new THREE.SphereGeometry(.6, 20, 14), izM); m.castShadow = m.receiveShadow = false; m.visible = false; return m; });

/* ---------- fırlatma rampası (5. görev) ---------- */
const rampa = new THREE.Group(); scene.add(rampa);
mesh(silindir(1.7, .3, 36, 1.9), celik, 0, .15, 0, rampa); mesh(silindir(1.05, .34, 32), sari, 0, .3, 0, rampa);
for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; mesh(silindir(.09, .12, 8), koyu, Math.cos(t) * 1.45, .33, Math.sin(t) * 1.45, rampa); }

/* ---------- dron, paket, kamyonet, bayrak (4. görev) ---------- */
const dron = new THREE.Group(); scene.add(dron); const pervane = [];
{ const beyaz = std('#e9edf1', .3, .1); mesh(new THREE.SphereGeometry(.9, 28, 18).scale(1, .42, .8), beyaz, 0, .5, 0, dron); mesh(new THREE.SphereGeometry(.2, 16, 12), koyu, 0, .22, .6, dron);
  for (const x of [-1, 1]) for (const z of [-1, 1]) {
    const kol = mesh(kutu(1.75, .13, .16), beyaz, x * .85, .56, z * .7, dron); kol.rotation.y = -x * z * .69; mesh(silindir(.15, .36, 14), koyu, x * 1.55, .68, z * 1.25, dron);
    const p = mesh(kutu(1.7, .03, .14), koyu, x * 1.55, .89, z * 1.25, dron); pervane.push(p);
    const disk = mesh(new THREE.CircleGeometry(.86, 28).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#2b3440', transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false }), x * 1.55, .9, z * 1.25, dron); disk.castShadow = false;
    mesh(new THREE.SphereGeometry(.07, 8, 6), new THREE.MeshBasicMaterial({ color: x < 0 ? '#ff4030' : '#35e07a' }), x * 1.55, .5, z * 1.25, dron).castShadow = false; }
  for (const x of [-.42, .42]) mesh(kutu(.07, .42, .07), koyu, x, .04, 0, dron); }
const kutuTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c08a4c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(90,55,20,${Math.random() * .08})`; g.fillRect(Math.random() * w, Math.random() * h, 40, 1); } g.fillStyle = '#e4cf9f'; g.fillRect(w * .41, 0, w * .18, h); g.fillStyle = '#c62828'; g.fillRect(w * .7, h * .66, 14, 42); g.fillRect(w * .7 - 14, h * .66 + 14, 42, 14); });
const paket = mesh(kutu(1.1, 1.1, 1.1), std('#ffffff', .85, 0, { map: kutuTex }));
const kamyon = new THREE.Group(); scene.add(kamyon); const teker = [];
{ const boya = new THREE.MeshPhysicalMaterial({ color: '#1c5fae', roughness: .3, metalness: .2, clearcoat: 1, clearcoatRoughness: .1 }), cam = new THREE.MeshPhysicalMaterial({ color: '#16242f', roughness: .08, clearcoat: 1 });
  // kasa tabanı y = 0; tekerlekler yola (−1,1) değer; sola gider
  mesh(kutu(4, .16, 2.5), boya, 0, -.08, 0, kamyon); for (const z of [-1.2, 1.2]) mesh(kutu(4, .8, .12), boya, 0, .32, z, kamyon); for (const x of [-1.95, 1.95]) mesh(kutu(.12, .8, 2.5), boya, x, .32, 0, kamyon);
  mesh(kutu(6.6, .26, 1.5), koyu, -1.1, -.32, 0, kamyon);
  const s = new THREE.Shape([[-4.7, -.4], [-4.7, .42], [-3.95, .56], [-3.4, 1.5], [-2.15, 1.5], [-2.15, -.4]].map(a => new THREE.Vector2(...a)));
  mesh(new THREE.ExtrudeGeometry(s, { depth: 2.2, bevelEnabled: true, bevelSize: .07, bevelThickness: .07, bevelSegments: 3 }).translate(0, 0, -1.1), boya, 0, 0, 0, kamyon);
  const p = new THREE.Shape([[-3.75, .62], [-3.3, 1.36], [-2.4, 1.36], [-2.4, .62]].map(a => new THREE.Vector2(...a))); for (const z of [-1.19, 1.185]) mesh(new THREE.ExtrudeGeometry(p, { depth: .01, bevelEnabled: false }).translate(0, 0, z), cam, 0, 0, 0, kamyon);
  const on = mesh(kutu(.04, .98, 1.9), cam, -3.76, 1.02, 0, kamyon); on.rotation.z = -.53;
  for (const z of [-.8, .8]) mesh(kutu(.08, .22, .4), std('#fff6d8', .2, 0, { emissive: '#ffe9a8', emissiveIntensity: .8 }), -4.79, .14, z, kamyon);
  for (const x of [-3.5, 1.1]) for (const z of [-1.12, 1.12]) { const g = new THREE.Group(); g.position.set(x, -.52, z); kamyon.add(g); mesh(yatay(silindir(.58, .36, 28)), std('#14171b', .9), 0, 0, 0, g); mesh(yatay(silindir(.32, .38, 20)), celik, 0, 0, 0, g); for (let i = 0; i < 5; i++) { const k = mesh(kutu(.07, .5, .4), koyu, 0, 0, 0, g); k.rotation.z = i * Math.PI / 5; } teker.push(g); } }
const bayrak = new THREE.Group(); scene.add(bayrak);
mesh(silindir(.07, 5, 10), std('#f2f4f6', .4, .3), 0, 2.5, 0, bayrak);
const bez = new THREE.PlaneGeometry(1.9, 1.2, 12, 4).translate(.95, 0, 0), bez0 = bez.attributes.position.array.slice(); mesh(bez, std('#e2530b', .7, 0, { side: THREE.DoubleSide }), 0, 4.3, 0, bayrak);

/* ---------- kamera: bakış düz, çerçeve kaydırılır; dikey çizgiler dik, cetvel doğru kalır ---------- */
let KX = .45, nesne = .33;
function kamera(level) {
  const w = O.w, h = O.h; if (w < 2) return;
  const uz = (UST - ALT) / 2 / Math.tan(camera.fov * Math.PI / 360), en = (UST - ALT) * w / h, dar = w < 520;
  nesne = level === 3 ? (dar ? .25 : .19) : dar ? .32 : .34; KX = (en * (1 - nesne) - (dar ? 1.4 : 3)) / 84;
  const cy = 7.5, kay = ((UST + ALT) / 2 - cy) / (UST - ALT) * h;
  camera.position.set(en * (.5 - nesne), cy, uz); camera.rotation.set(0, 0, 0); camera.aspect = w / h; camera.setViewOffset(w, h, 0, -kay, w, h); camera.updateMatrixWorld();
}

/* ---------- efektler ---------- */
let eski = {}, sars = 0, zaman = 0, acik = 0;
const toz = (x, y, z, n, col, hiz = 5) => { if (!reduceMotion) for (let i = 0; i < n; i++) { const t = Math.random() * 6.28; W.puff(new THREE.Vector3(x, y, z), new THREE.Vector3(Math.cos(t) * hiz, Math.random() * 1.8, Math.sin(t) * hiz), { color: col, size: .9, grow: 2.2, life: 1.1, drag: 2.4, op: .5 }); } };

/* ---------- kare ---------- */
function sahne(dt) {
  const d = G.now(), { level, p, s, phase } = d, olcek = BOY / (level === 4 ? G.axisMax(Math.max(p.answer, d.guess)) : G.axisMax(p.h)), y = s.h * olcek, k = level === 3;
  kamera(level); zaman += dt;
  const kosuyor = phase !== 'predict', yeni = eski.p !== p || (eski.phase !== 'predict' && phase === 'predict');
  zemin.position.y = k ? -1.16 : 0; yol.visible = k; yol.position.y = -1.15;
  vinc.visible = level < 3; rampa.visible = level === 4; dron.visible = paket.visible = kamyon.visible = bayrak.visible = k;
  top.visible = level === 1 || level === 2 || level === 4; bowling.visible = tenis.visible = level === 0;
  // vinç
  if (vinc.visible) { vinc.position.y = p.h * olcek + (level === 0 ? 2.4 : 2.05); acik += ((kosuyor ? 1 : 0) - acik) * Math.min(1, dt * 14); if (yeni) acik = 0;
    ceneler.forEach(c => { c.visible = level !== 0; c.position.x = c.userData.y * .88; c.rotation.z = c.userData.y * acik * .7; }); askilar.forEach(a => { a.visible = level === 0; }); }
  const don = kosuyor && !s.done ? dt : 0;
  if (level === 0) { bowling.position.set(-1.35, y + 1.05, 0); tenis.position.set(1.25, y + .56, 0); bowling.rotation.z += don * .5; tenis.rotation.z -= don * 1.2; if (!kosuyor) { bowling.rotation.z = tenis.rotation.z = 0; } }
  else if (top.visible) { const taban = level === 4 ? Math.max(0, .47 - y * .6) : 0; top.position.set(0, y + .78 + taban, 0); top.rotation.z = kosuyor ? top.rotation.z - don * .8 : .25; top.rotation.x = .2; }
  // izler: yarım saniyede bir konum (kısa düşüşte 0,25 s)
  const ara = s.total <= 1 ? .25 : s.total <= 3 ? .5 : 1;
  izler.forEach((m, i) => { const t = i * ara, var_ = kosuyor && level !== 3 && level !== 0 && t < s.t - .02 && (level !== 4 || t <= p.v0 / 10 + .001); m.visible = var_; if (var_) m.position.set(0, G.Sim.state(level, p, t, d.guess).h * olcek + .78, -.05); });
  if (k) {
    const kt = clamp(KX / .45, .5, 1);
    dron.position.set(0, p.h * olcek + 1.25 + (reduceMotion ? 0 : Math.sin(zaman * 1.7) * .05), 0); pervane.forEach((q, i) => { q.rotation.y = reduceMotion ? i : zaman * (i % 2 ? 41 : -41); });
    kamyon.scale.setScalar(kt); kamyon.position.set(s.x * KX, -1.1 * (1 - kt), 0); teker.forEach(q => { q.rotation.z = -s.x * KX / (.58 * kt); });
    bayrak.position.set(d.guess * KX, -1.1, -3.4); { const a = bez.attributes.position; for (let i = 0; i < a.count; i++) { const x = bez0[i * 3]; a.setZ(i, Math.sin(x * 3 - zaman * (reduceMotion ? 0 : 6)) * .16 * x); } a.needsUpdate = true; bez.computeVertexNormals(); }
    const iska = s.done && Math.abs(s.miss) > 1e-9, pt = Math.max(.62, kt); paket.scale.setScalar(pt);
    paket.position.set(0, iska ? -1.1 + .55 * pt : y + .55 * pt - (s.done ? 1.1 * (1 - kt) : 0), iska ? 2.4 : 0); paket.rotation.y = iska ? .5 : 0;
    cizgiler.forEach((c, i) => { c.position.x = (i + 1) * 10 * KX; });
  }
  // yere varış
  if (phase === 'done' && eski.phase === 'run') { if (k) toz(0, d.ok ? .2 : -1, d.ok ? 0 : 2.4, 10, '#c9b9a0', 3.5); else { toz(0, .25, 0, level === 0 ? 20 : 14, '#cbbd9c'); sars = reduceMotion ? 0 : .22; } }
  if (phase === 'run' && eski.phase === 'predict' && level === 4) toz(0, .4, 0, 14, '#e6e9ec', 6);
  eski = { p, phase };
  sun.target.position.set(camera.position.x, 4, -4); sun.position.copy(sun.target.position).addScaledVector(GUNES, 120);
  if (sars > .005) { camera.position.y += (Math.random() - .5) * sars; sars *= Math.exp(-dt * 7); }
  W.frame(dt); return { ...d, olcek };
}

/* ---------- yazı katmanı: cetvel, tahmin çizgileri, göstergeler ---------- */
const v = new THREE.Vector3(), ek = (x, y, z = 0) => O.project(v.set(x, y, z));
function katman({ level, p, s, guess, phase, ok, olcek }) {
  const c = O.sync(), dar = O.w < 520, mavi = '#14283a', amax = BOY / olcek, k = level === 3, r = G.text;
  const yazi = (t, x, y, b, renk, h, a) => { c.lineWidth = 3.5; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.85)'; c.font = `${a || 700} ${b}px "Figtree", system-ui, sans-serif`; c.textAlign = h || 'left'; c.textBaseline = 'middle'; c.strokeText(t, x, y); r(t, x, y, b, renk, h, a || 700); };
  // cetvel
  const rx = ek(k ? (dar ? -3.6 : -5) : (dar ? -6.4 : -7.4), 0).x, y0 = ek(0, 0).y, st = G.tickStep(amax);
  for (const [renk, kal] of [['rgba(255,255,255,.85)', 5], [mavi, 2]]) { c.strokeStyle = renk; c.lineWidth = kal; c.beginPath(); c.moveTo(rx, y0); c.lineTo(rx, ek(0, BOY).y); for (let m = 0; m <= amax + .001; m += st) { const y = ek(0, m * olcek).y; c.moveTo(rx - 6, y); c.lineTo(rx, y); } c.stroke(); }
  for (let m = 0; m <= amax + .001; m += st) yazi(m === 0 && k ? 'kasa' : m + ' m', rx - 9, ek(0, m * olcek).y, dar ? 12 : 13, mavi, 'right');
  const cizgi = (m, renk, et) => { const y = ek(0, m * olcek).y, a = ek(-2.6, 0).x, b = ek(2.6, 0).x; c.save(); c.setLineDash([7, 6]); for (const [q, w] of [['rgba(255,255,255,.8)', 5], [renk, 2.5]]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(a, y); c.lineTo(b, y); c.stroke(); } c.restore(); if (et) yazi(et, b + 6, y, 13, renk); };
  const { tr, num, Sim } = G, sag = O.w;
  // telefonda gösterge kutusu dar
  const kutuCiz = l => { if (!dar) return G.hud(l, sag); const w = 136, h = 12 + l.length * 21, x = sag - w - 8; c.fillStyle = 'rgba(255,255,255,.93)'; G.rr(x, 8, w, h, 9); c.fill(); l.forEach((q, i) => { r(q[0], x + 10, 24.5 + i * 21, 12, '#4a5b6e', 'left', 600); r(q[1], x + w - 10, 24.5 + i * 21, 14, '#14202e', 'right', 700); }); };
  const grafik = (a, b, f) => { if (phase === 'predict') return; dar ? G.graph(s.total, a, b, s.t, f, [sag - 94, 122, 68, 100]) : (w => G.graph(s.total, a, b, s.t, f, [sag - 32 - w, 148, w, Math.min(170, O.h * .36)]))(Math.min(176, O.w * .24)); };
  if (level === 0) {
    const y = ek(0, p.h * olcek).y;
    if (phase === 'predict') { yazi('6 kg', ek(-1.35, 0).x, y + 13, 13, mavi, 'center'); yazi('60 g', ek(1.25, 0).x, y + 13, 13, mavi, 'center'); }
    kutuCiz([['Süre', tr(s.t, 1) + ' s'], [dar ? 'Bowling' : 'Bowling topu', tr(s.h, 0) + ' m'], [dar ? 'Tenis' : 'Tenis topu', tr(s.h, 0) + ' m']]);
  } else if (level < 3) {
    if (level === 1 && phase !== 'predict' && guess < s.total && s.t >= guess) cizgi(p.h - 5 * guess * guess, '#7e22ce', dar ? num(guess) + ' s' : 'Tahminin: ' + num(guess) + ' s');
    kutuCiz([['Süre', tr(s.t, 1) + ' s'], ['Hız', (level === 2 && phase === 'predict' ? '?' : tr(s.v, 0)) + ' m/s'], ['Yükseklik', tr(s.h, 0) + ' m']]);
    grafik(0, Sim.G * s.total, t => Sim.G * t);
  } else if (k) {
    for (let i = 10; i <= 80; i += dar ? 20 : 10) { const q = ek(i * KX, -1.1, 4.9); c.font = '700 13px "Figtree", system-ui'; r(i + (i === (dar ? 70 : 80) ? ' m' : ''), q.x, q.y + 11, 13, '#ffffff', 'center', 700); }
    const b = ek(guess * KX, 4.4, -3.4); yazi(guess + ' m', b.x, b.y - 10, 14, '#b93d00', 'center', 800);
    kutuCiz([['Süre', tr(s.t, 1) + ' s'], [dar ? 'Kamyon' : 'Kamyonet', tr(Math.max(0, s.x), 0) + (dar ? ' m' : ' m uzakta')], ['Paket', tr(s.h, 0) + ' m']]);
  } else {
    cizgi(guess, '#7e22ce', (dar ? '' : 'Tahminin: ') + guess + ' m'); if (phase === 'done') cizgi(p.answer, '#14783c', ok ? '' : (dar ? '' : 'Gerçek: ') + p.answer + ' m');
    kutuCiz([['Süre', tr(s.t, 1) + ' s'], ['Hız', tr(Math.abs(s.v), 0) + ' m/s ' + (s.v > .05 ? '↑' : s.v < -.05 ? '↓' : '')], ['Yükseklik', tr(s.h, 0) + ' m']]);
    grafik(-p.v0, p.v0, t => p.v0 - Sim.G * t);
  }
}

let son = 0;
function kare(t) { requestAnimationFrame(kare); if (!W.shown()) { son = 0; return; } const dt = son ? Math.min((t - son) / 1000, .05) : 1 / 60; son = t; katman(sahne(dt)); }
W.loadEnv('alps').then(async () => {
  O.sync(); kamera(0); try { await W.prewarm([]); } catch (e) { console.error(e); }
  window.BFY_R3D = { ready: true }; O.show(); W.resize(); requestAnimationFrame(kare);
}).catch(e => console.error('3B sahne açılamadı, 2B sürüyor', e));
window.__r3d = { W, scene, camera };
