// BFY · Ortak sinematik 3B motor (Three.js r180, kendi barındırdığımız)
// Her laboratuvar bu modülü içe aktarır: sahne, ortam (HDRI), son işleme, uyarlanır kalite,
// yörünge kamerası, parçacıklar, oklar ve HUD yardımcıları burada.
import * as THREE from 'three';
import {retryLoad} from '../bfy-board-core.mjs?v=20261120-class1';
import { GLTFLoader } from './lib/loaders/GLTFLoader.js';
import { HDRLoader } from './lib/loaders/HDRLoader.js';
import { EffectComposer } from './lib/postprocessing/EffectComposer.js';
import { RenderPass } from './lib/postprocessing/RenderPass.js';
import { UnrealBloomPass } from './lib/postprocessing/UnrealBloomPass.js';
import { OutputPass } from './lib/postprocessing/OutputPass.js';
import { ShaderPass } from './lib/postprocessing/ShaderPass.js';
import { SanitizeShader } from './lib/shaders/SanitizeShader.js';
import { createSky } from './bfy-sky.js?v=1';
import { sakinCizim, kaliteOku, kaliteYaz } from './sakin.js?v=2';
export { THREE };

/* ---------- küçük yardımcılar ---------- */
export const $ = id => document.getElementById(id);
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
export const fmt = (n, d = 1) => (Math.abs(n) < .5 * Math.pow(10, -d) ? 0 : n).toFixed(d).replace('.', ',');
export const DEG = Math.PI / 180;
export const reduceMotion = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
export const isMobile = Math.min(screen.width, screen.height) < 700 || /Android|iPhone|iPad/i.test(navigator.userAgent);
export function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const Noise = (() => {
  const R = rng(1907); const p = new Uint8Array(512); const b = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  for (let i = 0; i < 512; i++) p[i] = b[i & 255];
  const g = [[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1]], F2 = .5 * (Math.sqrt(3) - 1), G2 = (3 - Math.sqrt(3)) / 6;
  function n2(x, y) {
    const s = (x + y) * F2, i = Math.floor(x + s), j = Math.floor(y + s), t = (i + j) * G2, x0 = x - (i - t), y0 = y - (j - t);
    const i1 = x0 > y0 ? 1 : 0, j1 = 1 - i1, x1 = x0 - i1 + G2, y1 = y0 - j1 + G2, x2 = x0 - 1 + 2 * G2, y2 = y0 - 1 + 2 * G2, ii = i & 255, jj = j & 255; let n = 0;
    let t0 = .5 - x0 * x0 - y0 * y0; if (t0 > 0) { const q = g[p[ii + p[jj]] & 7]; t0 *= t0; n += t0 * t0 * (q[0] * x0 + q[1] * y0); }
    let t1 = .5 - x1 * x1 - y1 * y1; if (t1 > 0) { const q = g[p[ii + i1 + p[jj + j1]] & 7]; t1 *= t1; n += t1 * t1 * (q[0] * x1 + q[1] * y1); }
    let t2 = .5 - x2 * x2 - y2 * y2; if (t2 > 0) { const q = g[p[ii + 1 + p[jj + 1]] & 7]; t2 *= t2; n += t2 * t2 * (q[0] * x2 + q[1] * y2); }
    return 70 * n;
  }
  const fbm = (x, y, o = 5) => { let a = .5, f = 1, s = 0; for (let i = 0; i < o; i++) { s += a * n2(x * f, y * f); f *= 2.03; a *= .5; } return s; };
  return { n2, fbm };
})();
export function canvasTex(w, h, draw, { repeat = null, srgb = true } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  t.anisotropy = 8; return t;
}

/* ---------- ortamlar (fotoğraf gerçekliğinde 360° arka planlar) ---------- */
const BASE = new URL('./', import.meta.url).href;
export const ENVS = {
  alps: { bg: 'env/earth_bg.jpg', hdr: 'env/earth_1k.hdr', sunUV: [.5967, .2598], rot: 2.45, exposure: .95, sunI: 3.4, sunC: '#fff2dc', hemi: .5 },
  lake: { bg: 'env/lake_bg.jpg', hdr: 'env/lake_1k.hdr', sunUV: [.5947, .2539], rot: 2.83, exposure: .95, sunI: 3.2, sunC: '#fff2dc', hemi: .45 },
  lab:  { bg: 'env/lab_bg_2k.webp', hdr: 'env/lab_1k.hdr', sunUV: [.54, .28], rot: 0, exposure: 1.0, sunI: 1.6, sunC: '#fff6ea', hemi: .25, tek: true },
};
const uvToDir = (u, vTop) => { const phi = (u - .5) * Math.PI * 2, th = (.5 - vTop) * Math.PI; return new THREE.Vector3(Math.cos(th) * Math.cos(phi), Math.sin(th), Math.cos(th) * Math.sin(phi)); };

/* ---------- dünya ---------- */
export function createWorld({ stage, canvas, fov = 36, near = .02, far = 20000, bloom = [.25, .5, .96], shadowBox = 4, shadowFar = 60, antialiasSamples, crispSky = true, sakin = false } = {}) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' }); }
  catch (e) { const L = $('loading'); if (L) L.innerHTML = '<div style="max-width:420px;text-align:center;padding:20px">Tarayıcın 3B grafiği (WebGL) desteklemiyor. Chrome, Edge ya da Safari\'nin güncel sürümünü dene.</div>'; throw e; }
  const DPR = Math.min(window.devicePixelRatio || 1, isMobile ? 1.75 : 2);
  renderer.setPixelRatio(DPR); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 16 / 9, near, far);
  // Yarım hassasiyetli tampona çizemeyen cihazda siyah ekran olmasın
  const canHalf = renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float');
  const aaParam = new URLSearchParams(location.search).get('aa'), SAMPLES = aaParam != null ? +aaParam : (antialiasSamples ?? 4);
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: canHalf ? THREE.HalfFloatType : THREE.UnsignedByteType, samples: SAMPLES }));
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new ShaderPass(SanitizeShader)); // Inf/NaN → bloom ekranı karartmasın
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), bloom[0], bloom[1], bloom[2]);
  composer.addPass(bloomPass); composer.addPass(new OutputPass());
  const hemi = new THREE.HemisphereLight('#c8d6ea', '#6a6450', .3); scene.add(hemi);
  const sun = new THREE.DirectionalLight('#ffffff', 2); sun.castShadow = true;
  sun.shadow.mapSize.set(isMobile ? 1024 : 2048, isMobile ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -shadowBox, right: shadowBox, top: shadowBox, bottom: -shadowBox, near: .1, far: shadowFar });
  sun.shadow.bias = -.0002; sun.shadow.normalBias = .02; scene.add(sun, sun.target);
  const sunDir = new THREE.Vector3(-.4, .8, .5).normalize();

  const manager = new THREE.LoadingManager();
  let resourceWarning;
  const warnResource = () => {
    if(resourceWarning)return;
    resourceWarning=document.createElement('div');resourceWarning.setAttribute('role','status');
    resourceWarning.style.cssText='position:absolute;bottom:12px;left:12px;right:12px;z-index:20;background:#fff5d9;color:#283a30;border-radius:10px;padding:12px;font:15px/1.4 system-ui;display:flex;gap:12px;align-items:center';
    const message=document.createElement('span');message.textContent='Bazı görsel dosyalar yüklenemedi. Deney çalışır; eksik görselleri yeniden yükleyebilirsin.';
    const retry=document.createElement('button');retry.textContent='Yeniden yükle';retry.style.cssText='min-height:48px;flex-shrink:0';retry.onclick=()=>location.reload();resourceWarning.append(message,retry);stage.append(resourceWarning);
  };
  class RecoveringTextureLoader extends THREE.TextureLoader {
    load(url,onLoad,onProgress,onError){
      const target=new THREE.Texture();
      retryLoad(()=>new Promise((resolve,reject)=>super.load(url,resolve,onProgress,reject)))
        .then(texture=>{target.image=texture.image;target.needsUpdate=true;texture.dispose();onLoad?.(target);})
        .catch(error=>{warnResource();onError?.(error);});
      return target;
    }
  }
  manager.addHandler(/\.(?:png|jpe?g|webp)(?:\?.*)?$/i,new RecoveringTextureLoader(manager));
  window.addEventListener('bfy:capture',()=>composer.render(0));
  manager.onProgress = (u, l, t) => { const el = $('load-pct'); if (el && el.tagName === 'I') el.style.width = l / t * 100 + '%'; else if (el) el.textContent = Math.round(l / t * 100) + '%'; };
  const texL = new RecoveringTextureLoader(manager), hdrL = new HDRLoader(manager), gltfL = new GLTFLoader(manager);
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const W = { THREE, renderer, scene, camera, composer, bloomPass, hemi, sun, sunDir, pmrem, stage, canvas, DPR };
  W.json = path => retryLoad(async()=>{const response=await fetch(BASE+path);if(!response.ok)throw Error('Kaynak yüklenemedi: '+response.status);return response.json();});
  W.tex = (path, srgb = true, rep) => { const t = texL.load(BASE + path); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = aniso; if (rep) t.repeat.set(rep[0], rep[1]); return t; };
  const gcache = {};
  const TEXKEYS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'aoMap', 'emissiveMap', 'clearcoatMap', 'clearcoatNormalMap', 'sheenColorMap', 'alphaMap'];
  const sharpen = root => root.traverse(o => { if (!o.isMesh) return; (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => TEXKEYS.forEach(k => { if (m[k]) { m[k].anisotropy = aniso; m[k].needsUpdate = true; } })); });
  W.gltf = path => gcache[path] || (gcache[path] = retryLoad(() => new Promise((res, rej) => gltfL.load(BASE + path, g => { sharpen(g.scene); res(g.scene); }, undefined, rej))).catch(error=>{delete gcache[path];warnResource();throw error;}));
  // Optional decorative models keep their existing procedural fallback after a failed load.
  W.optionalModel = path => W.gltf(path).catch(error=>{console.warn('BFY optional model:',path,error);return null;});
  // Keskin 360° arka plan (bikübik, küp haritaya çevirmeden). Arka planı kendi yöneten oyun crispSky:false verir.
  W.sky = crispSky ? createSky(scene, camera) : null;
  // Masaüstünde, bulanık olmayan ortamlarda 8K sürüm yüklenip yerine geçer (telefon 4K'da kalır)
  const hiBgOK = !isMobile && renderer.capabilities.maxTextureSize >= 8192 && (navigator.deviceMemory || 8) >= 4 && new URLSearchParams(location.search).get('bg') !== '4k';
  function loadHiBg(E, lo) {
    if (!hiBgOK || E.blur || E.tek || W.Q.level < 2) return;
    new THREE.TextureLoader().load(BASE + E.bg.replace('_bg.jpg', '_bg_8k.jpg'), t => {
      if (W.sky.texture !== lo) { t.dispose(); return; } // bu arada başka ortama geçildiyse
      t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace; W.sky.set(t, { mips: false }); lo.dispose();
    }, undefined, () => { });
  }
  W.loadEnv = key => new Promise((res, reject) => {
    const E = ENVS[key]; let pend = 2; const done = () => { if (--pend === 0) res(); };
    texL.load(BASE + E.bg, t => { t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
      if (W.sky) { W.sky.set(t); loadHiBg(E, t); } else scene.background = t; done(); }, undefined, reject);
    retryLoad(()=>new Promise((resolve,reject)=>hdrL.load(BASE + (isMobile ? E.hdr.replace('_1k', '_512') : E.hdr),resolve,undefined,reject))).then(t => { t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = pmrem.fromEquirectangular(t).texture; t.dispose(); done(); }, reject);
    scene.backgroundRotation.set(0, E.rot, 0); scene.environmentRotation.set(0, E.rot, 0);
    scene.backgroundBlurriness = E.blur || 0; scene.backgroundIntensity = 1; scene.environmentIntensity = 1;
    sunDir.copy(uvToDir(E.sunUV[0], E.sunUV[1]).applyAxisAngle(new THREE.Vector3(0, 1, 0), -E.rot));
    sun.color.set(E.sunC); sun.intensity = E.sunI; hemi.intensity = E.hemi; renderer.toneMappingExposure = E.exposure;
  });

  W.showLoadError = error => {
    console.error('BFY environment could not be loaded', error);
    const loading = $('loading');
    if (!loading) return;
    loading.classList.remove('off');
    loading.style.opacity = '1';
    loading.replaceChildren();
    const box = document.createElement('div');
    box.style.cssText = 'max-width:480px;text-align:center;padding:24px;line-height:1.6';
    const message = document.createElement('p');
    message.textContent = 'Sahne dosyaları yüklenemedi. İnternet bağlantısını kontrol edip yeniden dene.';
    const retry = document.createElement('button');
    retry.type = 'button'; retry.className = 'b'; retry.textContent = 'Yeniden dene';
    retry.addEventListener('click', () => location.reload());
    box.append(message, retry); loading.append(box);
  };

  /* uyarlanır kalite */
  const qp = new URLSearchParams(location.search).get('q');
  const Q = W.Q = { level: qp === 'low' ? 0 : qp === 'med' ? 1 : qp === 'high' ? 2 : ((sakin ? kaliteOku() : null) ?? (isMobile ? 1 : 2)), locked: !!qp, dpr: DPR, frames: 0, acc: 0, warm: 0 };
  let RW = 1, RH = 1;
  function resize() {
    const r = stage.getBoundingClientRect(), w = Math.max(1, r.width), h = Math.max(1, r.height); RW = w; RH = h;
    renderer.setSize(w, h, false); composer.setPixelRatio(Q.dpr); composer.setSize(w, h); bloomPass.setSize(w * Q.dpr / 2, h * Q.dpr / 2);
    camera.aspect = w / h; camera.updateProjectionMatrix(); W.onResize && W.onResize(w, h);
  }
  function applyQuality() {
    Q.dpr = Q.level === 2 ? DPR : Q.level === 1 ? Math.min(DPR, 1.5) : Math.min(DPR, 1.25); renderer.setPixelRatio(Q.dpr); bloomPass.enabled = Q.level > 0;
    // kenar yumuşatma her kademede açık, yalnız en düşükte azalır (kapalıyken kenarlar tırtıklı görünür)
    const smp = Q.level === 0 ? Math.min(SAMPLES, 2) : SAMPLES;
    [composer.renderTarget1, composer.renderTarget2].forEach(rt => { if (rt.samples !== smp) { rt.samples = smp; rt.dispose(); } });
    const sm = Q.level === 2 ? (isMobile ? 1024 : 2048) : 1024;
    if (sun.shadow.mapSize.x !== sm) { sun.shadow.mapSize.set(sm, sm); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    // gölge türü yalnız açılışta seçilir: oyun sırasında değişirse bütün gölgelendiriciler yeniden derlenir (takılma)
    if (!Q.shadowSet) { renderer.shadowMap.type = Q.level === 0 ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; Q.shadowSet = true; } resize();
  }
  W.resize = resize; applyQuality();
  // Sürekli ölçüm: gerçekten yavaşsa bir kademe düş (2 → 1 → 0). Simülasyonlarda (sakin) daha erken karar verilir ve hatırlanır
  const ISIN = sakin ? 3 : 6, PENCERE = sakin ? 2.5 : 4;
  function qualityTick(raw) {
    // art arda iki 4 sn'lik pencerede gerçekten yavaşsa bir kademe düşer; kısa yük anları görüntüyü bozmaz
    if (Q.locked || Q.level === 0 || document.hidden) return;
    Q.warm += raw; if (Q.warm < ISIN || raw > .5) return;
    Q.frames++; Q.acc += raw;
    if (Q.acc >= PENCERE) { const fps = Q.frames / Q.acc; Q.frames = 0; Q.acc = 0; Q.bad = (Q.level === 2 ? fps < 26 : fps < 20) ? (Q.bad || 0) + 1 : 0;
      if (Q.bad >= 2) { Q.level = sakin && fps < 13 ? 0 : Q.level - 1; Q.bad = 0; if (sakin) kaliteYaz(Q.level); applyQuality(); Q.warm = 0; } }
  }
  // WebGL bağlamı kaybolursa ekran kararıp donmasın: daha hafif ayarla yeniden aç
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    const L = $('loading'); if (L) { L.classList.remove('off'); L.style.opacity = 1; L.innerHTML = '<div style="max-width:420px;text-align:center;padding:20px">Grafik kartı sıfırlandı, sahne daha hafif ayarla yeniden açılıyor…</div>'; }
    setTimeout(() => { const u = new URL(location.href); u.searchParams.set('q', Q.level > 1 ? 'med' : 'low'); location.replace(u.toString()); }, 900);
  });
  new ResizeObserver(resize).observe(stage);

  /* ekran izdüşümü ve etiketler */
  const V = new THREE.Vector3();
  // boyut resize()'da önbelleğe alınır: her etikette getBoundingClientRect sayfa düzenini zorlamasın
  W.toScreen = p => { V.copy(p).project(camera); return { x: (V.x * .5 + .5) * RW, y: (-V.y * .5 + .5) * RH, ok: V.z < 1 && V.z > -1 }; };
  W.tag = (el, p, html) => { if (!el) return; const s = W.toScreen(p); if (!s.ok) { el.style.display = 'none'; return; } el.style.display = 'block'; el.style.left = s.x + 'px'; el.style.top = s.y + 'px'; if (html != null && el._h !== html) { el.innerHTML = html; el._h = html; } };

  /* yörünge kamerası */
  const orbit = W.orbit = { target: new THREE.Vector3(), r: 2, th: 0, ph: 1.2, minR: .3, maxR: 50, minPh: .2, maxPh: 1.52, enabled: true, auto: 0, look: new THREE.Vector3() };
  W.orbitPos = (o = orbit) => new THREE.Vector3(Math.sin(o.ph) * Math.sin(o.th), Math.cos(o.ph), Math.sin(o.ph) * Math.cos(o.th)).multiplyScalar(o.r).add(o.target);
  const pointers = new Map(); let pinch0 = 0, r0 = 0, dragging = false;
  W.pointerHook = null; // laboratuvar kendi sürükleme işlemini buraya bağlar: (type, e) => true ise yörüngeyi engeller
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); r0 = orbit.r; dragging = false; return; }
    dragging = !(W.pointerHook && W.pointerHook('down', e)); if (dragging) orbit.auto = 0;
  });
  canvas.addEventListener('pointermove', e => {
    const prev = pointers.get(e.pointerId); if (!prev) { W.pointerHook && W.pointerHook('hover', e); return; }
    const now = { x: e.clientX, y: e.clientY }; pointers.set(e.pointerId, now);
    if (pointers.size === 2) { const [a, b] = [...pointers.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch0) orbit.r = clamp(r0 * pinch0 / d, orbit.minR, orbit.maxR); return; }
    if (!dragging) { W.pointerHook && W.pointerHook('move', e); return; }
    if (!orbit.enabled) return;
    orbit.th -= (now.x - prev.x) * .006; orbit.ph = clamp(orbit.ph - (now.y - prev.y) * .005, orbit.minPh, orbit.maxPh);
  });
  const up = e => { pointers.delete(e.pointerId); if (!dragging) W.pointerHook && W.pointerHook('up', e); dragging = false; if (pointers.size < 2) pinch0 = 0; };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('wheel', e => { if (!orbit.enabled) return; e.preventDefault(); orbit.r = clamp(orbit.r * Math.exp(e.deltaY * .0012), orbit.minR, orbit.maxR); }, { passive: false });
  W.updateOrbit = (dt, k = 7) => {
    if (orbit.auto) orbit.th += orbit.auto * dt;
    camera.position.lerp(W.orbitPos(), 1 - Math.exp(-dt * k)); orbit.look.lerp(orbit.target, 1 - Math.exp(-dt * k)); camera.lookAt(orbit.look);
  };
  W.ray = (e) => { const r = canvas.getBoundingClientRect(); const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera); return rc; };

  /* parçacıklar */
  W.smokeTex = (() => { const N = 128, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d'); const img = g.createImageData(N, N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N - .5, y = j / N - .5, r = Math.hypot(x, y) * 2, n = Noise.fbm(i * .045, j * .045, 5) * .5 + .5, a = Math.max(0, 1 - r) ** 1.6 * (.55 + n * .9), k = (j * N + i) * 4, l = 200 + n * 55;
      img.data[k] = img.data[k + 1] = img.data[k + 2] = l; img.data[k + 3] = clamp(a * 255, 0, 255); }
    g.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  W.dropTex = canvasTex(64, 64, g => { const gr = g.createRadialGradient(28, 26, 2, 32, 32, 30); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(220,240,255,.8)'); gr.addColorStop(1, 'rgba(200,230,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  // Parçacık havuzu: sprite + malzeme yeniden kullanılır. Eskiden her parçacık malzemesi dispose ediliyordu;
  // son parçacık sönünce Three.js programı siliyor, sonraki efektte yeniden derleyip takılıyordu. Çöp toplayıcı da rahatlar.
  const parts = [], pool = { 0: [], 1: [] }, MAXPARTS = 220;
  W.puff = (pos, vel, { color = '#dcdcdc', size = 1, grow = 2, life = 2.5, grav = 0, drag = 1.2, op = .8, tex = W.smokeTex, add = false, hdr = 1, floor = -1e9 } = {}) => {
    if (parts.length >= MAXPARTS || (Q.level === 0 && !add && Math.random() < .4)) return;
    const key = add ? 1 : 0; let s = pool[key].pop();
    if (!s) { s = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending, toneMapped: !add })); s.userData.key = key; scene.add(s); }
    const m = s.material; m.map = tex; m.color.set(color).multiplyScalar(hdr); m.opacity = op; m.rotation = Math.random() * 6;
    s.visible = true; s.position.copy(pos); s.scale.setScalar(size);
    const p = parts[parts.length] = s.userData.p || (s.userData.p = { v: new THREE.Vector3() });
    p.s = s; p.v.copy(vel); Object.assign(p, { size, grow, life, t: 0, grav, drag, op, floor, spin: (Math.random() - .5) * .8 });
  };
  function stepParts(dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t += dt; const k = p.t / p.life;
      if (k >= 1 || p.s.position.y < p.floor) { p.s.visible = false; pool[p.s.userData.key].push(p.s); parts.splice(i, 1); continue; }
      p.v.multiplyScalar(Math.exp(-p.drag * dt)); p.v.y -= p.grav * dt; p.s.position.addScaledVector(p.v, dt); p.s.material.rotation += p.spin * dt;
      p.s.scale.setScalar(p.size * (1 + p.grow * Math.sqrt(k))); p.s.material.opacity = p.op * (1 - k) * (k < .06 ? k / .06 : 1);
    }
  }

  /* döngü */
  const clock = new THREE.Clock(); let visible = true, first = true, cizdi = false;
  const ciz = sakin ? sakinCizim({ renderer, scene, camera, composer }) : null; // simülasyonlar: değişmeyen kare çizilmez
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);
  W.update = null;
  function tick() {
    requestAnimationFrame(tick);
    if (window.__pause) { clock.getDelta(); return; }
    const raw = clock.getDelta(), dt = Math.min(raw, 1 / 20);
    if (!W.shown()) return;
    try { W.update && W.update(dt); } catch (e) { console.error(e); } // tek bir hata döngüyü dondurmasın
    stepParts(dt);
    const c = ciz ? ciz(dt, W.canli) : (composer.render(dt), true);
    if (first) { first = false; const L = $('loading'); if (L) L.classList.add('off'); }
    if (c && (cizdi || !ciz)) qualityTick(raw); cizdi = c;
  }
  W.shown = () => !document.hidden && (visible || !!document.fullscreenElement || stage.classList.contains('pseudo-full') || !!stage.closest('.pseudo-full') || !!window.__rec);
  let lastFrame = 0;
  // Oyunlar kendi döngülerinden bunu çağırır: sahne ekranda değilse çizim atlanır, kalite ölçümü de burada yapılır
  W.frame = dt => {
    W.update && W.update(dt); stepParts(dt);
    if (!W.shown()) return;
    composer.render(dt);
    const now = performance.now(); if (lastFrame) qualityTick((now - lastFrame) / 1000); lastFrame = now;
  };
  // Önceden derleme: oyunun sonradan ortaya çıkan nesnelerinden (kırıklar, mayınlar, mercekler…) birer örnek
  // verilir; sahneye geçici eklenip parçacıklarla birlikte derlenir, gölge geçişi için bir kare çizilir, sonra kaldırılır.
  W.prewarm = async (objs = []) => {
    const at = new THREE.Vector3(0, 0, -2).applyQuaternion(camera.quaternion).add(camera.position);
    [W.smokeTex, W.dropTex].forEach(t => [false, true].forEach(add => W.puff(at, new THREE.Vector3(), { tex: t, add, op: 0, life: .05 })));
    const g = new THREE.Group(); objs.forEach(o => { if (!o.parent) { g.add(o); o.visible = true; } }); g.position.copy(at); scene.add(g);
    // sahne son işleme tamponuna çizildiği için o hedefin varyantı derlenmeli (ekran varyantı hiç kullanılmaz)
    const prevRT = renderer.getRenderTarget(); renderer.setRenderTarget(composer.renderTarget1);
    try { if (renderer.compileAsync) await renderer.compileAsync(scene, camera); else renderer.compile(scene, camera); } catch (e) { }
    renderer.setRenderTarget(prevRT);
    try { composer.render(0); } catch (e) { }
    scene.remove(g); objs.forEach(o => { if (o.parent === g) g.remove(o); });
  };
  // Nesneyi ve alt nesnelerinin geometri/malzemelerini serbest bırakır (paylaşılan dokulara dokunmaz)
  W.disposeDeep = obj => {
    if (!obj) return; if (obj.parent) obj.parent.remove(obj);
    obj.traverse(o => { if (o.geometry && !o.geometry.userData.shared) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach(m => { if (!m.userData.shared) m.dispose(); }); });
  };
  W.start = () => {
    // Açılışta gölgelendiricileri önceden derle: ilk etkileşimde takılma olmasın
    [W.smokeTex, W.dropTex].forEach(t => [false, true].forEach(add => W.puff(camera.position.clone().add(new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion)), new THREE.Vector3(), { tex: t, add, op: 0, life: .05 })));
    { const prevRT = renderer.getRenderTarget(); renderer.setRenderTarget(composer.renderTarget1); try { renderer.compile(scene, camera); } catch (e) { } renderer.setRenderTarget(prevRT); }
    clock.getDelta(); requestAnimationFrame(tick);
  };

  // Tam ekran, sahneyi ayar paneliyle birlikte açar (.a3-grid); yalnız sahne açılınca ayarlar değiştirilemiyordu
  const fsEl = stage.closest('.a3-grid') || stage;
  W.bindFullscreen = btn => btn && btn.addEventListener('click', () => {
    if (document.fullscreenElement || fsEl.classList.contains('pseudo-full')) { if (document.fullscreenElement) document.exitFullscreen(); fsEl.classList.remove('pseudo-full'); return; }
    if (fsEl.requestFullscreen) fsEl.requestFullscreen().catch(() => fsEl.classList.add('pseudo-full')); else fsEl.classList.add('pseudo-full');
  });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') fsEl.classList.remove('pseudo-full'); });
  W.orient = (mesh, a, b) => { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); mesh.position.copy(a).addScaledVector(d, .5); mesh.scale.set(1, L, 1); mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); };
  return W;
}

/* ---------- ok (kalın, her zaman görünür) ---------- */
const UPV = new THREE.Vector3(0, 1, 0), TMPV = new THREE.Vector3();
export class Arrow {
  constructor(scene, color, { glow = 1.6, depthTest = false } = {}) {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(glow), depthTest, transparent: true, opacity: .96, toneMapped: false });
    this.g = new THREE.Group(); this.shaft = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 14).translate(0, .5, 0), m); this.head = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 20).translate(0, .5, 0), m);
    this.g.add(this.shaft, this.head); [this.g, this.shaft, this.head].forEach(o => o.renderOrder = 20); this.g.visible = false; scene.add(this.g); this.mat = m;
  }
  set(from, vec, thick) {
    const L = vec.length(); if (L < 1e-5) { this.g.visible = false; return; } this.g.visible = true;
    const hl = Math.min(L * .4, thick * 5), sl = L - hl;
    this.g.position.copy(from); this.g.quaternion.setFromUnitVectors(UPV, TMPV.copy(vec).divideScalar(L));
    this.shaft.scale.set(thick, sl, thick); this.head.position.y = sl; this.head.scale.set(thick * 2.6, hl, thick * 2.6);
  }
  hide() { this.g.visible = false; }
}

/* ---------- dünya koordinatlı PBR yüzey (döşeme kırıcı) ---------- */
export function worldUVMaterial({ map, normalMap, roughnessMap, tile = 1, tint = '#ffffff', roughness = 1, metalness = 0, normalScale = 1, envMapIntensity = .8, axis = 'xz' }) {
  const m = new THREE.MeshStandardMaterial({ map, normalMap, roughnessMap, roughness, metalness, envMapIntensity, color: tint });
  m.normalScale.set(normalScale, normalScale);
  m.userData.uOff = { value: new THREE.Vector3() }; // doku kaydırma (kayan zeminler için)
  m.onBeforeCompile = sh => {
    sh.uniforms.uTile = { value: tile }; sh.uniforms.uOff = m.userData.uOff;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    for (const c of ['map_fragment', 'normal_fragment_maps', 'roughnessmap_fragment', 'metalnessmap_fragment']) sh.fragmentShader = sh.fragmentShader.replace(`#include <${c}>`, THREE.ShaderChunk[c]);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos; uniform float uTile; uniform vec3 uOff;')
      .replace('void main() {', `void main() { vec2 wuv = (vWPos.${axis} + uOff.${axis}) / uTile;`)
      .replace(/vMapUv/g, 'wuv').replace(/vNormalMapUv/g, 'wuv').replace(/vRoughnessMapUv/g, 'wuv');
  };
  return m;
}
