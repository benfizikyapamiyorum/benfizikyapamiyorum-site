// BFY · Sinema katmanı: havadaki sis ve güneş ışığı, odak (alan derinliği), hıza bağlı bulanıklık, film rengi, ıslak zemin.
// Bütün 3B oyunlar için ortak: const F = createSinema(W); F.hava('aksam'); her karede F.kare(dt, {...})
import * as THREE from 'three';
import { Pass, FullScreenQuad } from './lib/postprocessing/Pass.js';
const C = c => new THREE.Color(c), VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';

/* ---------- havalar: ışık, sis ve film rengi birlikte değişir ---------- */
export const HAVA = {
  aksam: { sun: [.74, .33, .50], sunC: '#ffcf98', sunI: 5.4, hemiS: '#b4cbea', hemiG: '#7d7a58', hemiI: 1.0, env: 1.1, exp: 1.2, ust: C('#4b86cf').multiplyScalar(.95), ufuk: C('#f3e6d6').multiplyScalar(1.25), par: C('#ffb873').multiplyScalar(2.4), sis: C('#b4c4da').multiplyScalar(.85), sisD: .0016, sisH: .03, pan: C('#dfe8f2').multiplyScalar(1.7), pus: .55, gok: 1,
    golge: [.965, 1.0, 1.05], isik: [1.03, 1.0, .955], kont: 1.06, doy: 1.10, vin: .24, gren: .018, bloom: [.26, .55, 1.05] },
  yagmur: { sun: [-.35, .75, .5], sunC: '#a9c2e6', sunI: 1.25, hemiS: '#86a6d4', hemiG: '#39434b', hemiI: 1.25, env: .95, exp: 1.18, ust: C('#1c2c48').multiplyScalar(.75), ufuk: C('#64809f').multiplyScalar(.75), par: C('#6f8db2').multiplyScalar(.5), sis: C('#4c637f').multiplyScalar(.6), sisD: .0062, sisH: .02, pan: C('#465a75').multiplyScalar(.8), pus: .75, gok: 1,
    golge: [.95, 1.0, 1.08], isik: [1.06, 1.0, .92], kont: 1.05, doy: 1.08, vin: .32, gren: .024, bloom: [.42, .65, 1.05] },
  // açık arazi (Eğik Atış, Düşüş, Dünya'ya iniş): aynı altın saat, daha berrak hava
  arazi: { sun: [-.52, .40, .60], sunC: '#ffd3a0', sunI: 5.2, hemiS: '#b4cbea', hemiG: '#7d7a58', hemiI: 1.0, env: 1.05, exp: 1.12, ust: C('#4b86cf').multiplyScalar(.95), ufuk: C('#f3e6d6').multiplyScalar(1.25), par: C('#ffb873').multiplyScalar(2.2), sis: C('#c6d3e2').multiplyScalar(1.05), sisD: .00022, sisH: .02, pan: C('#fff3e2').multiplyScalar(1.12), pus: .10, gok: .55,
    golge: [.965, 1.0, 1.05], isik: [1.03, 1.0, .955], kont: 1.06, doy: 1.16, vin: .22, gren: .018, bloom: [.24, .5, 1.1] },
  ay: { sun: [-.90, .24, .10], sunC: '#fff3e2', sunI: 7.4, hemiS: '#7f9ccc', hemiG: '#4a4640', hemiI: .20, env: .16, exp: 1.18, golge: [.95, 1.0, 1.08], isik: [1.03, 1.0, .965], kont: 1.08, doy: 1.06, vin: .34, gren: .022, bloom: [.42, .55, 1.1] },
  mars: { sun: [-.70, .30, -.45], sunC: '#ffd0a2', sunI: 4.4, hemiS: '#d9a37c', hemiG: '#7a4a30', hemiI: .95, env: .9, exp: 1.08, par: C('#ffc79a').multiplyScalar(1.5), sis: C('#b8805c').multiplyScalar(.62), sisD: .0010, sisH: .03, pus: .30, golge: [1.0, .985, 1.02], isik: [1.03, 1.0, .95], kont: 1.07, doy: 1.05, vin: .30, gren: .022, bloom: [.32, .55, 1.1] },
  // ışığını oyunun kendisi yöneten yerler
  sicak: { koru: 1, par: C('#ffd2a0').multiplyScalar(1.0), golge: [.97, 1.0, 1.04], isik: [1.03, 1.0, .96], kont: 1.06, doy: 1.05, vin: .28, gren: .018, bloom: [.36, .5, 1.12] },
  deniz: { koru: 1, su: 1, golge: [.93, 1.0, 1.05], isik: [1.04, 1.0, .94], kont: 1.08, doy: 1.08, vin: .40, gren: .020, bloom: [.42, .55, .95] },
  // simülasyonlar: motorun kendi ışığı ve parlaması kalır; yalnız ton, derinlik ve kenar kararması. Kum ve hareket bulanıklığı yok
  lab: { koru: 1, golge: [.95, 1.0, 1.06], isik: [1.02, 1.0, .975], kont: 1.05, doy: 1.10, vin: .32, gren: 0 },
  labnotr: { koru: 1, golge: [1, 1, 1], isik: [1, 1, 1], kont: 1.0, doy: 1.0, vin: .12, gren: 0 },
  labdis: { koru: 1, par: C('#ffc890').multiplyScalar(1.1), sis: C('#dfe6ec').multiplyScalar(.9), sisD: 0, sisH: .03, pus: 0, pan: C('#fff1de').multiplyScalar(1.08), golge: [.96, 1.0, 1.05], isik: [1.04, 1.0, .95], kont: 1.05, doy: 1.15, vin: .22, gren: 0 },
  atolye: { koru: 1, golge: [.96, 1.0, 1.06], isik: [1.05, 1.0, .93], kont: 1.07, doy: 1.05, vin: .38, gren: .016, bloom: [.42, .55, 1.0] },
};
const GOK = `vec3 gokRenk(vec3 d){ float y = max(d.y, 0.); vec3 c = mix(uUfuk, uUst, 1. - exp(-y * 4.2)); float s = max(dot(d, uSun), 0.); return c + uPar * (pow(s, 7.) * .30 + pow(s, 60.) * .7 + smoothstep(.9994, .9998, s) * 9.); }`;

class FilmPass extends Pass {
  constructor(W, S) {
    super(); this.W = W; this.S = S; this.rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthBuffer: false });
    const u = this.u = { tC: { value: null }, tD: { value: null }, iVP: { value: new THREE.Matrix4() }, pVP: { value: new THREE.Matrix4() }, uCam: { value: new THREE.Vector3() }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uUst: { value: C('#fff') }, uUfuk: { value: C('#fff') }, uPar: { value: C('#fff') }, uSis: { value: C('#fff') }, uSisD: { value: 0 }, uSisH: { value: .03 }, uPan: { value: C('#fff') }, uPus: { value: 0 }, uGok: { value: 0 },
      uPx: { value: new THREE.Vector2() }, uOdak: { value: new THREE.Vector4(1, 10, 20, 0) }, uHiz: { value: 0 }, uIc: { value: new THREE.Matrix4() }, uIcP: { value: new THREE.Matrix4() }, uKutu: { value: new THREE.Vector4(2.4, 1.6, 1, .035) }, uSu: { value: 0 }, uSuC: { value: C('#9fe6f2') }, uKay: { value: 0 }, uT: { value: 0 } };
    this.a = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, depthTest: false, depthWrite: false, fragmentShader: `
      varying vec2 vUv; uniform sampler2D tC, tD; uniform mat4 iVP; uniform vec3 uCam, uSun, uUst, uUfuk, uPar, uSis, uPan; uniform float uSisD, uSisH, uPus, uGok; uniform vec4 uOdak; uniform float uSu, uT, uKay; uniform vec3 uSuC; ${GOK}
      float h3(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float n3(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h3(i), h3(i + vec2(1, 0)), f.x), mix(h3(i + vec2(0, 1)), h3(i + vec2(1, 1)), f.x), f.y); }
      void main(){
        vec3 c = min(max(texture2D(tC, vUv).rgb, 0.), 60.); float z = texture2D(tD, vUv).r; vec4 p = iVP * vec4(vUv * 2. - 1., z * 2. - 1., 1.); vec3 r = p.xyz / p.w - uCam; float L = length(r); vec3 d = r / L;
        float coc;
        if (z > .999999) {
          float l = dot(c, vec3(.3, .5, .2)), m = smoothstep(.10, .24, l) * smoothstep(-.005, .05, d.y) * smoothstep(.0, .035, c.b - c.g * .95); vec3 g = gokRenk(d);
          vec3 s = mix(c * uPan, g, m * uGok); s = mix(s, uSis + uPar * pow(max(dot(d, uSun), 0.), 8.) * .5, min(1., uPus * exp(-max(d.y, 0.) * 6.) + .4 * uGok * smoothstep(.03, -.01, d.y))); c = s; coc = uOdak.w;
        } else {
          float h = max(uCam.y, .1), dy = r.y, k = abs(dy) < .01 ? 1. : (1. - exp(-uSisH * dy)) / (uSisH * dy); float f = 1. - exp(-uSisD * L * k * exp(-uSisH * h));
          vec3 sc = uSis + uPar * pow(max(dot(d, uSun), 0.), 6.) * .30; c = mix(c, sc, clamp(f, 0., 1.));
          coc = L > uOdak.z ? uOdak.w * (1. - uOdak.z / L) : L < uOdak.y ? min(uOdak.w, uOdak.w * (uOdak.y / L - 1.)) : 0.;
        }
        if (uSu > 0.) { // su altı ışık hüzmeleri: güneş yönünde izdüşürülen gürültü, bakış boyunca toplanır
          float T = min(L, 58.), a = 0., j = h3(gl_FragCoord.xy); for (int i = 0; i < 14; i++) { vec3 q = uCam + d * T * (float(i) + j) / 14.; if (q.y > 0.) continue; vec2 k = q.xz - uSun.xz / uSun.y * q.y; k.x += uKay; float s = n3(k * vec2(.34, .16) + uT * .10) * .6 + n3(k * vec2(.95, .4) - uT * .16) * .4; a += smoothstep(.50, .82, s) * exp(q.y * .055); }
          c += uSuC * a / 14. * uSu; }
        gl_FragColor = vec4(c, coc); }` }));
    this.b = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, depthTest: false, depthWrite: false, defines: { N: 20 }, fragmentShader: `
      varying vec2 vUv; uniform sampler2D tC, tD; uniform mat4 iVP, pVP, uIc, uIcP; uniform vec2 uPx; uniform float uHiz, uT; uniform vec4 uKutu;
      vec2 hizi(vec2 u){ float z = texture2D(tD, u).r; vec4 p = iVP * vec4(u * 2. - 1., z * 2. - 1., 1.); vec3 w = p.xyz / p.w;
        vec3 y = (uIc * vec4(w, 1.)).xyz; if (abs(y.x) < uKutu.x && y.y > uKutu.w && y.y < uKutu.y && abs(y.z) < uKutu.z) w = (uIcP * vec4(y, 1.)).xyz;
        vec4 q = pVP * vec4(w, 1.); vec2 v = (u - (q.xy / q.w * .5 + .5)) / uPx * uHiz; float l = length(v); return l > 26. ? v * 26. / l : v; }
      float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
      void main(){
        vec4 c = texture2D(tC, vUv); vec2 v = uHiz > 0. ? hizi(vUv) : vec2(0.); float R = c.a, B = R + length(v);
        if (B < .7) { gl_FragColor = vec4(c.rgb, 1.); return; }
        float n = ign(gl_FragCoord.xy), an = n * 6.2832; vec3 s = c.rgb * .6; float t = .6;
        for (int i = 0; i < N; i++) { float k = (float(i) + n) / float(N), a = an + float(i) * 2.399963; vec2 o = vec2(cos(a), sin(a)) * sqrt(k) * R + v * (k - .5) * 1.0; vec2 u = clamp(vUv + o * uPx, uPx, 1. - uPx);
          vec4 x = texture2D(tC, u); float need = length(o), ow = x.a; if (uHiz > 0.) ow += length(hizi(u)) * .5; float w = smoothstep(need * .35 - .6, need * .7 + .4, ow + .5); w *= 1. + min(max(max(x.r, x.g), x.b), 6.) * .35 * step(1., R); s += x.rgb * w; t += w; }
        gl_FragColor = vec4(s / t, 1.); }` }));
  }
  setSize(w, h) { this.rt.setSize(w, h); this.u.uPx.value.set(1 / w, 1 / h); this.h = h; }
  render(r, yaz, oku) {
    const u = this.u, cam = this.W.camera; u.iVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).invert(); cam.getWorldPosition(u.uCam.value); u.tC.value = oku.texture; u.tD.value = oku.depthTexture;
    r.setRenderTarget(this.rt); this.a.render(r); u.tC.value = this.rt.texture; r.setRenderTarget(this.renderToScreen ? null : yaz); this.b.render(r);
  }
}
class RenkPass extends Pass {
  constructor() {
    super(); this.u = { tC: { value: null }, uG: { value: new THREE.Vector3(1, 1, 1) }, uI: { value: new THREE.Vector3(1, 1, 1) }, uK: { value: new THREE.Vector4(1, 1, 0, 0) }, uT: { value: 0 }, uA: { value: 1.7 } };
    this.q = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VS, depthTest: false, depthWrite: false, fragmentShader: `
      varying vec2 vUv; uniform sampler2D tC; uniform vec3 uG, uI; uniform vec4 uK; uniform float uT, uA; float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      void main(){ vec3 c = texture2D(tC, vUv).rgb; float l = dot(c, vec3(.2126, .7152, .0722)); c *= mix(uG, uI, smoothstep(.12, .78, l)); c = mix(vec3(dot(c, vec3(.2126, .7152, .0722))), c, uK.y);
        c = clamp((c - .45) * uK.x + .45, 0., 1.); c = mix(c, c * c * (3. - 2. * c), .16); vec2 q = (vUv - .5) * vec2(min(uA, 1.6), 1.); c *= 1. - uK.z * smoothstep(.28, 1.05, length(q));
        c += (h(gl_FragCoord.xy * .37 + fract(uT) * 91.7) - .5) * uK.w * (1. - l * .6); gl_FragColor = vec4(c, 1.); }` }));
  }
  setSize(w, h) { this.u.uA.value = w / h; }
  render(r, yaz, oku) { this.u.tC.value = oku.texture; r.setRenderTarget(this.renderToScreen ? null : yaz); this.q.render(r); }
}

/* ---------- ıslak zemin: yolun altındaki aynadan bir kez daha çizilir ---------- */
class Ayna {
  constructor(W) { this.W = W; this.rt = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, samples: 0 }); this.cam = new THREE.PerspectiveCamera(); this.M = { value: new THREE.Matrix4() }; this.gizle = []; this.w = 0; }
  ciz(zemin) {
    const { renderer: r, scene, camera, sky } = this.W, s = r.getDrawingBufferSize(new THREE.Vector2()), w = Math.round(s.x * .5), h = Math.round(s.y * .5); if (w !== this.w || h !== this.hh) { this.rt.setSize(w, h); this.w = w; this.hh = h; }
    const c = this.cam, p = new THREE.Vector3(), l = new THREE.Vector3(0, 0, -1), q = camera.getWorldQuaternion(new THREE.Quaternion()); camera.getWorldPosition(p); l.applyQuaternion(q).add(p); const u = new THREE.Vector3(0, 1, 0).applyQuaternion(q); p.y *= -1; l.y *= -1; u.y *= -1;
    c.position.copy(p); c.up.copy(u); c.lookAt(l); c.near = camera.near; c.far = 400; c.updateMatrixWorld(); c.projectionMatrix.copy(camera.projectionMatrix); c.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    this.M.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    // yolun altı görünmesin: yakın kesme düzlemi yola oturtulur
    const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, .01, 0)).applyMatrix4(c.matrixWorldInverse), v = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = c.projectionMatrix.elements, k = new THREE.Vector4((Math.sign(v.x) + e[8]) / e[0], (Math.sign(v.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); v.multiplyScalar(2 / v.dot(k)); e[2] = v.x; e[6] = v.y; e[10] = v.z + 1; e[14] = v.w;
    const gor = this.gizle.map(o => o.visible); this.gizle.forEach(o => o.visible = false); const bg = scene.background, sk = scene.children.filter(o => o.userData.gok || (o.renderOrder <= -100)); const skv = sk.map(o => o.visible); sk.forEach(o => o.visible = false); scene.background = zemin;
    const eski = r.getRenderTarget(), g = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); r.setRenderTarget(eski); r.shadowMap.autoUpdate = g; scene.background = bg; sk.forEach((o, i) => o.visible = skv[i]); this.gizle.forEach((o, i) => o.visible = gor[i]);
  }
}
/* yol malzemesine su birikintisi ve yansıma ekler; islak: 0 kuru … 1 sırılsıklam */
export function islakZemin(m, ayna) {
  const u = m.userData.islak = { uIsl: { value: 0 }, uT: { value: 0 }, tR: { value: ayna.rt.texture }, uRM: ayna.M };
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW2;').replace('#include <project_vertex>', '#include <project_vertex>\nvW2 = (modelMatrix * vec4(transformed, 1.)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      varying vec3 vW2; uniform float uIsl, uT; uniform sampler2D tR; uniform mat4 uRM; float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      float su(vec2 p){ return smoothstep(.46, .66, n2(p * vec2(.16, .42)) * .55 + n2(p * vec2(.5, 1.1) + 4.) * .3 + n2(p * 2.6) * .15); }
      vec2 damla(vec2 p){ vec2 s = vec2(0.); for (int k = 0; k < 2; k++) { vec2 q = p * (1.6 + float(k)) + float(k) * 7.3, i = floor(q), f = fract(q) - .5; float r = h2(i + float(k) * 3.), t = fract(uT * 1.3 + r); f -= (vec2(h2(i + 5.), h2(i + 9.)) - .5) * .5; float d = length(f); s += f / (d + .001) * sin((d - t * .42) * 46.) * smoothstep(.07, 0., abs(d - t * .42)) * (1. - t); } return s; }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nfloat gol = uIsl * su(vW2.xz); roughnessFactor = mix(roughnessFactor, mix(.42, .1, gol), uIsl); diffuseColor.rgb *= mix(1., mix(.42, .3, gol), uIsl);')
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, nonPerturbedNormal, uIsl * mix(.35, .96, gol)));')
      .replace('#include <opaque_fragment>', `if (uIsl > .01) { vec4 q = uRM * vec4(vW2, 1.); vec2 r = q.xy / q.w; vec3 V = normalize(cameraPosition - vW2); float fr = .045 + .955 * pow(1. - max(V.y, 0.), 5.), D = length(cameraPosition - vW2);
        r += damla(vW2.xz) * .010 * gol + (vec2(n2(vW2.xz * 7. + uT * .5), n2(vW2.xz * 7. + 31. - uT * .4)) - .5) * .006; float ge = mix(.055, .008, gol) * clamp(9. / D, .25, 1.4), j = h2(gl_FragCoord.xy); vec3 c = vec3(0.); for (int i = 0; i < 9; i++) { float k = (float(i) + j) / 9. - .5; c += min(texture2D(tR, r + vec2(sin(k * 40. + j * 6.) * ge * .16, k * ge * 2.)).rgb, 9.); }
        outgoingLight += c / 9. * mix(.42, 1., gol) * clamp(fr * 2.1 + .06, 0., 1.) * uIsl; }
      #include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'islak1'; return u;
}

/* ---------- yağmur çizgileri (kamera çevresinde sarar) ---------- */
function yagmurYap() {
  const N = 2600, P = new Float32Array(N * 6), U = new Float32Array(N * 2); for (let i = 0; i < N; i++) { const x = Math.random(), y = Math.random(), z = Math.random(); P.set([x, y, z, x, y, z], i * 6); U.set([0, 1], i * 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('uc', new THREE.BufferAttribute(U, 1));
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uT: { value: 0 }, uC: { value: new THREE.Vector3() }, uV: { value: new THREE.Vector3() } },
    vertexShader: `attribute float uc; uniform float uT; uniform vec3 uC, uV; varying float a; void main(){ vec3 B = vec3(34., 13., 26.), v = vec3(-1.2, -9.5, .5); vec3 p = fract(position + v * uT / B - uC / B) * B - B * vec3(.5, .42, .5) + uC; p += (v - uV * .55) * .030 * uc; a = (1. - uc * .8) * smoothstep(1.2, 3.5, distance(p, uC)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: 'varying float a; void main(){ gl_FragColor = vec4(vec3(.62, .74, .92) * .30, a * .55); }' });
  const o = new THREE.LineSegments(g, m); o.frustumCulled = false; o.renderOrder = 30; o.visible = false; return o;
}

export function createSinema(W, { kutu = [2.4, 1.6, 1, .035] } = {}) {
  const { renderer, scene, camera, composer, sun, hemi, sunDir } = W, K = {}; let H = HAVA.aksam, ad = null;
  for (const rt of [composer.renderTarget1, composer.renderTarget2]) { rt.depthTexture = new THREE.DepthTexture(1, 1, THREE.UnsignedIntType); rt.dispose(); }
  const film = new FilmPass(W), renk = new RenkPass(), ayna = new Ayna(W), yag = yagmurYap(); composer.insertPass(film, 1); composer.addPass(renk); scene.add(yag); film.u.uKutu.value.set(kutu[0], kutu[1], kutu[2], kutu[3] ?? .035);
  // ortam yansıması da havaya uysun: kaportada öğlen değil akşam gökyüzü görünür
  const oS = new THREE.Scene(), oM = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { uSun: film.u.uSun, uUst: film.u.uUst, uUfuk: film.u.uUfuk, uPar: film.u.uPar, uYer: { value: C('#fff') } }, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 d; uniform vec3 uSun, uUst, uUfuk, uPar, uYer; ${GOK} void main(){ vec3 n = normalize(d); float dag = .10 + .05 * sin(atan(n.z, n.x) * 5.) + .03 * sin(atan(n.z, n.x) * 13.); vec3 g = min(gokRenk(n), 14.); g = mix(uYer * 1.5 + uUfuk * .12, g, smoothstep(dag - .015, dag + .015, n.y)); gl_FragColor = vec4(n.y < 0. ? uYer * (1. + .4 * n.y) : g, 1.); }` }); oS.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), oM));
  const VP = new THREE.Matrix4(), sVP = new THREE.Matrix4(), icS = new THREE.Matrix4(), sc = new THREE.Vector3(), cp = new THREE.Vector3(), I = new THREE.Matrix4(), KY = new THREE.Matrix4(); let bas = false; const F = { film, renk, ayna, yag, get ad() { return ad; }, get H() { return H; } };
  const SIYAH = C('#000'), BEYAZ = C('#fff'), ilk = { s: hemi.color.clone(), g: hemi.groundColor.clone() }; let isikli = false;
  F.hava = (yeni, zorla) => { if (yeni === ad && !zorla) return; const degisti = yeni !== ad; ad = yeni; H = HAVA[yeni]; const u = film.u;
    if (H.sun) { u.uSun.value.set(...H.sun).normalize(); sunDir.copy(u.uSun.value); }
    u.uUst.value.copy(H.ust || SIYAH); u.uUfuk.value.copy(H.ufuk || SIYAH); u.uPar.value.copy(H.par || SIYAH); u.uSis.value.copy(H.sis || SIYAH); u.uPan.value.copy(H.pan || BEYAZ); u.uSisD.value = H.sisD || 0; u.uSisH.value = H.sisH || .02; u.uPus.value = H.pus || 0; u.uGok.value = H.gok || 0; u.uSu.value = H.su || 0;
    if (!H.koru) { sun.color.set(H.sunC); sun.intensity = H.sunI; hemi.color.set(H.hemiS); hemi.groundColor.set(H.hemiG); hemi.intensity = H.hemiI; scene.environmentIntensity = H.env; renderer.toneMappingExposure = H.exp; isikli = true; }
    else if (degisti && isikli) { hemi.color.copy(ilk.s); hemi.groundColor.copy(ilk.g); }
    if (W.bloomPass && H.bloom) { W.bloomPass.strength = H.bloom[0]; W.bloomPass.radius = H.bloom[1]; W.bloomPass.threshold = H.bloom[2]; }
    renk.u.uG.value.set(...H.golge); renk.u.uI.value.set(...H.isik); renk.u.uK.value.set(H.kont, H.doy, H.vin, H.gren);
    if (H.gok) { oM.uniforms.uYer.value.set(H.hemiG).multiplyScalar(yeni === 'yagmur' ? .25 : .55); if (!K[yeni]) K[yeni] = W.pmrem.fromScene(oS, 0, .1, 100).texture; scene.environment = K[yeni]; scene.environmentRotation.set(0, 0, 0); }
    yag.visible = yeni === 'yagmur'; };
  // sahne kendi ışığını yeniden kurduysa (gezegen değişimi) hava geri yüklenir
  F.eskidi = () => !!H && !H.koru && (renderer.toneMappingExposure !== H.exp || sun.intensity !== H.sunI || (!!H.gok && scene.environment !== K[ad]));
  F.kalite = n => { const N = [20, 14, 10, 6][n] || 6; if (film.b.material.defines.N !== N) { film.b.material.defines.N = N; film.b.material.needsUpdate = true; } };
  // cisim: hareketi kameranın izlediği nesne (net kalır); odak: [yakın, uzak, güç]; hiz: 0–1 obtüratör
  F.kare = (dt, { cisim = null, odak = [4, 30, .006], hiz = 1, zaman = 0, kay = 0 } = {}) => { const u = film.u; camera.updateMatrixWorld(); if (cisim) cisim.updateWorldMatrix(true, false); VP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse); if (!bas || camera.position.distanceTo(cp) > 6) { sVP.copy(VP); if (cisim) icS.copy(cisim.matrixWorld); bas = true; }
    KY.makeTranslation(kay, 0, 0); u.pVP.value.copy(sVP).multiply(KY); u.uIc.value.copy(cisim ? cisim.matrixWorld : I).invert(); u.uIcP.value.copy(cisim ? icS : I); if (kay) u.uIcP.value.premultiply(KY.makeTranslation(-kay, 0, 0)); u.uHiz.value = dt < .004 ? 0 : hiz * Math.min(2, (1 / 50) / dt); u.uOdak.value.set(0, odak[0], odak[1], odak[2] * (film.h || 700)); u.uT.value = renk.u.uT.value = zaman;
    if (yag.visible) { yag.material.uniforms.uT.value = zaman; yag.material.uniforms.uC.value.copy(camera.position); sc.subVectors(camera.position, cp).divideScalar(Math.max(dt, .008)); if (sc.length() < 60) yag.material.uniforms.uV.value.lerp(sc, .3); }
    sVP.copy(VP); if (cisim) icS.copy(cisim.matrixWorld); cp.copy(camera.position); };
  // oyunun kendi W.frame çağrısına takılır: sec(dt) → { hava, cisim, odak, hiz, kay }
  let zam = 0; F.bagla = sec => { const eski = W.frame; W.frame = dt => { zam = (zam + dt) % 600; const o = sec(dt) || {}; if (o.hava) F.hava(o.hava, F.eskidi()); F.kalite(2 - W.Q.level); F.kare(dt, { zaman: zam, ...o }); eski(dt); }; };
  // simülasyonlar yalnız değişen kareyi çizer: katman çizim anına takılır, durağan sahne yine çizilmez
  let sonE = null; F.isikHavuzu = (arka, ortam) => { if (!scene.environment || scene.environment === sonE) return; sonE = scene.environment; scene.backgroundIntensity *= arka; scene.environmentIntensity *= ortam; hemi.intensity *= ortam; };
  F.sakin = sec => { const eski = composer.render.bind(composer); composer.render = dt => { const o = sec() || {}; if (o.gunes) film.u.uSun.value.copy(o.gunes); if (o.hava) F.hava(o.hava); F.kalite(2 - W.Q.level); F.kare(0, { hiz: 0, ...o }); eski(dt); }; };
  W.resize(); return F;
}
