// BFY · Eğik Atış Nişancı — 3B görüntü katmanı. Fizik nisan-fizik.js, akış nisan-oyun.js; burada yalnızca çizim.
import { createSinema } from '../sim3d/sinema.js?v=1';
import { createOt, createAgac } from './cevre.js?v=1';
import { THREE, createWorld, canvasTex, clamp, rng, Noise, isMobile } from '../sim3d/bfy3d-core.js?v=7';
import { createArazi } from './arazi.js?v=1';
const G = window.BFY_GAME, N = window.BFY_NISAN; if (!G) throw new Error('oyun yok');
const stage = document.getElementById('stage'), canvas = document.createElement('canvas'); canvas.id = 'g3d'; stage.insertBefore(canvas, stage.firstChild);
canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s';
const W = createWorld({ stage, canvas, fov: 32, near: .3, far: 9000, shadowBox: 62, shadowFar: 420, bloom: [.22, .45, 1.2], crispSky: false });
const { scene, camera, sun } = W; W.orbit.enabled = false;
const A = createArazi(W), V3 = THREE.Vector3;
const mat = (color, roughness = .6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };

/* ---------- malzemeler ---------- */
const demir = mat('#33373c', .42, .85), pirinc = mat('#c9a04e', .3, 1), koyu = mat('#22262a', .6, .5), metal = mat('#aeb4bb', .35, .9);
const ahsapTex = canvasTex(256, 256, (g, w, h) => { const r = rng(4); g.fillStyle = '#7d5835'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(${r() < .5 ? '46,28,12' : '176,130,84'},${.05 + r() * .16})`; g.lineWidth = .6 + r() * 2; const y = r() * h, a = r() * 6; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(w * .3, y + a, w * .6, y - a, w, y); g.stroke(); } for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(20,10,4,.6)'; g.fillRect(0, i * 64, w, 2); } });
const ahsap = new THREE.MeshStandardMaterial({ map: ahsapTex, roughness: .78 });
const tasTex = canvasTex(512, 512, (g, w, h) => { const r = rng(12); g.fillStyle = '#6d675c'; g.fillRect(0, 0, w, h);
  for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) { const bw = 128, bx = x * bw + (y % 2) * 64, by = y * 64, l = 50 + r() * 15; g.fillStyle = `hsl(${36 + r() * 10},${9 + r() * 9}%,${l}%)`; g.fillRect(bx + 3, by + 3, bw - 6, 58); for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(${r() < .5 ? '40,36,30' : '255,250,235'},${r() * .1})`; g.fillRect(bx + 4 + r() * 116, by + 4 + r() * 52, 2 + r() * 14, 1 + r() * 5); } g.fillStyle = 'rgba(255,255,255,.14)'; g.fillRect(bx + 3, by + 3, bw - 6, 3); g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(bx + 3, by + 57, bw - 6, 4); } });
tasTex.wrapS = tasTex.wrapT = THREE.RepeatWrapping; const tas = new THREE.MeshStandardMaterial({ map: tasTex, bumpMap: tasTex, bumpScale: 2.5, roughness: .92 });
const tasKutu = (w, h, d) => { const g = new THREE.BoxGeometry(w, h, d), u = g.attributes.uv, n = g.attributes.normal; for (let i = 0; i < u.count; i++) { const a = Math.abs(n.getX(i)) > .5 ? d : w, b = Math.abs(n.getY(i)) > .5 ? d : h; u.setXY(i, u.getX(i) * a / 4, u.getY(i) * b / 4); } return g; };
const halkaTex = canvasTex(512, 512, (g, w) => { const c = w / 2; [['#f4efe4', 1], ['#c43a2c', .84], ['#f4efe4', .66], ['#c43a2c', .48], ['#f1ca75', .4]].forEach(([k, r]) => { g.fillStyle = k; g.beginPath(); g.arc(c, c, c * r, 0, 7); g.fill(); }); g.fillStyle = '#8f2318'; g.beginPath(); g.arc(c, c, c * .07, 0, 7); g.fill(); const r = rng(2); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(40,25,10,${r() * .07})`; g.fillRect(r() * w, r() * w, 1 + r() * 22, 1 + r() * 2); } });
const halkaM = new THREE.MeshStandardMaterial({ map: halkaTex, color: '#cfcac2', roughness: .85 });
const topM = { gulle: demir, hafif: new THREE.MeshStandardMaterial({ roughness: .45, map: canvasTex(256, 128, (g, w, h) => { for (let i = 0; i < 6; i++) { g.fillStyle = i % 2 ? '#f6f3ec' : '#e8662c'; g.fillRect(i * w / 6, 0, w / 6 + 1, h); } }) }) };

/* ---------- top (mancınık değil, döküm namlulu top) ---------- */
const topG = new THREE.Group(); scene.add(topG);
{ const Y = -N.NAMLU; // grup başlangıcı = namlu dönme noktası
  for (const z of [-.42, .42]) { const yan = new THREE.Shape(); yan.moveTo(-1.9, 0); yan.lineTo(-1.6, .35); yan.lineTo(-.7, 1.1); yan.lineTo(.45, 1.35); yan.lineTo(.75, .8); yan.lineTo(.55, .3); yan.lineTo(-.4, .3); yan.lineTo(-1.5, 0); const o = mesh(new THREE.ExtrudeGeometry(yan, { depth: .14, bevelEnabled: false }), ahsap, 0, Y + .1, z - .07); topG.add(o); }
  topG.add(mesh(new THREE.CylinderGeometry(.09, .09, 1.7, 12).rotateX(Math.PI / 2), demir, 0, Y + .78, 0));
  for (const z of [-.78, .78]) { const t = new THREE.Group(); t.position.set(0, Y + .78, z); t.add(mesh(new THREE.TorusGeometry(.7, .085, 10, 40), ahsap), mesh(new THREE.TorusGeometry(.77, .035, 8, 40), demir), mesh(new THREE.CylinderGeometry(.16, .16, .24, 18).rotateX(Math.PI / 2), pirinc)); for (let i = 0; i < 10; i++) { const s = mesh(new THREE.BoxGeometry(.07, .66, .08), ahsap); s.position.set(-Math.sin(i * Math.PI / 5) * .36, Math.cos(i * Math.PI / 5) * .36, 0); s.rotation.z = i * Math.PI / 5; t.add(s); } topG.add(t); } }
const namlu = new THREE.Group(); topG.add(namlu);
{ const P = [[0, -.62], [.12, -.6], [.17, -.5], [.1, -.42], [.33, -.36], [.37, -.2], [.36, .1], [.4, .12], [.4, .2], [.34, .23], [.29, 1.2], [.32, 1.23], [.32, 1.31], [.27, 1.35], [.24, 1.85], [.31, 1.95], [.33, 2.05], [.3, 2.1], [.2, 2.1], [.19, 1.6], [0, 1.6]].map(p => new THREE.Vector2(p[0], p[1]));
  const b = mesh(new THREE.LatheGeometry(P, 40).rotateZ(-Math.PI / 2), demir); b.material = demir.clone(); b.material.side = THREE.DoubleSide; namlu.add(b); for (const x of [.16, 1.27]) namlu.add(mesh(new THREE.TorusGeometry(x < 1 ? .4 : .32, .025, 8, 36).rotateY(Math.PI / 2), pirinc, x)); namlu.position.x = -.05; }
const AGIZ = 2.1;

/* ---------- görev nesneleri ---------- */
const alan = new THREE.Group(); scene.add(alan); let hedefler = [];
const balonM = {}; const balonMat = c => balonM[c] || (balonM[c] = new THREE.MeshPhysicalMaterial({ color: c, roughness: .2, clearcoat: 1, clearcoatRoughness: .08 }));
const cizgiliM = new THREE.MeshStandardMaterial({ roughness: .5, map: canvasTex(256, 256, (g, w, h) => { for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#f4efe4' : '#c43a2c'; g.fillRect(0, i * h / 5, w, h / 5 + 1); } }) });
const kayaM = new THREE.MeshStandardMaterial({ roughness: 1, color: '#e0a57e', flatShading: true }); let kayaYuklu = false;
function kaya(w) {   // çarpışma kutusunun içinde kalan, tepesi düz kayalık
  if (!kayaYuklu) { kayaYuklu = true; kayaM.map = W.tex('tex/mars_col.jpg'); kayaM.normalMap = W.tex('tex/mars_nor.jpg', false); }
  const g = new THREE.CylinderGeometry(w.w / 2, w.w / 2 + 2.5, w.h, 48, 40), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i) * 2, u = (y / w.h + .5), k = 1 - .16 * u + Noise.fbm(x * .22 + y * .05, z * .2 - y * .05, 3) * .2 + Math.sin(Math.floor(y * .75 + Noise.fbm(x * .2, z * .2, 2)) * 2.4) * .045 - Math.max(0, u - .95) * 2; p.setXYZ(i, x * Math.min(1.05, k), y - (u > .9 ? Math.abs(Noise.fbm(x * .8, z * .8, 2)) * 1.1 : 0), z * k); }
  const v = g.attributes.uv; for (let i = 0; i < v.count; i++) v.setXY(i, v.getX(i) * 5, v.getY(i) * w.h / 6); g.computeVertexNormals(); return mesh(g, kayaM, w.x, w.h / 2, 0); }
const levha = canvasLevha(); function canvasLevha() { const c = {}; return m => c[m] || (c[m] = new THREE.MeshStandardMaterial({ roughness: .7, map: canvasTex(192, 96, (g, w, h) => { g.fillStyle = '#f6f3ea'; g.fillRect(0, 0, w, h); g.strokeStyle = '#173f36'; g.lineWidth = 7; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#173f36'; g.font = '800 54px "Plus Jakarta Sans",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(m + ' m', w / 2, h / 2 + 3); }) })); }
const cizgiM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: .42, depthWrite: false });
/* rüzgâr tulumu */
const tulum = new THREE.Group(); { const d = mesh(new THREE.CylinderGeometry(.06, .09, 6, 12), metal, 0, 3); tulum.add(d); }
const tulumB = []; { const t = canvasTex(64, 32, (g, w, h) => { g.fillStyle = '#e8662c'; g.fillRect(0, 0, w, h); }), t2 = mat('#f4efe4', .8), t1 = new THREE.MeshStandardMaterial({ map: t, roughness: .8, side: THREE.DoubleSide }); t2.side = THREE.DoubleSide; let ust = new THREE.Group(); ust.position.y = 5.8; tulum.add(ust); for (let i = 0; i < 5; i++) { const r = .46 - i * .06, m = mesh(new THREE.CylinderGeometry(r - .06, r, .56, 18, 1, true).rotateZ(-Math.PI / 2).translate(.28, 0, 0), i % 2 ? t2 : t1); const e = new THREE.Group(); e.add(m); if (i) e.position.x = .54; ust.add(e); tulumB.push(e); ust = e; } } scene.add(tulum);
function hedefYap(h, i) {
  const g = new THREE.Group(), RENK = ['#d23b52', '#e8902c', '#7a55d6']; g.userData = { h, vur: 0 };
  if (h.tur === 'yer') { const y = h.v ? .5 : .06, d = mesh(new THREE.CylinderGeometry(h.r, h.r, h.v ? .12 : .08, 56), [ahsap, halkaM, ahsap], 0, y); d.rotation.y = Math.PI / 2; g.add(d); d.castShadow = !!h.v; const by = h.v ? .5 : 0; g.add(mesh(new THREE.CylinderGeometry(.045, .045, 2.8, 8), metal, 0, by + 1.4, -h.r)); const bz = g.userData.bayrak = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .85, 10, 1).translate(.75, 0, 0), bayrakM); bz.position.set(0, by + 2.35, -h.r); g.add(bz);
    if (h.v) { g.add(mesh(new THREE.BoxGeometry(h.r * 1.5, .16, 1.5), koyu, 0, .38)); g.userData.teker = []; for (const x of [-h.r * .62, h.r * .62]) for (const z of [-.95, .95]) { const t = mesh(new THREE.CylinderGeometry(.3, .3, .16, 20).rotateX(Math.PI / 2), koyu, x, .3, z), j = mesh(new THREE.BoxGeometry(.34, .06, .18), metal); t.add(j); g.add(t); g.userData.teker.push(t); } } }
  else if (h.tur === 'pano') { const d = new THREE.Group(); d.rotation.y = .72; const t = mesh(new THREE.CylinderGeometry(h.r, h.r, .22, 56).rotateX(Math.PI / 2).rotateY(-Math.PI / 2), [ahsap, halkaM, ahsap]); d.add(t); g.add(d); g.userData.tahta = d;
    for (const z of [-h.r * .7, h.r * .7]) d.add(mesh(new THREE.CylinderGeometry(.08, .11, h.y + h.r * .5, 10), ahsap, .25, -(h.y - h.r * .5) / 2, z)); d.add(mesh(new THREE.BoxGeometry(.12, .14, h.r * 1.6), ahsap, .25, -h.y * .55, 0)); }
  else if (h.duser) { g.add(g.userData.top = mesh(new THREE.SphereGeometry(h.r, 40, 28), cizgiliM)); const dr = g.userData.drone = new THREE.Group(); dr.position.y = h.y + h.r + .7; dr.add(mesh(new THREE.BoxGeometry(.9, .28, .6), koyu)); g.userData.per = []; for (const x of [-.8, .8]) for (const z of [-.6, .6]) { const k = mesh(new THREE.CylinderGeometry(.05, .05, .2, 8), metal, x, .16, z), p = mesh(new THREE.CylinderGeometry(.5, .5, .015, 24), new THREE.MeshBasicMaterial({ color: '#aab3b8', transparent: true, opacity: .4 }), x, .27, z); p.castShadow = false; dr.add(k, p, mesh(new THREE.BoxGeometry(.8, .06, .06), koyu, x / 2, .05, z)); } dr.add(mesh(new THREE.CylinderGeometry(.03, .03, .6, 6), metal, 0, -.4)); alan.add(dr); dr.position.x = h.x; }
  else { const m = balonMat(RENK[i % 3]), b = mesh(new THREE.SphereGeometry(h.r, 40, 30), m); b.scale.y = 1.12; g.add(b, mesh(new THREE.ConeGeometry(h.r * .13, h.r * .2, 14), m, 0, -h.r * 1.18)); const ip = new THREE.Mesh(new THREE.CylinderGeometry(.018, .018, 1, 5).translate(0, -.5, 0), mat('#dfe4e0')); ip.scale.y = h.y - h.r * 1.2 - (h.x === 36 && G.g.yer === 'Mars' ? 24 : 0); ip.position.y = -h.r * 1.2; g.add(ip); g.userData.balon = b; }
  alan.add(g); return g;
}
const bayrakM = new THREE.MeshStandardMaterial({ color: '#d8452f', emissive: '#d8452f', emissiveIntensity: .3, side: THREE.DoubleSide, roughness: .8 });
const yerler = [];   // düşen topların bıraktığı izler
const cukurM = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, opacity: .6, map: canvasTex(128, 128, g => { const r = g.createRadialGradient(64, 64, 4, 64, 64, 62); r.addColorStop(0, 'rgba(24,16,8,.95)'); r.addColorStop(.4, 'rgba(40,28,16,.6)'); r.addColorStop(1, 'rgba(60,44,26,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }) }); cukurM.polygonOffset = true; cukurM.polygonOffsetFactor = -2;
const temizle = () => { for (const o of [...alan.children]) { alan.remove(o); o.traverse(q => q.geometry && q.geometry.dispose()); } yerler.length = 0; hedefler = []; };
let topY = N.NAMLU;
function gorevKur(g) {
  temizle(); const y = g.kule || 0; topY = y + N.NAMLU; topG.position.y = topY;
  if (y) { alan.add(mesh(tasKutu(5.6, y, 5.6), tas, -.6, y / 2)); for (const [x, z] of [[-3.05, 0], [-3.05, 1.9], [-3.05, -1.9], [-1.1, 2.45], [-1.1, -2.45], [.9, 2.45], [.9, -2.45]]) alan.add(mesh(tasKutu(.75, .8, .75), tas, x, y + .4, z)); alan.add(mesh(tasKutu(6.3, .5, 6.3), tas, -.6, y - .45)); alan.add(mesh(tasKutu(6.6, 1.2, 6.6), tas, -.6, .6)); }
  for (const w of g.duvar || []) alan.add(w.kaya ? kaya(w) : mesh(tasKutu(w.w, w.h, 11), tas, w.x, w.h / 2, 0));
  hedefler = g.hedef.map(hedefYap);
  const adim = g.yer === 'Dünya' ? 10 : 20, son = Math.max(...g.hedef.map(h => h.x)) + 14; for (let m = adim; m <= son; m += adim) { const c = new THREE.Mesh(new THREE.PlaneGeometry(.14, 7).rotateX(-Math.PI / 2), cizgiM); c.position.set(m, .03, 0); alan.add(c); const b = adim / 10, l = mesh(new THREE.BoxGeometry(2 * b, 1 * b, .08), [ahsap, ahsap, ahsap, ahsap, levha(m), ahsap], m, 1.25 * b, -6.4); alan.add(l, mesh(new THREE.CylinderGeometry(.05 * b, .05 * b, 1.3 * b, 8), ahsap, m, .4 * b, -6.45)); }
  tulum.visible = !!g.ruzgar; tulum.position.set(6, 0, -7.5);
}

/* ---------- mermi ve efektler ---------- */
const tops = { gulle: mesh(new THREE.SphereGeometry(.42, 32, 24), topM.gulle), hafif: mesh(new THREE.SphereGeometry(.46, 32, 24), topM.hafif) }; for (const k in tops) { tops[k].visible = false; scene.add(tops[k]); }
const parcaG = new THREE.BoxGeometry(.3, .1, .22), parcalar = [], havuz = [];
function kirik(p, m, n, hiz) { for (let i = 0; i < n; i++) { const o = havuz.pop() || { m: new THREE.Mesh(parcaG, m), v: new V3(), w: new V3() }; o.m.material = m; o.m.castShadow = true; o.m.visible = true; scene.add(o.m); o.m.position.copy(p); o.v.set((Math.random() - .5) * hiz, Math.random() * hiz * .8, (Math.random() - .5) * hiz); o.w.set(Math.random() * 10, Math.random() * 10, Math.random() * 6); o.t = 0; parcalar.push(o); } }
const TOZ = { 'Dünya': '#a2926c', Ay: '#8f8d88', Mars: '#c08a62' };
function toz(x, y, n, renk, guc = 1) { const havasiz = G.g.yer === 'Ay', gg = N.YER[G.g.yer].g; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, r = (1 + Math.random() * 4) * guc; W.puff(new V3(x, y + .5, 0), new V3(Math.cos(a) * r, 1.4 + Math.random() * 4 * guc, Math.sin(a) * r), { color: renk, size: .7 + Math.random() * .8, grow: havasiz ? .4 : 2.6, life: havasiz ? 2.4 : 1.6, drag: havasiz ? 0 : 1.7, grav: havasiz ? gg : 1.2, op: .5 }); } }
let tepme = 0, sars = 0, parlama = 0, vurgu = null; const isik = new THREE.PointLight('#ffb35a', 0, 30, 1.6); scene.add(isik);
G.on = (tur, a) => {
  if (tur === 'gorev') { hazirMi = false; yerlesim(G.g); return; }
  if (tur === 'bas') { for (const y of yerler) alan.remove(y); yerler.length = 0; hedefler.forEach(h => { h.visible = true; h.userData.vur = 0; }); vurgu = null; return; }
  if (tur === 'ates') { const e = G.aci * Math.PI / 180, d = new V3(Math.cos(e), Math.sin(e), 0), m = new V3(0, topY, 0).addScaledVector(d, AGIZ); isik.position.copy(m); parlama = 1; tepme = .55; sars = .3; const hv = G.g.yer !== 'Ay';
    for (let i = 0; i < 16; i++) W.puff(m.clone(), d.clone().multiplyScalar(3 + Math.random() * 11).add(new V3((Math.random() - .5) * 3, (Math.random() - .5) * 3, (Math.random() - .5) * 3)), { color: '#dedad2', size: .7, grow: 3, life: hv ? 2 : .9, drag: hv ? 2.4 : .1, op: .5 });
    for (let i = 0; i < 6; i++) W.puff(m.clone(), d.clone().multiplyScalar(8 + i * 5), { tex: W.dropTex, color: '#ffc06a', size: 1.7 - i * .2, grow: .6, life: .14, drag: 0, op: 1, add: true, hdr: 3 }); return; }
  if (tur === 'son') { const p = new V3(a.x, Math.max(a.y, .2), 0); sars = .25;
    if (a.tur === 'isabet') { const g = hedefler[a.i], qy = N.hedefYeri(G.g, a.h, G.s.t, a.t0); g.position.x = qy.x; if (a.h.tur !== 'yer') g.position.y = qy.y; const q = g.position.clone(); vurgu = { p: a.h.tur === 'yer' ? new V3(q.x, 2, 0) : q, t: 0 }; g.userData.vur = 1;
      if (a.h.tur === 'balon') { g.visible = false; kirik(p, a.h.duser ? cizgiliM : g.userData.balon.material, 22, 11); toz(p.x, p.y, 6, '#ffffff', .8); }
      else { kirik(p, ahsap, 14, 8); if (a.h.tur === 'pano') { const b = tops[G.g.top || 'gulle'].clone(); b.visible = true; b.position.set(-.15, a.y - q.y, 0); g.userData.tahta.add(b); } else { const b = tops[G.g.top || 'gulle'].clone(); b.visible = true; b.position.set(a.x - q.x, a.h.v ? .95 : .45, 0); g.add(b); toz(a.x, 0, 8, TOZ[G.g.yer], .6); } }
      for (let i = 0; i < 18; i++) W.puff(p.clone(), new V3((Math.random() - .5) * 13, Math.random() * 11, (Math.random() - .5) * 13), { tex: W.dropTex, color: ['#ffffff', '#f1ca75', '#ffd98c'][i % 3], size: .4, grow: 0, life: .9, grav: 7, drag: .5, op: 1, add: true, hdr: 1.7 });
    } else if (a.tur === 'duvar') { kirik(p, a.w.kaya ? kayaM : tas, 18, 7); toz(p.x, p.y, 12, a.w.kaya ? TOZ.Mars : '#b9b2a4', .8); }
    else if (a.tur === 'yer') { toz(a.x, 0, 20, TOZ[G.g.yer], 1); kirik(p, topraM[G.g.yer] || topraM['Dünya'], 10, 6); const b = tops[G.g.top || 'gulle'].clone(); b.visible = true; b.position.set(a.x, G.g.top === 'hafif' ? .42 : .16, 0); const c = new THREE.Mesh(new THREE.PlaneGeometry(3, 3).rotateX(-Math.PI / 2), cukurM); c.position.set(a.x, .05, 0); alan.add(b, c); yerler.push(b, c); }
  }
};
const topraM = { 'Dünya': mat('#5b4429', 1), Ay: mat('#77756f', 1), Mars: mat('#8f5636', 1) };

/* ---------- kamera: bütün atış alanını sığdırır, topu hafifçe izler, isabette yaklaşır ---------- */
const cP = new V3(), cL = new V3(), iP = new V3(), iL = new V3(); let ilk = true, yk = 0;
function kamera(dt) {
  const g = G.g, X = Math.max(...g.hedef.map(h => h.x + (h.gez || 0) + h.r), ...(g.duvar || []).map(w => w.x)) + 4, xa = -5, H0 = Math.max(X * .36, topY + 5, ...g.hedef.map(h => (h.y || 0) + h.r + (h.duser ? 9 : 4)), ...(g.duvar || []).map(w => w.h + 4));
  const p = G.s.p; const istek = p ? Math.max(0, p.y + 4 - H0) : 0; yk += (istek - yk) * Math.min(1, dt * (p ? 3 : 1.4)); const H = H0 + yk;
  const tv = Math.tan(camera.fov * Math.PI / 360), th = tv * camera.aspect, dik = camera.aspect < 1, yaw = dik ? .5 : .3, gen = (X - xa) * (dik ? .92 : 1);
  const alt = dik ? .3 : .17;   // alttaki kumanda çubuğuna pay
  const d = Math.max(gen * .5 / th * 1.05, H * (1 + alt) * .62 / tv) + 4, cx = (xa + X) / 2, cy = H * .5 - H * alt * .55 + (dik ? d * tv * .1 : 0);
  iL.set(cx, cy, 0); iP.set(cx - Math.sin(yaw) * d, cy + d * (dik ? .1 : .055) + 1.5, Math.cos(yaw) * d);
  if (p) { iL.x += (p.x - cx) * .16; iP.x += (p.x - cx) * .1; }
  let hizK = 2.6;
  if (vurgu) { vurgu.t += dt; const k = vurgu.t < 1.5 ? .5 : 0; if (k) { iL.lerp(vurgu.p, .75); iP.lerp(vurgu.p, k); iP.y = Math.max(iP.y, 3); hizK = 3.4; } else vurgu = null; }
  if (ilk) { cP.copy(iP); cL.copy(iL); ilk = false; } else { const k = 1 - Math.exp(-dt * hizK); cP.lerp(iP, k); cL.lerp(iL, k); }
  camera.position.copy(cP); if (sars > 0) { camera.position.x += (Math.random() - .5) * sars; camera.position.y += (Math.random() - .5) * sars; sars = Math.max(0, sars - dt * 1.2); }
  camera.position.y = Math.max(camera.position.y, A.yukseklik(camera.position.x, camera.position.z) + 1.6); camera.lookAt(cL); camera.updateMatrixWorld();
  sun.target.position.set(cx, 0, 0); sun.position.copy(W.sunDir).multiplyScalar(180).add(sun.target.position); const sb = Math.max(34, (X - xa) * .62), sc = sun.shadow.camera; if (Math.abs(sc.right - sb) > .5) { sc.left = sc.bottom = -sb; sc.right = sc.top = sb; sc.updateProjectionMatrix(); }
}

/* ---------- film katmanı: her gezegenin kendi havası ---------- */
const F = createSinema(W), HV = { 'Dünya': 'arazi', Ay: 'ay', Mars: 'mars' }, YB = new THREE.Group(); scene.add(YB);
const bitki = createAgac(YB, { n: 150, x0: -170, en: 560, z: y => -48 - y * y * 190, olcek: 1.15 }), OT = createOt(YB, { n: 7000, boy: 230, geri: 70, olcek: 1.5, z: r => { const on = r() < .4, y = r(); return on ? 9 + y * 40 : -9 - y * 46; } }); bitki.load(W.renderer).catch(e => console.warn(e));
const yer3d = () => { const o = scene.children.find(c => c.userData.key === 'earth'); if (!o || o.userData.film) return; o.userData.film = 1; o.children.forEach(m => { if (m.isMesh) { m.material.color.set('#e2ecae'); m.material.envMapIntensity = .7; } }); };
F.bagla(() => { const y = canvas._yer || G.g.yer, D = y === 'Dünya', d = cP.distanceTo(cL); YB.visible = D; if (D) { yer3d(); OT.kare(0, zaman); if (bitki.ready) bitki.update(camera, performance.now()); } return { hava: HV[y], hiz: .25, odak: [d * .4, d * 1.7, .0045] }; });

/* ---------- kare ---------- */
let zaman = 0; const _v = new V3();
function frame(dt) {
  zaman += dt; const g = G.g, s = G.s, p = s.p; A.kare(dt);
  namlu.rotation.z = G.aci * Math.PI / 180; tepme = Math.max(0, tepme - dt * 1.5); topG.position.x = -tepme * .7;
  parlama = Math.max(0, parlama - dt * 7); isik.intensity = parlama * 260;
  hedefler.forEach((o, i) => { const h = o.userData.h, v = s.vurulan[i], at = p ? p.t0 : null, q = v && h.duser ? { x: h.x, y: h.y } : N.hedefYeri(g, h, s.t, at); if (!v || h.v) { if (o.userData.teker) { const dx = q.x - o.position.x; o.userData.teker.forEach(t => t.rotation.z -= dx / .3); } o.position.x = q.x; o.position.y = h.tur === 'yer' ? 0 : q.y; }
    if (o.userData.bayrak) { const a = o.userData.bayrak.geometry.attributes.position, k = g.yer === 'Ay' ? 0 : .16; for (let j = 0; j < a.count; j++) a.setZ(j, Math.sin(a.getX(j) * 4 - zaman * 6) * k * a.getX(j)); a.needsUpdate = true; }
    if (o.userData.balon) { o.rotation.z = Math.sin(zaman * 1.3 + i) * .03 - (g.ruzgar || 0) * .008; }
    if (o.userData.tahta) o.userData.tahta.rotation.z = Math.sin(o.userData.vur * 14) * .05 * o.userData.vur; o.userData.vur = Math.max(0, o.userData.vur - dt * 1.4);
    if (o.userData.drone) { o.userData.drone.position.y = h.y + h.r + .7 + Math.sin(zaman * 2) * .05; } });
  for (const k in tops) tops[k].visible = false; if (p) { const b = tops[g.top || 'gulle']; b.visible = p.t * p.v > 2; b.position.set(p.x, p.y, 0); b.rotation.z -= dt * 5; }
  for (let i = parcalar.length - 1; i >= 0; i--) { const o = parcalar[i]; o.t += dt; o.v.y -= N.YER[g.yer].g * dt; o.m.position.addScaledVector(o.v, dt); o.m.rotation.x += o.w.x * dt; o.m.rotation.y += o.w.y * dt; if (o.m.position.y < .06) { o.m.position.y = .06; o.v.set(0, 0, 0); o.w.set(0, 0, 0); } if (o.t > 5) { scene.remove(o.m); havuz.push(o); parcalar.splice(i, 1); } }
  if (g.ruzgar) { const k = clamp(Math.abs(g.ruzgar) / 9, 0, 1); tulum.rotation.y = g.ruzgar > 0 ? 0 : Math.PI; tulumB.forEach((e, i) => { e.rotation.z = (i ? -.05 : -(1 - k) * 1.1 - .12) + Math.sin(zaman * 7 - i * .9) * .07 * k; e.rotation.y = Math.sin(zaman * 5 - i * .8) * .06; }); if (Math.random() < dt * 5) { const y = 1 + Math.random() * 14; W.puff(new V3(g.ruzgar > 0 ? -4 : 50, y, (Math.random() - .5) * 14), new V3(g.ruzgar * 2, 0, 0), { color: '#ffffff', size: 1.6, grow: 1.4, life: 4, drag: 0, op: .07 }); } }
  kamera(dt); W.frame(dt);
}
let hazirMi = false, kuyruk = 0; const derlendi = {};
async function yerlesim(g) {
  const n = ++kuyruk, ayni = document.getElementById('g3d')._yer === g.yer; if (!ayni) canvas.style.opacity = 0;
  const ok = await A.kur(g.yer); if (!ok || n !== kuyruk) return; canvas._yer = g.yer; ilk = !ayni || ilk; gorevKur(g); G.canvas.style.background = 'none';
  if (!derlendi[g.yer]) { kamera(.016); try { await W.prewarm([tops.gulle.clone(), tops.hafif.clone(), new THREE.Mesh(parcaG, ahsap), new THREE.Mesh(parcaG, tas), new THREE.Mesh(parcaG, topraM[g.yer])]); } catch (e) { console.warn(e); } derlendi[g.yer] = true; if (n !== kuyruk) return; }
  hazirMi = true; canvas.style.opacity = 1; window.BFY_R3D.ready = true;
}
const rc = new THREE.Raycaster(), duz = new THREE.Plane(new V3(0, 0, 1), 0), vur = new V3();
window.BFY_R3D = { ready: false, frame: dt => { if (hazirMi) frame(dt); }, get hazir() { return hazirMi; },
  proj: (x, y) => W.toScreen(_v.set(x, y, 0)),
  pick: (cx, cy) => { const r = canvas.getBoundingClientRect(); rc.setFromCamera(new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1), camera); return rc.ray.intersectPlane(duz, vur) ? { x: vur.x, y: vur.y } : null; } };
yerlesim(G.g); window.__r3d = { W, scene, camera };
