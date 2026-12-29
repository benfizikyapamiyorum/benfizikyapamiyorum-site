// BFY · Devre Ustası — 3B görüntü katmanı (laboratuvar masasında devre tahtası). Fizik devre-fizik.js, akış devre-oyun.js.
import { createSinema } from '../sim3d/sinema.js?v=1';
import { THREE, createWorld, worldUVMaterial, canvasTex, clamp, lerp, rng, isMobile } from '../sim3d/bfy3d-core.js?v=7';
const G = window.BFY_GAME, N = window.BFY_DEVRE; if (!G) throw new Error('oyun yok');
const stage = document.getElementById('stage'), canvas = document.createElement('canvas'); canvas.id = 'g3d'; stage.insertBefore(canvas, stage.firstChild);
canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s';
const W = createWorld({ stage, canvas, fov: 30, near: .05, far: 60, shadowBox: .85, shadowFar: 8, bloom: [.34, .5, 1.0] });
const { scene, camera, sun } = W; W.orbit.enabled = false; const V3 = THREE.Vector3;
const K = .11, TY = .76, BY = TY + .03, TEL = .03;   // 1 birim = 11 cm; tahta yüzeyi BY
const P3 = (x, y, h = 0) => new V3((x - 4) * K, BY + h, (y - 2.2) * K);
const mat = (color, roughness = .6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const mesh = (geo, m, x = 0, y = 0, z = 0, golge = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = golge; o.receiveShadow = true; return o; };
const siyah = mat('#1c1e21', .5, .3), koyu = mat('#2b2f33', .55, .2), krom = mat('#dfe3e8', .18, 1), pirinc = mat('#d0a24c', .28, 1), bakir = mat('#d07b3f', .28, 1), kilif = mat('#d9632f', .45), kilifK = mat('#23272b', .45);
const silX = (r, L, s = 20) => new THREE.CylinderGeometry(r, r, L, s).rotateZ(Math.PI / 2);

/* ---------- masa, zemin, tahta ---------- */
scene.add(mesh(new THREE.CircleGeometry(6, 64).rotateX(-Math.PI / 2), worldUVMaterial({ map: W.tex('tex/concrete_col.jpg'), normalMap: W.tex('tex/concrete_nor.jpg', false), roughnessMap: W.tex('tex/concrete_arm.jpg', false), tile: 1.6, tint: '#55706a', normalScale: .6, envMapIntensity: .4 }), 0, 0, 0, false));
W.gltf('models/WoodenTable_01/WoodenTable_01.gltf').then(o => { o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; m.material.envMapIntensity = .3; m.material.roughnessMap = null; m.material.roughness = .72; m.material.needsUpdate = true; } }); o.scale.set(1.05, TY / .549, 1.42); scene.add(o); }).catch(() => { });
const yuzT = canvasTex(2048, 1328, (g, w, h) => {   // koyu yeşil lamine yüzey: ince ızgara, hafif doku
  g.fillStyle = '#1f4a3f'; g.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() < .5 ? '10,30,24' : '150,200,180'},${r() * .05})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
  const u = w / 9.1; g.strokeStyle = 'rgba(190,225,208,.10)'; g.lineWidth = 2; for (let x = .55 % .5; x < 9.1; x += .5) { g.beginPath(); g.moveTo(x * u, 0); g.lineTo(x * u, h); g.stroke(); } for (let y = .25; y < 5.9; y += .5) { g.beginPath(); g.moveTo(0, y * u); g.lineTo(w, y * u); g.stroke(); }
  g.strokeStyle = 'rgba(241,202,117,.5)'; g.lineWidth = 5; g.beginPath(); g.roundRect(26, 26, w - 52, h - 52, 34); g.stroke();
});
const yan = mat('#c39a66', .7), tahta = mesh(new THREE.BoxGeometry(9.1 * K, .03, 5.9 * K), [yan, yan, new THREE.MeshStandardMaterial({ map: yuzT, roughness: .62 }), yan, yan, yan]); tahta.position.copy(P3(4, 2.2, -.015)); scene.add(tahta);

/* ---------- teller, uçlar, akım noktaları ---------- */
const telG = new THREE.Group(); scene.add(telG); const silG = new THREE.CylinderGeometry(.0048, .0048, 1, 12), topG = new THREE.SphereGeometry(.0085, 16, 12), ucG = new THREE.CylinderGeometry(.0125, .0145, TEL, 18), vidaG = new THREE.CylinderGeometry(.0075, .0075, .006, 14); [silG, topG, ucG, vidaG].forEach(g => g.userData.shared = true);
const NN = 160, noktaM = new THREE.MeshBasicMaterial({ color: new THREE.Color(.45, 1.7, 2.3), toneMapped: false }), noktalar = new THREE.InstancedMesh(new THREE.SphereGeometry(.0062, 10, 8), noktaM, NN); noktalar.frustumCulled = false; scene.add(noktalar);
const O3 = new THREE.Object3D(); let akis = new Map();

/* ---------- güç kaynağı ---------- */
const lcdC = document.createElement('canvas'); lcdC.width = 512; lcdC.height = 200; const lcdT = new THREE.CanvasTexture(lcdC); lcdT.colorSpace = THREE.SRGBColorSpace; lcdT.anisotropy = 8; let lcdA = '';
function lcd(V, I) { const a = V + '|' + I; if (a === lcdA) return; lcdA = a; const g = lcdC.getContext('2d'); g.fillStyle = '#06130d'; g.fillRect(0, 0, 512, 200); g.textAlign = 'right'; g.font = '800 82px "Plus Jakarta Sans",Arial'; g.fillStyle = '#6dffa0'; g.fillText(V, 186, 128, 170); g.fillStyle = '#ffd36b'; g.fillText(I, 444, 128, 186); g.font = '800 42px "Plus Jakarta Sans",Arial'; g.fillStyle = '#6dffa0'; g.fillText('V', 226, 128); g.fillStyle = '#ffd36b'; g.fillText('A', 490, 128); lcdT.needsUpdate = true; }
const kaynak = new THREE.Group(); kaynak.position.copy(P3(4, 4.3)); scene.add(kaynak); let dugme;
{ const g = 1.62 * K, d = 1.05 * K, h = .085; kaynak.add(mesh(new THREE.BoxGeometry(g, h, d), siyah, 0, h / 2 + .004, 0)); for (const x of [-1, 1]) kaynak.add(mesh(new THREE.BoxGeometry(.006, h + .004, d + .004), koyu, x * g / 2, h / 2 + .004, 0));
  const yz = new THREE.Group(); yz.position.set(0, h + .0048, -.004); yz.rotation.x = -Math.PI / 2; const e = new THREE.Mesh(new THREE.PlaneGeometry(.142, .0555), new THREE.MeshBasicMaterial({ map: lcdT, toneMapped: false })); e.position.y = .016; yz.add(e); kaynak.add(yz);
  dugme = mesh(new THREE.CylinderGeometry(.011, .0125, .014, 28), krom, 0, h + .01, .037); dugme.add(mesh(new THREE.BoxGeometry(.002, .001, .009), siyah, 0, .0075, -.005, false)); kaynak.add(dugme);
  for (const [x, c, t] of [[-1, '#cf2a1e', '+'], [1, '#15171a', '−']]) { const u = mesh(silX(.0105, .022), mat(c, .4), x * (g / 2 + .012), TEL, -.0105 + .0005); kaynak.add(u); const y = new THREE.Mesh(new THREE.PlaneGeometry(.022, .022), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(64, 64, q => { q.clearRect(0, 0, 64, 64); q.fillStyle = '#fff'; q.font = '800 58px Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(t, 32, 34); }) })); y.rotation.x = -Math.PI / 2; y.position.set(x * (g / 2 - .013), h + .005, .037); kaynak.add(y); } }

/* ---------- anahtar ve sigorta ---------- */
const kol = new THREE.Group(), tabanM = mat('#e9e4d6', .5);
{ const [x, y] = N.HAT.anahtar, a = P3(x + .9, y), t = new THREE.Group(); t.position.copy(a); t.add(mesh(new THREE.BoxGeometry(1.5 * K, .014, .5 * K), tabanM, 0, .007, 0)); for (const s of [-1, 1]) t.add(mesh(new THREE.BoxGeometry(.012, .026, .022), pirinc, s * .5 * K, .025, 0), mesh(silX(.004, .42 * K), bakir, s * .7 * K, TEL, 0)); kol.position.set(-.5 * K, TEL + .006, 0); kol.add(mesh(new THREE.BoxGeometry(1.06 * K, .005, .012), bakir, .53 * K, 0, 0), mesh(silX(.0085, .4 * K), mat('#b3261e', .4), 1.2 * K, 0, 0)); t.add(kol); scene.add(t); }
const sigCam = new THREE.MeshPhysicalMaterial({ color: '#dfeef0', roughness: .06, transparent: true, opacity: .32, envMapIntensity: 1.3, depthWrite: false }), sigTel = new THREE.MeshStandardMaterial({ color: '#c9ced3', metalness: 1, roughness: .3, emissive: '#ff7a30', emissiveIntensity: 0 }), sig = new THREE.Group();
let sigT; { const [x, y] = N.HAT.sigorta; sig.position.copy(P3(x + .9, y)); sig.add(mesh(new THREE.BoxGeometry(1.5 * K, .014, .5 * K), tabanM, 0, .007, 0)); for (const s of [-1, 1]) sig.add(mesh(silX(.0115, .26 * K, 24), krom, s * .45 * K, TEL + .002, 0), mesh(new THREE.BoxGeometry(.01, .016, .024), pirinc, s * .45 * K, .019, 0), mesh(silX(.004, .36 * K), bakir, s * .73 * K, TEL, 0)); const c = mesh(silX(.0105, .72 * K, 24), sigCam, 0, TEL + .002, 0, false); sigT = mesh(silX(.0014, .7 * K, 6), sigTel, 0, TEL + .002, 0, false); sig.add(c, sigT); scene.add(sig); }

/* ---------- parçalar ---------- */
const bacak = (g, i) => { for (const s of [-1, 1]) g.add(mesh(silX(.0032, .9 * K - i, 10), krom, s * (i + (.9 * K - i) / 2), TEL, 0)); };
const camPts = Array.from({ length: 33 }, (_, i) => { const t = i / 32, y = t * .078; const r = t < .22 ? .0135 + t / .22 * .008 : .0215 + Math.sin((t - .22) / .78 * Math.PI) * .0125; return new THREE.Vector2(t > .9 ? Math.max(.0004, r * Math.sqrt(Math.max(0, 1 - ((t - .9) / .1) ** 2))) : r, y); }), camG = new THREE.LatheGeometry(camPts, 40);
const flPts = Array.from({ length: 41 }, (_, i) => { const t = i / 40; return new V3(-.01 + t * .02, .044 + Math.sin(t * Math.PI * 7) * .002, Math.cos(t * Math.PI * 7) * .002); }), flG = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(flPts), 80, .0009, 5);
const isilT = canvasTex(128, 128, g => { const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,238,196,1)'); q.addColorStop(.22, 'rgba(255,200,120,.5)'); q.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
function kadran(harf, renk) { const c = document.createElement('canvas'); c.width = c.height = 256; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { t, max: 0, ciz(max) { if (max === this.max) return; this.max = max; const g = c.getContext('2d'); g.fillStyle = '#f7f3e8'; g.beginPath(); g.arc(128, 128, 128, 0, 7); g.fill(); g.strokeStyle = g.fillStyle = '#22262a'; g.textAlign = 'center'; g.font = '700 24px Arial'; for (let i = 0; i <= 20; i++) { const a = Math.PI * (1.2 - i / 20 * 1.4), L = i % 5 ? 10 : 20; g.lineWidth = i % 5 ? 2.5 : 4; g.beginPath(); g.moveTo(128 + Math.cos(a) * 112, 138 - Math.sin(a) * 112); g.lineTo(128 + Math.cos(a) * (112 - L), 138 - Math.sin(a) * (112 - L)); g.stroke(); if (i % 10 === 0) g.fillText(String(max * i / 20).replace('.', ','), 128 + Math.cos(a) * 72, 146 - Math.sin(a) * 72); } g.fillStyle = renk; g.font = '900 54px Arial'; g.fillText(harf, 128, 226); t.needsUpdate = true; } }; }
const isiklar = [0, 1, 2].map(() => { const l = new THREE.PointLight('#ffcb86', 0, 1.4, 1.8); scene.add(l); return l; });   // sayı sabit: gölgelendirici yeniden derlenmez
function yap(k) {
  const p = N.parca(k), g = new THREE.Group(), u = g.userData; u.k = k; u.tip = p.tip;
  if (p.tip === 'tel') { const c = new THREE.CatmullRomCurve3([[-.9, 0], [-.45, .004], [0, .012], [.45, .004], [.9, 0]].map(q => new V3(q[0] * K, TEL + q[1], 0))); g.add(mesh(new THREE.TubeGeometry(c, 40, .0058, 12), mat('#f0b43c', .42))); for (const s of [-1, 1]) g.add(mesh(silX(.0075, .02), siyah, s * .76 * K, TEL + .001, 0)); }
  else if (p.tip === 'plastik') { g.add(mesh(new THREE.CapsuleGeometry(.0095, 1.45 * K, 8, 20).rotateZ(Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#8fc4ee', roughness: .15, transparent: true, opacity: .78, clearcoat: 1 }), 0, TEL + .002, 0)); }
  else if (p.tip === 'direnc') { bacak(g, .044); const b = mesh(new THREE.CapsuleGeometry(.0165, .062, 10, 28).rotateZ(Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#dcc79c', roughness: .45, clearcoat: .5 }), 0, TEL + .004, 0); g.add(b); G.halka(p.R).forEach((c, i) => g.add(mesh(silX(.01715, .0068, 28), mat(c, .45, i > 1 && c === '#c9a04e' ? .8 : 0), [-.03, -.0155, -.001, .027][i], TEL + .004, 0, false))); }
  else if (p.tip === 'kutu') { bacak(g, .055); g.add(mesh(new THREE.BoxGeometry(.112, .062, .078), mat('#3a3f45', .5, .3), 0, .033, 0)); const y = new THREE.Mesh(new THREE.PlaneGeometry(.07, .07), new THREE.MeshBasicMaterial({ transparent: true, map: canvasTex(128, 128, q => { q.fillStyle = '#f1ca75'; q.font = '900 118px Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText('?', 64, 70); }) })); y.rotation.x = -Math.PI / 2; y.position.y = .0645; g.add(y); }
  else if (p.tip === 'ampul') {
    bacak(g, .03); g.add(mesh(new THREE.CylinderGeometry(.027, .031, .026, 32), koyu, 0, .013, 0), mesh(new THREE.CylinderGeometry(.0155, .0145, .022, 26), mat('#b8bcc2', .3, 1), 0, .037, 0)); for (let i = 0; i < 3; i++) g.add(mesh(new THREE.TorusGeometry(.0156, .0014, 6, 26).rotateX(Math.PI / 2), krom, 0, .031 + i * .006, 0, false));
    const a = new THREE.Group(); a.position.y = .047; u.camM = new THREE.MeshPhysicalMaterial({ color: '#fff8ea', roughness: .03, transparent: true, opacity: .24, envMapIntensity: 1.6, clearcoat: 1, depthWrite: false, emissive: '#ffb65c', emissiveIntensity: 0 }); u.cam = mesh(camG, u.camM, 0, 0, 0, false); u.flM = new THREE.MeshBasicMaterial({ color: new THREE.Color(.08, .06, .05), toneMapped: false }); u.fl = new THREE.Mesh(flG, u.flM); a.add(u.cam, u.fl); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.0006, .0006, 1, 5), krom); W.orient(w, new V3(s * .004, 0, 0), new V3(s * .01, .044, 0)); a.add(w); } a.scale.setScalar(1.22);
    u.isil = new THREE.Sprite(new THREE.SpriteMaterial({ map: isilT, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 })); u.isil.position.y = .1; g.add(a, u.isil); u.par = 0; }
  else { bacak(g, .045); const v = p.tip === 'voltmetre'; g.add(mesh(new THREE.CylinderGeometry(.05, .053, .036, 44), koyu, 0, .018, 0), mesh(new THREE.TorusGeometry(.0475, .003, 10, 48).rotateX(Math.PI / 2), krom, 0, .037, 0)); u.kad = kadran(v ? 'V' : 'A', v ? '#1d5fa8' : '#b3261e'); u.kad.ciz(v ? 10 : 1); const y = new THREE.Mesh(new THREE.CircleGeometry(.0465, 48), new THREE.MeshStandardMaterial({ map: u.kad.t, roughness: .5 })); y.rotation.x = -Math.PI / 2; y.position.y = .0375; y.receiveShadow = true; u.ibre = mesh(new THREE.BoxGeometry(.036, .0012, .0016).translate(.018, 0, 0), mat('#c62b1f', .4), 0, .0395, .0036, false); u.aci = u.hiz = 0; g.add(y, u.ibre, mesh(new THREE.CylinderGeometry(.004, .004, .003, 16), siyah, 0, .04, .0036, false)); }
  g.traverse(o => { if (o.isMesh && o.material !== u.camM) o.receiveShadow = true; }); return g;
}
const havuz = {}, takili = []; const al = k => (havuz[k] || (havuz[k] = [])).pop() || yap(k);
function parcalar(hep) {
  const L = N.coz(G.g, G.yer(), 1).el; L.forEach((e, i) => { const k = e.p && e.p.k, o = takili[i]; if (o && !hep && o.userData.k === k) return; if (o) { scene.remove(o); havuz[o.userData.k].push(o); takili[i] = null; } if (!k) return; const n = al(k); havuz[k] = havuz[k] || []; n.position.copy(P3(e.x + .9, e.y)); n.userData.dus = hep ? 0 : .09; n.userData.kirik = false; if (n.userData.cam) n.userData.cam.visible = n.userData.fl.visible = true; scene.add(n); takili[i] = n; });
  while (takili.length > L.length) { const o = takili.pop(); if (o) { scene.remove(o); havuz[o.userData.k].push(o); } }
  cerceve.forEach((c, i) => { c.visible = i < L.length && !L[i].p; if (i < L.length) c.position.copy(P3(L[i].x + .9, L[i].y, .0015)); });
}
const cerceveM = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(512, 200, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#f1ca75'; g.lineWidth = 7; g.setLineDash([26, 17]); g.beginPath(); g.roundRect(8, 8, w - 16, h - 16, 34); g.stroke(); g.fillStyle = 'rgba(241,202,117,.12)'; g.fill(); }) }), cerceve = Array.from({ length: 5 }, () => { const o = new THREE.Mesh(new THREE.PlaneGeometry(1.42 * K, .56 * K), cerceveM); o.rotation.x = -Math.PI / 2; scene.add(o); return o; });
function tahtaKur() {
  W.disposeDeep(telG); telG.clear(); scene.add(telG); const T = N.teller(G.g.tahta), gor = new Set();
  for (const [a, b, c, d] of T) { const m = new THREE.Mesh(silG, a < 3.5 && !(b > 4) ? kilif : a >= 7.4 || c >= 7.4 ? kilifK : b > 4 ? (a < 4 ? kilif : kilifK) : kilif); W.orient(m, P3(a, b, TEL), P3(c, d, TEL)); m.castShadow = true; telG.add(m); for (const [x, y] of [[a, b], [c, d]]) { const k = x + ',' + y; if (gor.has(k)) continue; gor.add(k); const o = mesh(topG, bakir); o.position.copy(P3(x, y, TEL)); telG.add(o); } }
  for (const [x, y] of N.TAHTA[G.g.tahta].yer) for (const X of [x, x + N.BOY]) { const o = mesh(ucG, siyah); o.position.copy(P3(X, y, TEL / 2)); const v = mesh(vidaG, pirinc); v.position.copy(P3(X, y, TEL + .005)); telG.add(o, v); }
  [kilif, kilifK, bakir, siyah, pirinc].forEach(m => m.userData.shared = true); akis = new Map(); parcalar(true); sigT.visible = true; sigCam.color.set('#dfeef0'); sigCam.opacity = .32; sar = 0; kamA = '';
}

/* ---------- olaylar ---------- */
const kirikG = new THREE.PlaneGeometry(.009, .007), kirikM = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .05, transparent: true, opacity: .55, side: THREE.DoubleSide }), kirik = [], kHavuz = []; let sar = 0;
const R = (a = 1) => (Math.random() - .5) * a;
G.on = (t, a) => {
  if (t === 'gorev') tahtaKur(); if (t === 'degis') { parcalar(); sigT.visible = true; sigCam.color.set('#dfeef0'); sigCam.opacity = .32; takili.forEach(o => { if (o && o.userData.kirik) { o.userData.kirik = false; o.userData.cam.visible = o.userData.fl.visible = true; } }); while (kirik.length) { const s = kirik.pop(); s.m.visible = false; kHavuz.push(s); } }
  if (t === 'yan') { sar = .008; for (const i of a) { const o = takili[i]; if (!o) continue; o.userData.kirik = true; o.userData.cam.visible = o.userData.fl.visible = false; const p = o.position.clone(); p.y += .09; for (let j = 0; j < 22; j++) { let s = kHavuz.pop(); if (!s) { s = { m: new THREE.Mesh(kirikG, kirikM), v: new V3(), w: new V3() }; scene.add(s.m); } s.m.visible = true; s.m.position.copy(p); s.v.set(R(1), Math.random() * 1.1, R(1)); s.w.set(Math.random() * 20, Math.random() * 20, 0); kirik.push(s); } duman(p, 10); kivilcim(p, 18); } }
  if (t === 'sigorta') { sar = .01; sigT.visible = false; sigCam.color.set('#4a3f38'); sigCam.opacity = .75; const p = sig.position.clone(); p.y += .04; duman(p, 12); kivilcim(p, 26); }
  if (t === 'tamam') takili.forEach(o => { if (o && o.userData.tip === 'ampul' && o.userData.par > .5) for (let i = 0; i < 14; i++) W.puff(o.position.clone().add(new V3(0, .1, 0)), new V3(R(.7), .2 + Math.random() * .5, R(.7)), { tex: W.dropTex, color: i % 2 ? '#ffd98a' : '#ffffff', size: .008, grow: 0, life: 1, grav: 1.6, drag: .8, op: 1, add: true, hdr: 2 }); });
};
const duman = (p, n) => { for (let i = 0; i < n; i++) W.puff(p.clone(), new V3(R(.2), .08 + Math.random() * .22, R(.2)), { color: '#7b7b7b', size: .035, grow: 3, life: 1.9, drag: 1.5, op: .5 }); }, kivilcim = (p, n) => { for (let i = 0; i < n; i++) W.puff(p.clone(), new V3(R(1.6), Math.random() * 1.3, R(1.6)), { tex: W.dropTex, color: '#ffb44a', size: .007, grow: 0, life: .55, grav: 5, drag: .5, op: 1, add: true, hdr: 3 }); };

/* ---------- kamera: tahta, göstergelerle tepsi arasında kalan boşluğa sığdırılır ---------- */
let kamA = '', kB = null; const kP = new V3(), kL = new V3(), _q = new V3();
function kamera(dt) {
  const w = stage.clientWidth, h = stage.clientHeight; if (G.durum !== 'play' && kB && kamA.startsWith(w + 'x' + h)) { /* menüde ve bitişte son açı korunur */ } else { const a = G.alan(), y = w + 'x' + h + '|' + Math.round(a.ust / 8) + '|' + Math.round(a.alt / 8);
    if (y !== kamA) { kamA = y; const dik = camera.aspect < 1, yon = dik ? new V3(0, .95, .31) : new V3(0, .84, .54); yon.normalize(); const kos = []; for (const x of [-.55, 8.55]) for (const [z, H] of [[-.75, 0], [-.2, .1], [5.15, 0]]) kos.push(P3(x, z, H)); const ux = 2 * a.ust / h, ax = 2 * a.alt / h, orta = (ax - ux) / 2, yari = Math.max(.35, 1 - (ax + ux) / 2) * .99; let d = 2, c = P3(4, 2.2); const sv = camera.position.clone(), sq = camera.quaternion.clone();
      for (let i = 0; i < 24; i++) { camera.position.copy(c).addScaledVector(yon, d); camera.lookAt(c); camera.updateMatrixWorld(); let x1 = 0, y0 = 9, y1 = -9; for (const k of kos) { _q.copy(k).project(camera); x1 = Math.max(x1, Math.abs(_q.x)); y0 = Math.min(y0, _q.y); y1 = Math.max(y1, _q.y); } const o = Math.max(x1 / .985, (y1 - y0) / 2 / yari); d *= lerp(1, o, .8); const s = (y0 + y1) / 2 - orta; c.add(new V3(0, 0, -s * d * Math.tan(camera.fov * Math.PI / 360) / yon.y * .8)); }
      const ilk = !kB; kB = { p: c.clone().addScaledVector(yon, d), l: c.clone() }; camera.position.copy(sv); camera.quaternion.copy(sq); if (ilk) { kP.copy(kB.p); kL.copy(kB.l); } } }
  const k = 1 - Math.exp(-dt * 5); kP.lerp(kB.p, k); kL.lerp(kB.l, k); camera.position.copy(kP); if (sar > 0) { camera.position.x += R(sar); camera.position.y += R(sar); sar = Math.max(0, sar - dt * .025); } camera.lookAt(kL); camera.updateMatrixWorld();
}

/* ---------- film katmanı: masa lambası, derinlik ---------- */
const FL = createSinema(W), lamba = new THREE.SpotLight('#ffc98c', 6.5, 5, .52, .85, 1.6); lamba.position.set(-.75, TY + 1.35, -.55); lamba.target.position.set(.05, TY, .05); scene.add(lamba, lamba.target);
FL.bagla(() => { const d = kP.distanceTo(kL); return { hava: 'atolye', hiz: 0, odak: [d * .5, d + .42, .008] }; });

/* ---------- kare ---------- */
const _r = new THREE.Color();
function frame(dt) {
  const q = G.gorunen(), s = G.s, c = s.cal, tr = N.tr, I = q ? Math.abs(q.I) : 0; kamera(dt);
  lcd(s.V.toFixed(1).replace('.', ','), I > 99 ? 'OL' : I.toFixed(2).replace('.', ',')); dugme.rotation.y = -s.V * .22; const hedefK = c ? 0 : .62; kol.rotation.z = lerp(kol.rotation.z, hedefK, 1 - Math.exp(-dt * 22));
  sigTel.emissiveIntensity = clamp(I / (G.g.sigorta || N.SIGORTA), 0, 1) ** 2 * 1.2;
  // akım noktaları: hız akımla orantılı, yön artı uçtan eksi uca
  let n = 0; if (q && G.akimGor && I < 99) for (const e of q.tel.concat(q.el.filter(x => x.p && x.p.tip === 'tel').map(x => ({ w: [x.x, x.y, x.x + 1.8, x.y], I: x.I, ust: .013 })))) { if (Math.abs(e.I) < .004) continue; const [a, b, x, y] = e.w, L = Math.hypot(x - a, y - b), key = e.w.join(), f = (akis.get(key) || 0) + dt * clamp(Math.abs(e.I) * 1.5, .12, 3.4); akis.set(key, f); const AR = .36, m = Math.max(1, Math.round(L / AR)); for (let i = 0; i < m && n < NN; i++) { let t = ((i / m + f / L) % 1); if (e.I < 0) t = 1 - t; O3.position.copy(P3(a + (x - a) * t, b + (y - b) * t, TEL + .0045 + (e.ust ? Math.sin(t * Math.PI) * e.ust : 0))); O3.scale.setScalar(1); O3.updateMatrix(); noktalar.setMatrixAt(n++, O3.matrix); } }
  noktalar.count = n; noktalar.instanceMatrix.needsUpdate = true;
  let li = 0; takili.forEach((o, i) => { if (!o) return; const u = o.userData, e = q && q.el[i]; if (u.dus > 0) { u.dus = Math.max(0, u.dus - dt * .55); } o.position.y = BY + (u.dus || 0);
    if (u.tip === 'ampul') { const P = e ? e.U * e.U / 36 : 0; u.par = lerp(u.par, u.kirik ? 0 : clamp(P, 0, 2.2), 1 - Math.exp(-dt * (u.kirik ? 40 : 9))); const b = u.par, g = Math.sqrt(b); _r.setRGB(.08 + 3.6 * g, .06 + 2.5 * g * g, .05 + 1.5 * b); u.flM.color.copy(_r); u.isil.material.opacity = clamp(b * .8 + g * .12, 0, .95); u.isil.scale.setScalar(.05 + g * .15); u.camM.emissiveIntensity = b * 1.5; u.camM.opacity = .24 + Math.min(.34, b * .3); const l = isiklar[li++]; if (l) { l.position.copy(o.position); l.position.y += .12; l.intensity = b * .2; } }
    if (u.kad) { const v = u.tip === 'voltmetre', d = e ? Math.abs(v ? e.U : e.I) : 0; if (e) u.kad.ciz(v ? (d > 10 ? 20 : 10) : d > 1 ? (d > 5 ? 10 : 5) : 1); const h = clamp(d / u.kad.max, 0, 1.06); u.hiz += ((h - u.aci) * 170 - u.hiz * 17) * dt; u.aci = clamp(u.aci + u.hiz * dt, -.03, 1.08); u.ibre.rotation.y = Math.PI * (1.2 - u.aci * 1.4); } });
  for (; li < 3; li++) isiklar[li].intensity = 0;
  cerceveM.opacity = s.sec ? .75 + Math.sin(performance.now() / 180) * .25 : .62;
  for (const k of kirik) { k.v.y -= 9.8 * dt; k.m.position.addScaledVector(k.v, dt); k.m.rotation.x += k.w.x * dt; k.m.rotation.y += k.w.y * dt; if (k.m.position.y < BY + .002) { k.m.position.y = BY + .002; k.v.set(0, 0, 0); k.w.set(0, 0, 0); k.m.rotation.set(-Math.PI / 2, 0, k.m.rotation.z); } }
  sun.target.position.set(0, TY, 0); sun.position.copy(W.sunDir).multiplyScalar(3.4).add(sun.target.position); W.frame(dt);
}
const _p = new V3();
W.loadEnv('lab').then(async () => {
  sun.intensity = 1.15; scene.environmentIntensity = .62; scene.backgroundIntensity = .6; W.sunDir.set(-.45, .8, -.35).normalize(); lcd('0,0', '0,00'); tahtaKur(); kamera(.016);
  try { await W.prewarm(['tel', 'plastik', 'L', 'R12', 'A', 'V', 'X8'].map(yap).concat(new THREE.Mesh(kirikG, kirikM))); } catch (e) { console.warn(e); }
  canvas.style.opacity = 1; G.canvasHazir = true; window.BFY_R3D = { ready: true, frame, proj: (x, y) => W.toScreen(_p.copy(P3(x, y, .012))) };
}).catch(e => console.error(e));
window.__r3d = { W, scene, camera };
