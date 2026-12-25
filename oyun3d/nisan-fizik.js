/* BFY · Eğik Atış Nişancı — fizik ve görevler. SI birimleri: m, s, kg. Çizim ve ekran burada yoktur.
   Tarayıcıda window.BFY_NISAN, Node'da require ile aynı kod (araclar/oyun/nisan-dene.js her görevi çözücüyle dener). */
(function (kok) {
  'use strict';
  const DT = 1 / 240, D = Math.PI / 180;
  const ACI = [0, 85], NAMLU = 1.6;                 // açı sınırları (°), düz zeminde namlu ağzının yüksekliği (m)
  const YER = { 'Dünya': { g: 9.8, hava: 1 }, Ay: { g: 1.6, hava: 0 }, Mars: { g: 3.7, hava: 0 } };   // Mars'ın çok ince havası hesaba katılmaz
  // k = hava direnci katsayısı / kütle (1/m): a = k·u². Demir güllede çok küçük olduğu için sıfır alınır.
  const TOP = { gulle: { ad: 'Demir gülle', r: .3, k: 0 }, hafif: { ad: 'Hafif top', r: .34, k: .012 } };
  /* hedef türleri: yer (zeminde halka), pano (dik levha), balon (havada küre)
     x, y: merkez (m), r: yarıçap; v: yatay hız, gez: gidip geldiği yarı aralık; duser: atış anında serbest bırakılır; aciK: [en az, en çok] açı şartı
     kilit: {aci} ya da {v} sabit; iz: önizleme çizgisinin süresi (s), 99 = tamamı; iki: ikinci yıldız için en çok atış */
  const GOREV = [
    { id: 1, yer: 'Dünya', ad: 'İlk atış', hiz: [8, 26], iz: 99, hak: 4, iki: 2, hedef: [{ tur: 'yer', x: 35, r: 2.6 }],
      is: 'Topu 35 m ilerideki halkaya düşür. Çizgi, topun gideceği yolu gösterir.',
      fikir: 'Top yatayda sabit hızla gider, düşeyde yerçekimiyle ivmelenir. İkisi birleşince yol parabol olur.' },
    { id: 2, yer: 'Dünya', ad: 'Havadaki pano', hiz: [10, 28], iz: 99, hak: 4, iki: 2, hedef: [{ tur: 'pano', x: 30, y: 11, r: 1.7 }],
      is: 'Panoya yandan çarpman gerekiyor. Merkezi 11 m yüksekte.',
      fikir: 'Tepe noktasında düşey hız sıfırdır, yatay hız sürer. Panoya tepeye yakın varırsan ona dik çarparsın.' },
    { id: 3, yer: 'Dünya', ad: 'Aynı yer, iki açı', hiz: [20, 20], kilit: { v: 20 }, iz: .7, hak: 5, iki: 3, hedef: [{ tur: 'yer', x: 36, r: 2.4, aciK: [0, 45], ek: 'yatık' }, { tur: 'yer', x: 36, r: 2.4, aciK: [45, 90], ek: 'dik' }],
      is: 'Hız 20 m/s’de sabit. Halkayı iki kez vur: bir kez 45°’den küçük, bir kez 45°’den büyük açıyla.',
      fikir: 'Düz zeminde toplamı 90° olan iki açı aynı menzili verir. Dik atılan top havada daha uzun kalır.' },
    { id: 4, yer: 'Dünya', ad: 'Duvarın arkası', hiz: [10, 28], iz: .8, hak: 4, iki: 2, duvar: [{ x: 22, w: 2, h: 13 }], hedef: [{ tur: 'yer', x: 33, r: 2.4 }],
      is: 'Halka 13 m yüksekliğindeki duvarın arkasında. Önce duvarı aşman gerekiyor.',
      fikir: 'Çıkılan yükseklik düşey hızın karesine bağlıdır: h = (v·sinθ)² / 2g.' },
    { id: 5, yer: 'Dünya', ad: 'Kaleden yatay atış', kule: 20, hiz: [6, 26], kilit: { aci: 0 }, iz: .5, hak: 4, iki: 2, hedef: [{ tur: 'yer', x: 34, r: 2.2 }],
      is: 'Top 20 m yüksekten yatay atılıyor. Yalnızca hızı seçebilirsin.',
      fikir: 'Düşme süresini yalnızca yükseklik belirler. Yatay yol = hız × düşme süresi.' },
    { id: 6, yer: 'Dünya', ad: 'Düşen hedef', hiz: [18, 30], iz: .25, hak: 4, iki: 2, hedef: [{ tur: 'balon', x: 32, y: 20, r: 1.3, duser: true }],
      is: 'Sen ateş ettiğin anda hedef serbest bırakılıyor. Nereye nişan almalısın?',
      fikir: 'Topla hedef aynı ivmeyle düşer. Yerçekimi ikisini de eşit süre içinde eşit miktarda aşağı çeker.' },
    { id: 7, yer: 'Dünya', ad: 'Hava direnci', top: 'hafif', hiz: [14, 38], iz: .8, hak: 4, iki: 2, hedef: [{ tur: 'yer', x: 45, r: 2.6 }],
      is: 'Bu top hafif. Hava onu belirgin biçimde yavaşlatıyor. 45 m’deki halkayı vur.',
      fikir: 'Hava direnci hız arttıkça büyür. Yol artık tam parabol değildir; iniş, çıkıştan daha diktir.' },
    { id: 8, yer: 'Dünya', ad: 'Karşı rüzgâr', top: 'hafif', ruzgar: -9, hiz: [14, 38], iz: .7, hak: 4, iki: 2, hedef: [{ tur: 'pano', x: 34, y: 6, r: 1.8 }],
      is: 'Rüzgâr sana doğru 9 m/s ile esiyor. Top yavaşlarken geri itilecek.',
      fikir: 'Hava direnci topun havaya göre hızına bağlıdır. Karşı rüzgârda bu hız büyür, direnç de artar.' },
    { id: 9, yer: 'Dünya', ad: 'Hareketli hedef', hiz: [12, 28], iz: .8, hak: 5, iki: 2, hedef: [{ tur: 'yer', x: 36, r: 2.4, v: 4, gez: 9 }],
      is: 'Hedef araba 4 m/s ile gidip geliyor. Topun ineceği anda nerede olacağını düşün.',
      fikir: 'Hedefin alacağı yol = hızı × topun uçuş süresi. O kadar önüne nişan al.' },
    { id: 10, yer: 'Ay', ad: 'Ay’da atış', hiz: [5, 14], iz: .9, hak: 4, iki: 2, hedef: [{ tur: 'yer', x: 80, r: 4.8 }],
      is: 'Ay’da g = 1,6 m/s². 80 m uzaktaki halkaya düşük hızla ulaş.',
      fikir: 'Menzil g ile ters orantılıdır. Aynı atış Ay’da yaklaşık 6 kat uzağa gider.' },
    { id: 11, yer: 'Mars', ad: 'Krater duvarı', hiz: [10, 26], iz: .8, hak: 5, iki: 3, duvar: [{ x: 36, w: 6, h: 24, kaya: true }], hedef: [{ tur: 'yer', x: 62, r: 3.2 }, { tur: 'balon', x: 36, y: 31, r: 1.8 }],
      is: 'Kayalığın üstündeki balonu ve arkasındaki halkayı vur. Mars’ta g = 3,7 m/s².',
      fikir: 'Yörüngenin her noktasında yatay ve düşey konumu ayrı ayrı hesaplayabilirsin; ikisini zaman bağlar.' },
    { id: 12, yer: 'Dünya', ad: 'Son sınav', kule: 10, top: 'hafif', ruzgar: 7, hiz: [10, 34], iz: .5, hak: 6, iki: 3, duvar: [{ x: 30, w: 2, h: 15 }], hedef: [{ tur: 'pano', x: 24, y: 17, r: 1.8 }, { tur: 'yer', x: 48, r: 2.8, v: 2.5, gez: 5 }],
      is: 'Kule, rüzgâr, duvar ve hareketli bir araba bir arada. Öğrendiklerini birleştir.',
      fikir: 'Önce kuvvetleri düşün, sonra hareketi yatay ve düşey olarak ayır.' },
  ];

  const topu = g => TOP[g.top || 'gulle'], agiz = g => (g.kule || 0) + NAMLU;
  // hedefin t anındaki yeri; atesT: ateş edildiği an (düşen hedef için)
  function hedefYeri(g, h, t, atesT) {
    let x = h.x, y = h.tur === 'yer' ? 0 : h.y;
    if (h.v) { const T = 4 * h.gez / h.v, u = (((t + (h.faz || 0) * T) / T) % 1 + 1) % 1; x += h.gez * (u < .25 ? 4 * u : u < .75 ? 2 - 4 * u : 4 * u - 4); }
    if (h.duser && atesT != null && t > atesT) y = Math.max(h.r, y - .5 * YER[g.yer].g * (t - atesT) * (t - atesT));
    return { x, y };
  }
  const baslat = g => ({ t: 0, atis: 0, vurulan: g.hedef.map(() => null), p: null, atislar: [], bitti: null });
  function ates(s, g, aci, v) {
    if (s.p || s.bitti) return null; s.atis++;
    s.p = { x: 0, y: agiz(g), vx: v * Math.cos(aci * D), vy: v * Math.sin(aci * D), t: 0, t0: s.t, aci, v, iz: [], tepe: agiz(g), son: null };
    s.p.iz.push({ t: 0, x: 0, y: s.p.y, vx: s.p.vx, vy: s.p.vy }); return s.p;
  }
  function ivme(g, vx, vy) { const Y = YER[g.yer], k = topu(g).k * Y.hava, ux = vx - (g.ruzgar || 0), u = Math.hypot(ux, vy); return [-k * u * ux, -Y.g - k * u * vy]; }
  function ilerle(p, g, dt) {   // orta nokta yöntemi: sürtünmesizde tam parabol
    const a = ivme(g, p.vx, p.vy), mx = p.vx + a[0] * dt / 2, my = p.vy + a[1] * dt / 2, b = ivme(g, mx, my);
    p.x += mx * dt; p.y += my * dt; p.vx += b[0] * dt; p.vy += b[1] * dt; p.t += dt;
  }
  // Bir adım: s.t her zaman akar (hedefler hareket eder), atış varsa top ilerler. Atış bitince p.son dolar.
  function adim(s, g, dt) {
    s.t += dt; const p = s.p; if (!p) return null;
    const x0 = p.x, y0 = p.y, rt = topu(g).r; ilerle(p, g, dt); p.tepe = Math.max(p.tepe, p.y);
    if (p.t - p.iz[p.iz.length - 1].t >= 1 / 60) p.iz.push({ t: p.t, x: p.x, y: p.y, vx: p.vx, vy: p.vy });
    let son = null;
    for (const w of g.duvar || []) if (!son && p.x + rt > w.x - w.w / 2 && p.x - rt < w.x + w.w / 2 && p.y - rt < w.h) son = { tur: 'duvar', w, eksik: x0 + rt <= w.x - w.w / 2 + .3 ? w.h - p.y + rt : 0 };
    g.hedef.forEach((h, i) => {
      if (son || s.vurulan[i]) return; const q = hedefYeri(g, h, s.t, p.t0);
      let sap = null;
      if (h.tur === 'pano') { if (x0 < q.x && p.x >= q.x) { const y = y0 + (p.y - y0) * (q.x - x0) / (p.x - x0 || 1e-9); if (Math.abs(y - q.y) <= h.r + rt * .5) sap = Math.abs(y - q.y); else p.pano = { y, d: y - q.y }; } }
      else if (h.tur === 'balon') { const dx = p.x - q.x, dy = p.y - q.y; if (Math.hypot(dx, dy) <= h.r + rt) { const hv = h.duser ? -YER[g.yer].g * p.t : 0, rvx = p.vx, rvy = p.vy - hv, n = Math.hypot(rvx, rvy) || 1; sap = Math.abs(dx * rvy - dy * rvx) / n; } else p.yakin = Math.min(p.yakin == null ? 1e9 : p.yakin, Math.hypot(dx, dy) - h.r); }
      else if (p.y <= rt && p.vy < 0 && Math.abs(p.x - q.x) <= h.r) { sap = Math.abs(p.x - q.x); }
      if (sap == null) return;
      if (h.aciK && (p.aci < h.aciK[0] || p.aci > h.aciK[1] || p.aci === 45)) { p.yanlisAci = h; return; }
      son = { tur: 'isabet', i, h, sap, merkez: sap <= h.r * .4 };
    });
    if (!son && p.y <= rt && p.vy < 0) son = { tur: 'yer' };
    if (!son && (p.x > 140 || p.x < -25 || p.t > 60)) son = { tur: 'uzak' };
    if (!son) return null;
    p.iz.push({ t: p.t, x: p.x, y: Math.max(p.y, rt), vx: p.vx, vy: p.vy });
    son.x = p.x; son.y = p.y; son.t = p.t; son.tepe = p.tepe; son.aci = p.aci; son.v = p.v; son.pano = p.pano; son.yakin = p.yakin; son.yanlisAci = p.yanlisAci; son.t0 = p.t0; son.iz = p.iz;
    if (son.tur === 'isabet') s.vurulan[son.i] = { merkez: son.merkez, sap: son.sap, atis: s.atis };
    p.son = son; s.atislar.push(son); s.p = null;
    const hepsi = s.vurulan.every(Boolean);
    if (hepsi || s.atis >= g.hak) s.bitti = { ok: hepsi, atis: s.atis, yildiz: hepsi ? 1 + (s.atis <= g.iki ? 1 : 0) + (s.vurulan.every(v => v.merkez) ? 1 : 0) : 0, az: s.atis <= g.iki, merkez: s.vurulan.every(v => v && v.merkez) };
    return son;
  }
  // nişan çizgisi: verilen süre kadar yol (hedeflere bakmaz, duvarda ve yerde durur)
  function onizle(g, aci, v, sure) {
    const p = { x: 0, y: agiz(g), vx: v * Math.cos(aci * D), vy: v * Math.sin(aci * D), t: 0 }, l = [{ x: p.x, y: p.y }], rt = topu(g).r;
    while (p.t < Math.min(sure, 40)) { for (let i = 0; i < 4; i++) ilerle(p, g, DT * 2); if (p.y < rt || (g.duvar || []).some(w => Math.abs(p.x - w.x) < w.w / 2 + rt && p.y - rt < w.h) || p.x > 140) break; l.push({ x: p.x, y: p.y }); }
    return l;
  }
  // tek atışı başından sonuna hesaplar (t0: ateş anı; vurulan: daha önce vurulanlar)
  function dene(g, aci, v, t0 = 0, vurulan, dt = DT) { const s = baslat(g); s.t = t0; if (vurulan) s.vurulan = vurulan.slice(); ates(s, g, aci, v); let r = null; while (!r) r = adim(s, g, dt); return r; }
  // çözücü: i. hedefi bu açıyla merkezden vuran hız (yoksa null)
  function hizBul(g, i, aci, t0 = 0) {
    const vur = g.hedef.map((_, j) => j === i ? null : { merkez: 1 }); let en = null;
    const [a, b] = g.kilit && g.kilit.v ? [g.kilit.v, g.kilit.v] : g.hiz;
    for (let v = a; v <= b + 1e-9; v += .25) { const r = dene(g, aci, v, t0, vur, 1 / 100); if (r.tur === 'isabet' && (!en || r.sap < en.sap)) en = { v, sap: r.sap, aci }; }
    if (en && a !== b) for (const adimV of [.1, .05]) for (const v of [en.v - adimV, en.v + adimV]) { if (v < a || v > b) continue; const r = dene(g, aci, v, t0, vur); if (r.tur === 'isabet' && r.sap < en.sap) en = { v, sap: r.sap, aci }; }
    return en;
  }
  function coz(g, i, t0 = 0) {
    let en = null; const L = g.kilit && g.kilit.aci != null ? [g.kilit.aci] : g.kilit ? Array.from({ length: 84 }, (_, k) => k + 1) : [44, 60, 52, 36, 68, 28, 20, 76, 12, 56, 64, 72, 80, 4];
    for (const a of L) { const r = hizBul(g, i, a, t0); if (r && (!en || r.sap < en.sap)) en = r; if (en && en.sap < g.hedef[i].r * .15) break; } return en;
  }

  // Günün denemesi: tarihten üretilen, herkese aynı üç hedefli görev. Her hedefin bir çözümü olduğu çözücüyle sınanır.
  function gunluk(gun) {
    let h = 2166136261; for (const c of 'BFY-NISAN-' + gun) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const R = () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }, ar = (a, b) => Math.round((a + R() * (b - a)) * 2) / 2;
    for (let n = 0; n < 40; n++) {
      const hafif = R() < .5, g = { id: 0, gun, yer: 'Dünya', ad: 'Günün denemesi', kule: R() < .35 ? ar(6, 14) : 0, top: hafif ? 'hafif' : 'gulle', ruzgar: hafif ? Math.round(ar(-8, 8)) : 0, hiz: [10, hafif ? 36 : 28], iz: .6, hak: 6, iki: 4,
        duvar: R() < .5 ? [{ x: ar(20, 25), w: 2, h: ar(6, 12) }] : [],
        hedef: [{ tur: 'balon', x: ar(16, 26), y: ar(14, 19), r: 1.5 }, { tur: 'pano', x: ar(29, 35), y: ar(5, 11), r: 1.8 }, { tur: 'yer', x: ar(40, 48), r: 2.6, v: R() < .5 ? ar(2, 3.5) : 0, gez: 5 }],
        is: 'Bugün herkes bu görevi oynuyor. Üç hedefi de vur.', fikir: 'Her hedef için önce açıyı seç, sonra hızı ayarla. Bir önceki atışın izi sana yol gösterir.' };
      if (g.hedef.every((_, i) => { const c = coz(g, i); return c && c.sap < g.hedef[i].r * .4; })) return g;
    }
    return null;
  }
  const API = { DT, ACI, NAMLU, YER, TOP, GOREV, topu, agiz, hedefYeri, baslat, ates, adim, onizle, dene, hizBul, coz, gunluk };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else kok.BFY_NISAN = API;
})(typeof window !== 'undefined' ? window : this);
