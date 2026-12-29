// BFY · Şahin Kuvvet Görevi — 3B görüntü katmanı (gerçek ölçekli yol ve Şahin). Fizik: sahin-fizik.js, akış: sahin-oyun.js
import { THREE, createWorld, worldUVMaterial, canvasTex, clamp, lerp, rng } from '../sim3d/bfy3d-core.js?v=7';
import { macroGround } from './ortak.js?v=4';
import { createSinema, islakZemin } from '../sim3d/sinema.js?v=1';
import { createOt, createAgac } from './cevre.js?v=1';
import { createSahin } from '../bfy-sahin-model.mjs?v=20261113-real1';
const G = window.BFY_GAME, N = window.BFY_SAHIN; if (!G) throw new Error('oyun yok');
const stage = document.getElementById('stage'), canvas = document.createElement('canvas'); canvas.id = 'g3d'; stage.insertBefore(canvas, stage.firstChild);
canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s';
const W = createWorld({ stage, canvas, fov: 34, near: .1, far: 6000, shadowBox: 20, shadowFar: 220, bloom: [.2, .4, 1.15] });
const { scene, camera, sun } = W; W.orbit.enabled = false; const F = createSinema(W, { kutu: [2.5, 1.62, 1.02] }); const V3 = THREE.Vector3;
const mat = (color, roughness = .6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
const D_ = new THREE.Group(); scene.add(D_);   // yokuşta bütün yol bu grupla eğilir

/* ---------- zemin ve yol ---------- */
const cim = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1100).rotateX(-Math.PI / 2).translate(80, -.05, -60), macroGround(worldUVMaterial({ map: W.tex('tex/grass_col.jpg'), normalMap: W.tex('tex/grass_nor.jpg', false), tile: 3, tint: '#a2b374', envMapIntensity: .8 }), { fade: [260, 560], key: 'sh' }));
cim.receiveShadow = true; D_.add(cim);
const YOL_O = -2.05, YOL_E = 8.4, asfT = canvasTex(2048, 1024, (g, w, h) => {   // 20 m'lik asfalt: agrega, tekerlek izi, şeritler
  g.fillStyle = '#4b4d50'; g.fillRect(0, 0, w, h); const r = rng(7); for (let i = 0; i < 46000; i++) { const v = 50 + r() * 70; g.fillStyle = `rgba(${v},${v},${v + 3},${.16 + r() * .3})`; g.fillRect(r() * w, r() * h, 1 + r() * 2.4, 1 + r() * 2.4); }
  for (const y of [.17, .33, .67, .83]) { const q = g.createLinearGradient(0, (y - .05) * h, 0, (y + .05) * h); q.addColorStop(0, 'rgba(20,20,22,0)'); q.addColorStop(.5, 'rgba(20,20,22,.24)'); q.addColorStop(1, 'rgba(20,20,22,0)'); g.fillStyle = q; g.fillRect(0, (y - .05) * h, w, .1 * h); }
  g.fillStyle = '#e4e1d6'; g.fillRect(0, .035 * h, w, 15); g.fillRect(0, .965 * h - 15, w, 15); for (let i = 0; i < 2; i++) g.fillRect(i * w / 2 + 90, h / 2 - 8, w / 4 + 60, 16);
  for (let i = 0; i < 2600; i++) { g.fillStyle = 'rgba(70,72,75,.55)'; g.fillRect(r() * w, r() < .5 ? .03 * h + r() * 26 : h / 2 - 14 + r() * 28, 2 + r() * 5, 1 + r() * 2); }
}, { repeat: [1, 1] }); asfT.wrapS = THREE.RepeatWrapping; asfT.anisotropy = 16;
const asfM = new THREE.MeshPhysicalMaterial({ map: asfT, roughness: .95, envMapIntensity: .6 }), islU = islakZemin(asfM, F.ayna), cakM = worldUVMaterial({ map: W.tex('tex/concrete_col.jpg'), tile: 2.4, tint: '#a99f8b', envMapIntensity: .4 });
{ const dk = (f, s) => { const x = W.tex('../' + f, s, [6, 2.5]); return x; }; asfM.normalMap = dk('bfy-asphalt-normal.jpg', false); asfM.normalScale.set(.9, .9); asfM.roughnessMap = dk('bfy-asphalt-rough.jpg', false); }
const yol = new THREE.Mesh(new THREE.BufferGeometry(), asfM), cak = new THREE.Mesh(new THREE.BufferGeometry(), cakM); yol.receiveShadow = cak.receiveShadow = true; yol.frustumCulled = cak.frustumCulled = false; D_.add(cak, yol);
const nokta = (S, x, z, r) => { const n = N.yer(S, x, r); return { x: n.X - z * Math.sin(n.yon), z: n.Z + z * Math.cos(n.yon), yon: n.yon }; };
function serit(o, S, za, zb, y, xs) { const P = [], U = [], I = [], NN = []; xs.forEach((x, i) => { for (const [z, v] of [[za, 0], [zb, 1]]) { const p = nokta(S, x, z); P.push(p.x, y, p.z); NN.push(0, 1, 0); U.push(x / 20, v); } if (i) { const k = i * 2; I.push(k - 2, k - 1, k, k, k - 1, k + 1); } }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(NN, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); o.geometry.dispose(); o.geometry = g; }

/* yol kenarı: bariyer (düz yolda), kenar direkleri, kalan metre levhaları */
const metal = mat('#c9cdd2', .4, .7), kapM = new THREE.MeshStandardMaterial({ color: '#c4c9cf', roughness: .34, metalness: .85 }), ray = mesh(new THREE.BoxGeometry(520, .3, .05), kapM, 110, .68, -7.6), ray2 = mesh(new THREE.BoxGeometry(520, .07, .09), kapM, 110, .68, -7.56), bar = new THREE.Group(); bar.add(ray, ray2);
const O3 = new THREE.Object3D(), ND = 208, direk = new THREE.InstancedMesh(new THREE.BoxGeometry(.1, .8, .12), metal, ND); for (let i = 0; i < ND; i++) { O3.position.set(-150 + i * 2.5, .4, -7.66); O3.updateMatrix(); direk.setMatrixAt(i, O3.matrix); } direk.castShadow = true; direk.frustumCulled = false; bar.add(direk); D_.add(bar);
const kenar = new THREE.InstancedMesh(new THREE.CylinderGeometry(.055, .06, .95, 14), mat('#f2f1ea', .5), 60), kenK = new THREE.InstancedMesh(new THREE.CylinderGeometry(.062, .062, .14, 14), mat('#c8342a', .4), 60); for (const o of [kenar, kenK]) { o.frustumCulled = false; o.castShadow = true; D_.add(o); }
const sayiT = {}, sayi = n => sayiT[n] || (sayiT[n] = canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#17553f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 7; g.strokeRect(9, 9, w - 18, h - 18); g.fillStyle = '#fff'; g.font = '800 70px "Plus Jakarta Sans",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n + ' m', w / 2, h / 2 + 4, w - 40); }));
const LV = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(n => { const o = new THREE.Group(); o.add(mesh(new THREE.CylinderGeometry(.045, .045, 1.75, 12), metal, 0, .87, -.05), mesh(new THREE.BoxGeometry(1.7, .85, .05), [metal, metal, metal, metal, new THREE.MeshStandardMaterial({ roughness: .5, map: sayi(n) }), metal], 0, 1.75, 0)); o.userData.n = n; D_.add(o); return o; });

/* hedefler: çizgi, trafik ışığı, durak, damalı bitiş, viraj levhası */
const beyazM = mat('#f4f2ea', .8), cizgi = mesh(new THREE.PlaneGeometry(.45, 4).rotateX(-Math.PI / 2), beyazM, 0, .012, 0); cizgi.castShadow = false; D_.add(cizgi);
const dama = mesh(new THREE.PlaneGeometry(1.2, 8).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ roughness: .8, map: canvasTex(192, 1280, (g, w, h) => { for (let i = 0; i < 3; i++) for (let j = 0; j < 20; j++) { g.fillStyle = (i + j) % 2 ? '#17191b' : '#f1efe6'; g.fillRect(i * w / 3, j * h / 20, w / 3, h / 20); } }) }), 0, .013, YOL_O); dama.castShadow = false; D_.add(dama);
const kirmiziM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, .05, .03), toneMapped: false }), isikG = new THREE.Group(), durakG = new THREE.Group(), virG = new THREE.Group(), frenG = new THREE.Group(); D_.add(isikG, durakG, virG, frenG);
{ const d = mat('#33383c', .5, .5), k = mat('#121416', .5); isikG.add(mesh(new THREE.CylinderGeometry(.07, .09, 3.6, 18), d, 0, 1.8, 0)); const kutu = new THREE.Group(); kutu.add(mesh(new THREE.BoxGeometry(.36, 1.2, .42), k)); for (const [i, m] of [[0, kirmiziM], [1, mat('#3a2f10', .4)], [2, mat('#0f3318', .4)]]) { const l = new THREE.Mesh(new THREE.SphereGeometry(.14, 24, 16), m); l.scale.x = .4; l.position.set(-.18, .36 - i * .36, 0); kutu.add(l); } kutu.position.set(-.1, 3.1, 0); isikG.add(kutu); const yan = kutu.clone(); yan.rotation.y = Math.PI / 2; yan.position.set(0, 3.1, .3); isikG.add(yan); }
{ const d = mat('#5b646b', .4, .7), cam = new THREE.MeshPhysicalMaterial({ color: '#cfe0e4', roughness: .06, transparent: true, opacity: .3, depthWrite: false }); for (const x of [-1.5, 1.5]) durakG.add(mesh(new THREE.BoxGeometry(.09, 2.4, .09), d, x, 1.2, -.6)); durakG.add(mesh(new THREE.BoxGeometry(3.5, .1, 1.7), mat('#1d5a45', .5), 0, 2.45, -.1), mesh(new THREE.BoxGeometry(2.9, 1.7, .03), cam, 0, 1.3, -.6), mesh(new THREE.BoxGeometry(2.2, .07, .4), mat('#a9793f', .6), 0, .5, -.3)); const t = new THREE.Mesh(new THREE.PlaneGeometry(1.5, .42), new THREE.MeshStandardMaterial({ roughness: .5, map: canvasTex(384, 108, (g, w, h) => { g.fillStyle = '#f1ca75'; g.fillRect(0, 0, w, h); g.fillStyle = '#173f36'; g.font = '800 72px "Plus Jakarta Sans",Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DURAK', w / 2, h / 2 + 4); }) })); t.position.set(0, 2.72, .72); durakG.add(t); }
{ const lev = canvasTex(256, 256, g => { g.clearRect(0, 0, 256, 256); g.lineJoin = 'round'; g.beginPath(); g.moveTo(128, 26); g.lineTo(236, 218); g.lineTo(20, 218); g.closePath(); g.fillStyle = '#fbfaf4'; g.fill(); g.strokeStyle = '#c8241c'; g.lineWidth = 26; g.stroke(); g.strokeStyle = '#15181a'; g.lineWidth = 17; g.beginPath(); g.moveTo(112, 196); g.quadraticCurveTo(108, 140, 152, 128); g.stroke(); g.fillStyle = '#15181a'; g.beginPath(); g.moveTo(178, 122); g.lineTo(146, 106); g.lineTo(152, 148); g.fill(); }); const p = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshStandardMaterial({ map: lev, transparent: true, alphaTest: .4, roughness: .5, side: THREE.DoubleSide })); p.position.y = 2.1; p.rotation.y = -Math.PI / 2 + .25; p.castShadow = true; virG.add(mesh(new THREE.CylinderGeometry(.04, .04, 2.1, 12), metal, .04, 1.05, 0), p); }
{ const s = mat('#f1ca75', .5), k = mat('#e26a2c', .55); for (const z of [1.75, -5.7]) { const c = mesh(new THREE.ConeGeometry(.19, .62, 28), k, 0, .33, z), h = mesh(new THREE.CylinderGeometry(.085, .125, .16, 28), beyazM, 0, .36, z); frenG.add(c, h, mesh(new THREE.BoxGeometry(.46, .04, .46), k, 0, .02, z)); } const f = mesh(new THREE.PlaneGeometry(.22, 4).rotateX(-Math.PI / 2), s, 0, .014, 0); f.castShadow = false; frenG.add(f); }

/* yol kenarı: ağaçlar, ot, sokak lambaları (yalnız ıslak akşamda yanar) */
const bitki = createAgac(D_, { z: y => -19 - y * y * 100 }), OT = createOt(D_, { z: r => { const on = r() < .3, y = r(); return on ? 4.1 + y * 6 : -8.2 - y * y * 15; } }), ot = OT.ot, otU = OT.u;
const LM = new THREE.Group(), LS = [], LX = []; D_.add(LM); { const d = mat('#3a4147', .45, .7), cam = new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 6.2, 3.2), toneMapped: false }), hz = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: canvasTex(128, 128, g => { const q = g.createRadialGradient(64, 64, 2, 64, 64, 63); q.addColorStop(0, 'rgba(255,205,140,.95)'); q.addColorStop(.18, 'rgba(255,190,120,.34)'); q.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }) });
  const kon = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'varying vec2 u; varying vec3 n, v; void main(){ u = uv; vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying vec2 u; varying vec3 n, v; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 2.2); gl_FragColor = vec4(vec3(1., .72, .42) * .16 * e * pow(u.y, 1.7), 1.); }' });
  const kg = new THREE.CylinderGeometry(.12, 3.1, 6.6, 40, 1, true).translate(0, -3.3, 0), sm = new THREE.SpriteMaterial({ map: hz.map, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, color: new THREE.Color(1.5, 1.2, .9) });
  for (let i = 0; i < 16; i++) { const o = new THREE.Group(); o.add(mesh(new THREE.CylinderGeometry(.06, .1, 7, 14), d, 0, 3.5, 0), mesh(new THREE.BoxGeometry(.09, .09, 2.3), d, 0, 6.95, 1.1), mesh(new THREE.BoxGeometry(.24, .1, .62), d, 0, 6.95, 2.3)); const l = new THREE.Mesh(new THREE.PlaneGeometry(.17, .5).rotateX(Math.PI / 2), cam); l.position.set(0, 6.89, 2.3); const s = new THREE.Sprite(sm); s.scale.setScalar(2.6); s.position.set(0, 6.8, 2.3); const k = new THREE.Mesh(kg, kon); k.position.set(0, 6.85, 2.3); o.add(l, s, k); o.position.set(-150 + i * 24, 0, -8.5); LX.push(-150 + i * 24); LM.add(o); }
  for (let i = 0; i < 3; i++) { const s = new THREE.SpotLight('#ffbe78', 330, 26, .82, .75, 1.7); s.castShadow = false; D_.add(s, s.target); LS.push(s); } }
/* farlar, stoplar */
const farT = canvasTex(128, 128, g => { const q = g.createRadialGradient(64, 64, 2, 64, 64, 62); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.12, 'rgba(255,240,214,.75)'); q.addColorStop(.4, 'rgba(255,226,180,.13)'); q.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); });
const isle = (b) => { const o = {}; o.farM = new THREE.MeshBasicMaterial({ color: '#000', toneMapped: false }); o.stopM = new THREE.MeshBasicMaterial({ color: '#000', toneMapped: false }); o.pM = new THREE.SpriteMaterial({ map: farT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }); o.sM = new THREE.SpriteMaterial({ map: farT, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, color: '#ff2a16' }); o.kM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { g: { value: 0 } }, vertexShader: 'varying vec2 u; varying vec3 n, v; void main(){ u = uv; vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); gl_Position = projectionMatrix * p; }', fragmentShader: 'uniform float g; varying vec2 u; varying vec3 n, v; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 2.6); gl_FragColor = vec4(vec3(1., .88, .68) * g * e * pow(u.y, 2.6), 1.); }' }); o.hep = [];
  for (const z of [-.57, .57]) { const f = new THREE.Mesh(new THREE.PlaneGeometry(.3, .13).rotateY(Math.PI / 2), o.farM), s = new THREE.Mesh(new THREE.PlaneGeometry(.3, .13).rotateY(-Math.PI / 2), o.stopM), p = new THREE.Sprite(o.pM), q = new THREE.Sprite(o.sM), k = new THREE.Mesh(new THREE.CylinderGeometry(.08, 1.7, 13, 32, 1, true).translate(0, -6.5, 0).rotateZ(Math.PI / 2), o.kM); f.position.set(2.235, .75, z); s.position.set(-2.158, .79, z); p.position.set(2.32, .75, z); p.scale.setScalar(1.05); q.position.set(-2.24, .79, z); q.scale.setScalar(1.15); k.position.set(2.26, .74, z); k.rotation.z = -.035; for (const x of [f, s, p, q, k]) { x.castShadow = false; b.add(x); o.hep.push(x); } } return o; };

/* yere bırakılan izler: önceden var olan (iz dedektifi) ve Şahin'inkiler */
const NI = 620, izG = new THREE.PlaneGeometry(.462, .17).rotateX(-Math.PI / 2), izMat = (o, r) => new THREE.MeshBasicMaterial({ color: r, transparent: true, opacity: o, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), izEski = new THREE.InstancedMesh(izG, izMat(.62, '#101113'), 260), izYeni = new THREE.InstancedMesh(izG, izMat(.55, '#0c0d0e'), NI); for (const o of [izEski, izYeni]) { o.count = 0; o.frustumCulled = false; o.renderOrder = 2; D_.add(o); }
const izKoy = (o, i, p, y) => { O3.position.set(p.x, y, p.z); O3.rotation.set(0, -p.yon, 0); O3.scale.set(1, 1, 1); O3.updateMatrix(); o.setMatrixAt(i, O3.matrix); O3.rotation.set(0, 0, 0); };
let izN = 0, izSon = null;

/* ---------- arabalar ---------- */
const golgeT = canvasTex(128, 64, g => { const q = g.createRadialGradient(64, 32, 4, 64, 32, 60); q.addColorStop(0, 'rgba(0,0,0,.62)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 64); });
function araba(renk) { const c = createSahin({ color: renk, plate: '54 BFY 54' }), L = []; c.traverse(o => { if (o.isSpotLight) L.push(o); }); L.forEach(o => o.parent.remove(o)); c.traverse(o => { const m = o.material; if (o.isMesh && (m.transparent || m.map || m.metalness > .5 || (m.emissive && m.emissive.getHex()))) o.castShadow = false; }); const s = new THREE.Mesh(new THREE.PlaneGeometry(5, 2.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: golgeT, transparent: true, depthWrite: false })); s.position.y = .016; s.renderOrder = 3; c.add(s); D_.add(c); const u = c.userData; return { c, u, y0: u.body.position.y, on: u.wheelPivots.filter(p => p.position.x > 0) }; }
const ben = araba('#f1f0e9'), ceki = araba('#367486'); ceki.c.visible = false; const ISK = isle(ben.u.body), farS = new THREE.SpotLight('#ffe9c4', 0, 60, .42, .7, 1.5); D_.add(farS, farS.target); const halat = mesh(new THREE.CylinderGeometry(.022, .022, 1, 10), mat('#e2b64a', .7)); D_.add(halat);

/* ---------- sahne kurulumu ---------- */
let sonS = null;
function kurSahne(S) {
  sonS = S; const vir = !!S.R, yay = vir ? S.R * S.aci * Math.PI / 180 : 0, xs = []; if (!vir) xs.push(-160, 0, 160, 360); else { for (let x = -120; x < S.D; x += 20) xs.push(x); for (let x = S.D; x < S.D + yay; x += Math.max(.6, S.R * .025)) xs.push(x); xs.push(S.D + yay, S.D + yay + 60, S.D + yay + 180); }
  serit(cak, S, YOL_O - 5.7, YOL_O + 5.7, -.012, xs); serit(yol, S, YOL_O - YOL_E / 2, YOL_O + YOL_E / 2, 0, xs);
  const isl = !!S.islak; F.hava(isl ? 'yagmur' : 'aksam'); islU.uIsl.value = isl ? 1 : 0; asfM.color.set(isl ? '#cfd3d8' : '#e8e2d8'); LM.visible = isl; LS.forEach(l => { l.visible = isl; }); farS.visible = isl; ISK.hep.forEach(o => { o.visible = isl || o.material === ISK.stopM || o.material === ISK.sM; }); ot.visible = !S.R; otU.uOt.value = isl ? .5 : 1; cim.material.color.set(isl ? '#93a47c' : '#dbe596'); if (bitki.ready) bitki.theme(isl); LM.children.forEach((o, k) => { o.visible = !S.R || LX[k] < S.D - 6; });
  bar.visible = !vir; D_.rotation.z = Math.asin(S.egim || 0); const duz = S.tur === 'hizlan', isk = S.tur === 'fren';
  dama.visible = duz && !(S.ceki && S.ceki.ip); dama.position.x = S.D + .6; cizgi.visible = isk || S.tur === 'durak'; cizgi.position.x = S.D + .3; isikG.visible = isk; isikG.position.set(S.D + .9, 0, -6.75); durakG.visible = S.tur === 'durak'; durakG.position.set(S.D - 2.2, 0, -7.1); virG.visible = vir; virG.position.set((S.D || 0) - 22, 0, 3); frenG.visible = S.ayar.some(a => a.k === 'd');
  LV.forEach(o => { const x = S.D - o.userData.n; o.visible = S.tur !== 'sabit' && S.tur !== 'iz' && !S.gor && !(S.ceki && S.ceki.ip) && x > -20; if (o.visible) o.position.set(x, 0, vir ? -8.3 : -8.1); });
  let i = 0; if (vir) for (let x = S.D - 60; x < S.D + yay + 40 && i < 58; x += 6) for (const z of [YOL_O - 5.2, YOL_O + 5.2]) { const p = nokta(S, x, z); O3.position.set(p.x, .47, p.z); O3.updateMatrix(); kenar.setMatrixAt(i, O3.matrix); O3.position.y = .78; O3.updateMatrix(); kenK.setMatrixAt(i++, O3.matrix); } kenar.count = kenK.count = i; kenar.instanceMatrix.needsUpdate = kenK.instanceMatrix.needsUpdate = true;
  i = 0; if (S.tur === 'iz') for (let x = S.D - S.iz; x < S.D; x += .46) for (const z of [-.68, .68]) if (i < 260) izKoy(izEski, i++, { x: x + .2, z, yon: 0 }, .018); izEski.count = i; izEski.instanceMatrix.needsUpdate = true; izN = 0; izYeni.count = 0; izSon = null; ceki.c.visible = halat.visible = !!S.ceki; kam = null;
}

/* ---------- kamera: araba, kumandanın üstündeki boşlukta kalır ---------- */
const TH = Math.tan(17 * Math.PI / 180); let kam = null, sabit = null, ofs = '', bakV = null, bakT = 0;
function kamera(dt, S, q, n) {
  const a = G.alan(), w = a.w, h = a.h, orta = G.durum === 'play' ? (a.ust + a.alt) / 2 : h * .5, k = [w, h, orta | 0].join(); if (k !== ofs) { ofs = k; camera.setViewOffset(w, h, 0, Math.round(h / 2 - orta), w, h); }
  const asp = w / h, L = Math.max(11.6, 4 / (TH * asp)), sur = G.s.faz === 'sur' || G.s.faz !== 'ayar' || G.s.yeni, d = N.deger(S, G.s.v), v0 = String(G.s.v); if (bakV !== null && bakV !== v0 && !sur) bakT = 1; if (sur || sonS !== S) bakT = 0; bakV = v0;
  let p, l; const cs = Math.cos(n.yon), sn = Math.sin(n.yon), yerel = (x, y, z) => new V3(n.X + x * cs - z * sn, y, n.Z + x * sn + z * cs), M = S.tur === 'iz' ? S.D - S.iz : bakT && d.d !== undefined ? S.D - d.d : null;
  if (G.durum === 'start') { const t = performance.now() / 9000; p = yerel(5.6 + Math.sin(t) * .8, 1.75, L * .62); l = yerel(-1.4, .7, 0); }
  else if (!sur && M !== null) { p = new V3(M - 7 / Math.min(1, asp), 2.7, 3.4); l = new V3(M + 9, .3, -.6); }
  else if (!sur) { const kk = Math.max(1, .95 / asp); p = yerel(-10.4 * kk, 2.9, 4.2 * Math.min(1, asp)); l = yerel(6, .7, -.6); }
  else if (S.R && q.x > S.D - 26) { const kk = Math.max(1, .8 / asp); p = yerel(-13.5 * kk, 5.4 * kk, -3.2); l = yerel(3, .4, .3); }
  else { const c = S.ceki ? 1.5 : 1, gn = asp > 1 ? 1 : .6; p = yerel(S.ceki ? 1 : 3.4 * gn, 2 + L * .045, L * .95 * c); l = yerel(S.ceki ? -3.2 * gn : -.1, .8, 0); }
  // savrulunca kamera virajda kalır, uzaklaşan arabaya bakar
  if (sur && G.suren().kay && (q.faz === 'kay' || q.faz === 'dur')) { sabit = sabit || camera.position.clone().add(new V3(0, 1.4, 0)); p = sabit.clone(); l = yerel(-2, .6, 0); } else sabit = null;
  // arabayla birlikte taşınan çerçevede yumuşat: hızlı giderken kamera geride kalmasın
  const o = new V3(n.X, 0, n.Z); p.sub(o); l.sub(o); if (!kam || G.durum === 'start' && dt > .5) kam = { p: p.clone(), l: l.clone(), o: o.clone() }; if (M !== null && !sur) { kam.p.add(kam.o).sub(o); kam.l.add(kam.o).sub(o); } kam.o = o.clone(); const e = 1 - Math.exp(-dt * (sur ? 4.2 : 3.2)); kam.p.lerp(p, e); kam.l.lerp(l, e);
  camera.position.copy(kam.p).add(o).applyMatrix4(D_.matrixWorld); camera.lookAt(kam.l.clone().add(o).applyMatrix4(D_.matrixWorld));
}

/* ---------- kare ---------- */
const _a = new V3(), _b = new V3(), pf = (x, y, z, vx, vy, vz, o) => { _a.set(x, y, z).applyMatrix4(D_.matrixWorld); W.puff(_a, _b.set(vx, vy, vz), o); };
let sonX = 0, zam = 0, kilX = 0, teker = 0, cTek = 0, cSon = 0;
function frame(dt) {
  zam += dt; const S = G.s.S, q = G.an(), r = G.suren(); if (S !== sonS) kurSahne(S); D_.updateMatrixWorld();
  const sur = G.s.faz === 'sur', n = N.yer(S, q.x - 2.12, r), dx = Math.abs(q.x - sonX) > 30 ? 0 : q.x - sonX; sonX = q.x; if (q.faz !== 'fren' && q.faz !== 'kay') teker -= dx / .303;
  const kayT = q.faz === 'kay' ? q.t - r.h.P.find(p => p.faz === 'kay').t0 : r.kay && q.faz === 'dur' ? 9 : 0, sapma = r.kay ? Math.min(.95, kayT * .55) : 0, yuk = (S.yuk || 0) + (N.deger(S, G.s.v).yuk || 0), dal = q.a > .05 || q.a < -.05 ? q.a : 0;
  ben.c.position.set(n.X, 0, n.Z); ben.c.rotation.y = -(n.yon + sapma); const B = ben.u.body, e = 1 - Math.exp(-dt * 7); B.rotation.z = lerp(B.rotation.z, clamp(dal, -8, 5) * .0062 + yuk * .000022, e); B.rotation.x = lerp(B.rotation.x, q.F.yan ? -Math.min(.05, r.v * r.v / S.R * .0055) : 0, e); B.position.y = lerp(B.position.y, ben.y0 - yuk * .00006, e) + (sur ? Math.sin(zam * 23) * .0016 * Math.min(1, q.v / 12) : 0);
  ben.u.wheels.forEach(w => { w.rotation.z = teker; }); const don = S.R && (q.faz === 'viraj' || q.faz === 'kay') ? -Math.atan(2.48 / S.R) * (q.faz === 'kay' ? 2 : 1) : 0; ben.on.forEach(p => { p.rotation.y = lerp(p.rotation.y, don, 1 - Math.exp(-dt * 8)); });
  if (S.ceki) { const cx = G.cekilen(q), d2 = Math.abs(cx - cSon) > 30 ? 0 : cx - cSon; cSon = cx; cTek -= d2 / .303; ceki.c.position.set(cx - 2.12, 0, 0); ceki.u.wheels.forEach(w => { w.rotation.z = cTek; }); halat.visible = !q.p.kopuk; if (halat.visible) W.orient(halat, new V3(q.x - 4.3, .42, 0), new V3(cx + .02, .42, 0)); }
  { const d = N.deger(S, G.s.v).d; if (d !== undefined) frenG.position.x = S.D - d; }
  // lastik izi, duman ve su
  if (sur && (q.faz === 'fren' || q.faz === 'kay') && q.v > .3) {
    if (izSon === null || izSon > q.x) izSon = q.x - 3.3; const kil = Math.floor((q.x - 3.3 - izSon) / .46); for (let i = 1; i <= kil && izN < NI - 2; i++) { const x = izSon + i * .46, u = N.yer(S, x, r); for (const z of [-.68, .68]) izKoy(izYeni, izN++, { x: u.X - z * Math.sin(u.yon), z: u.Z + z * Math.cos(u.yon), yon: u.yon }, .02); } if (kil > 0) { izSon += kil * .46; izYeni.count = izN; izYeni.instanceMatrix.needsUpdate = true; }
    if (Math.random() < dt * 34) for (const z of [-.72, .72]) pf(n.X - 1.4 * Math.cos(n.yon) - z * Math.sin(n.yon), .12, n.Z - 1.4 * Math.sin(n.yon) + z * Math.cos(n.yon), q.v * .25, .5, (Math.random() - .5) * .8, { color: S.islak ? '#dfe9ee' : '#c9c8c4', size: S.islak ? .22 : .34, grow: 2.6, life: .9, drag: 1.6, op: S.islak ? .2 : .3 });
  } else if (sur) { izSon = null; if (S.islak && q.v > 4 && Math.random() < dt * 30) for (const z of [-.72, .72]) pf(n.X - 1.7 * Math.cos(n.yon) - z * Math.sin(n.yon), .1, n.Z - 1.7 * Math.sin(n.yon) + z * Math.cos(n.yon), q.v * .55, .9, 0, { color: '#e4edf1', size: .16, grow: 3, life: .55, drag: 1.5, op: .22 }); if (q.a > .5 && q.v < 9 && Math.random() < dt * 13) pf(n.X - 2.2, .3, .5, -.8, .25, 0, { color: '#cfcfcb', size: .14, grow: 3, life: .9, drag: 1.6, op: .2 }); }
  kamera(dt, S, q, n); _a.set(n.X, 0, n.Z).applyMatrix4(D_.matrixWorld); sun.target.position.copy(_a); sun.position.copy(W.sunDir).multiplyScalar(95).add(_a);
  // ışıklar: fren yapınca stoplar parlar; yağmurda farlar ve en yakın üç sokak lambası yanar
  const fr = q.faz === 'fren' || q.faz === 'kay' || (sur && q.a < -.6), isl = !!S.islak; ISK.stopM.color.setRGB(fr ? 9 : isl ? 1.5 : 0, fr ? .5 : isl ? .06 : 0, fr ? .22 : isl ? .03 : 0); ISK.stopM.visible = fr || isl; ISK.sM.opacity = fr ? (isl ? 1 : .55) : isl ? .22 : 0;
  if (isl) { ISK.farM.color.setRGB(11, 9.4, 7); ISK.kM.uniforms.g.value = .2; const cs = Math.cos(n.yon + sapma), sn = Math.sin(n.yon + sapma); farS.intensity = 260; farS.position.set(n.X + 2.4 * cs, .78, n.Z + 2.4 * sn); farS.target.position.set(n.X + 18 * cs, -.2, n.Z + 18 * sn); const y = LX.map((x, i) => [Math.abs(x - n.X - 4), i]).sort((a, b) => a[0] - b[0]); LS.forEach(l => { l.intensity = 0; }); for (let i = 0; i < 3; i++) { const k = y[i][1], l = LS[k % 3]; if (!LM.children[k].visible) continue; l.position.set(LX[k], 6.8, -6.2); l.target.position.set(LX[k], 0, -4.4); l.intensity = 330 * clamp((44 - y[i][0]) / 10, 0, 1); } }
  islU.uT.value = zam % 600; otU.uX.value = n.X; otU.uR.value = zam; if (bitki.ready) bitki.update(camera, performance.now());
  { const ic = G.s.faz === 'ayar' && !sur, L = camera.position.distanceTo(_a); F.kare(dt, { cisim: ben.c, zaman: zam % 600, hiz: sur ? .32 : 0, odak: G.durum === 'start' ? [L * .5, L + 5, .012] : ic ? [2.2, 70, .004] : [L * .42, L + 12, .0055] }); }
  if (cizilsin(dt, S, q)) { if (S.islak && (kad < 3 || (sayac = (sayac + 1) % 3) === 0)) { F.ayna.gizle = [yol, cak, cim, ot, izEski, izYeni, F.yag]; F.ayna.ciz(new THREE.Color('#1c2736')); } W.frame(dt); }
}

/* ---------- akıcılık: değişmeyen kare yeniden çizilmez, yavaş cihazda çözünürlük erken düşer ---------- */
const son = { p: new V3(), q: new THREE.Quaternion(), k: '', t: 0, c: 0 }, KAD = 'bfy_sahin_kalite', menuE = document.getElementById('menu'), TAM = W.Q.dpr;
let sayac = 0, kad = 0, olcN = 0, olcT = 0, onceki = 0, olcB = performance.now() + 2500;
W.onResize = () => { son.c = -1e9; };
function cizilsin(dt, S, q) {
  const t = performance.now(), kare = dt === .001;   // .001: paylaşım kartı görüntüyü hemen okur
  const k = G.durum + G.s.faz + G.s.v + q.x.toFixed(4) + q.faz + (S.yuk || 0);
  if (k !== son.k || son.p.distanceToSquared(camera.position) > 1e-7 || Math.abs(son.q.dot(camera.quaternion)) < .99999995) { son.k = k; son.t = t; son.p.copy(camera.position); son.q.copy(camera.quaternion); }
  if (S.islak && !kare) son.t = t; const menu = !menuE.hidden, ara = kare ? 0 : menu ? innerWidth <= 760 ? 150 : 30 : t - son.t > 1800 ? 500 : 0;
  if (ara && t - son.c < ara) { onceki = 0; return false; }
  son.c = t; if (!ara && !kare) olc(t); else onceki = 0; return true;
}
function kademe(n) { kad = n; F.kalite(n); W.Q.dpr = Math.min(TAM, [9, 1.25, 1, .85][n]); W.bloomPass.enabled = n < 2 && W.Q.level > 0; W.renderer.setPixelRatio(W.Q.dpr); W.resize(); }
function olc(t) {
  if (onceki && t > olcB && t - onceki < 1000) { olcN++; olcT += t - onceki; } onceki = t; if (olcT < 2000) return;
  const ort = olcT / olcN; olcN = olcT = 0; if (ort > 24 && kad < 3 && !W.Q.elle) { kademe(kad + 1); olcB = t + 600; try { localStorage.setItem(KAD, JSON.stringify([Math.min(kad, 2), Date.now()])); } catch (e) { } }
}
W.Q.elle = W.Q.locked; W.Q.locked = true; if (!W.Q.elle) try { const [n, z] = JSON.parse(localStorage.getItem(KAD) || '[0,0]'); if (n > 0 && Date.now() - z < 6048e5) kademe(Math.min(2, n | 0)); } catch (e) { }
const _p = new V3(), proj = (x, y, z) => W.toScreen(_p.set(x, y, z));
const eski = G.on; G.on = (t, a) => { eski && eski(t, a); if (t === 'kalk') { izN = 0; izYeni.count = 0; izSon = null; } if (t === 'sahne') { sonS = null; bakT = 0; bakV = null; } };
W.loadEnv('alps').then(async () => {
  try { await bitki.load(W.renderer); } catch (e) { console.warn(e); } W.renderer.initTexture(asfT);
  for (const n of LV) W.renderer.initTexture(sayi(n.userData.n)); kurSahne(G.s.S); frame(.001); const G_ = [ceki.c, halat, isikG, durakG, virG, frenG, dama, cizgi]; G_.forEach(o => { o.visible = true; });
  try { if (W.prewarm) await W.prewarm([]); } catch (e) { console.warn(e); } sonS = null; kam = null; canvas.style.opacity = 1; window.BFY_R3D = { ready: true, frame, proj };
}).catch(e => console.error(e));
window.__r3d = { F, W, scene, camera, ben, ceki };
