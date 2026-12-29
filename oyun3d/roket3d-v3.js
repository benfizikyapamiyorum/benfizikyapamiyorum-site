// BFY · Roket İnişi — 3B görüntü katmanı (oyun mantığı sayfadaki betikte, burada yalnızca çizim)
import { createSinema } from '../sim3d/sinema.js?v=1';
import { THREE, createWorld, worldUVMaterial, canvasTex, Arrow, ENVS, clamp, lerp, rng, Noise, isMobile } from '../sim3d/bfy3d-core.js?v=7';

const G = window.BFY_GAME; if (!G) throw new Error('oyun yok');
const FZ = window.BFY_ROKET, PX = 7;          // fizik metre cinsinden; PX yalnızca pist dokusunun ölçüsü
const CEN = 4.3;                            // roket merkezi, ayak tabanından 4,3 m yukarıda

/* ---------- dünya ---------- */
const stage = document.getElementById('stage');
const canvas = document.createElement('canvas'); canvas.id = 'g3d'; stage.insertBefore(canvas, stage.firstChild);
const W = createWorld({ stage, canvas, fov: 36, near: .2, far: 9000, shadowBox: 70, shadowFar: 400, bloom: [.42, .5, 1.15], crispSky: false }); // arka planı gezegen önbelleği yönetiyor
const { scene, camera, renderer, sun, hemi } = W;
W.orbit.enabled = false;
Object.assign(ENVS, {
  r_earth: { ...ENVS.alps },
  r_mars: { bg: 'env/mars_bg.jpg', hdr: 'env/earth_1k.hdr', sunUV: [.6172, .2129], rot: 2.2, exposure: 1.0, sunI: 2.8, sunC: '#ffe2c8', hemi: .45 },
});

/* ---------- ortak malzemeler ---------- */
const white = new THREE.MeshPhysicalMaterial({ color: '#f4f5f7', roughness: .32, metalness: .15, clearcoat: .6, clearcoatRoughness: .2 });
const dark = new THREE.MeshStandardMaterial({ color: '#1d2024', roughness: .5, metalness: .6 });
const steel = new THREE.MeshStandardMaterial({ color: '#b9bec6', roughness: .3, metalness: 1 });
const copper = new THREE.MeshStandardMaterial({ color: '#8a4a26', roughness: .35, metalness: 1 });
const glass = new THREE.MeshPhysicalMaterial({ color: '#14324f', roughness: .05, metalness: .2, clearcoat: 1, envMapIntensity: 2 });

/* ---------- roket ---------- */
function decal() {
  return canvasTex(1024, 256, (g, w, h) => {
    g.fillStyle = '#f4f5f7'; g.fillRect(0, 0, w, h);
    { const r = rng(11); for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(40,46,54,${r() * .035})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 20 + r() * 90); } }
    g.strokeStyle = 'rgba(30,36,44,.38)'; g.lineWidth = 2; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(i * w / 8 + 4, 0); g.lineTo(i * w / 8 + 4, h); g.stroke(); } for (const y of [62, 120, 176]) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = 'rgba(30,36,44,.45)'; for (const y of [58, 66, 116, 124, 172, 180]) for (let x = 6; x < w; x += 16) g.fillRect(x, y, 2, 2);
    { const is = g.createLinearGradient(0, h * .45, 0, h); is.addColorStop(0, 'rgba(38,32,28,0)'); is.addColorStop(1, 'rgba(38,32,28,.55)'); g.fillStyle = is; g.fillRect(0, h * .45, w, h * .55); }
    g.fillStyle = '#1d2024'; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 22, w, 22);
    g.fillStyle = '#e26d4f'; g.fillRect(0, 22, w, 8);
    g.save(); g.translate(w * .25, h / 2); g.rotate(-Math.PI / 2); g.fillStyle = '#1d2024'; g.font = '900 64px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('BFY', 0, 0); g.restore();
    g.fillStyle = '#e30a17'; g.fillRect(w * .72, h * .38, 64, 42); g.fillStyle = '#fff'; g.beginPath(); g.arc(w * .72 + 25, h * .38 + 21, 12, 0, 7); g.fill(); g.fillStyle = '#e30a17'; g.beginPath(); g.arc(w * .72 + 28, h * .38 + 21, 9.5, 0, 7); g.fill();
  });
}
function makeRocket() {
  const root = new THREE.Group(), body = new THREE.Group(); body.position.y = -CEN; root.add(body);
  const bodyMat = white.clone(); bodyMat.map = decal();
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.3, 5.4, 48, 1, true), bodyMat); tube.position.y = 1.5 + 2.7; body.add(tube);
  const ogive = []; for (let i = 0; i <= 24; i++) { const t = i / 24; ogive.push(new THREE.Vector2(1.25 * Math.sqrt(1 - t * t) * (1 - t * .15) + .02, 6.9 + t * 2.3)); }
  const nose = new THREE.Mesh(new THREE.LatheGeometry(ogive, 48), white); body.add(nose);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(1.33, 1.33, .35, 48), dark); band.position.y = 1.55; body.add(band);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.1, .6, 48), dark); skirt.position.y = 1.1; body.add(skirt);
  const bellPts = []; for (let i = 0; i <= 16; i++) { const t = i / 16; bellPts.push(new THREE.Vector2(.32 + .5 * t * t, 1 - t * .8)); }
  const bell = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 32), copper); bell.material.side = THREE.DoubleSide; body.add(bell);
  const foil = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.36, .95, 48, 6, true), new THREE.MeshStandardMaterial({ color: '#d9a441', metalness: 1, roughness: .34, bumpMap: canvasTex(256, 64, (x, w, h) => { const r = rng(21); x.fillStyle = '#777'; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const v = r() * 255 | 0; x.strokeStyle = `rgba(${v},${v},${v},.5)`; x.lineWidth = 1 + r() * 3; x.beginPath(); const a = r() * w, b = r() * h; x.moveTo(a, b); x.lineTo(a + (r() - .5) * 40, b + (r() - .5) * 26); x.stroke(); } }, { srgb: false, repeat: [3, 1] }), bumpScale: 2.2 })); foil.position.y = 2.15; body.add(foil);
  const win = new THREE.Mesh(new THREE.SphereGeometry(.42, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), glass); win.rotation.x = Math.PI / 2; win.position.set(0, 5.9, 1.2); win.scale.z = .35; body.add(win);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.44, .06, 10, 32), steel); ring.position.set(0, 5.9, 1.27); body.add(ring);
  // ızgara kanatçıklar
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4, f = new THREE.Mesh(new THREE.BoxGeometry(.9, .7, .08), dark); f.position.set(Math.cos(a) * 1.6, 6.55, Math.sin(a) * 1.6); f.rotation.y = -a; body.add(f); }
  // iniş bacakları
  const legs = [];
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2 + Math.PI / 4, top = new THREE.Vector3(Math.cos(a) * 1.15, 2.6, Math.sin(a) * 1.15), foot = new THREE.Vector3(Math.cos(a) * 2.7, .12, Math.sin(a) * 2.7);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(.11, .14, 1, 10), steel); W.orient(s, top, foot); body.add(s);
    const mid = top.clone().lerp(foot, .55), base = new THREE.Vector3(Math.cos(a) * 1.28, 1.35, Math.sin(a) * 1.28);
    const b2 = new THREE.Mesh(new THREE.CylinderGeometry(.07, .07, 1, 8), dark); W.orient(b2, base, mid); body.add(b2);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(.42, .5, .12, 20), dark); pad.position.copy(foot); body.add(pad); legs.push(pad);
  }
  body.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  // RCS iticileri (yan)
  const rcsMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.8, 3.2), transparent: true, opacity: .0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false });
  const rcsL = new THREE.Mesh(new THREE.ConeGeometry(.35, 2.4, 16, 1, true).rotateZ(Math.PI / 2), rcsMat.clone()); rcsL.position.set(-2.4, 6.3, 0); body.add(rcsL);
  const rcsR = new THREE.Mesh(new THREE.ConeGeometry(.35, 2.4, 16, 1, true).rotateZ(-Math.PI / 2), rcsMat.clone()); rcsR.position.set(2.4, 6.3, 0); body.add(rcsR);
  // ana alev
  const fu = { t: { value: 0 }, guc: { value: 0 }, vak: { value: 0 } };
  const alev = (r0, r1, L, sicak) => { const p = []; for (let k = 0; k <= 20; k++) { const q = k / 20; p.push(new THREE.Vector2(lerp(r0, r1, Math.pow(q, .7)) * (1 - Math.pow(q, 5) * .5), -q * L)); }
    return new THREE.Mesh(new THREE.LatheGeometry(p, 40), new THREE.ShaderMaterial({ uniforms: { ...fu, sicak: { value: sicak } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, forceSinglePass: true, toneMapped: false,
      vertexShader: `varying vec2 vU; varying vec3 vN, vP; uniform float vak; void main(){ vU = uv; vec3 p = position; float s = uv.y; p.xz *= 1. + vak * s * 1.5; vN = normalMatrix * normal; vec4 mv = modelViewMatrix * vec4(p, 1.); vP = mv.xyz; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying vec2 vU; varying vec3 vN, vP; uniform float t, guc, vak, sicak;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ float s = vU.y, c = abs(dot(normalize(vN), normalize(vP))); float tu = n(vec2(vU.x * 14., s * 7. - t * 16.)) * .6 + n(vec2(vU.x * 30., s * 16. - t * 28.)) * .4;
          float a = pow(c, 1.7) * pow(1. - s, mix(1.3, 2.4, vak)) * (.55 + .75 * tu) * smoothstep(0., .03, s);
          float el = (1. - vak) * exp(-s * 3.2) * pow(abs(sin(s * 24.)), 10.) * sicak;
          vec3 col = mix(vec3(1., .26, .05), vec3(1., .78, .46), clamp(pow(1. - s, 2.2) + el, 0., 1.)); col = mix(col, vec3(1., .62, .42), vak * .5);
          gl_FragColor = vec4(col * (a * mix(1.7, 3.2, sicak) * mix(1., .5, vak) + el * a * 5.) * guc, 1.); }` })); };
  const flame = new THREE.Group(); flame.position.y = .25; body.add(flame);
  flame.add(alev(.62, .95, 8.5, 0), alev(.42, .3, 5.2, 1)); flame.userData.u = fu;
  const core = new THREE.Mesh(new THREE.SphereGeometry(.5, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.3, 2.3), toneMapped: false })); core.scale.y = .45; flame.add(core);
  // itki ışığı doğrudan sahnede ve hep görünür: gizlenen ışık ışık sayısını değiştirip tüm malzemeleri yeniden derletir
  const light = new THREE.PointLight('#ffb070', 0, 60, 1.6); scene.add(light);
  return { root, body, flame, light, rcsL, rcsR };
}
const R = makeRocket(); scene.add(R.root);

/* ---------- iniş pisti ---------- */
function padTex(accent) {
  return canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = '#2a2d31'; g.fillRect(0, 0, w, h); const r = rng(5);
    for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < .5 ? 255 : 0},${r() < .5 ? 255 : 0},${r() < .5 ? 255 : 0},${r() * .04})`; g.fillRect(r() * w, r() * h, 2 + r() * 6, 2 + r() * 6); }
    g.strokeStyle = 'rgba(255,255,255,.08)'; g.lineWidth = 3; for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.stroke(); }
    g.strokeStyle = accent; g.lineWidth = 16; g.strokeRect(24, 24, w - 48, h - 48);
    g.beginPath(); g.arc(w / 2, h / 2, 150, 0, 7); g.lineWidth = 18; g.stroke();
    g.fillStyle = accent; g.font = '900 190px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', w / 2, h / 2 + 8);
    g.font = '800 44px Arial'; g.fillText('BFY', 130, h - 70); g.fillText('İNİŞ PİSTİ', w - 190, h - 70);
  });
}
const padTexC = {}; // renk başına bir kez çizilir (her gezegen geçişinde yeni 1024×512 doku yüklenmesin)
const padTexFor = accent => padTexC[accent] || (padTexC[accent] = padTex(accent));
const padG = new THREE.Group(); scene.add(padG);
const PAD_W = 160 / PX, PAD_D = 16;
const padTop = new THREE.MeshStandardMaterial({ map: padTexFor('#f2c230'), roughness: .8, metalness: .1 });
const padSlab = new THREE.Mesh(new THREE.BoxGeometry(PAD_W, .5, PAD_D), [dark, dark, padTop, dark, dark, dark]); padSlab.position.y = -.24; padSlab.receiveShadow = padSlab.castShadow = true; padG.add(padSlab);
const lampMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, .6), toneMapped: false });
const lamps = []; for (let i = 0; i < 18; i++) { const side = i < 9 ? 1 : -1, t = (i % 9) / 8; const m = new THREE.Mesh(new THREE.SphereGeometry(.18, 12, 8), lampMat.clone()); m.position.set(-PAD_W / 2 + t * PAD_W, .08, side * (PAD_D / 2 + .15)); padG.add(m); lamps.push(m); }

// hareketli platform için ray (yalnız Dünya)
const ray = new THREE.Group(); { const u = 190; for (const z of [-4.5, 4.5]) { const m = new THREE.Mesh(new THREE.BoxGeometry(u, .3, .3), steel); m.position.set(0, .16, z); m.receiveShadow = true; ray.add(m); }
  const tr = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, .16, 11.5), new THREE.MeshStandardMaterial({ color: '#5b5148', roughness: 1 }), 95), M = new THREE.Matrix4(); for (let i = 0; i < 95; i++) tr.setMatrixAt(i, M.makeTranslation(-u / 2 + 1 + i * 2, .06, 0)); tr.receiveShadow = true; ray.add(tr); ray.visible = false; scene.add(ray); }
// lazer yükseklikölçer: roketin tam altındaki noktayı gösterir
const lazer = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, 1, 6).translate(0, -.5, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 2.2, 1.2), transparent: true, opacity: .4, depthWrite: false, toneMapped: false })); scene.add(lazer);
const lazerN = new THREE.Mesh(new THREE.RingGeometry(.5, .78, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(.6, 2.6, 1.4), transparent: true, opacity: .9, depthWrite: false, toneMapped: false })); scene.add(lazerN);

/* ---------- gezegen sahneleri ---------- */
const stars = (() => { const n = 2600, p = new Float32Array(n * 3), c = new Float32Array(n * 3), r = rng(3); for (let i = 0; i < n; i++) { const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u); p.set([s * Math.cos(a) * 4000, u * 4000, s * Math.sin(a) * 4000], i * 3); const b = .5 + r() * .8; c.set([b, b, b * (.9 + r() * .2)], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ size: 2, sizeAttenuation: false, vertexColors: true, toneMapped: false, fog: false })); m.frustumCulled = false; scene.add(m); return m; })();
const skyBody = new THREE.Mesh(new THREE.SphereGeometry(160, 64, 48), new THREE.MeshStandardMaterial({ roughness: .8, fog: false })); scene.add(skyBody);
const saturnRing = new THREE.Mesh(new THREE.RingGeometry(200, 330, 96), new THREE.MeshBasicMaterial({ color: '#d9c7a0', transparent: true, opacity: .55, side: THREE.DoubleSide, fog: false, forceSinglePass: true })); scene.add(saturnRing);
// sis hep aynı nesne: null ↔ FogExp2 geçişi tüm gölgelendiricileri yeniden derletiyordu; sissiz gezegende yoğunluk 0
scene.fog = new THREE.FogExp2('#000000', 0);

const texC = {}; // dokular yol başına bir kez yüklenir (Ay ve Titan aynı dokuları paylaşır)
const tx = (path, srgb = true) => texC[path] || (texC[path] = W.tex(path, srgb));
function groundTex(key) { const P = { moon: 'moon', mars: 'mars', titan: 'moon' }[key]; return P ? { col: tx(`tex/${P}_col.jpg`), nor: tx(`tex/${P}_nor.jpg`, false), arm: tx(`tex/${P}_arm.jpg`, false) } : { col: tx('tex/grass_col.jpg'), nor: tx('tex/grass_nor.jpg', false), arm: tx('tex/grass_rough.jpg', false) }; }
// yüzey yüksekliği: pistin çevresi düz, uzaklaştıkça tümsek, krater ve ufukta dağlar
const KRATER = {}; const kraterler = seed => KRATER[seed] || (KRATER[seed] = (() => { const r = rng(seed * 100 | 0), a = [];
  for (let i = 0; i < 34; i++) a.push([(r() - .5) * 1400, -70 - r() * 900, 8 + r() * 40]);
  for (let i = 0; i < 90; i++) { const z = (r() < .7 ? -1 : 1) * (17 + r() * 100), cr = 1.6 + r() * r() * 9; if (Math.abs(z) - cr * 1.5 > 10) a.push([(r() - .5) * 340, z, cr]); } return a; })());
const DAG = { 1.1: 70, 2.3: 22, 4.1: 45 };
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
  'Jüpiter': { key: 'jupiter', sky: 'jupiter', fog: ['#d8bc92', .0016], sunDir: [-.4, .6, .5], sunI: 2.2, hemi: .9, envI: 1, exp: 1, pad: '#f2c230' },
  Titan:   { key: 'titan', sky: 'titan', tint: '#6f5a44', tile: 6, fog: ['#b77a3a', .0055], sunDir: [-.3, .8, .3], sunI: .9, hemi: 1.1, envI: .9, exp: 1.25, pad: '#ffd27a', body: 'saturn' },
};
function skyCanvas(kind) {
  return canvasTex(2048, 1024, (g, w, h) => {
    if (kind === 'jupiter') {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#16233d'); gr.addColorStop(.3, '#4d628a'); gr.addColorStop(.44, '#a9a6a4'); gr.addColorStop(.5, '#e2c79c'); gr.addColorStop(.56, '#c79a68'); gr.addColorStop(1, '#6b4526'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const r = rng(8); g.filter = 'blur(5px)'; for (let i = 0; i < 70; i++) { const y = h * (.36 + r() * .135), k = (y / h - .36) / .135; g.fillStyle = `rgba(${225 + r() * 30 | 0},${200 + r() * 35 | 0},${165 + r() * 40 | 0},${(.05 + r() * .16) * (.4 + k)})`; g.beginPath(); g.ellipse(r() * w, y, 90 + r() * 420, 1.5 + r() * 6, 0, 0, 7); g.fill(); } g.filter = 'none';
    } else if (kind === 'titan') {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6e4a22'); gr.addColorStop(.45, '#c98a45'); gr.addColorStop(.52, '#e0a560'); gr.addColorStop(1, '#5a3a1c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }
  }, { srgb: true });
}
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
  const t = skyCanvas(P.sky); t.mapping = THREE.EquirectangularReflectionMapping;
  return (skyC[k] = { bg: t, env: W.pmrem.fromEquirectangular(t).texture, rot: ENVS.r_earth.rot, sunC: new THREE.Color(ENVS.r_earth.sunC) });
}
let earthMat = null; const saturnMat = new THREE.MeshStandardMaterial({ roughness: .8, fog: false, color: '#e0c894' });
function setLook(P) { // gezegene ait ışık, sis ve gök cisimleri (senkron, derleme gerektirmez)
  stars.visible = P.sky === 'space'; skyBody.visible = !!P.body; saturnRing.visible = P.body === 'saturn';
  if (P.sunDir) W.sunDir.set(...P.sunDir).normalize();
  sun.intensity = P.sunI; hemi.intensity = P.hemi; scene.environmentIntensity = P.envI; renderer.toneMappingExposure = P.exp; scene.backgroundIntensity = 1; scene.backgroundBlurriness = 0;
  if (P.fog) { scene.fog.color.set(P.fog[0]); scene.fog.density = P.fog[1]; } else scene.fog.density = 0;
  // dokulu/dokusuz iki ayrı malzeme: tek malzemede map değiştirmek programı silip her geçişte yeniden derletiyordu
  if (P.body === 'earth') { skyBody.material = earthMat || (earthMat = new THREE.MeshStandardMaterial({ roughness: .8, fog: false, map: W.tex('tex/earth_day.jpg') })); skyBody.scale.setScalar(1); }
  if (P.body === 'saturn') { skyBody.material = saturnMat; skyBody.scale.setScalar(1.3); }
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
  if (P.key === 'jupiter') { const d = makeDeck(); d.userData.rocks = Promise.resolve(); return d; }
  const g = new THREE.Group(), rocks = new THREE.Group(); g.add(rocks); g.userData.key = P.key;
  const T = groundTex(P.key), N = isMobile ? 160 : 240;
  const geo = new THREE.PlaneGeometry(2400, 1600, N, N).rotateX(-Math.PI / 2); geo.translate(0, 0, -400);
  if (P.key !== 'earth') { const p = geo.attributes.position, seed = P.key === 'mars' ? 2.3 : P.key === 'titan' ? 4.1 : 1.1; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, craterH(x, z, seed) - .02 - (Math.abs(x) < YX / 2 - 12 && z > YZ - YD + 12 && z < YZ - 12 ? 3.5 : 0)); } geo.computeVertexNormals(); }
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
  if (P.key !== 'earth') { const nx = isMobile ? 190 : 292, nz = isMobile ? 130 : 200, seed = P.key === 'mars' ? 2.3 : P.key === 'titan' ? 4.1 : 1.1, yg = new THREE.PlaneGeometry(YX, YD, nx, nz).rotateX(-Math.PI / 2); yg.translate(0, 0, YZ - YD / 2); const p = yg.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, craterH(p.getX(i), p.getZ(i), seed)); yg.computeVertexNormals();
    for (let i = 0; i < p.count; i++) if (i % (nx + 1) === 0 || i % (nx + 1) === nx || i < nx + 1 || i >= p.count - nx - 1) p.setY(i, p.getY(i) - 4); // kenar eteği: iki örgü arasında boşluk görünmesin
    const ym = new THREE.Mesh(yg, m); ym.receiveShadow = true; g.add(ym); }
  // kayalar (kaynak malzeme başına tek kopya; eskiden her kaya için ayrı klon)
  const file = P.key === 'earth' ? 'boulder_01' : 'namaqualand_boulder_02';
  g.userData.rocks = W.gltf(`models/${file}/${file}_lo.gltf`).then(o => { const r = rng(7), src = []; o.traverse(q => { if (q.isMesh) src.push(q); });
    const mats = src.map(q => { const k = q.material.clone(); if (P.key === 'moon') { k.map = null; k.color.set('#77756f'); k.metalness = 0; k.roughness = 1; } else k.color.set(P.tint); return k; });
    for (let i = 0; i < (P.key === 'earth' ? 10 : isMobile ? 40 : 70); i++) { let x = (r() - .5) * 320, z = -r() * 160 + 34; if (Math.abs(z) < 15) z -= 32; const s = P.key === 'earth' ? .8 + r() * 2.4 : .25 + r() * r() * 2.6;
      const c = new THREE.Group(); src.forEach((q, j) => { const k = new THREE.Mesh(q.geometry, mats[j]); k.castShadow = k.receiveShadow = true; c.add(k); });
      c.position.set(x, craterH(x, z, P.key === 'mars' ? 2.3 : P.key === 'titan' ? 4.1 : 1.1) - .2, z); c.scale.setScalar(s); c.rotation.y = r() * 6; rocks.add(c); } })
    .catch(e => console.warn('kayalar yüklenemedi', e));
  return g;
}
function makeGround(P) {
  const g = grounds[P.key] || (grounds[P.key] = buildGround(P));
  if (ground && ground !== g) scene.remove(ground);
  ground = g; if (!g.parent) scene.add(g);
}
function makeDeck() {
  const g = new THREE.Group(), deckMat = new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (x, w, h) => { x.fillStyle = '#5a5f66'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineWidth = 4; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, h); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(w, i * 64); x.stroke(); } }, { repeat: [20, 6] }), roughness: .6, metalness: .7 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(170, 1.2, 46), deckMat); deck.position.y = -.61; deck.receiveShadow = true; g.add(deck);
  for (const z of [-23, 23]) { const rail = new THREE.Mesh(new THREE.BoxGeometry(170, 1.1, .3), steel); rail.position.set(0, .6, z); g.add(rail); }
  const balMat = new THREE.MeshStandardMaterial({ color: '#e8e2d6', roughness: .5 }), balGeo = new THREE.SphereGeometry(9, 32, 24), cabGeo = new THREE.CylinderGeometry(.15, .15, 10, 6);
  for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(balGeo, balMat); b.scale.y = .7; b.position.set(-75 + i * 21.4, -16, (i % 2 ? 1 : -1) * 12); g.add(b);
    const cab = new THREE.Mesh(cabGeo, dark); cab.position.set(b.position.x, -6, b.position.z * .6); g.add(cab); }
  // bulut denizi: kuşaklı, kıvrılan bulut tepeleri (gölgelendiricide üretilir) + istasyonun çevresinde yükselen bulut kümeleri
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(7000, 7000, 1, 1).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, ufuk: { value: new THREE.Color('#dcbf94') } }, toneMapped: true,
    vertexShader: 'varying vec3 vP; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vP; uniform float t; uniform vec3 ufuk; float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      float fb(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < ${isMobile ? 4 : 6}; i++) { s += a * n(p); p = p * 2.03 + 11.; a *= .5; } return s; }
      float yuk(vec2 p){ vec2 q = p * vec2(.006, .013) + vec2(t * .02, 0.); q += (vec2(fb(q * 1.3), fb(q * 1.3 + 7.)) - .5) * 1.6; return fb(q * 1.7); }
      void main(){ float a = yuk(vP.xz), b = yuk(vP.xz + vec2(-7., 5.)); float isik = clamp((a - b) * 5.5 + .62, 0., 1.25); float ku = fb(vec2(vP.x * .0006, vP.z * .0075) + a * .7);
        vec3 c = mix(vec3(.3, .13, .055), vec3(.8, .56, .33), smoothstep(.28, .68, ku * .55 + a * .5)); c *= .42 + isik * .66; c = mix(c, vec3(.95, .82, .62), smoothstep(.62, .88, a) * .3);
        gl_FragColor = vec4(mix(c, ufuk, smoothstep(120., 1900., length(vP - cameraPosition))), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` }));
  { const r = rng(31), kume = new THREE.Group(); for (let i = 0; i < (isMobile ? 22 : 46); i++) { const z = -60 - r() * 420, b = 45 + r() * 95, m = new THREE.Sprite(new THREE.SpriteMaterial({ map: W.smokeTex, color: new THREE.Color().setHSL(.09, .42, .62 + r() * .2), transparent: true, opacity: .3 + r() * .3, depthWrite: false, rotation: r() * 6 })); m.position.set((r() - .5) * 900, -26 + r() * 7, z); m.scale.set(b * 1.7, b * .55, 1); kume.add(m); } g.add(kume); g.userData.kume = kume; }
  cl.position.y = -28; g.add(cl); g.userData.clouds = cl; g.userData.key = 'jupiter';
  return g;
}

/* ---------- efekt örnekleri (önceden derleme için) ---------- */
const flashTex = canvasTex(128, 128, g => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,240,1)'); gr.addColorStop(.25, 'rgba(255,200,110,.95)'); gr.addColorStop(.6, 'rgba(255,110,30,.4)'); gr.addColorStop(1, 'rgba(255,60,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
const debris = []; const debGeo = new THREE.BoxGeometry(.5, .3, .4);
const mkDeb = mat => { const m = new THREE.Mesh(debGeo, mat); m.castShadow = true; return m; };
// kırıklar + alev/itici/ok malzemeleri: kamera önünde gerçekten çizilsinler ki programlar oyundaki hedef (son işleme tamponu) için derlensin
// roketin kopyası da: çakılınca roket gizli kalır, sonraki gezegenin ön derlemesinde görünmeyebilir
const warmObjs = () => { const rk = new THREE.Group(), b = R.body.clone(); b.traverse(o => { o.visible = true; }); rk.add(b); rk.scale.setScalar(.1);
  return [mkDeb(white), mkDeb(dark), rk, ...[R.flame.children[0].material, R.rcsL.material, arT.mat].map(m => new THREE.Mesh(debGeo, m))]; };

let cur = null, ready = false, applyTok = 0, applied = null;
const warmed = {};
async function applyPlanet(name) {
  const P = PL[name] || PL.Ay; if (cur === name) return; cur = name; applied = null; const tok = ++applyTok;
  // gök önbellekteyse beklemeden uygula; değilse önce yüklenir. Zemin ortamla aynı anda takılır:
  // yeni zeminin eski gezegenin ortamıyla çizildiği ara karede gereksiz bir program derlenmesin
  let S = skyC[P.env ? 'env:' + P.env : P.sky];
  if (!S) { S = await loadSky(P); if (tok !== applyTok) return; } // bu arada başka gezegen seçildi
  makeGround(P); padTop.map = padTexFor(P.pad);
  setSky(P, S); if (!S) setLook(P);
  if (!warmed[name]) { // ilk ziyarette bu gezegenin ortam/sis varyantlarını şimdi derle (ilk itki/patlamada takılmasın)
    await withTimeout(ground.userData.rocks, 8000);
    if (tok !== applyTok) return;
    const fv = R.flame.visible; R.flame.visible = true;
    try { if (W.prewarm) await W.prewarm(warmObjs()); } finally { R.flame.visible = fv; }
    warmed[name] = true;
  }
  ready = true; applied = name; canvas.style.opacity = 1; G.canvas.style.visibility = 'hidden';
}

/* ---------- kuvvet okları ---------- */
const arW = new Arrow(scene, '#ff4a3d'), arT = new Arrow(scene, '#46d39a'), arD = new Arrow(scene, '#58a6ff');
const tagBox = document.createElement('div'); tagBox.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:3;font:800 12px "Plus Jakarta Sans",Arial;color:#fff';
stage.appendChild(tagBox);
const mkTag = (bg) => { const d = document.createElement('div'); d.style.cssText = `position:absolute;transform:translate(8px,-50%);background:${bg};padding:3px 8px;border-radius:8px;white-space:nowrap;display:none`; tagBox.appendChild(d); return d; };
const tagW = mkTag('rgba(214,56,44,.92)'), tagT = mkTag('rgba(40,160,110,.92)'), tagD = mkTag('rgba(50,120,220,.92)');
function tagAt(el, p, txt) { const s = W.toScreen(p); if (!s.ok) { el.style.display = 'none'; return; } el.style.display = 'block'; el.style.left = Math.min(s.x, stage.clientWidth - txt.length * 7.2 - 32) + 'px'; el.style.top = s.y + 'px'; if (el._t !== txt) { el.textContent = txt; el._t = txt; } }

/* ---------- efektler ---------- */
function clearDebris() { debris.forEach(d => scene.remove(d.m)); debris.length = 0; }
function explode(p) {
  for (let i = 0; i < 26; i++) W.puff(p.clone().add(new THREE.Vector3((Math.random() - .5) * 3, Math.random() * 3, (Math.random() - .5) * 3)), new THREE.Vector3((Math.random() - .5) * 26, 4 + Math.random() * 20, (Math.random() - .5) * 26), { tex: flashTex, color: '#ffffff', size: 2.6 + Math.random() * 3.4, grow: 1.4, life: .5 + Math.random() * .6, drag: 2.5, op: 1, add: true, hdr: 3 });
  const air = cur !== 'Ay';
  for (let i = 0; i < (air ? 30 : 14); i++) W.puff(p.clone(), new THREE.Vector3((Math.random() - .5) * 18, 3 + Math.random() * 14, (Math.random() - .5) * 18), { color: cur === 'Mars' ? '#b07050' : '#3a3634', size: 3 + Math.random() * 4, grow: air ? 4 : 1.5, life: 2.5 + Math.random() * 2, drag: air ? 1.4 : .05, op: .8, grav: air ? -1 : 0 });
  clearDebris(); // üst üste patlamada eski parçalar sahnede birikmesin
  for (let i = 0; i < 28; i++) { const m = mkDeb(Math.random() < .5 ? white : dark); m.position.copy(p); scene.add(m); debris.push({ m, v: new THREE.Vector3((Math.random() - .5) * 30, 6 + Math.random() * 22, (Math.random() - .5) * 30), w: new THREE.Vector3(Math.random() * 9, Math.random() * 9, Math.random() * 9), t: 0 }); }
  shake = 1.6;
}
let shake = 0, landedOk = null;
let cokme = 0, cokmeV = 0, inisV = 0;
G.on = type => {
  if (type === 'reset' || type === 'hazir') { snap = true; R.root.visible = true; landedOk = null; cokme = cokmeV = 0; clearDebris(); return; }
  const p = new THREE.Vector3(G.s.x, G.s.h + CEN, 0);
  if (type === 'explode') { R.root.visible = false; landedOk = false; explode(p); }
  if (type === 'land') { landedOk = true; inisV = G.s.bitti.vy; cokmeV = -inisV * .55; toz(p.x, 26, 1.3); }
};
// yerden kalkan toz: havasız Ay'da taneler süzülmez, parabol çizip düşer
function toz(x, adet, k) {
  const ay = cur === 'Ay', jup = cur === 'Jüpiter', c = cur === 'Mars' ? '#c68a60' : cur === 'Dünya' ? '#b0a58c' : jup ? '#d8d0c0' : cur === 'Titan' ? '#9a7750' : '#aaa8a2';
  for (let i = 0; i < adet; i++) { const a = Math.random() * 6.283, sp = (9 + Math.random() * 18) * k; W.puff(_w.set(x + Math.cos(a) * 2, .35, Math.sin(a) * 2), _v.set(Math.cos(a) * sp, ay ? 1 + Math.random() * 5 * k : .5 + Math.random() * 2, Math.sin(a) * sp),
    ay ? { color: c, size: .9 + Math.random(), grow: 1.6, life: 2.4, drag: 0, grav: 1.6, op: .34 * k, floor: -1 } : { color: c, size: 1.5 + k * 2, grow: 3.4, life: 1.8, drag: 1.6, op: .5 * k }); }
}

/* ---------- kamera ---------- */
const camPos = new THREE.Vector3(0, 20, 90), camLook = new THREE.Vector3(0, 10, 0); let idleT = 0, snap = false;
const _want = new THREE.Vector3(), _look = new THREE.Vector3();
function updateCamera(dt, rp, pp) {
  const want = _want, look = _look, dar = camera.aspect < 1, tv = Math.tan(camera.fov * Math.PI / 360);
  if (G.durum === 'start') { idleT += dt; const a = Math.sin(idleT * .12) * .5 + .25; look.set(pp.x - (dar ? 0 : 9), 9, 0); want.set(look.x + Math.sin(a) * 46, 13 + Math.sin(idleT * .2) * 3, Math.cos(a) * 46); }
  else {
    // yüksekte roketi büyük tut, alçaldıkça pisti kadraja al; yatayda ikisi de görünür
    const bit = G.durum === 'end', ust = rp.y + (bit ? (dar ? 13 : 10) : 16), alt = Math.max(bit ? (dar ? -9 : -7) : -5, rp.y - (dar ? 66 : 58)), x0 = Math.min(rp.x, pp.x) - (dar ? 9 : 15), x1 = Math.max(rp.x, pp.x) + (dar ? 9 : 15);
    const d = clamp(Math.max((ust - alt) * .5 / tv, (x1 - x0) * .5 / (tv * camera.aspect)), bit ? 30 : 36, 210); look.set((x0 + x1) / 2, (ust + alt) / 2 + (dar ? d * .02 : d * .03), 0);
    want.set(look.x - d * .2, Math.max(4, look.y + d * .09 + 2), look.z + d);
  }
  if (snap) { camPos.copy(want); camLook.copy(look); snap = false; }
  const k = 1 - Math.exp(-dt * (G.durum === 'start' ? 1.2 : 3));
  camPos.lerp(want, k); camLook.lerp(look, k);
  camera.position.copy(camPos); camera.lookAt(camLook);
  if (shake > 0) { camera.position.x += (Math.random() - .5) * shake; camera.position.y += (Math.random() - .5) * shake; shake = Math.max(0, shake - dt * 1.8); }
}

/* ---------- kare ---------- */
let time = 0, dustT = 0, ruzT = 0, retryAt = 0;
// karede yeniden kullanılan geçici vektörler (her karede yeni nesne üretip çöp toplayıcıyı yormasın)
const _pp = new THREE.Vector3(), _rp = new THREE.Vector3(), _v = new THREE.Vector3(), _w = new THREE.Vector3(), _c = new THREE.Vector3(), _d = new THREE.Vector3();
const ZAX = new THREE.Vector3(0, 0, 1), SKY_T = new THREE.Vector3(-700, 520, -2900), SKY_O = new THREE.Vector3(-900, 330, -2900);
const LAMP_OK = [.4, 3, 1], LAMP_BAD = [3, .3, .2], LAMP_IDLE = [3, 2.2, .6];
function switchPlanet(name) {
  applyPlanet(name).catch(e => { console.error('gezegen uygulanamadı', e); cur = null; retryAt = performance.now() + 2000; });
}
function frame(dt) {
  time += dt;
  const st = G.s, gv = G.g, gez = gv.gez, P0 = FZ.GEZEGEN[gez], ref = (FZ.KURU + gv.yakit) * P0.g;
  if (cur !== gez && performance.now() >= retryAt) switchPlanet(gez);
  const pp = _pp.set(st.pistX, 0, 0), ol = gv.pist.w / PAD_W; padG.position.copy(pp); padG.position.y = ray.visible ? .55 : 0; padG.scale.set(ol, 1, ol);
  ray.visible = gez === 'Dünya' && !!gv.pist.v;
  if (ground && ground.userData.key === 'jupiter') ground.children.forEach(c => { if (c !== ground.userData.clouds && c !== ground.userData.kume) { if (c.userData.x0 == null) c.userData.x0 = c.position.x; c.position.x = c.userData.x0 + st.pistX - gv.pist.x; } });
  // iniş takımı yaylanması
  cokmeV += (-cokme * 90 - cokmeV * 9) * dt; cokme = clamp(cokme + cokmeV * dt, -.45, .2);
  const play = G.durum === 'play', guc = play ? st.guc : 0, zemin = ray.visible ? clamp(1 - st.h / 8, 0, 1) * .55 : 0;
  if (landedOk && st.pistV && Math.abs(st.pistX) < 75) st.x += st.pistV * dt, st.pistX += st.pistV * dt; // hareketli pistle birlikte gider
  const rp = _rp.set(st.x, st.h + CEN + cokme + zemin, 0);
  R.root.position.copy(rp); R.root.rotation.z = -st.aci; if (G.durum !== 'play') st.aci *= Math.exp(-dt * 6);
  // alev: havasız ortamda geniş ve soluk, havada dar ve şok elmaslı
  const u = R.flame.userData.u; u.t.value = time; u.guc.value = Math.min(1, guc * 1.15); u.vak.value = gez === 'Ay' ? 1 : gez === 'Mars' ? .7 : 0;
  R.flame.visible = guc > .02; R.flame.scale.set(1, (.45 + guc * .75) * (.96 + Math.random() * .08), 1);
  R.light.intensity = guc * (110 + Math.random() * 45);
  R.light.position.set(0, -CEN - 1.6, 0).applyAxisAngle(ZAX, R.root.rotation.z).add(rp); if (R.light.position.y < .8) R.light.position.y = .8;
  R.rcsL.material.opacity = play && st.yon > 0 ? .8 + Math.random() * .2 : 0; R.rcsR.material.opacity = play && st.yon < 0 ? .8 + Math.random() * .2 : 0;
  // duman ve toz
  if (guc > .05) { dustT -= dt; if (dustT <= 0) { dustT = .045; const hava = gez !== 'Ay' && gez !== 'Mars';
      if (hava) { const noz = _c.set(0, -CEN - 5, 0).applyAxisAngle(ZAX, -st.aci).add(rp); if (noz.y > .5) W.puff(noz, _v.set(-Math.sin(st.aci) * 8 + (gv.ruzgar || 0) * .6 + (Math.random() - .5) * 3, -16 * guc, (Math.random() - .5) * 3), { color: '#e8e2d8', size: 1.5, grow: 5, life: 2.2, drag: 2.2, op: .34 * guc, floor: -1 }); }
      if (st.h < 24) toz(rp.x, 3, (1 - st.h / 24) * guc); } }
  // lazer
  const lz = play && st.h > .5; lazer.visible = lazerN.visible = lz; if (lz) { lazer.position.set(rp.x, st.h, 0); lazer.scale.y = st.h; lazerN.position.set(rp.x, .16 + zemin + (ray.visible ? .5 : 0), 0); const b = Math.abs(st.x - st.pistX) < gv.pist.w / 2; lazerN.material.color.setRGB(b ? .6 : 2.8, b ? 2.6 : .9, b ? 1.4 : .5); lazer.material.color.copy(lazerN.material.color); }
  // toz fırtınası
  if (cur === gez && PL[gez].fog) { const f = PL[gez].fog[1] * (gv.sis ? 4.2 : 1); scene.fog.density += (f - scene.fog.density) * Math.min(1, dt * 3); scene.backgroundIntensity = 1; const S = skyC['env:' + PL[gez].env]; if (S) scene.background = gv.sis ? scene.fog.color : S.bg; }
  if (gv.ruzgar && G.durum !== 'end') { ruzT -= dt; if (ruzT <= 0) { ruzT = gv.sis ? .05 : .11; W.puff(_c.set(camera.position.x - 60 + Math.random() * 40, Math.max(1, camLook.y + (Math.random() - .5) * 60), -20 + Math.random() * 45), _v.set(gv.ruzgar * 3, (Math.random() - .5) * 2, 0), { color: gv.sis ? '#c98f66' : gez === 'Titan' ? '#c99a5c' : '#eadfc9', size: gv.sis ? 7 : 2.6, grow: 1.5, life: 3, drag: 0, op: gv.sis ? .3 : .13 }); } }
  // enkaz
  for (let i = debris.length - 1; i >= 0; i--) { const d = debris[i]; d.t += dt; d.v.y -= P0.g * dt; d.m.position.addScaledVector(d.v, dt); d.m.rotation.x += d.w.x * dt; d.m.rotation.y += d.w.y * dt;
    if (d.m.position.y < .15) { d.m.position.y = .15; d.v.multiplyScalar(.35); d.v.y = Math.abs(d.v.y) * .3; d.w.multiplyScalar(.5); } }
  // pist ışıkları
  for (let i = 0; i < lamps.length; i++) { const on = landedOk === true ? 1 : landedOk === false ? (Math.sin(time * 10) > 0 ? 1 : .15) : (Math.sin(time * 5 - i * .6) > .2 ? 1 : .25); const c = landedOk === true ? LAMP_OK : landedOk === false ? LAMP_BAD : LAMP_IDLE; lamps[i].material.color.setRGB(c[0] * on, c[1] * on, c[2] * on); }
  // kuvvetler: ok boyları kuvvetle orantılı, etiketler kilonewton
  const kn = f => (f / 1000).toFixed(1).replace('.', ',') + ' kN';
  if (G.kuvvet && play && R.root.visible) { const ag = FZ.kutle(st) * P0.g, Kf = 3.4 / ref;
    arW.set(_c.copy(rp).add(_w.set(2.2, 0, 1.6)), _v.set(0, -ag * Kf, 0), .17); tagAt(tagW, _c.copy(rp).add(_w.set(2.5, -ag * Kf * .6, 1.6)), 'Ağırlık ' + kn(ag));
    if (st.F > 1) { arT.set(_c.copy(rp).add(_w.set(-2.2, 0, 1.6)), _d.set(Math.sin(st.aci), Math.cos(st.aci), 0).multiplyScalar(st.F * Kf), .17); tagAt(tagT, _c.copy(rp).add(_w.set(-1.9, st.F * Kf * .6, 1.6)), 'İtki ' + kn(st.F)); } else { arT.hide(); tagT.style.display = 'none'; }
    const fd = st.Fd || 0; if (Math.abs(fd) > ref * .06) { arD.set(_c.copy(rp).add(_w.set(4.6, 0, 1.6)), _v.set(0, fd * Kf, 0), .13); tagAt(tagD, _c.copy(rp).add(_w.set(4.9, fd * Kf * .6, 1.6)), 'Hava direnci ' + kn(Math.abs(fd))); } else { arD.hide(); tagD.style.display = 'none'; } }
  else { arW.hide(); arT.hide(); arD.hide(); tagW.style.display = tagT.style.display = tagD.style.display = 'none'; }
  // gökyüzü cisimleri
  stars.position.copy(camera.position);
  if (skyBody.visible) { skyBody.position.copy(camera.position).add(cur === 'Titan' ? SKY_T : SKY_O); skyBody.rotation.y += dt * .01; saturnRing.position.copy(skyBody.position); saturnRing.rotation.set(-1.25, .2, .3); }
  if (ground && ground.userData.clouds) { ground.userData.clouds.material.uniforms.t.value = time; ground.userData.kume.position.x = Math.sin(time * .02) * 40; }
  // gölge kutusu roketi takip etsin
  sun.target.position.set(Math.round(rp.x / 2) * 2, 0, 0); sun.position.copy(sun.target.position).addScaledVector(W.sunDir, 200);
  updateCamera(dt, rp, pp);
  W.frame(dt);
}
/* ---------- film katmanı: her gezegenin kendi havası, roket net kalır ---------- */
const FL = createSinema(W, { kutu: [3.6, 9, 3.6, -5.4] }), HV = { Ay: 'ay', Mars: 'mars' };
FL.bagla(() => { const d = camera.position.distanceTo(R.root.position); return { hava: HV[cur] || 'sicak', cisim: R.root, hiz: .3, odak: [d * .35, d + 60, .0035] }; });

/* ---------- başlat ---------- */
canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .6s';
let boots = 0;
(function boot() {
  applyPlanet(G.g.gez).then(() => { window.BFY_R3D = { frame, ready: true }; })
    .catch(e => { console.error('3B sahne açılamadı', e); cur = null; if (++boots < 3) setTimeout(boot, 2000); }); // 2B oyun bu arada çalışmaya devam eder
})();
window.__r3d = { R, camera, scene, W, renderer, get planet() { return applied; } };
