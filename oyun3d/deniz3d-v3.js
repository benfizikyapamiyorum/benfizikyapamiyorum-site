// BFY · Denizaltı Kaptanı — 3B görüntü katmanı (su altı, 1 birim = 1 metre). Fizik deniz-fizik.js, akış deniz-oyun.js.
import { createSinema } from '../sim3d/sinema.js?v=1';
import { THREE, createWorld, canvasTex, clamp, lerp, rng, isMobile } from '../sim3d/bfy3d-core.js?v=7';
const G = window.BFY_GAME; if (!G) throw new Error('oyun yok');
const stage = document.getElementById('stage'), canvas = document.createElement('canvas'); canvas.id = 'g3d'; stage.insertBefore(canvas, stage.firstChild);
canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s';
const W = createWorld({ stage, canvas, fov: 40, near: .1, far: 600, shadowBox: 26, shadowFar: 120, bloom: [.38, .5, .95] });
const { scene, camera, sun, hemi, renderer } = W; W.orbit.enabled = false; const V3 = THREE.Vector3, R = rng(7);
const mat = (color, roughness = .6, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
const mesh = (geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };

/* ---------- su: renk özkütleyle, ışık derinlikle değişir ---------- */
const SU = [[1000, new THREE.Color('#12666a')], [1030, new THREE.Color('#0c5380')], [1100, new THREE.Color('#3b4f7c')]], fogC = SU[0][1].clone(), hedefC = new THREE.Color(), uSis = { value: .02 }, uKost = { value: .55 };
scene.fog = new THREE.FogExp2(fogC, .02); scene.fog.color = fogC; scene.background = fogC;
const envT = canvasTex(512, 256, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#b9ecff'); q.addColorStop(.47, '#1d7596'); q.addColorStop(.53, '#1d7596'); q.addColorStop(1, '#04202e'); g.fillStyle = q; g.fillRect(0, 0, w, h); const s = g.createRadialGradient(w / 2, 0, 0, w / 2, 0, h * .55); s.addColorStop(0, 'rgba(255,255,255,.95)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h * .6); });
envT.mapping = THREE.EquirectangularReflectionMapping; scene.environment = W.pmrem.fromEquirectangular(envT).texture; scene.environmentIntensity = .9; hemi.color.set('#9fd8e6'); hemi.groundColor.set('#31504a'); hemi.intensity = 1;
sun.color.set('#d8f4ff'); sun.intensity = 2.6; W.sunDir.set(.28, 1, .35).normalize();

const uTime = { value: 0 }, uScroll = { value: 0 };
const CAUSTIC = `
float caust(vec2 p, float t){ p = mod(p * 6.28318, 6.28318) - 250.; vec2 i = p; float c = 1.;
  for (int n = 0; n < 4; n++) { float tt = t * (1. - (3.5 / float(n + 1))); i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1. / length(vec2(p.x / (sin(i.x + tt) / .005), p.y / (cos(i.y + tt) / .005))); }
  c /= 4.; c = 1.17 - pow(c, 1.4); return pow(abs(c), 8.); }`;

/* ---------- deniz tabanı ---------- */
const PERIOD = 52;
const sandTex = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#b79f78'; g.fillRect(0, 0, w, h); const r = rng(3);
  for (let y = 0; y < h; y += 2) { const a = .05 + .05 * Math.sin(y * .09) + .04 * Math.sin(y * .23 + 1); g.fillStyle = `rgba(70,52,30,${a})`; g.fillRect(0, y, w, 2); }
  for (let i = 0; i < 16000; i++) { const v = 120 + r() * 110; g.fillStyle = `rgba(${v},${v * .9},${v * .7},${.25 + r() * .35})`; g.fillRect(r() * w, r() * h, 1 + r() * 1.6, 1 + r() * 1.6); }
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${60 + r() * 40},${50 + r() * 30},${40},.5)`; g.beginPath(); g.ellipse(r() * w, r() * h, 1.5 + r() * 3, 1 + r() * 2, r() * 3, 0, 6.28); g.fill(); }
}, { repeat: [1, 1] });
const sandMat = new THREE.MeshStandardMaterial({ map: sandTex, roughness: .95, metalness: 0, color: '#c9d6d0', envMapIntensity: .5 });
sandMat.onBeforeCompile = sh => {
  sh.uniforms.uTime = uTime; sh.uniforms.uScroll = uScroll; sh.uniforms.uKost = uKost;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP; uniform float uTime, uScroll, uKost;' + CAUSTIC)
    .replace('#include <map_fragment>', `vec2 sq = vec2(vWP.x + uScroll, vWP.z); vec4 sampledDiffuseColor = texture2D(map, sq / 6.5); diffuseColor *= sampledDiffuseColor;`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      float cs = caust(sq / 11., uTime * .55) + .6 * caust(sq / 7.3 + .37, uTime * .7 + 2.);
      totalEmissiveRadiance += diffuseColor.rgb * vec3(.75, .95, 1.) * cs * uKost * smoothstep(-60., -8., vWP.z);`);
};
const bedGeo = new THREE.PlaneGeometry(PERIOD * 5, 320, 200, 140).rotateX(-Math.PI / 2);
{ const p = bedGeo.attributes.position, T = Math.PI * 2 / PERIOD;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 100;
    const dune = Math.sin(x * T + z * .07) * .7 + Math.sin(x * T * 2 + 1.3 + z * .13) * .35 + Math.sin(x * T * 5 + z * .5) * .12;
    const back = clamp((-z - 6) / 50, 0, 1);            // arkada tepeler yükselir, oyun alanı düz
    p.setY(i, dune * (.25 + back * 1.6) + Math.min(back * back * 7, 9) - (z > 2 ? (z - 2) * .12 : 0)); p.setZ(i, z); }
  bedGeo.computeVertexNormals(); }
const bed = new THREE.Mesh(bedGeo, sandMat); bed.receiveShadow = true; scene.add(bed);

/* ---------- su yüzeyi (alttan): parlak dalgalar, Snell penceresi ---------- */
const surfMat = new THREE.ShaderMaterial({ uniforms: { uTime, uScroll, uFog: { value: fogC }, uSis }, side: THREE.DoubleSide, fog: false,
  vertexShader: `varying vec3 vWP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `varying vec3 vWP; uniform float uTime, uScroll; uniform vec3 uFog; uniform float uSis; ${CAUSTIC}
    void main(){ vec2 q = vec2(vWP.x + uScroll, vWP.z); float c = caust(q / 9., uTime * .5) * .8 + caust(q / 4.1 + .2, uTime * .8) * .5;
      float d = length(vWP - cameraPosition); float win = exp(-d * .018);
      vec3 col = mix(vec3(.05, .30, .42), vec3(.22, .60, .72), win * .8) + vec3(.8, .95, 1.) * c * c * (.25 + win * 1.1);
      col = mix(uFog, col, exp(-d * d * uSis * uSis));
      gl_FragColor = vec4(col, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
const surf = new THREE.Mesh(new THREE.PlaneGeometry(420, 260).rotateX(Math.PI / 2), surfMat); surf.position.set(0, 0, -90); scene.add(surf);

/* ---------- ışık hüzmeleri (god rays) ---------- */
const rayTex = canvasTex(64, 256, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(255,255,255,1)'); v.addColorStop(.5, 'rgba(255,255,255,.35)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'destination-in'; const hz = g.createLinearGradient(0, 0, w, 0); hz.addColorStop(0, 'rgba(0,0,0,0)'); hz.addColorStop(.5, 'rgba(0,0,0,1)'); hz.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = hz; g.fillRect(0, 0, w, h); });
const rays = [];
for (let i = 0; i < 16; i++) { const m = new THREE.MeshBasicMaterial({ map: rayTex, color: new THREE.Color('#bff0ff'), transparent: true, opacity: .1, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide });
  const w = 1.6 + R() * 4, h = 26 + R() * 18, r = new THREE.Mesh(new THREE.PlaneGeometry(w, h).translate(0, -h / 2, 0), m);
  r.userData = { x0: R() * 120 - 60, z: -4 - R() * 42, ph: R() * 6.28, sp: .3 + R() * .5, op: .05 + R() * .09 };
  r.rotation.z = -.28 + R() * .08; r.position.set(0, .1, r.userData.z); scene.add(r); rays.push(r); }

/* ---------- yosun ormanı (kelp) — gövde tepesi akıntıda salınır ---------- */
const kelpTex = canvasTex(64, 256, (g, w, h) => { g.clearRect(0, 0, w, h);
  for (let y = 0; y < h; y += 14) { const s = 1 - y / h * .35; g.fillStyle = `rgb(${70 + y * .15},${95 + y * .2},${40})`; g.beginPath(); g.ellipse(w / 2 + (y % 28 ? 9 : -9), y + 8, 12 * s, 8, (y % 28 ? .5 : -.5), 0, 6.28); g.fill(); }
  g.fillStyle = '#4b5a26'; g.fillRect(w / 2 - 2, 0, 4, h); });
const kelpMat = new THREE.MeshStandardMaterial({ map: kelpTex, alphaTest: .5, side: THREE.DoubleSide, roughness: .7, color: '#c8dc8a', envMapIntensity: .6, emissive: new THREE.Color('#1c2c10') });
kelpMat.onBeforeCompile = sh => { sh.uniforms.uTime = uTime;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      { float ph = instanceMatrix[3].z * 1.7 + instanceMatrix[3].x * .9; float k = uv.y * uv.y;
        transformed.x += (sin(uTime * 1.1 + ph + uv.y * 2.2) * .35 + .25) * k; transformed.z += cos(uTime * .8 + ph) * .2 * k; }`); };
const KN = isMobile ? 70 : 130, KSPAN = 160;
const kelp = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.5, 1, 1, 10).translate(0, .5, 0), kelpMat, KN); kelp.frustumCulled = false; scene.add(kelp);
const kelpD = []; for (let i = 0; i < KN; i++) { const band = R(); kelpD.push({ x0: R() * KSPAN, z: band < .15 ? 3 + R() * 3 : -3 - Math.pow(R(), .7) * 50, h: band < .15 ? 1.5 + R() * 2 : 3 + R() * 9, ry: (R() - .5) * 1.1 }); }
/* kayalar (gerçek taranmış model) */
const rocks = [];
W.gltf('models/boulder_01/boulder_01_lo.gltf').then(sc => { const src = []; sc.traverse(o => { if (o.isMesh) src.push(o); });
  const box = new THREE.Box3().setFromObject(sc), sz = box.getSize(new THREE.Vector3()), base = 1 / Math.max(sz.x, sz.z);
  for (let i = 0; i < (isMobile ? 12 : 20); i++) { const g = new THREE.Group(); const c = sc.clone(); g.add(c);
    c.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.material = o.material.clone(); o.material.color.set('#8fa4a0'); o.material.envMapIntensity = .5; } });
    const s = (1.6 + R() * 5.5) * base, z = i < 3 ? 2 + R() * 2 : -3 - R() * 40; g.scale.set(s * (1 + R() * .6), s * (.6 + R() * .6), s * (1 + R() * .5)); g.rotation.y = R() * 6;
    g.userData = { x0: R() * KSPAN, z, sink: box.min.y * g.scale.y }; scene.add(g); rocks.push(g); } });
/* deniz karı (plankton) */
const SNOW = isMobile ? 700 : 1400, snowG = new THREE.BufferGeometry(), snowP = new Float32Array(SNOW * 3), snowD = [];
for (let i = 0; i < SNOW; i++) snowD.push([R() * 100, R() * 60, -45 + R() * 70, .05 + R() * .25]);
snowG.setAttribute('position', new THREE.BufferAttribute(snowP, 3));
const snow = new THREE.Points(snowG, new THREE.PointsMaterial({ map: W.dropTex, size: .09, color: '#cfefff', transparent: true, opacity: .55, depthWrite: false, sizeAttenuation: true })); snow.frustumCulled = false; scene.add(snow);

/* ---------- denizaltı (eski modelin 1,55 katı: 4,5 m boy, yaklaşık 10 m³) ---------- */
const sub = new THREE.Group(); scene.add(sub);
const paint = new THREE.MeshPhysicalMaterial({ color: '#f4b31a', roughness: .38, metalness: .15, clearcoat: 1, clearcoatRoughness: .25, envMapIntensity: 1.1 });
const dark = new THREE.MeshStandardMaterial({ color: '#2b3238', roughness: .5, metalness: .6 });
const steel = new THREE.MeshStandardMaterial({ color: '#b8c4cc', roughness: .28, metalness: .95 });
const prof = [[0, -1.46], [.12, -1.42], [.25, -1.3], [.42, -1.05], [.55, -.7], [.6, -.35], [.6, .55], [.57, .9], [.5, 1.12], [.38, 1.3], [.22, 1.41], [0, 1.46]].map(([r, y]) => new THREE.Vector2(r, y));
const hullGeo = new THREE.LatheGeometry(prof, 48).rotateZ(-Math.PI / 2);
const hull = new THREE.Mesh(hullGeo, paint); hull.castShadow = true; sub.add(hull);
// koyu şerit (su hattı) ve kaynak halkaları
for (const x of [-.75, -.05, .65]) { const b = new THREE.Mesh(new THREE.TorusGeometry(.598, .012, 6, 48).rotateY(Math.PI / 2), dark); b.position.x = x; sub.add(b); }
// kule
const sailSh = new THREE.Shape(); sailSh.moveTo(-.42, 0); sailSh.lineTo(-.32, .42); sailSh.quadraticCurveTo(-.25, .5, -.1, .5); sailSh.lineTo(.26, .5); sailSh.quadraticCurveTo(.4, .48, .44, .3); sailSh.lineTo(.5, 0); sailSh.closePath();
const sail = new THREE.Mesh(new THREE.ExtrudeGeometry(sailSh, { depth: .26, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 3, curveSegments: 10 }).translate(0, 0, -.13), paint);
sail.position.set(.15, .5, 0); sail.castShadow = true; sub.add(sail);
const peri = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, .42, 10), steel); peri.position.set(.3, 1.15, 0); sub.add(peri);
const periH = new THREE.Mesh(new THREE.BoxGeometry(.12, .05, .05), steel); periH.position.set(.34, 1.36, 0); sub.add(periH);
const ant = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, .3, 6), dark); ant.position.set(0, 1.12, 0); sub.add(ant);
const antL = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, .4, .3), toneMapped: false })); antL.position.set(0, 1.28, 0); sub.add(antL);
// kule dümenleri ve kıç kanatları
const fin = (w, h, t) => new THREE.Mesh(new THREE.BoxGeometry(w, h, t), paint);
for (const z of [-1, 1]) { const f = fin(.3, .025, .34); f.position.set(.22, .78, z * .3); sub.add(f); }
for (const a of [0, 1, 2, 3]) { const f = fin(.42, .03, .5); f.geometry.translate(0, 0, .25); f.position.set(-1.12, 0, 0); f.rotation.x = a * Math.PI / 2; sub.add(f); }
// pervane (kanallı)
const prop = new THREE.Group(); prop.position.x = -1.5; sub.add(prop);
prop.add(new THREE.Mesh(new THREE.SphereGeometry(.08, 16, 12).scale(1.4, 1, 1), steel));
for (let i = 0; i < 5; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(.03, .34, .11).translate(0, .19, 0), steel); b.rotation.x = i * Math.PI * 2 / 5; b.rotateY(.5); prop.add(b); }
const duct = new THREE.Mesh(new THREE.TorusGeometry(.44, .05, 10, 40).rotateY(Math.PI / 2), dark); duct.position.x = -1.5; sub.add(duct);
const ductIn = new THREE.Mesh(new THREE.CylinderGeometry(.44, .44, .16, 40, 1, true).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#39424a', metalness: .7, roughness: .4, side: THREE.DoubleSide })); ductIn.position.x = -1.5; sub.add(ductIn);
for (const a of [Math.PI / 4, -Math.PI / 4, 3 * Math.PI / 4, -3 * Math.PI / 4]) { const st = new THREE.Mesh(new THREE.BoxGeometry(.03, .2, .03), dark); st.position.set(-1.46, Math.sin(a) * .3, Math.cos(a) * .3); st.rotation.x = -a + Math.PI / 2; sub.add(st); }
// lombozlar (içeride sıcak ışık)
const winMat = new THREE.MeshStandardMaterial({ color: '#10222c', emissive: new THREE.Color('#ffc979'), emissiveIntensity: 1.2, roughness: .05, metalness: .2, envMapIntensity: 2 });
for (const x of [-.45, 0, .45]) { const r = new THREE.Mesh(new THREE.TorusGeometry(.12, .025, 8, 28), steel); r.position.set(x, .05, .585); sub.add(r);
  const g = new THREE.Mesh(new THREE.CircleGeometry(.11, 24), winMat); g.position.set(x, .05, .583); sub.add(g); }
// ön gözlem kubbesi
const dome = new THREE.Mesh(new THREE.SphereGeometry(.3, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(-Math.PI / 2), new THREE.MeshPhysicalMaterial({ color: '#8fe8ff', roughness: .02, metalness: 0, transmission: 0, transparent: true, opacity: .55, envMapIntensity: 2.5, clearcoat: 1 }));
dome.position.set(1.3, .1, 0); sub.add(dome);
// balast tankı camı: su seviyesi = balast oranı (yan tarafta)
const tankBg = new THREE.Mesh(new THREE.PlaneGeometry(.95, .17), new THREE.MeshBasicMaterial({ color: '#0a1d2a' })); tankBg.position.set(-.1, -.28, .56); tankBg.rotation.x = -.45; sub.add(tankBg);
const tankFill = new THREE.Mesh(new THREE.PlaneGeometry(.91, .13).translate(.455, 0, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(.25, 1.1, 2.6), toneMapped: false }));
tankFill.position.set(-.555, -.28, .562); tankFill.rotation.x = -.45; sub.add(tankFill);
const decal = new THREE.Mesh(new THREE.PlaneGeometry(.62, .16), new THREE.MeshBasicMaterial({ map: canvasTex(256, 64, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#10222c'; g.font = '900 46px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BFY-9', w / 2, h / 2 + 2); }), transparent: true }));
decal.position.set(.85, .3, .5); decal.rotation.y = .5; sub.add(decal);
// farlar + hacimsel ışık konisi
const lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 4.6, 3.6), toneMapped: false });
for (const z of [-.22, .22]) { const l = new THREE.Mesh(new THREE.CircleGeometry(.06, 16), lampM); l.position.set(1.36, -.18, z); l.rotation.y = Math.PI / 2 + z * 1.6; sub.add(l); }
const spot = new THREE.SpotLight('#fff2d6', 90, 34, .42, .5, 1.6); spot.position.set(1.4, -.1, 0); sub.add(spot); sub.add(spot.target); spot.target.position.set(10, -1.2, 0);
const beamTex = canvasTex(8, 256, (g, w, h) => { const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(0, 'rgba(255,255,255,.95)'); v.addColorStop(.35, 'rgba(255,255,255,.35)'); v.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = v; g.fillRect(0, 0, w, h); });
const beam = new THREE.Mesh(new THREE.ConeGeometry(2.1, 11, 32, 1, true).translate(0, -5.5, 0).rotateZ(Math.PI / 2), new THREE.MeshBasicMaterial({ map: beamTex, color: new THREE.Color('#fff0cf'), transparent: true, opacity: .05, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
beam.position.set(1.38, -.15, 0); beam.rotation.z = -.1; sub.add(beam);
const subLight = new THREE.PointLight('#ffd9a0', 6, 6, 2); subLight.position.set(0, .2, 1.5); sub.add(subLight);
// yanıp sönme yalnız gövdeye: ışıklar gizlenirse ışık sayısı değişir ve tüm malzemeler yeniden derlenir
const subBody = sub.children.filter(o => !o.isLight && o !== spot.target);
sub.scale.setScalar(1.55);
// far ışığı: koninin kenarı yumuşak, ucu soluk
beam.material = new THREE.ShaderMaterial({ uniforms: { uG: { value: .3 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
  vertexShader: `varying vec3 vN, vV; varying float vL; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vL = clamp(position.x / 11., 0., 1.); gl_Position = projectionMatrix * mv; }`,
  fragmentShader: `varying vec3 vN, vV; varying float vL; uniform float uG; void main(){ float k = pow(abs(dot(normalize(vN), normalize(vV))), 2.2); gl_FragColor = vec4(vec3(1., .93, .78), k * uG * pow(1. - vL, 1.7)); }` });
 tankBg.visible = tankFill.visible = false;

/* ---------- halkalar ---------- */
const rust = { col: W.tex('tex/rust_col.jpg'), nor: W.tex('tex/rust_nor.jpg', false), arm: W.tex('tex/rust_arm.jpg', false) };
const haloTex = canvasTex(64, 64, g => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 31); gr.addColorStop(0, 'rgba(255,240,180,1)'); gr.addColorStop(.3, 'rgba(255,200,80,.45)'); gr.addColorStop(1, 'rgba(255,160,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
const demir = new THREE.MeshStandardMaterial({ color: '#a9c9c6', map: rust.col, normalMap: rust.nor, roughnessMap: rust.arm, metalness: .4, roughness: 1 }), HAVUZ = [], halkaT = {};
const HR = { bos: [2.4, 1.7, .4], ok: [.35, 2.8, 1], yok: [2.8, .35, .25] };
function halkaYap() { const o = new THREE.Group(), isik = new THREE.MeshBasicMaterial({ toneMapped: false }), a = new THREE.Group(); o.add(a);
  a.add(mesh(new THREE.TorusGeometry(1, .062, 14, 72).rotateY(Math.PI / 2), demir), new THREE.Mesh(new THREE.TorusGeometry(.945, .02, 8, 72).rotateY(Math.PI / 2), isik));
  const zincir = mesh(new THREE.CylinderGeometry(.045, .045, 1, 8), steel), agir = mesh(new THREE.CylinderGeometry(.75, .95, .7, 20), mat('#7d837f', .95)), sam = mesh(new THREE.SphereGeometry(.42, 22, 16), mat('#d8471f', .45)); o.add(zincir, agir, sam); o.userData = { a, isik, zincir, agir, sam, i: -1 }; o.visible = false; scene.add(o); return o; }
for (let i = 0; i < 9; i++) HAVUZ.push(halkaYap());

/* ---------- sandık, batık parçası, halat ---------- */
const ahsap = canvasTex(256, 256, (g, w, h) => { const r = rng(4); g.fillStyle = '#8a5f33'; g.fillRect(0, 0, w, h); for (let k = 0; k < 4; k++) { g.fillStyle = `rgba(${90 + r() * 40},${58 + r() * 26},28,.7)`; g.fillRect(0, k * 64 + 2, w, 60); for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(30,16,6,${.08 + r() * .16})`; g.fillRect(r() * w, k * 64 + 4 + r() * 56, 30 + r() * 110, 1 + r() * 1.5); } g.fillStyle = '#1e1208'; g.fillRect(0, k * 64, w, 3); } });
const sandik = new THREE.Group(), pirinc = mat('#c79a3c', .35, .85); { const m = new THREE.MeshStandardMaterial({ map: ahsap, roughness: .85 }); sandik.add(mesh(new THREE.BoxGeometry(1.1, .5, .7), m, 0, .25, 0), mesh(new THREE.CylinderGeometry(.35, .35, 1.1, 28, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).translate(0, .5, 0), m)); for (const x of [-.4, 0, .4]) sandik.add(mesh(new THREE.BoxGeometry(.09, .52, .73), pirinc, x, .26, 0), mesh(new THREE.TorusGeometry(.355, .022, 8, 28, Math.PI).rotateY(Math.PI / 2), pirinc, x, .5, 0)); sandik.add(mesh(new THREE.BoxGeometry(.2, .22, .06), pirinc, 0, .48, .37)); } scene.add(sandik);
const kanca = mesh(new THREE.CylinderGeometry(.025, .025, 1, 8), steel), halat = mesh(new THREE.CylinderGeometry(.04, .04, 1, 8), mat('#d9c9a0', .95)); scene.add(kanca, halat);
const batik = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ map: ahsap, roughness: .95, color: '#8f9a86' }); for (let i = 0; i < 9; i++) { const k = 1.5 + 1.9 * Math.sin((i + 1) / 10 * Math.PI), e = mesh(new THREE.TorusGeometry(k, .11, 8, 26, Math.PI * .86), m, i * 1.15 - 4.6, k * .55, 0); e.rotation.set(0, Math.PI / 2, 0); e.rotateZ(Math.PI * 1.07); batik.add(e); } const o = mesh(new THREE.BoxGeometry(11, .24, .3), m, 0, -.6, 0); batik.add(o); for (const [y, z] of [[.4, 1.9], [.4, -1.9], [1.3, 2.5], [1.3, -2.5]]) batik.add(mesh(new THREE.BoxGeometry(8, .34, .08), m, -.3, y, z * .92)); const dk = mesh(new THREE.CylinderGeometry(.13, .2, 7.5, 14), m, -.6, 2.4, .4); dk.rotation.set(.25, 0, -.62); batik.add(dk); const bas = mesh(new THREE.BoxGeometry(.3, 4.4, .3), m, 5.5, 1.1, 0); bas.rotation.z = -.38; batik.add(bas, mesh(new THREE.BoxGeometry(5, .3, .08), m, 2.6, 2.2, 2.1), mesh(new THREE.BoxGeometry(3.6, .3, .08), m, -2.8, 2.2, -2.3)); batik.rotation.set(.3, .42, .07); batik.scale.setScalar(1.25); } scene.add(batik);

/* ---------- su sınırı ---------- */
const curtMat = new THREE.ShaderMaterial({ uniforms: { uTime, uCol: { value: new THREE.Color() } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
  vertexShader: `varying vec2 vU; varying vec3 vWP; uniform float uTime; void main(){ vU = uv; vec3 p = position; p.x += sin(p.y * .6 + uTime * 1.3) * .5 + sin(p.z * .3 + uTime) * .4; vec4 w = modelMatrix * vec4(p, 1.); vWP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `varying vec2 vU; varying vec3 vWP; uniform float uTime; uniform vec3 uCol; void main(){ float s = .5 + .5 * sin(vU.y * 9. - uTime * .9 + sin(vU.x * 5. + uTime * .6) * 1.2);
    float e = smoothstep(0., .15, vU.x) * smoothstep(1., .85, vU.x) * smoothstep(0., .1, vU.y) * smoothstep(1., .9, vU.y);
    float d = length(vWP - cameraPosition); gl_FragColor = vec4(uCol * (.35 + .65 * s), e * .13 * exp(-d * .012)); }` });
const perde = [0, 1].map(() => { const o = new THREE.Mesh(new THREE.PlaneGeometry(80, 1, 1, 40).rotateY(Math.PI / 2).translate(0, -.5, -24), curtMat.clone()); o.material.uniforms.uTime = uTime; o.visible = false; scene.add(o); return o; });

/* ---------- baloncuk ---------- */
const BN = 420, bubP = new Float32Array(BN * 3), bubG = new THREE.BufferGeometry(); bubG.setAttribute('position', new THREE.BufferAttribute(bubP, 3));
const bubM = new THREE.Points(bubG, new THREE.PointsMaterial({ map: W.dropTex, size: .3, color: new THREE.Color(1.4, 1.7, 1.9), transparent: true, opacity: .8, depthWrite: false, fog: false })); bubM.frustumCulled = false; scene.add(bubM);
const bub = Array.from({ length: BN }, () => ({ p: new V3(0, -999, 0), v: new V3(), t: 9, l: 0, w: 0 })); let bi = 0;
const bal = (x, y, z, vx, vy, vz, l = 2.4) => { const b = bub[bi++ % BN]; b.p.set(x, y, z); b.v.set(vx, vy, vz); b.t = 0; b.l = l; b.w = Math.random() * 6; }, rs = k => (Math.random() - .5) * k;
G.on = (t, a) => { const q = G.an(); if (t === 'halka') { halkaT[a.i] = 1; if (a.ok) for (let i = 0; i < 16; i++) bal(rs(3), -q.h + rs(3), rs(3), rs(2), Math.random(), rs(2), 1.6); } else if (t === 'patla') { for (let i = 0; i < 190; i++) bal(rs(4), -q.h + rs(1.6), rs(1.6), rs(9), 1 + Math.random() * 7, rs(9), 1.4 + Math.random() * 1.6); ez = .001; } else if (t === 'gorev') { ez = 0; for (const k in halkaT) delete halkaT[k]; } };
let ez = 0;

/* ---------- kamera: oyunun ölçeğini aynen kullanır, böylece üstteki yazılar sahneye oturur ---------- */
let CX = 0, CY = 0, UZ = 30;
function kamera(q) { const a = G.alan(), tf = Math.tan(camera.fov * Math.PI / 360); UZ = a.h / a.m / (2 * tf); CX = (a.w / 2 - a.gx) / a.m; CY = -G.kh - (a.h / 2 - a.gy) / a.m; camera.position.set(CX, CY, UZ); camera.lookAt(CX, CY, 0); }

/* ---------- film katmanı: su altında gerçek ışık hüzmesi ---------- */
const FL = createSinema(W); for (const k of rays) k.visible = false;
FL.bagla(() => { const u = FL.film.u; u.uSun.value.copy(W.sunDir); u.uSu.value = .62 * isik + .06; u.uSuC.value.copy(fogC).multiplyScalar(1.6).lerp(HZ, .35); u.uKay.value = uScroll.value; return { hava: 'deniz', hiz: 0, odak: [UZ * .55, UZ + 12, .005] }; }); const HZ = new THREE.Color('#c9f6ff');

/* ---------- kare ---------- */
let zam = 0, sonX = 0, egim = 0, pA = 0, sonG = null, isik = 1;
const O3 = new THREE.Object3D(), sar = (v, m) => ((v % m) + m) % m;
function frame(dt) {
  zam += dt; uTime.value = zam; const q = G.an(), g = G.g, s = G.s, x = q.x, sy = -q.h; uScroll.value = x + zam * .15; const dip = -g.dip;
  if (g !== sonG) { sonG = g; sandik.visible = batik.visible = !!g.yuk; kanca.visible = !!g.yuk; for (let i = 0; i < 2; i++) perde[i].visible = !!g.su[i + 1]; }
  // su rengi ve ışık
  const bilinmez = g.gizli && g.gizli.includes('su'), r = bilinmez ? 1000 : q.rho; if (r <= 1030) hedefC.lerpColors(SU[0][1], SU[1][1], clamp((r - 1000) / 30, 0, 1)); else hedefC.lerpColors(SU[1][1], SU[2][1], clamp((r - 1030) / 70, 0, 1));
  const koyu = Math.exp(-Math.max(0, q.h) / 34); hedefC.multiplyScalar(.34 + .78 * koyu); fogC.lerp(hedefC, 1 - Math.exp(-dt * 2)); isik = lerp(isik, koyu, 1 - Math.exp(-dt * 3)); sun.intensity = .7 + 2.4 * isik; hemi.intensity = .5 + .75 * isik; uKost.value = .18 + .5 * Math.exp(-g.dip / 30); scene.environmentIntensity = .35 + .65 * isik;
  kamera(q); scene.fog.density = uSis.value = clamp(.52 / UZ, .006, .026);
  bed.position.set(-sar(x, PERIOD), dip, 0);
  const wrap = (x0, span) => sar(x0 - x, span) - span / 2;
  for (let i = 0; i < KN; i++) { const k = kelpD[i]; O3.position.set(wrap(k.x0, KSPAN), dip - .2, k.z); O3.rotation.set(0, k.ry, 0); O3.scale.set(1.1, k.h, 1); O3.updateMatrix(); kelp.setMatrixAt(i, O3.matrix); } kelp.instanceMatrix.needsUpdate = true;
  for (const k of rocks) k.position.set(wrap(k.userData.x0, KSPAN), dip - k.userData.sink * .7, k.userData.z);
  for (const k of rays) { const u = k.userData; k.position.x = wrap(u.x0 + x * .3, 130); k.scale.y = 1.25; k.material.opacity = u.op * 1.2 * (.55 + .45 * Math.sin(zam * u.sp + u.ph)); }
  for (let i = 0; i < SNOW; i++) { const k = snowD[i]; snowP[i * 3] = sar(k[0] - x + zam * k[3], 100) - 50 + CX; snowP[i * 3 + 1] = Math.min(-.1, CY - 30 + sar(k[1] - CY - zam * k[3] * .4, 60)); snowP[i * 3 + 2] = k[2]; } snowG.attributes.position.needsUpdate = true;
  // gemi
  const play = G.durum === 'play' && s.faz !== 'hazir'; egim = lerp(egim, -clamp(q.v * .07, -.2, .2), 1 - Math.exp(-dt * 4)); sub.position.set(0, sy, 0); sub.rotation.set(Math.sin(zam * .9) * .025, Math.sin(zam * .4) * .05 - .12, egim);
  if (ez > 0) ez = Math.min(1, ez + dt * 2.6); sub.scale.set(1.55 * (1 - ez * .22), 1.55 * (1 - ez * .42), 1.55 * (1 - ez * .42)); winMat.emissiveIntensity = ez ? 0 : 1.15 + Math.sin(zam * 7) * .05; lampM.color.setRGB(...(ez ? [.1, .1, .1] : [5, 4.6, 3.6])); beam.material.uniforms.uG.value = ez ? 0 : .1 + .3 * (1 - isik); spot.intensity = ez ? 0 : 60 + 150 * (1 - isik);
  pA += (g.hiz && play && s.faz === 'sur' ? 24 : 4) * dt; prop.rotation.x = pA; antL.visible = Math.sin(zam * 4) > 0;
  if (g.hiz && s.faz === 'sur' && Math.random() < dt * 26) bal(-2.7, sy + rs(.8), rs(.8), -2 - Math.random() * 2, .4 + Math.random() * .6, rs(1), 1.6);
  // su alınırken hava üstten çıkar, su basılırken alttan su püskürür
  if (q.kol > 0 && q.b < 2400) for (let i = 0; i < 2; i++) if (Math.random() < dt * 30) bal(-.4 + rs(1), sy + .95, rs(.7), rs(.5) - (g.hiz || 0) * .3, 1.7 + Math.random(), rs(.6)); if (q.kol < 0 && q.b > 0 && Math.random() < dt * 40) W.puff(new V3(-.3 + rs(1), sy - .95, rs(.5)), new V3(rs(.4) - (g.hiz || 0) * .5, -2.2, rs(.4)), { color: '#bfe9f2', size: .3, grow: 2.6, life: .8, drag: 2.4, op: .22 });
  if (q.h < 1.6 && Math.random() < dt * 10) bal(rs(4), -.3, 1 + rs(1), rs(.6), .1, rs(.4), .8);
  // halkalar
  let n = 0; if (g.halka) g.halka.forEach((e, i) => { const o = HAVUZ[n++], u = o.userData, X = e.x - x; o.visible = X > -34 && X < 90; if (!o.visible) return; const z = s.ek.gecis[i]; o.position.x = X; u.a.position.y = -e.h; u.a.scale.setScalar(e.r); u.a.rotation.y = .5; const y0 = -e.h - e.r; u.zincir.position.y = (y0 + dip) / 2; u.zincir.scale.y = Math.max(.1, y0 - dip); u.agir.position.y = dip + .2; u.sam.position.y = -e.h + e.r + .32;
    halkaT[i] = Math.max(0, (halkaT[i] || 0) - dt); const c = z ? z.ok ? HR.ok : HR.yok : HR.bos, p = z ? .55 + halkaT[i] * 1.6 : i === s.ek.gecis.length ? .85 + .3 * Math.sin(zam * 4) : .5; u.isik.color.setRGB(c[0] * p, c[1] * p, c[2] * p); }); for (; n < HAVUZ.length; n++) HAVUZ[n].visible = false;
  // sandık, halat, su sınırı
  if (g.yuk) { batik.position.set(5.5 - x, dip + 1.7, -8.5); sandik.position.set(0, q.yuk ? sy - 2.35 : dip - .02, 0); sandik.rotation.y = .5; const u = q.yuk ? 2.35 - .85 : clamp(sy - dip - 1.85, .3, 1.5); kanca.scale.y = u; kanca.position.set(0, sy - .85 - u / 2, 0); }
  halat.visible = g.tur === 'ayar' && s.faz === 'hazir'; if (halat.visible) { halat.scale.y = q.h - .9; halat.position.set(0, -(q.h - .9) / 2, 0); }
  g.su.slice(1).forEach((z, i) => { const o = perde[i]; o.position.x = z[0] - x; o.scale.y = g.dip; o.visible = Math.abs(o.position.x) < 120; o.material.uniforms.uCol.value.set(z[1] > 1080 ? '#c4a0ff' : z[1] > 1015 ? '#5fc8ff' : '#6affc2'); });
  for (let i = 0; i < BN; i++) { const b = bub[i]; b.t += dt; if (b.t > b.l || b.p.y > -.05) b.p.y = -999; else { b.v.multiplyScalar(Math.exp(-dt * 1.4)); b.v.y += 2.4 * dt; b.p.addScaledVector(b.v, dt); b.p.x += Math.sin(b.t * 6 + b.w) * .01 - (s.faz === 'sur' ? (g.hiz || 0) * .55 * dt : 0); } bubP[i * 3] = b.p.x; bubP[i * 3 + 1] = b.p.y; bubP[i * 3 + 2] = b.p.z; } bubG.attributes.position.needsUpdate = true;
  sun.target.position.set(0, Math.max(dip, sy - 8), 0); sun.position.copy(W.sunDir).multiplyScalar(60).add(sun.target.position); W.frame(dt);
}
(async () => {
  const hazir = ts => new Promise(res => { const t0 = performance.now(), k = () => ts.every(t => t.image) || performance.now() - t0 > 6000 ? res() : setTimeout(k, 60); k(); });
  try { await hazir([rust.col, rust.nor, rust.arm]); const L = [sandik, batik, kanca, halat, ...perde, ...HAVUZ]; L.forEach(o => { o.visible = true; }); if (W.prewarm) { renderer.setRenderTarget(W.composer.renderTarget1); await W.prewarm([]); renderer.setRenderTarget(null); } } catch (e) { console.warn(e); } sonG = null;
  canvas.style.opacity = 1; window.BFY_R3D = { ready: true, frame };
})().catch(e => console.error(e));
window.__r3d = { W, scene, camera, sub };
