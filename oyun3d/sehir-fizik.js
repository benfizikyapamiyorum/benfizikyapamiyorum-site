// BFY · Şahin şehirde — sürüş fiziği (SI birimleri). x doğu, z güney, yon: x ekseninden z'ye doğru açı.
export const g = 9.8, MU = { kuru: .8, islak: .5 };
const KUTLE = 1000, GUC = 46000, AKS = 2.48, EN_HIZ = 42, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const durma = (v, mu) => v * v / (2 * mu * g);
export function arac(x, z, yon) { return { x, z, yon, vx: 0, vz: 0, v: 0, vl: 0, dir: 0, donus: 0, yol: 0, ivme: 0, teker: 0, kay: 0, carp: 0, geri: false, fren: null, sonFren: null }; }
/* Engeller 12 m'lik kareler hâlinde aranır: duvar parçaları ve yuvarlak cisimler (ağaç, direk, park etmiş araba). */
export function engeller(C) {
  const K = 12, H = new Map(), ek = (i, j, o) => { const k = i * 4096 + j; let a = H.get(k); if (!a) H.set(k, a = { d: [], c: [] }); (o.length === 4 ? a.d : a.c).push(o); }, n = v => Math.floor(v / K) + 1000;
  const duvar = (a, b, c, d) => { const o = [a, b, c, d], L = Math.max(1, Math.ceil(Math.hypot(c - a, d - b) / 5)), S = new Set(); for (let i = 0; i <= L; i++) { const x = a + (c - a) * i / L, z = b + (d - b) * i / L; for (const p of [-3, 3]) for (const q of [-3, 3]) { const u = n(x + p), w = n(z + q), k = u * 4096 + w; if (!S.has(k)) { S.add(k); ek(u, w, o); } } } };
  for (const b of C.bina) for (let i = 0, k = b.k, m = k.length; i < m; i += 2) duvar(k[i], k[i + 1], k[(i + 2) % m], k[(i + 3) % m]);
  const top = (x, z, r) => { const S = new Set(); for (const p of [-3, 3]) for (const q of [-3, 3]) { const u = n(x + p), w = n(z + q), k = u * 4096 + w; if (!S.has(k)) { S.add(k); ek(u, w, [x, z, r]); } } };
  for (const a of C.agac) top(a[0], a[1], .25); for (const l of C.lamba) top(l[0], l[1], .14);
  for (const p of C.park) for (const s of [-1.15, 1.15]) top(p[0] + Math.cos(p[2]) * s, p[1] + Math.sin(p[2]) * s, .88);
  return (x, z) => H.get(n(x) * 4096 + n(z));
}
export function adim(c, G, dt, mu, engel, sinir) {
  const cx = Math.cos(c.yon), cz = Math.sin(c.yon); let ileri = c.vx * cx + c.vz * cz, yan = -c.vx * cz + c.vz * cx; const once = ileri, lim = mu * g;
  let gaz = G.gaz, fren = G.fren; if (c.geri) [gaz, fren] = [fren, gaz];
  if (Math.abs(ileri) < .25) { if (!c.geri && G.fren > .1 && !G.gaz && c.bekle > .25) c.geri = true; else if (c.geri && G.gaz > .1 && !G.fren) c.geri = false; c.bekle = (c.bekle || 0) + dt; } else c.bekle = 0;
  const y = c.geri ? -1 : 1, h = Math.abs(ileri); let a = 0, sab = !c.geri && gaz > .3 && G.enHiz && h > G.enHiz - .12; if (sab) { gaz = 0; a = clamp((G.enHiz - h) * 3, -2.5, 1); } /* hız sınırlayıcı */
  if (gaz) a += y * gaz * Math.min(lim * .62, GUC / KUTLE / Math.max(4, h)) * (h > (c.geri ? 8 : EN_HIZ) ? 0 : 1);
  if (!(fren > .5) && !sab) a -= Math.sign(ileri) * (.12 + .00055 * h * h + (gaz ? 0 : .25)) * Math.min(1, h * 4);
  const f = Math.max(fren, G.elfreni ? .55 : 0); if (f) { const d = f * lim; if (d * dt >= h) { ileri = 0; a = 0; } else a -= Math.sign(ileri) * d; }
  /* fren ölçümü: tam frenle, düz giderken */
  if (fren > .5 && !c.fren && h > 5) c.fren = { v: h, x: c.x, z: c.z, d: 0, mu, tam: true };
  if (c.fren) { c.fren.d += h * dt; if (fren < .5 || gaz) c.fren = h < .6 ? (c.sonFren = c.fren, null) : null; else if (h < .15 || ileri === 0) { c.sonFren = { ...c.fren, no: (c.sonFren?.no || 0) + 1 }; c.fren = null; } }
  ileri += a * dt; c.ivme += ((ileri - once) / dt - c.ivme) * Math.min(1, dt * 7);
  /* direksiyon: hızlandıkça daha az döner; tutunma v·ω ≤ μg ile sınırlı */
  const en = .56 / (1 + h * h * .0065); c.dir += clamp(G.don * en - c.dir, -dt * 2.2, dt * 2.2);
  let w = ileri * Math.tan(c.dir) / AKS; const wEn = lim * (G.elfreni ? 1.9 : 1.08) / Math.max(1.5, h); const ist = Math.abs(w); w = clamp(w, -wEn, wEn); c.donus += (w - c.donus) * Math.min(1, dt * 9); if (h < .05) c.donus = 0;
  const yanLim = lim * (G.elfreni && h > 3 ? .38 : 1); yan -= clamp(yan * 14, -yanLim, yanLim) * dt * (h + Math.abs(yan) < .02 ? 0 : 1);
  c.kay += (clamp(Math.max(Math.abs(yan) / 2.4, fren > .8 && h > 3 ? .7 : 0, ist > wEn * 1.05 && h > 5 ? .45 : 0), 0, 1) - c.kay) * Math.min(1, dt * 10);
  c.vx = cx * ileri - cz * yan; c.vz = cz * ileri + cx * yan; c.yon += c.donus * dt; c.x += c.vx * dt; c.z += c.vz * dt; c.v = ileri; c.vl = yan; c.yol += Math.hypot(c.vx, c.vz) * dt; c.teker += ileri / .303 * dt; c.carp *= Math.exp(-dt * 6);
  for (const s of [1.25, -1.1, .1]) {
    const px = c.x + Math.cos(c.yon) * s, pz = c.z + Math.sin(c.yon) * s, e = engel(px, pz); if (!e) continue;
    const it = (nx, nz, d) => { c.x += nx * d; c.z += nz * d; const vn = c.vx * nx + c.vz * nz; if (vn < 0) { c.carp = Math.max(c.carp, Math.min(1, -vn / 9)); c.vx -= nx * vn * 1.12; c.vz -= nz * vn * 1.12; c.vx *= .985; c.vz *= .985; const m = (nx * -Math.sin(c.yon) + nz * Math.cos(c.yon)) * Math.sign(s) * Math.min(1, -vn / 6); c.yon += m * .02; c.fren = null; } };
    for (const [ax, az, bx, bz] of e.d) { const ux = bx - ax, uz = bz - az, t = clamp(((px - ax) * ux + (pz - az) * uz) / (ux * ux + uz * uz || 1), 0, 1), dx = px - ax - ux * t, dz = pz - az - uz * t, d = Math.hypot(dx, dz); if (d < .9 && d > 1e-4) it(dx / d, dz / d, .9 - d); }
    for (const [ax, az, r] of e.c) { const dx = px - ax, dz = pz - az, d = Math.hypot(dx, dz), R = r + .86; if (d < R && d > 1e-4) it(dx / d, dz / d, R - d); }
  }
  const nx = clamp(c.x, sinir[0] + 6, sinir[2] - 6), nz = clamp(c.z, sinir[1] + 6, sinir[3] - 6); c.kenar = nx !== c.x || nz !== c.z; if (c.kenar) { if (nx !== c.x) c.vx = 0; if (nz !== c.z) c.vz = 0; c.x = nx; c.z = nz; }
  return c;
}
/* Kameranın binanın içinden geçmemesi için: (ax,az) → (bx,bz) doğrusunun duvara çarptığı oran */
export function isin(engel, ax, az, bx, bz) {
  let t = 1; const L = Math.hypot(bx - ax, bz - az), N = Math.ceil(L / 4), G = new Set();
  for (let i = 0; i <= N; i++) { const e = engel(ax + (bx - ax) * i / N, az + (bz - az) * i / N); if (e) for (const w of e.d) G.add(w); }
  const rx = bx - ax, rz = bz - az; for (const [x1, z1, x2, z2] of G) { const sx = x2 - x1, sz = z2 - z1, d = rx * sz - rz * sx; if (Math.abs(d) < 1e-9) continue; const u = ((x1 - ax) * sz - (z1 - az) * sx) / d, q = ((x1 - ax) * rz - (z1 - az) * rx) / d; if (u > 0 && u < t && q >= 0 && q <= 1) t = u; } return t;
}
