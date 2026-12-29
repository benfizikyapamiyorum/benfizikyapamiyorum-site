// BFY · Mercek Keskin Nişancı — 3B görüntü katmanı (optik masa). Fizik mercek-fizik.js, akış mercek-oyun.js; burada yalnızca çizim. 1 mm = .001 birim
import { createSinema } from '../sim3d/sinema.js?v=1';
import { THREE, createWorld, canvasTex, rng, isMobile, reduceMotion } from '../sim3d/bfy3d-core.js?v=7';
const G = window.BFY_GAME, N = window.BFY_MERCEK; if (!G || !N) throw new Error('oyun yok');
const stage = document.getElementById('stage'), canvas = document.createElement('canvas'); canvas.id = 'g3d'; stage.insertBefore(canvas, stage.firstChild);
canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s';
const W = createWorld({ stage, canvas, fov: 24, near: .02, far: 40, shadowBox: .75, shadowFar: 6, bloom: [.2, .34, 1] }); W.orbit.enabled = false;
const { scene, camera, sun, renderer } = W, K = .001, TY = .76, PY = TY + .012, BH = .085, D = Math.PI / 180, CX = N.EN / 2, CZ = N.BOY / 2, V3 = THREE.Vector3;
const setV = (v, x, y, h = BH) => v.set((x - CX) * K, PY + h, (y - CZ) * K), toV = (x, y, h) => setV(new V3(), x, y, h);
const std = (color, roughness = .5, metalness = 0, ek) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...ek }), parlak = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b), toneMapped: false });
const kutu = (w, h, d) => new THREE.BoxGeometry(w, h, d), sil = (r, h, n = 24, r2 = r) => new THREE.CylinderGeometry(r, r2, h, n);
const grup = (ust = scene) => { const g = new THREE.Group(); ust.add(g); return g; }, mesh = (geo, mat, ust, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = !mat.transparent && !mat.isMeshBasicMaterial; ust.add(m); return m; };

/* ---------- oda, masa, optik tabla ---------- */
{ const c = W.tex('tex/concrete_col.jpg'), n = W.tex('tex/concrete_nor.jpg', false); c.repeat.set(4, 4); n.repeat.set(4, 4); mesh(new THREE.CircleGeometry(6, 64).rotateX(-Math.PI / 2), std('#4a4f5a', .9, 0, { map: c, normalMap: n }), scene).castShadow = false; }
const masa = W.gltf('models/WoodenTable_01/WoodenTable_01.gltf').then(o => { o.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = true; }); o.scale.set(.75, TY / .549, 1.2); scene.add(o); });
const PW = .78, PD = .5, tablaT = canvasTex(isMobile ? 1560 : 2340, isMobile ? 1000 : 1500, (g, w, h) => {
  g.fillStyle = '#1d2024'; g.fillRect(0, 0, w, h); const R = rng(5), q = w / 780; for (let i = 0; i < 30000; i++) { const v = 26 + R() * 18; g.fillStyle = `rgba(${v},${v + 2},${v + 5},.5)`; g.fillRect(R() * w, R() * h, (3 + R() * 9) * q / 2, q / 2); }
  for (let x = 30; x < 780; x += 20) for (let y = 30; y < 500; y += 20) { const b = (x - 30) % 100 === 0 && (y - 30) % 100 === 0; g.fillStyle = '#07080a'; g.beginPath(); g.arc(x * q, y * q, (b ? 2.5 : 1.7) * q, 0, 7); g.fill(); g.strokeStyle = 'rgba(165,175,190,.28)'; g.lineWidth = .6 * q; g.beginPath(); g.arc(x * q, (y + .3) * q, (b ? 2.9 : 2) * q, .2, 2.9); g.stroke(); }
  g.fillStyle = 'rgba(220,225,235,.3)'; g.font = `800 ${9 * q}px Arial`; g.textAlign = 'right'; g.fillText('BFY · OPTİK MASASI', w - 14 * q, 14 * q); });
{ const y = std('#2a2c31', .4, .7), p = mesh(kutu(PW, .012, PD), [y, y, std('#ffffff', .52, .5, { map: tablaT, envMapIntensity: .6 }), y, y, y], scene, 0, TY + .006, 0); p.castShadow = p.receiveShadow = true; }

/* ---------- malzemeler, direk ---------- */
const anod = std('#16171b', .38, .55, { envMapIntensity: .8 }), alu = std('#c3c8cf', .3, 1), ayna = std('#f2f6fa', .02, 1, { envMapIntensity: 1.6, emissive: '#2b3a44' }), ust = std('#eef3f6', .4, .25, { emissive: '#5c6a72' }), pirinc = std('#c9a14a', .32, .9), beyaz = std('#f3f4f1', .85, 0);
const cam = (color, o) => new THREE.MeshPhysicalMaterial({ color, roughness: .03, metalness: 0, transparent: true, opacity: o, envMapIntensity: 1.9, clearcoat: 1, clearcoatRoughness: .02, depthWrite: false });
const camM = cam('#cfeffd', .3), siviM = cam('#4d9fe0', .5), incM = cam('#dff8ff', .34), kalM = cam('#e6d8ff', .4), mavi = std('#1f86b8', .35, .6, { emissive: '#0a3550' }), mor = std('#7b45cf', .35, .6, { emissive: '#2a1050' }), kenM = new THREE.LineBasicMaterial({ color: '#d9f4ff', transparent: true, opacity: .75 });
const direkG = sil(.0065, 1, 16).translate(0, .5, 0), tabanG = sil(.013, .008, 20, .014).translate(0, .004, 0), direk = (g, h) => { const p = mesh(direkG, alu, g); p.scale.y = h; mesh(tabanG, anod, g); };

/* ---------- parçalar ---------- */
const mercekG = ince => { const R = .05, P = [], n = 22, k = r => (ince ? .003 + .014 * (1 - (r / R) ** 2) : .004 + .013 * (r / R) ** 2) / 2; for (let i = 0; i <= n; i++) P.push(new THREE.Vector2(R * i / n, k(R * i / n))); for (let i = n; i >= 0; i--) P.push(new THREE.Vector2(R * i / n, -k(R * i / n))); return new THREE.LatheGeometry(P, 72).rotateX(Math.PI / 2); };
const incG = mercekG(true), kalG = mercekG(false), halkaG = new THREE.TorusGeometry(.0515, .0036, 12, 72), YUZ = kutu(.08, .062, .005), CUB = kutu(.084, .006, .009);
const kati = (L, h) => { const s = new THREE.Shape(); L.forEach(([x, y], i) => i ? s.lineTo(x * K, y * K) : s.moveTo(x * K, y * K)); s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, h, 0); };
function parcaYap(p) {
  const g = grup();
  if (p.t === 'ayna') { const y = mesh(YUZ, [anod, anod, anod, anod, ayna, ayna], g, 0, BH, 0); y.castShadow = true; mesh(CUB, anod, g, 0, BH - .034, 0); mesh(CUB, ust, g, 0, BH + .034, 0); mesh(kutu(.02, .012, .012), anod, g, 0, BH - .04, 0); direk(g, BH - .045); }
  else if (p.t === 'mercek') { const i = grup(g), o = p.f > 0, k = p.r / 52.5; i.position.y = BH; i.scale.set(k, k, 1); mesh(o ? incG : kalG, o ? incM : kalM, i); mesh(halkaG, o ? mavi : mor, i); mesh(kutu(.014, .012, .01), anod, g, 0, BH - p.r * K - .004, 0); direk(g, BH - p.r * K); }
  else { const y0 = Object.assign({}, p, { x: 0, y: 0, a: 0 }), L = p.t === 'yarim' ? Array.from({ length: 49 }, (_, i) => N.git(0, 0, 90 + i * 180 / 48, p.r)) : N.sekil(y0), h = .118;
    if (p.sivi) { const s = mesh(kati(L.map(q => [q[0] * .975 - 1, q[1] * .975]), .1), siviM, g, 0, .006, 0); s.renderOrder = 1; mesh(kati(L, .006), camM, g); }
    const geo = kati(L, h), c = mesh(geo, camM, g, 0, p.t === 'yarim' ? 0 : .004, 0); c.renderOrder = 2; if (p.sivi) c.material = cam('#e6f7ff', .12); const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 25), kenM); e.position.copy(c.position); g.add(e); }
  return g;
}
const F0 = canvasTex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 31); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.5)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const camUc = parlak(6, .4, .4), lazerler = [0, 1, 2].map(() => { const g = grup(); mesh(sil(.012, .062, 32).rotateZ(Math.PI / 2), anod, g, -.03, BH, 0); mesh(sil(.009, .01, 32, .012).rotateZ(-Math.PI / 2), alu, g, .004, BH, 0); mesh(sil(.0124, .009, 32).rotateZ(Math.PI / 2), std('#d0202e', .35, .5), g, -.012, BH, 0); mesh(new THREE.CircleGeometry(.003, 16).rotateY(Math.PI / 2), camUc, g, .0095, BH, 0); mesh(kutu(.024, .01, .026), anod, g, -.03, BH - .015, 0); const d = grup(g); d.position.x = -.03; direk(d, BH - .013); return g; });
const lamba = grup(); { mesh(kutu(.075, .05, .046), std('#e4e8ea', .4, .3), lamba, -.036, BH, 0); mesh(kutu(.005, .056, .052), anod, lamba, .002, BH, 0); mesh(new THREE.PlaneGeometry(.026, .005).rotateY(Math.PI / 2), parlak(5, 5, 5), lamba, .0052, BH, 0); const d = grup(lamba); d.position.x = -.036; direk(d, BH - .025); }
const cisim = grup(), okM = parlak(4.2, 2.3, .55); { const L = mesh(kutu(.052, .076, .06), std('#e4e8ea', .4, .3), cisim, -.032, BH, -.012); L.castShadow = true; mesh(kutu(.005, .084, .07), anod, cisim, -.004, BH, -.012); const d = grup(cisim); d.position.set(-.032, 0, -.012); direk(d, BH - .038); }
const okG = grup(cisim), okS = mesh(sil(.0028, 1, 12).rotateX(Math.PI / 2).translate(0, 0, -.5), okM, okG, 0, BH, 0), okU = mesh(new THREE.ConeGeometry(.007, .011, 18).rotateX(-Math.PI / 2), okM, okG, 0, BH, 0);
const perde = grup(); { mesh(kutu(.004, .13, 1), beyaz, perde, .002, BH + .002, 0).userData.uz = 1; mesh(kutu(.012, .008, .11), anod, perde, .003, .004, 0); }
const benek = [0, 1, 2].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: F0, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); s.visible = false; scene.add(s); return s; });
const halkaT = canvasTex(256, 64, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#f4f4f4' : '#d61f36'; g.fillRect(i * w / 8, 0, w / 8, h); } });
const hedefler = [0].map(() => { const g = grup(), s = grup(g), m = std('#ffffff', .5, 0, { map: halkaT, emissive: '#000', emissiveMap: halkaT }), c = parlak(2.5, .3, .35), h = grup(s); h.position.y = BH; mesh(sil(1, .04, 44), m, h); mesh(new THREE.SphereGeometry(.62, 24, 14, 0, 7, 0, Math.PI / 2).scale(1, .02, 1), c, h, 0, .02, 0); for (const y of [-.02, .02]) mesh(new THREE.TorusGeometry(1.03, .09, 8, 40).rotateX(Math.PI / 2).scale(1, .02, 1), alu, h, 0, y, 0); direk(g, BH - .02); return { g, h, m, c }; });
const isikH = new THREE.PointLight('#46ff9a', 0, .6, 2); scene.add(isikH);

/* ---------- ışınlar ---------- */
const renk = (r, g, b) => ({ c: parlak(r, g, b), g: new THREE.MeshBasicMaterial({ color: new THREE.Color(r * .3, g * .3, b * .3), transparent: true, opacity: .22, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }) });
const RM = { '': renk(9, .55, .5), isik: renk(4.6, 2.4, .5), beyaz: renk(4, 4, 4), ir: renk(.9, .22, .2), kirmizi: renk(7, .4, .3), sari: renk(4.4, 3.2, .3), yesil: renk(.5, 5, 1), mavi: renk(.5, 1.7, 7), mor: renk(3, .7, 7) };
const ucM = new THREE.SpriteMaterial({ map: F0, color: new THREE.Color(4, 1.6, 1.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), isG = sil(1, 1, 10), oz = [], hal = [], par = []; for (let i = 0; i < 48; i++) { const a = new THREE.Mesh(isG, RM[''].c), b = new THREE.Mesh(isG, RM[''].g); for (const m of [a, b]) { m.visible = false; m.frustumCulled = false; scene.add(m); } a.renderOrder = 3; b.renderOrder = 4; oz.push(a); hal.push(b); } for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(ucM); s.visible = false; s.renderOrder = 5; scene.add(s); par.push(s); }
const TN = isMobile ? 160 : 340, tG = new THREE.BufferGeometry(), tP = new Float32Array(TN * 3), tC = new Float32Array(TN * 3), toz = Array.from({ length: TN }, () => ({ s: Math.random(), j: [(Math.random() - .5) * .006, (Math.random() - .5) * .006], f: Math.random() * 6.28 }));
tG.setAttribute('position', new THREE.BufferAttribute(tP, 3)); tG.setAttribute('color', new THREE.BufferAttribute(tC, 3)); { const p = new THREE.Points(tG, new THREE.PointsMaterial({ map: F0, size: .0045, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); p.frustumCulled = false; scene.add(p); }
const va = new V3(), vb = new V3(), vt = new V3(); let zaman = 0;
function isinCiz(I) {
  let n = 0, e = 0; const S = []; if (I) I.L.forEach((r, ri) => { r.seg.forEach((z, i) => { const bz = r.beyaz && !i; if (bz && ri || n >= oz.length) return; setV(va, z[0], z[1]); setV(vb, z[2], z[3]); const L = va.distanceTo(vb); if (L < 1e-4) return; const m = RM[bz ? 'beyaz' : r.renk || ''], a = oz[n], b = hal[n]; a.material = m.c; b.material = m.g; W.orient(a, va, vb); W.orient(b, va, vb); a.scale.x = a.scale.z = r.beyaz ? .0009 : .0012; b.scale.x = b.scale.z = z[4] ? .0036 : .0048; a.visible = b.visible = true; n++; S.push([z, L, m]); }); if (!r.beyaz && r.renk !== 'isik') for (const q of r.ev) if (e < par.length) { const s = par[e++]; setV(s.position, q.x, q.y); s.scale.setScalar(.013); s.visible = true; } });
  for (let i = n; i < oz.length; i++) oz[i].visible = hal[i].visible = false; for (let i = e; i < par.length; i++) par[i].visible = false;
  const top = S.reduce((a, x) => a + x[1], 0); for (let i = 0; i < TN; i++) { const d = toz[i]; let u = d.s * top, k = 0; if (!top) { tC[i * 3] = tC[i * 3 + 1] = tC[i * 3 + 2] = 0; continue; } while (k < S.length - 1 && u > S[k][1]) u -= S[k++][1]; const [z, L, m] = S[k], t = u / L; setV(vt, z[0] + (z[2] - z[0]) * t, z[1] + (z[3] - z[1]) * t); tP[i * 3] = vt.x + d.j[0] * Math.sin(zaman + d.f); tP[i * 3 + 1] = vt.y + d.j[1] * Math.cos(zaman * .7 + d.f); tP[i * 3 + 2] = vt.z + d.j[0] * Math.cos(zaman * 1.3 + d.f); const p = Math.max(0, Math.sin(zaman * 2.3 + d.f * 3)) ** 3 * .3, c = m.c.color; tC[i * 3] = p * c.r; tC[i * 3 + 1] = p * c.g; tC[i * 3 + 2] = p * c.b; } tG.attributes.position.needsUpdate = tG.attributes.color.needsUpdate = true;
}

/* ---------- sahneyi oyundaki dizilişe eşle ---------- */
let sonS = null, parca = [], engel = [];
const temizle = L => { for (const g of L) { scene.remove(g); g.traverse(m => { if (m.isMesh && m.geometry.type === 'ExtrudeGeometry' || m.isLineSegments) m.geometry.dispose(); }); } L.length = 0; };
function kur(S) { sonS = S; temizle(parca); temizle(engel); parca = S.parca.map(parcaYap); for (const w of S.duvar || []) { const g = grup(), m = mesh(kutu((w[2] - w[0]) * K, .12, (w[3] - w[1]) * K), std('#3a4046', .6, .3), g); m.position.copy(toV((w[0] + w[2]) / 2, (w[1] + w[3]) / 2, .06)); engel.push(g); } }
function esle(s) {
  if (s.S !== sonS) kur(s.S); const k = s.K, I = G.isinlar();
  parca.forEach((o, i) => { const p = k.parca[i]; setV(o.position, p.x, p.y, 0); o.rotation.y = p.a * D; });
  const rk = s.S.tur === 'renk', ci = !!k.cisim; lazerler.forEach((o, i) => { const q = k.lazer[i]; o.visible = !!q && !rk && !ci; if (o.visible) { setV(o.position, q.x, q.y, 0); o.rotation.y = q.a * D; } }); lamba.visible = rk; if (rk) { const q = k.lazer[0]; setV(lamba.position, q.x, q.y, 0); lamba.rotation.y = q.a * D; }
  camUc.color.setRGB(...(I ? [9, .6, .5] : [.5, .05, .05])); cisim.visible = ci; if (ci) { setV(cisim.position, k.cisim.x, 220, 0); okS.scale.z = k.cisim.h * K - .008; okU.position.z = -k.cisim.h * K + .0055; const a = I ? 1 : .32; okM.color.setRGB(4.2 * a, 2.3 * a, .55 * a); }
  perde.visible = !!k.perde; if (k.perde) { setV(perde.position, k.perde.x, k.perde.y, 0); perde.children[0].scale.z = k.perde.r * 2 * K; } benek.forEach((b, i) => { const r = I && k.perde && I.bitti && s.son.L[i]; b.visible = !!r && r.son === 'perde'; if (b.visible) { setV(b.position, r.x - 3, r.y); b.scale.setScalar(.022); const m = RM[r.renk || ''].c.color; b.material.color.setRGB(m.r * .5, m.g * .5, m.b * .5); } });
  const vur = I && I.bitti && I.ok; hedefler.forEach((o, i) => { const h = k.hedef[i]; o.g.visible = !!h; if (!h) return; setV(o.g.position, h.x, h.y, 0); o.h.scale.set(h.r * K, 1, h.r * K); o.c.color.setRGB(...(vur ? [.4, 3, 1.2] : [1.8, .3, .3])); o.m.emissive.setRGB(...(vur ? [.25, .9, .45] : [0, 0, 0])); setV(isikH.position, h.x, h.y, BH + .05); }); isikH.intensity = vur && k.hedef.length ? .07 : 0;
  isinCiz(I);
}
G.on = (t, r) => { if (t !== 'vur' || reduceMotion || !r) return; const h = r.K.hedef[0] || (r.K.perde && { x: r.K.perde.x, y: 220 }); if (!h) return; const p = toV(h.x, h.y); for (let i = 0; i < 22; i++) { const a = Math.random() * 6.28, v = .08 + Math.random() * .2; W.puff(p, new V3(Math.cos(a) * v, .12 + Math.random() * .25, Math.sin(a) * v), { tex: F0, add: true, color: ['#46ffa0', '#ffd34d', '#7ff0ff'][i % 3], hdr: 3, size: .01, grow: .2, life: 1, grav: .35, drag: 1.2, op: 1 }); } };

/* ---------- kamera: tablayı yazılarla çakışmayan boş alana sığdır ---------- */
const yon = new V3(0, 1, .42).normalize(), bak = new V3(0, PY, 0), kose = [[0, 0, 0], [720, 0, 0], [0, 440, 0], [720, 440, 0], [40, 10, BH], [680, 10, BH]].map(q => toV(...q)); let kam = '';
const izle = d => { camera.position.copy(bak).addScaledVector(yon, d); camera.lookAt(bak); camera.updateMatrixWorld(); };
function kamera() {
  const a = G.alan(), y = [a.w, a.h, a.ust, Math.round(a.alt), a.sol].join(); if (y === kam) return; kam = y; camera.aspect = a.w / a.h; camera.clearViewOffset(); camera.updateProjectionMatrix();
  const kutu = () => { let x = 0, u = 1e9, b = -1e9; for (const q of kose) { vt.copy(q).project(camera); x = Math.max(x, Math.abs(vt.x) * a.w / 2); const s = (.5 - vt.y / 2) * a.h; u = Math.min(u, s); b = Math.max(b, s); } return { x, u, b }; };
  let lo = .3, hi = 9; const cet = a.alt - 18; for (let i = 0; i < 30; i++) { const d = (lo + hi) / 2; izle(d); const q = kutu(); if (q.x <= (a.sag - a.sol) / 2 && q.b - q.u <= cet - a.ust) hi = d; else lo = d; } izle(hi); const q = kutu(); camera.setViewOffset(a.w, a.h, 0, (q.u + q.b) / 2 - (a.ust + cet) / 2, a.w, a.h); camera.updateProjectionMatrix();
}
/* ---------- film katmanı: masa lambası, derinlik ---------- */
const FL = createSinema(W), masaL = new THREE.SpotLight('#ffc98c', 17, 6, .42, .9, 1.6); masaL.position.set(-1.0, TY + 1.3, 1.5); masaL.target.position.set(0, TY, 0); scene.add(masaL, masaL.target);
FL.bagla(() => { const d = camera.position.distanceTo(bak); return { hava: 'atolye', hiz: 0, odak: [d * .5, d + .36, .008] }; });
function frame(dt) { zaman += dt; kamera(); esle(G.s); sun.target.position.set(0, PY, 0); sun.position.copy(W.sunDir).multiplyScalar(4).add(sun.target.position); W.frame(dt); }
const rc = new THREE.Raycaster(), pl = new THREE.Plane(new V3(0, 1, 0), -(PY + BH)), vur = new V3(), v2 = new THREE.Vector2();
const proj = (x, y, h) => { setV(vt, x, y, h === 0 ? 0 : BH).project(camera); return { x: (vt.x * .5 + .5) * stage.clientWidth, y: (.5 - vt.y * .5) * stage.clientHeight }; };
const pick = (cx, cy) => { const r = canvas.getBoundingClientRect(); rc.setFromCamera(v2.set((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2), camera); return rc.ray.intersectPlane(pl, vur) ? { x: vur.x / K + CX, y: vur.z / K + CZ } : null; };

/* ---------- açılış: her parçayı önceden derle, ilk atışta takılmasın ---------- */
(async () => {
  await W.loadEnv('lab'); scene.environmentIntensity = .75; renderer.toneMappingExposure = .95; scene.backgroundBlurriness = .12; try { await masa; } catch (e) { console.warn(e); } kamera();
  const dn = [{ t: 'ayna', r: 40 }, { t: 'mercek', f: 100, r: 55 }, { t: 'mercek', f: -100, r: 55 }, { t: 'yarim', r: 80 }, { t: 'yarim', r: 80, sivi: 1 }, { t: 'prizma', b: 48 }].map(parcaYap); for (const o of [...lazerler, lamba, cisim, perde, ...benek, ...oz, ...hal, ...par]) o.visible = true; oz.forEach((m, i) => { const r = Object.values(RM)[i % 9]; m.material = r.c; hal[i].material = r.g; }); try { if (W.prewarm) { renderer.setRenderTarget(W.composer.renderTarget1); await W.prewarm([]); renderer.setRenderTarget(null); } } catch (e) { console.warn(e); } temizle(dn);
  esle(G.s); canvas.style.opacity = 1; stage.classList.add('r3d'); window.BFY_R3D = { ready: true, frame, proj, pick }; W.resize && W.resize();
})().catch(e => console.error('3B sahne açılamadı, 2B sürüyor', e));
