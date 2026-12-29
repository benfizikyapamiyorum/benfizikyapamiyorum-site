// BFY · 3B Enerji ve Sarkaç Laboratuvarı
import { THREE, createWorld, Arrow, worldUVMaterial, canvasTex, $, clamp, lerp, fmt, DEG, isMobile } from './bfy3d-core.js?v=20261229';
import { denetimler, bildir, dugme, veri, tablo, defter, gorevler, kabuk, araclar } from './lab-ortak.js?v=1';

const TY = .76, TOPY = TY + 1.16, PIV = new THREE.Vector3(0, TOPY - .03, 0);
const BRASS_RHO = 8500;
const S = { L: .8, th0: 30 * DEG, m: 1, b: 0, g: 9.8, cmp: 'none', run: false, speed: 1, tubes: true, vec: true, force: false, trail: true, cam: 'orbit', gk: 'E' };
const bobR = m => Math.cbrt(3 * m / (4 * Math.PI * BRASS_RHO));

/* ---------- dünya ---------- */
const stage = $('stage'), canvas = $('c3d');
const W = createWorld({ stage, canvas, fov: 32, near: .01, far: 400, shadowBox: 1.4, shadowFar: 8, bloom: [.2, .45, .95], sakin: true });
const { scene, camera } = W;
W.sun.castShadow = false;
camera.position.set(1.2, 1.5, 2.4);

// zemin + masa
const cT = { col: W.tex('tex/concrete_col.jpg'), nor: W.tex('tex/concrete_nor.jpg', false), arm: W.tex('tex/concrete_arm.jpg', false) };
const floorMat = worldUVMaterial({ map: cT.col, normalMap: cT.nor, roughnessMap: cT.arm, tile: 1.6, tint: '#6d8a86', normalScale: .6, envMapIntensity: .5 });
floorMat.transparent = true;
{ const ob = floorMat.onBeforeCompile; floorMat.onBeforeCompile = sh => { ob(sh); sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', '#include <opaque_fragment>\n gl_FragColor.a *= 1.0 - smoothstep(1.8, 4.2, length(vWPos.xz));'); }; }
const floor = new THREE.Mesh(new THREE.CircleGeometry(4.5, 96).rotateX(-Math.PI / 2), floorMat); floor.receiveShadow = true; scene.add(floor);
W.optionalModel('models/WoodenTable_01/WoodenTable_01_w.gltf').then(o => { if(!o)return; o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); o.scale.set(1, TY / .549, 1.15); o.position.set(.1, 0, 0); scene.add(o); });
W.optionalModel('models/chemistry_set/chemistry_set_w.gltf').then(o => { if(!o)return; o.traverse(m => { if (m.isMesh) { m.castShadow = m.receiveShadow = true; } }); o.scale.setScalar(.65); o.position.set(-.62, TY, -.16); o.rotation.y = .25; scene.add(o); });
const lamp = new THREE.SpotLight('#fff4e2', 9, 4.5, .55, .6, 1.3); lamp.position.set(.3, TY + 2.1, .9); lamp.target.position.set(0, TY + .4, 0); lamp.castShadow = true;
lamp.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048); lamp.shadow.bias = -.0003; scene.add(lamp, lamp.target);

/* ---------- askı düzeneği ---------- */
const chrome = new THREE.MeshStandardMaterial({ color: '#e3e6ea', metalness: 1, roughness: .13 });
const black = new THREE.MeshStandardMaterial({ color: '#1a1b1d', metalness: .5, roughness: .45 });
const brass = new THREE.MeshStandardMaterial({ color: '#d8a64e', metalness: 1, roughness: .2 });
const brassDark = new THREE.MeshStandardMaterial({ color: '#b48a3e', metalness: 1, roughness: .3 });
{
  const base = new THREE.Mesh(new THREE.BoxGeometry(.16, .025, .5), black); base.position.set(0, TY + .0125, 0); base.castShadow = base.receiveShadow = true; scene.add(base);
  for (const z of [-.2, .2]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, TOPY - TY, 24), chrome); r.position.set(0, (TOPY + TY) / 2, z); r.castShadow = true; scene.add(r);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(.018, .02, .03, 24), black); foot.position.set(0, TY + .04, z); scene.add(foot); }
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(.009, .009, .44, 24).rotateX(Math.PI / 2), chrome); bar.position.set(0, TOPY, 0); bar.castShadow = true; scene.add(bar);
  for (const z of [-.2, .2]) { const c = new THREE.Mesh(new THREE.BoxGeometry(.03, .03, .03), black); c.position.set(0, TOPY, z); scene.add(c); }
}
// Açıölçer (akrilik yarım daire)
const protTex = canvasTex(1024, 512, (g, w, h) => { g.clearRect(0, 0, w, h); const cx = w / 2, cy = 0, R = 500;
  g.fillStyle = 'rgba(230,245,255,.16)'; g.beginPath(); g.moveTo(cx, cy); g.arc(cx, cy, R, 0, Math.PI); g.fill();
  g.strokeStyle = 'rgba(20,30,40,.85)'; g.fillStyle = 'rgba(20,30,40,.9)'; g.textAlign = 'center'; g.font = '700 26px Arial';
  for (let d = -90; d <= 90; d++) { const a = Math.PI / 2 + d * DEG, L = d % 10 === 0 ? 46 : d % 5 === 0 ? 30 : 16; g.lineWidth = d % 10 === 0 ? 3 : 1.6;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.lineTo(cx + Math.cos(a) * (R - L), cy + Math.sin(a) * (R - L)); g.stroke();
    if (d % 10 === 0 && Math.abs(d) < 90) { const rr = R - 70; g.save(); g.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); g.rotate(a - Math.PI / 2); g.fillText(Math.abs(d) + '°', 0, 8); g.restore(); } }
  g.lineWidth = 2; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx, R); g.stroke(); });
const prot = new THREE.Mesh(new THREE.PlaneGeometry(.44, .22), new THREE.MeshBasicMaterial({ map: protTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: true }));
prot.position.set(PIV.x, PIV.y - .11, -.022); prot.renderOrder = 3; scene.add(prot);

/* ---------- sarkaçlar ---------- */
function makePend(z) {
  const g = new THREE.Group(); scene.add(g);
  const clampM = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .03, 24).rotateX(Math.PI / 2), black); clampM.position.set(PIV.x, PIV.y + .015, z); g.add(clampM);
  const str = new THREE.Mesh(new THREE.CylinderGeometry(.0009, .0009, 1, 6), new THREE.MeshStandardMaterial({ color: '#f1ece0', roughness: .8 })); str.castShadow = true; g.add(str);
  const bob = new THREE.Group(); g.add(bob);
  const sph = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 40), brass); sph.castShadow = true; bob.add(sph);
  const hookM = new THREE.Mesh(new THREE.CylinderGeometry(.18, .26, .5, 20), brassDark); bob.add(hookM);
  const P = { z, g, str, bob, sph, hookM, L: S.L, m: S.m, th: S.th0, w: 0, E0: 0, t: 0, lastCross: -1, T: 0, trail: [], pivot: new THREE.Vector3(PIV.x, PIV.y, z) };
  return P;
}
const P1 = makePend(0), P2 = makePend(.1); P2.g.visible = false;
const trailGeo = n => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 4), 4)); return g; };
const TRN = 260;
const trails = [P1, P2].map(p => { const l = new THREE.Line(trailGeo(TRN), new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, toneMapped: false })); l.frustumCulled = false; scene.add(l); return l; });

function layoutPend(P) {
  const r = bobR(P.m), bx = P.pivot.x + Math.sin(P.th) * P.L, by = P.pivot.y - Math.cos(P.th) * P.L;
  const c = new THREE.Vector3(bx, by, P.z);
  P.bob.position.copy(c); P.sph.scale.setScalar(r); P.hookM.scale.setScalar(r * .5); P.hookM.position.set(0, r * 1.05, 0);
  P.bob.rotation.z = P.th;
  const top = P.pivot.clone(), bot = c.clone().add(new THREE.Vector3(-Math.sin(P.th), Math.cos(P.th), 0).multiplyScalar(r * 1.25));
  W.orient(P.str, bot, top);
  return c;
}
function energies(P) { const v = P.L * P.w; const KE = .5 * P.m * v * v, PE = P.m * S.g * P.L * (1 - Math.cos(P.th)); return { KE, PE, Q: Math.max(0, P.E0 - KE - PE), v, h: P.L * (1 - Math.cos(P.th)) }; }
function reset(P, th) { P.th = th; P.w = 0; P.t = 0; P.lastCross = -1; P.T = 0; P.E0 = P.m * S.g * P.L * (1 - Math.cos(th)); P.trail.length = 0; }
function stepP(P, h) {
  const c = S.b * .55, gL = S.g / P.L;
  const f = (th, w) => [w, -gL * Math.sin(th) - c * w];
  const [k1a, k1b] = f(P.th, P.w), [k2a, k2b] = f(P.th + k1a * h / 2, P.w + k1b * h / 2), [k3a, k3b] = f(P.th + k2a * h / 2, P.w + k2b * h / 2), [k4a, k4b] = f(P.th + k3a * h, P.w + k3b * h);
  const thN = P.th + h / 6 * (k1a + 2 * k2a + 2 * k3a + k4a), wN = P.w + h / 6 * (k1b + 2 * k2b + 2 * k3b + k4b);
  if (P.th < 0 && thN >= 0 && wN > 0) { const tc = P.t + h * (-P.th) / (thN - P.th); if (P.lastCross >= 0) P.T = tc - P.lastCross; P.lastCross = tc; }
  P.th = thN; P.w = wN; P.t += h;
}
function syncCompare() {
  P2.g.visible = trails[1].visible = S.cmp !== 'none';
  P1.L = S.L; P1.m = S.m;
  P2.L = S.cmp === 'len' ? S.L / 4 : S.L; P2.m = S.cmp === 'mass' ? S.m / 4 : S.m;
}

/* ---------- enerji tüpleri ---------- */
const TUBE = { x: .44, z: .06, h: .32, r: .03, gap: .1 };
const tubeGlass = new THREE.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .18, roughness: .04, envMapIntensity: 1.5, side: THREE.DoubleSide, depthWrite: false });
const tubes = [['KE', '#ff7a3d'], ['PE', '#3d8bff'], ['Q', '#9a9a9a']].map(([k, col], i) => {
  const g = new THREE.Group(); g.position.set(TUBE.x + i * TUBE.gap, TY, TUBE.z); scene.add(g);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(TUBE.r, TUBE.r, TUBE.h, 40, 1, true), tubeGlass); glass.position.y = TUBE.h / 2 + .012; glass.renderOrder = 5; g.add(glass);
  const baseM = new THREE.Mesh(new THREE.CylinderGeometry(TUBE.r * 1.35, TUBE.r * 1.45, .012, 40), black); baseM.position.y = .006; baseM.castShadow = true; g.add(baseM);
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(TUBE.r * .86, TUBE.r * .86, 1, 40).translate(0, .5, 0), new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: .9, roughness: .3, transparent: true, opacity: .92 })); liq.position.y = .012; g.add(liq);
  const cap = new THREE.Mesh(new THREE.TorusGeometry(TUBE.r, .003, 10, 40).rotateX(Math.PI / 2), chrome); cap.position.y = TUBE.h + .012; g.add(cap);
  const light = new THREE.PointLight(col, 0, .5, 2); light.position.y = .15; g.add(light);
  // ışık hep sahnede kalır (tüp kapalıyken şiddeti 0): ışık sayısı değişirse tüm malzemeler yeniden derlenir
  return { g, liq, light, k, parts: g.children.filter(c => c !== light) };
});
const plaque = new THREE.Mesh(new THREE.PlaneGeometry(.26, .05), new THREE.MeshStandardMaterial({ map: canvasTex(512, 100, (g2, w, h) => { g2.fillStyle = '#0e0c08'; g2.fillRect(0, 0, w, h); g2.fillStyle = '#fff'; g2.font = '800 44px "Plus Jakarta Sans", Arial'; g2.textAlign = 'center'; g2.fillText('E = KE + PE + Q', w / 2, 66); }), roughness: .5 }));
plaque.position.set(TUBE.x + TUBE.gap, TY + .026, TUBE.z + .07); plaque.rotation.x = -.6; scene.add(plaque);

/* ---------- oklar ---------- */
const arV = new Arrow(scene, '#ffc93a'), arG = new Arrow(scene, '#ff4a3d'), arT = new Arrow(scene, '#4ad16a'), arTan = new Arrow(scene, '#ff9a3d');

/* ---------- grafik ---------- */
const gc = $('graph'), gx = gc.getContext('2d'); const hist = []; const HMAX = 12;
function drawGraph() {
  const DPR = Math.min(devicePixelRatio || 1, 2); const r = gc.getBoundingClientRect(), Wd = r.width, Hh = r.height; if (!Wd) return;
  if (gc.width !== Math.round(Wd * DPR) || gc.height !== Math.round(Hh * DPR)) { gc.width = Math.round(Wd * DPR); gc.height = Math.round(Hh * DPR); }
  gx.setTransform(DPR, 0, 0, DPR, 0, 0); gx.clearRect(0, 0, Wd, Hh);
  const L = 50, R = 52, T = 14, B = 24, pw = Wd - L - R, ph = Hh - T - B;
  const t1 = hist.length ? hist[hist.length - 1].t : 0, t0 = Math.max(0, t1 - HMAX);
  let lo = 0, hi = 1;
  if (S.gk === 'E') { hi = Math.max(.01, P1.E0) * 1.1; } else if (S.gk === 'th') { hi = Math.max(5, S.th0 / DEG) * 1.15; lo = -hi; } else { const vm = Math.sqrt(2 * S.g * S.L * (1 - Math.cos(S.th0))); hi = Math.max(.1, vm) * 1.15; lo = -hi; }
  const X = t => L + (t - t0) / HMAX * pw, Y = v => T + (hi - v) / (hi - lo) * ph;
  gx.strokeStyle = '#e3eae1'; gx.lineWidth = 1; gx.fillStyle = '#596a62'; gx.font = document.body.classList.contains('board-active') ? '600 14px system-ui' : '600 11px "Plus Jakarta Sans", sans-serif';
  gx.textAlign = 'right'; gx.textBaseline = 'middle'; for (let i = 0; i <= 4; i++) { const v = lo + (hi - lo) * i / 4; gx.beginPath(); gx.moveTo(L, Y(v)); gx.lineTo(L + pw, Y(v)); gx.stroke(); gx.fillText(fmt(v, Math.abs(hi) < 2 ? 2 : 0), L - 6, Y(v)); }
  gx.textAlign = 'center'; gx.textBaseline = 'top'; for (let s = Math.ceil(t0); s <= t0 + HMAX; s += 2) { gx.beginPath(); gx.moveTo(X(s), T); gx.lineTo(X(s), T + ph); gx.stroke(); gx.fillText(s, X(s), T + ph + 5); }
  const y0 = Y(Math.max(lo, 0)); gx.strokeStyle = '#253d35'; gx.lineWidth = 1.5; gx.beginPath(); gx.moveTo(L, T - 4); gx.lineTo(L, T + ph); gx.moveTo(L, y0); gx.lineTo(L + pw + 8, y0); gx.stroke();
  gx.fillStyle = '#253d35'; gx.font = '800 12px "Plus Jakarta Sans", sans-serif'; gx.textAlign = 'left'; gx.textBaseline = 'middle'; gx.fillText('t (s)', L + pw + 12, y0);
  gx.textBaseline = 'top'; gx.fillText(S.gk === 'E' ? 'E (J)' : S.gk === 'th' ? 'θ (°)' : 'v (m/s)', L + 8, T - 10);
  const line = (key, col, w = 2.5) => { gx.strokeStyle = col; gx.lineWidth = w; gx.beginPath(); let f = true; for (const p of hist) { if (p.t < t0) continue; const px = X(p.t), py = Y(p[key]); f ? gx.moveTo(px, py) : gx.lineTo(px, py); f = false; } gx.stroke(); };
  if (S.gk === 'E') { line('ke', '#ff7a3d'); line('pe', '#2d7dd2'); line('tot', '#253d35', 2); line('q', '#9a9a9a', 2);
    gx.font = '700 11px "Plus Jakarta Sans", sans-serif'; [['KE', '#ff7a3d'], ['PE', '#2d7dd2'], ['Toplam', '#253d35'], ['Isı', '#9a9a9a']].forEach(([n, c], i) => { gx.fillStyle = c; gx.fillText(n, L + pw - 170 + i * 42 + (i === 3 ? 12 : 0), T); }); }
  else if (S.gk === 'th') line('th', '#e26d4f'); else line('v', '#c79a12');
}

/* ---------- etkileşim ---------- */
let grab = false; const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
W.pointerHook = (type, e) => {
  if (type === 'hover') { canvas.style.cursor = W.ray(e).intersectObject(P1.bob, true).length ? 'grab' : ''; return; }
  if (type === 'down') { const hit = W.ray(e).intersectObject(P1.bob, true); if (!hit.length) return false; grab = true; S.run = false; $('aimhint').hidden = true; return true; }
  if (type === 'move' && grab) { const p = new THREE.Vector3(); if (!W.ray(e).ray.intersectPlane(plane, p)) return; const th = clamp(Math.atan2(p.x - PIV.x, PIV.y - p.y), -80 * DEG, 80 * DEG), d = Math.max(3, Math.round(Math.abs(th) / DEG)); S.th0 = d * DEG * Math.sign(th || 1); D.goster('th', d); resetAll(); }
  if (type === 'up' && grab) { grab = false; go(); }
};

/* ---------- arayüz ---------- */
const goB = $('btn-go');
function goYaz() { S.run ? dugme(goB, 'dur', 'Durdur') : dugme(goB, 'oynat', P1.t > 0 ? 'Devam' : 'Bırak'); }
function resetAll() { syncCompare(); reset(P1, S.th0); reset(P2, S.th0); hist.length = 0; S.run = false; goYaz(); lastUI = -1; }
function go() { S.run = !S.run; if (S.run) $('aimhint').hidden = true; goYaz(); }
goB.onclick = go;
$('btn-adim').onclick = () => { S.run = false; adim = .05; goYaz(); };
const D = denetimler();
D.sayi('L', v => { S.L = v / 100; resetAll(); });
D.sayi('th', v => { S.th0 = v * DEG * Math.sign(S.th0 || 1); resetAll(); });
D.sayi('m', v => { S.m = v; resetAll(); });
D.sayi('b', v => { S.b = v; resetAll(); });
D.secim('yer', v => { S.g = +v; resetAll(); });
D.secim('cmp', v => { S.cmp = v; resetAll(); });
D.secim('hiz', v => { S.speed = +v; });
D.secim('grafik', v => { S.gk = v; });
for (const k of ['tubes', 'vec', 'force', 'trail']) D.kutu(k, v => { S[k] = v; lastUI = -1; });
D.secim('kamera', v => { S.cam = v; setCam(); });
const arac = araclar(stage, { birim: 'cm', kat: 100, taban: TY, ilk: { serit: [{ x: PIV.x, y: PIV.y }, { x: PIV.x, y: PIV.y - .8 }] },
  ekran: (x, y) => W.toScreen(_t.set(x, y, 0)), dunya: duzlem, noktalar: () => [{ x: PIV.x, y: PIV.y }, { x: P1.bob.position.x, y: P1.bob.position.y }], yol: () => [] });
const _t = new THREE.Vector3(), _rc = new THREE.Raycaster(), _v2 = new THREE.Vector2();
function duzlem(px, py) { const w = stage.clientWidth, h = stage.clientHeight; _rc.setFromCamera(_v2.set(px / w * 2 - 1, 1 - py / h * 2), camera); return _rc.ray.intersectPlane(plane, _t) ? { x: _t.x, y: _t.y } : null; }
for (const k of ['serit', 'saat']) D.kutu(k, v => arac.ac(k, v));
const T0f = () => 2 * Math.PI * Math.sqrt(S.L / S.g), vAlt = () => Math.sqrt(2 * S.g * S.L * (1 - Math.cos(S.th0)));
const yerAd = { 9.8: 'Dünya', 1.62: 'Ay', 3.71: 'Mars', 24.8: 'Jüpiter' };
defter(['L (cm)', 'θ₀', 'm (kg)', 'Yer', 'T (s)'], () => { if (!P1.T) { bildir('Periyot için sarkaç en az bir kez gidip gelmeli.'); return null; } return [fmt(S.L * 100, 0), fmt(Math.abs(S.th0) / DEG, 0) + '°', fmt(S.m, 1), yerAd[S.g], fmt(P1.T, 2)]; });
const birak = () => { if (!S.run) go(); };
const G = gorevler([
  { m: 'İpi 25 cm olan sarkacın periyodu yaklaşık 1 saniyedir. İpi değiştirerek periyodu <b>2 saniyeye</b> çıkar.', kur: { L: 25, th: 10 }, bak: () => { if (S.g !== 9.8) return 'Dünya’da kalmalısın.'; const T = T0f(); return Math.abs(T - 2) < .03 ? true : `Şu an periyot ${fmt(T, 1)} s. Periyot iki katına çıkacaksa uzunluk kaç katına çıkmalı?`; }, neden: 'Periyot √L ile orantılı. İki katına çıkması için ip dört katına, 100 cm’ye uzadı.' },
  { m: 'Ayarları değiştirmeden sarkacı en yavaş sallanacağı yere götür. Hangi gök cismi?', kur: { L: 80, th: 10 }, bak: () => S.g === 1.62 || 'Burada g daha büyük. g küçüldükçe periyot uzar.', neden: 'Ay’da g en küçüktür. Aynı sarkaç Dünya’dakinden yaklaşık 2,5 kat yavaş sallanır.' },
  { m: 'İp 100 cm, kütle 1 kg. Gülleyi öyle bir açıdan bırak ki başlangıç enerjisi <b>4,9 J</b> olsun. (g = 9,8 m/s²)', kur: { L: 100, th: 20, m: 1 }, bak: () => { if (S.L !== 1 || S.m !== 1 || S.g !== 9.8) return 'İp 100 cm, kütle 1 kg ve yer Dünya kalmalı.'; const E = S.m * S.g * S.L * (1 - Math.cos(S.th0)); return Math.abs(E - 4.9) < .16 ? true : `Şu an ${fmt(E, 1)} J. Önce yüksekliği bul: 4,9 = 1 · 9,8 · h.`; }, neden: 'h = 0,5 m olmalı. 1 − cosθ₀ = 0,5 olduğundan θ₀ = 60°.' },
  { m: 'Aynı 4,9 J’lik enerjiyi bu kez açıyı değiştirmeden, <b>kütleyle</b> ikiye katla.', kur: { L: 100, th: 60, m: 1 }, bak: () => { if (S.L !== 1 || Math.round(Math.abs(S.th0) / DEG) !== 60) return 'Yalnız kütleyi değiştir; ip 100 cm, açı 60° kalsın.'; return S.m === 2 || `Şu an ${fmt(S.m * S.g * .5, 1)} J. Enerji kütleyle doğru orantılıdır.`; }, neden: 'Kütle 2 kg olunca enerji 9,8 J oldu. En alttaki hız ise değişmedi; sarkacı bırakıp bak.' },
  { m: 'Kütle 1 kg, ip 80 cm. Gülle en alttan <b>2 m/s</b> hızla geçsin. Hangi açıdan bırakmalısın?', kur: { L: 80, th: 20, m: 1 }, bak: () => { if (S.L !== .8 || S.g !== 9.8) return 'İp 80 cm ve yer Dünya kalmalı.'; const v = vAlt(); return Math.abs(v - 2) < .06 ? true : `Bu açıdan en alta ${fmt(v, 1)} m/s ile iner. ${v < 2 ? 'Daha yüksekten' : 'Daha alçaktan'} bırak.`; }, neden: 'v² = 2gh’den h yaklaşık 20 cm çıkar; bu da 42°’lik açıya karşılık gelir.' },
].map(g => ({ ...g, sonra: birak })), a => D.bastan(a));
const K = kabuk(W, { kur: a => { D.bastan(a); }, degis: ad => { if (ad === 'gorev') G.ac(); else if (ad === 'kesfet') { arac.kapat(); D.goster('serit', false); D.goster('saat', false); if (S.b || S.cmp !== 'none') D.ayarla({ b: 0, cmp: 'none' }); } lastG = -1; } });
$('btn-bastan').onclick = () => { if (K.simdi === 'gorev') G.ac(); else { D.bastan(); arac.kapat(); } };
function setCam() { const o = W.orbit; o.auto = 0; const dar = camera.aspect < 1.25 ? 1.22 : 1;
  if (S.cam === 'front') { o.target.set(.16, TY + .6, 0); o.r = 2.6 * dar; o.th = 0; o.ph = 1.53; }
  else if (S.cam === 'orbit') { o.target.set(.2, TY + .6, 0); o.r = 2.6 * dar; o.th = .3; o.ph = 1.43; } }

/* ---------- döngü ---------- */
let lastUI = 0, time = 0, adim = 0;
W.update = dt => {
  time += dt;
  const h = S.run ? dt * S.speed : adim; adim = 0;
  if (h > 0) { const n = Math.max(1, Math.ceil(h / .002)); for (let i = 0; i < n; i++) { stepP(P1, h / n); if (P2.g.visible) stepP(P2, h / n); }
    const e = energies(P1); hist.push({ t: P1.t, ke: e.KE, pe: e.PE, tot: e.KE + e.PE, q: e.Q, th: P1.th / DEG, v: e.v }); if (hist.length > 3000) hist.splice(0, hist.length - 3000); goYaz(); }
  const c1 = layoutPend(P1), c2 = P2.g.visible ? layoutPend(P2) : null;
  [[P1, c1, trails[0], [1, .75, .3]], [P2, c2, trails[1], [.5, .8, 1]]].forEach(([P, c, tr, col]) => {
    if (!c) return; tr.visible = S.trail && P.trail.length > 1; if (!(h > 0)) return; // dururken iz yeniden kurulmaz
    P.trail.push(c); if (P.trail.length > TRN) P.trail.shift();
    const pos = tr.geometry.attributes.position, cl = tr.geometry.attributes.color, n = P.trail.length;
    for (let i = 0; i < n; i++) { const p = P.trail[i]; pos.setXYZ(i, p.x, p.y, p.z); cl.setXYZW(i, col[0] * 2, col[1] * 2, col[2] * 2, Math.pow(i / Math.max(1, n - 1), 1.5) * .9); }
    pos.needsUpdate = cl.needsUpdate = true; tr.geometry.setDrawRange(0, n); });
  arac.kare(h);
  // kamera
  if (S.cam === 'follow' && !grab) { W.orbit.target.lerp(c1, 1 - Math.exp(-dt * 6)); W.orbit.r = lerp(W.orbit.r, .75, 1 - Math.exp(-dt * 2)); W.orbit.th = lerp(W.orbit.th, .45, 1 - Math.exp(-dt * 2)); W.orbit.ph = lerp(W.orbit.ph, 1.42, 1 - Math.exp(-dt * 2)); }
  W.updateOrbit(dt, 5);
  // enerji tüpleri
  const e = energies(P1), E0 = Math.max(P1.E0, 1e-9);
  tubes.forEach(t => { t.parts.forEach(c => c.visible = S.tubes); const val = t.k === 'KE' ? e.KE : t.k === 'PE' ? e.PE : e.Q; const f = clamp(val / E0, 0, 1); t.liq.scale.y = Math.max(.0005, f * (TUBE.h - .01)); t.light.intensity = S.tubes ? f * .35 : 0; t.val = val; });
  const tagOn = S.tubes; [['tag-ke', 0, 'KE'], ['tag-pe', 1, 'PE'], ['tag-q', 2, 'Q']].forEach(([id, i, n]) => { const el = $(id); if (!tagOn) { el.style.display = 'none'; return; } W.tag(el, new THREE.Vector3(TUBE.x + i * TUBE.gap, TY + TUBE.h + .055, TUBE.z), n); });
  // oklar
  const r = bobR(P1.m), vt = new THREE.Vector3(Math.cos(P1.th), Math.sin(P1.th), 0).multiplyScalar(P1.L * P1.w);
  if (S.vec && Math.abs(P1.w) > 1e-3) { arV.set(c1.clone().add(new THREE.Vector3(0, 0, r + .004)), vt.clone().multiplyScalar(.1), .004); W.tag($('tag-v'), c1.clone().add(vt.clone().multiplyScalar(.1)).add(new THREE.Vector3(0, .03, r)), `v = ${fmt(Math.abs(e.v), 2)} m/s`); } else { arV.hide(); $('tag-v').style.display = 'none'; }
  if (S.force) { const Fg = P1.m * S.g, Tn = P1.m * (S.g * Math.cos(P1.th) + P1.L * P1.w * P1.w), sc = .012;
    arG.set(c1.clone().add(new THREE.Vector3(0, 0, r + .006)), new THREE.Vector3(0, -Fg * sc, 0), .0035);
    arT.set(c1.clone().add(new THREE.Vector3(0, 0, r + .006)), new THREE.Vector3(-Math.sin(P1.th), Math.cos(P1.th), 0).multiplyScalar(Tn * sc), .0035);
    arTan.set(c1.clone().add(new THREE.Vector3(0, 0, r + .008)), new THREE.Vector3(Math.cos(P1.th), Math.sin(P1.th), 0).multiplyScalar(-Fg * Math.sin(P1.th) * sc), .003); }
  else { arG.hide(); arT.hide(); arTan.hide(); }
  if (time - lastUI > .08) { lastUI = time; ui(e); }
  // grafik ~15 Hz ve yalnızca veri/ayar değişince çizilir
  if (K.simdi === 'olc' && time - lastG > 1 / 15) { lastG = time; const h = hist[hist.length - 1], key = [hist.length, h ? h.t : 0, S.gk, P1.E0, S.th0, S.L, S.g, gc.clientWidth, gc.clientHeight].join(); if (key !== lastGKey) { lastGKey = key; drawGraph(); } }
};
let lastG = -1, lastGKey = '';
function ui(e) {
  if (P1.t > 0) veri([['Açı', fmt(P1.th / DEG, 0) + '°'], ['Hız', fmt(Math.abs(e.v), 2) + ' m/s'], ['Yükseklik', fmt(e.h * 100, 1) + ' cm'], ['Periyot', P1.T > 0 ? fmt(P1.T, 2) + ' s' : '…']]); else veri();
  if (K.simdi !== 'olc') return;
  const L = [['KE', fmt(e.KE, 2) + ' J'], ['PE', fmt(e.PE, 2) + ' J'], ['Isı', fmt(e.Q, 2) + ' J'], ['Üçünün toplamı', fmt(e.KE + e.PE + e.Q, 2) + ' J'], ['T = 2π√(L/g)', fmt(T0f(), 2) + ' s'], ['Ölçülen T', P1.T > 0 ? fmt(P1.T, 2) + ' s' : '…']];
  if (S.cmp !== 'none') L.push(['İkinci sarkacın T’si', P2.T > 0 ? fmt(P2.T, 2) + ' s' : '…']);
  tablo($('vals'), L);
}

/* ---------- başlat ---------- */
W.orbit.minR = .35; W.orbit.maxR = 5; W.orbit.minPh = .3;
setCam(); resetAll(); W.orbit.th = 1.2; W.orbit.r = 3.2; camera.position.copy(W.orbitPos()); W.orbit.look.copy(W.orbit.target);
setTimeout(() => { setCam(); W.orbit.auto = 0; }, 200);
// derleme son işleme hedefinin varyantıyla yapılsın (doğrusal renk, ton eşlemesiz): ekran varyantı burada hiç kullanılmıyor
const prewarmLin = async objs => { W.renderer.setRenderTarget(W.composer.readBuffer); try { await W.prewarm(objs); } finally { W.renderer.setRenderTarget(null); } };
// sonradan görünen oklar, 2. sarkaç ve izi de açılışta derlensin: ilk tıklamada takılma olmasın
async function warm() { const objs = [arV.g, arG.g, arT.g, arTan.g, P2.g, trails[1]], vis = objs.map(o => o.visible); objs.forEach(o => o.visible = true); await prewarmLin(); objs.forEach((o, i) => o.visible = vis[i]); }
W.loadEnv('lab').then(warm).then(() => W.start()).catch(W.showLoadError);
window.__bfyLab = { W, S, P1, P2, go, resetAll, advance(sec) { for (let t = 0; t < sec; t += 1 / 60) W.update(1 / 60); } };
