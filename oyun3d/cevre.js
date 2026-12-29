// BFY oyunları · yol kenarı bitkisi: tek parça çizilen ot kümeleri ve ağaçlar. Sahne kayınca başa sarar.
import { THREE, canvasTex, rng, isMobile } from '../sim3d/bfy3d-core.js?v=7';
import { Vegetation } from '../bfy-drive-vegetation.mjs?v=1';
const otResmi = () => canvasTex(512, 256, (g, w, h) => { const r = rng(12); g.clearRect(0, 0, w, h); for (let i = 0; i < 230; i++) { const x = 24 + r() * (w - 48), b = h * (.25 + r() * r() * .72), e = (r() - .5) * 80, k = 2.4 + r() * 3, s = 70 + r() * 70; g.fillStyle = `rgb(${s * .92 + r() * 34},${s + 28 + r() * 20},${s * .5})`; g.beginPath(); g.moveTo(x - k, h); g.quadraticCurveTo(x + e * .2, h - b * .6, x + e, h - b); g.quadraticCurveTo(x + e * .2 + k, h - b * .6, x + k, h); g.fill(); } });
// boy: tekrar uzunluğu (m), geri: kameranın soluna düşen pay, z: (r) => şerit konumu
export function createOt(D, { n = 5200, boy = 90, geri = 28, olcek = 1, z }) {
  if (isMobile) { n = Math.round(n * .5); olcek *= 1.2; }
  const u = { uOt: { value: 1 }, uX: { value: 0 }, uR: { value: 0 } }, m = new THREE.MeshStandardMaterial({ map: otResmi(), alphaTest: .35, alphaToCoverage: true, side: THREE.DoubleSide, roughness: 1, envMapIntensity: .5 });
  const geo = new THREE.PlaneGeometry(1.1, .5).translate(0, .22, 0), no = geo.attributes.normal; for (let i = 0; i < no.count; i++) no.setXYZ(i, 0, 1, 0);
  const ot = new THREE.InstancedMesh(geo, m, n), r = rng(77), o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { o.position.set(r() * boy, -.03, z(r)); o.rotation.y = r() * 3.14; const s = (.55 + r() * .95) * olcek; o.scale.set(s, s * (.6 + r() * .7), s); o.updateMatrix(); ot.setMatrixAt(i, o.matrix); ot.setColorAt(i, c.setHSL(.17 + r() * .07, .28 + r() * .2, .55 + r() * .3)); }
  ot.frustumCulled = false; ot.receiveShadow = true; D.add(ot);
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, u); const B = boy.toFixed(1);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uX, uR;').replace('#include <project_vertex>', `vec4 iq = instanceMatrix * vec4(transformed, 1.); float ix = instanceMatrix[3].x, yx = mod(ix - uX, ${B}) + uX - ${geri.toFixed(1)}; iq.x += yx - ix; iq.x += sin(uR * 1.7 + yx * .6 + instanceMatrix[3].z) * .05 * uv.y; vec4 mvPosition = modelViewMatrix * iq; gl_Position = projectionMatrix * mvPosition;`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uOt;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = min(diffuseColor.rgb / max(diffuseColor.a, .25), vec3(1.)) * vec3(.92, .80, .62) * uOt;').replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal; float faceDirection = 1.;'); };
  m.customProgramCacheKey = () => 'ot' + boy + geri;
  return { ot, u, kare(x, t) { u.uX.value = x; u.uR.value = t; } };
}
export function createAgac(D, { n = 120, x0 = -190, en = 620, z, olcek = 1 }) { if (isMobile) n = Math.round(n * .6); const r = rng(41), L = []; for (let i = 0; i < n; i++) { const x = x0 + r() * en + Math.sin(i) * 14, y = r(); L.push({ x, z: z(y, r), scale: (.8 + r() * .75) * olcek, angle: r() * 6.28 }); } return new Vegetation(D, L); }
