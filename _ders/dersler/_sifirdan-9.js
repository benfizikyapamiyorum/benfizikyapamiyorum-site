// 9. sınıf, 1. dönem 2. yazılı: "Sıfırdan Anlatım" sunumu.
// Hiç bilmeyen öğrenci için: her konuda kısa anlatım, birlikte çözülen kolay soru, "sen dene" sorusu.
// Kural: tek adım, tek işlem, tam sayı. Sorular uzun ve acil sunumdakilerle aynı değildir.
'use strict';
const T = '#b06a3b', N = '#1d3b8f', G = '#244f40', K = '#a33a2a', S = '#173430', GR = '#6b7d76';
const yz = (x, y, t, renk = S, boy = 24, a = 'middle', w = 800) => `<text x="${x}" y="${y}" font-size="${boy}" font-weight="${w}" fill="${renk}" text-anchor="${a}">${t}</text>`;
const zemin = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${GR}" stroke-width="3"/>`;

function sekiller(k) {
  const yon = (w) => yz(30, 32, 'batı', GR, 22, 'start') + yz(w - 30, 32, 'doğu', GR, 22, 'end');
  // Bir vektörün parçaları
  const sVektor = k.svg(600, 330,
    k.ok({ x1: 90, y1: 170, x2: 490, y2: 170, renk: N, kalin: 10, ad: 'ok' }) +
    `<circle cx="90" cy="170" r="10" fill="${N}"/>` +
    `<g class="vek" data-ad="bas">${yz(90, 222, 'başlangıç', S, 24)}</g><g class="vek" data-ad="uc">${yz(490, 222, 'uç', S, 24)}</g>` +
    `<g class="vek" data-ad="boy"><path d="M90 118 V106 H490 V118" fill="none" stroke="${T}" stroke-width="3.5"/>${yz(290, 88, 'büyüklük: 5 N', T, 28)}</g>` +
    `<g class="vek" data-ad="yon">${yz(290, 296, 'yön: doğu', G, 28)}</g>`);

  // Aynı yön ve zıt yön (konu): 1 N = 34 px
  const kuv = (cx, y, n, yonu, renk, ad, gizli, dy = 0) => {
    const x1 = cx + yonu * 38, x2 = x1 + yonu * n * 34;
    return k.ok({ x1, y1: y + dy, x2, y2: y + dy, renk, ad, etiket: n + ' N', ex: yonu * 40, ey: 10, gizli });
  };
  const sTopla = k.svg(620, 500, yon(620) +
    `<g class="vek" data-ad="ayni">${yz(30, 84, 'Aynı yön: topla', G, 26, 'start')}${k.kutu(180, 136, 76)}</g>` + zemin(20, 600, 176) +
    kuv(180, 136, 3, 1, N, 'ayni', false, -18) + kuv(180, 136, 4, 1, G, 'ayni', false, 18) +
    `<g class="vek gizli" data-ad="r1">${yz(500, 145, '= 7 N', T, 32)}</g>` +
    `<g class="vek" data-ad="zit">${yz(30, 324, 'Zıt yön: çıkar', K, 26, 'start')}${k.kutu(280, 386, 76)}</g>` + zemin(20, 600, 426) +
    kuv(280, 386, 5, 1, N, 'zit', false) + kuv(280, 386, 3, -1, K, 'zit', false) +
    `<g class="vek gizli" data-ad="r2">${yz(300, 474, '= 2 N, büyük olanın yönünde', T, 30)}</g>`);

  // İki kutulu soru şekli
  const satir = (ad, cx, y, oklar) => yz(34, y + 9, ad, S, 28, 'start') + k.kutu(cx, y, 76) + zemin(20, 600, y + 40) + oklar;
  const s1 = k.svg(620, 340, yon(620) +
    satir('A', 200, 116, kuv(200, 116, 5, 1, N, 'a', false, -18) + kuv(200, 116, 2, 1, G, 'a', false, 18)) +
    satir('B', 300, 262, kuv(300, 262, 5, 1, N, 'b', false) + kuv(300, 262, 2, -1, K, 'b', false)));
  const s2 = k.svg(620, 340, yon(620) +
    satir('A', 270, 116, kuv(270, 116, 6, 1, N, 'a', false) + kuv(270, 116, 1, -1, K, 'a', false)) +
    satir('B', 310, 262, kuv(310, 262, 4, 1, N, 'b', false) + kuv(310, 262, 4, -1, K, 'b', false)));

  // Uç uca ekleme
  const ucuca = (kx, ky, lx, ly, X, Y, u, kEt, lEt, l2Et, rEt, L0) => {
    const g = k.kare({ x0: 0, x1: X, y0: 0, y1: Y, u, eksen: false });
    return k.svg(g.w, g.h, g.zemin +
      g.v({ ad: 'K', from: [0, 0], to: [kx, ky], renk: N, etiket: 'K', ex: kEt[0], ey: kEt[1] }) +
      g.v({ ad: 'L', from: L0, to: [L0[0] + lx, L0[1] + ly], renk: G, etiket: 'L', ex: lEt[0], ey: lEt[1] }) +
      g.v({ ad: 'L2', from: [kx, ky], to: [kx + lx, ky + ly], renk: G, etiket: 'L', ex: l2Et[0], ey: l2Et[1], gizli: true }) +
      g.v({ ad: 'R', from: [0, 0], to: [kx + lx, ky + ly], renk: T, etiket: 'R', ex: rEt[0], ey: rEt[1], gizli: true }));
  };
  const sU0 = ucuca(2, 0, 1, 2, 6, 3, 84, [-84, -18], [-62, 60], [26, 74], [-116, 74], [4, 0]);
  const sU1 = ucuca(3, 0, 0, 4, 6, 5, 74, [-110, -18], [30, 120], [30, 120], [-150, 130], [5, 0]);
  const sU2 = ucuca(1, 2, 2, 1, 6, 4, 80, [-50, 60], [-90, 10], [-90, 10], [-60, 110], [3, 0]);

  // Dört temel kuvvet
  const kart = (y, ad, alt, renk, id) => `<g class="vek" data-ad="${id}"><rect x="10" y="${y}" width="580" height="92" rx="12" fill="#fff" stroke="${renk}" stroke-width="3"/><rect x="10" y="${y}" width="12" height="92" rx="6" fill="${renk}"/>${yz(40, y + 40, ad, renk, 27, 'start')}${yz(40, y + 72, alt, S, 21, 'start', 700)}</g>`;
  const sDort = k.svg(600, 430,
    kart(8, 'Kütle çekim', 'kütlesi olanlar birbirini çeker', G, 'kc') + kart(114, 'Elektromanyetik', 'yükler ve mıknatıslar', N, 'em') +
    kart(220, 'Güçlü nükleer', 'çekirdeği bir arada tutar', K, 'gn') + kart(326, 'Zayıf nükleer', 'çekirdeği değiştirir', '#7a3b8f', 'zn'));

  // Sayı doğrusu üstünde hareket. git, don: son konumlar (m)
  const yol = (max, adim, git, don, birim, etGit, etDon, yd) => {
    const X = m => 50 + m / max * 500;
    let c = zemin(X(0) - 10, X(max) + 16, 220);
    for (let m = 0; m <= max; m += adim) c += `<line x1="${X(m)}" y1="211" x2="${X(m)}" y2="229" stroke="${GR}" stroke-width="3"/>${yz(X(m), 258, m, GR, 22, 'middle', 700)}`;
    c += yz(X(max) + 16, 292, 'konum (m)', GR, 20, 'end', 700) + yz(X(0), 292, 'başlangıç', S, 20, 'middle');
    c += k.ok({ x1: X(0), y1: 178, x2: X(git), y2: 178, renk: N, ad: 'git', etiket: etGit, ex: -(X(git) - X(0)) / 2, ey: -16 });
    if (don !== null) c += k.ok({ x1: X(git), y1: 116, x2: X(don), y2: 116, renk: K, ad: 'don', etiket: etDon, ex: (X(git) - X(don)) / 2, ey: -16 });
    const yy = don === null ? 116 : 46;
    if (yd) c += k.ok({ x1: X(0), y1: yy, x2: X(don === null ? git : don), y2: yy, renk: T, ad: 'yd', etiket: yd, ex: don === null ? -250 : 50, ey: don === null ? -16 : 11, gizli: true });
    return don === null ? k.svg(600, 236, `<g transform="translate(0,-70)">${c}</g>`) : k.svg(600, 306, c);
  };
  const sY0 = yol(5, 1, 4, 1, 'm', '4 m', '3 m', '1 m');
  const sY1 = yol(6, 1, 5, 2, 'm', '5 m', '3 m', '2 m');
  const sY2 = yol(10, 2, 10, 0, 'm', '10 m', '10 m', '');
  const sH1 = yol(100, 20, 100, null, 'm', '100 m', '', 'yer değiştirme: 100 m');
  const sH2 = yol(60, 10, 60, 40, 'm', '60 m', '20 m', '40 m');

  // Hareket türleri: üç küçük çizim
  const cer = (x, ad, renk, id, ic, alt) => `<g class="vek" data-ad="${id}"><rect x="${x}" y="10" width="190" height="330" rx="14" fill="#fff" stroke="${renk}" stroke-width="3"/>${ic}${yz(x + 95, 278, ad, renk, 27)}${yz(x + 95, 314, alt, S, 19, 'middle', 700)}</g>`;
  const kol = [0, 120, 240].map(a => `<ellipse cx="305" cy="88" rx="17" ry="42" fill="#9db7e6" stroke="${N}" stroke-width="3" transform="rotate(${a} 305 130)"/>`).join('');
  const sTur = k.svg(620, 350,
    cer(8, 'Öteleme', G, 'ot', `<rect x="58" y="40" width="90" height="190" fill="#eef3ee" stroke="${GR}" stroke-width="3"/><rect x="66" y="128" width="74" height="82" rx="4" fill="#e9a774" stroke="${T}" stroke-width="3"/><line x1="103" y1="128" x2="103" y2="210" stroke="${T}" stroke-width="3"/>` + k.ok({ x1: 103, y1: 118, x2: 103, y2: 54, renk: G, kalin: 5 }), 'asansör') +
    cer(210, 'Dönme', N, 'do', kol + `<circle cx="305" cy="130" r="13" fill="${S}"/><path d="M237 172 A80 80 0 0 0 373 172" fill="none" stroke="${T}" stroke-width="5"/><polygon points="381,156 380,180 361,168" fill="${T}"/>`, 'vantilatör') +
    cer(412, 'Titreşim', K, 'ti', `<line x1="467" y1="44" x2="547" y2="44" stroke="${S}" stroke-width="6"/><g opacity=".3"><line x1="507" y1="44" x2="451" y2="174" stroke="${S}" stroke-width="3"/><circle cx="451" cy="174" r="17" fill="${T}"/></g><line x1="507" y1="44" x2="563" y2="174" stroke="${S}" stroke-width="3"/><circle cx="563" cy="174" r="17" fill="#e9a774" stroke="${T}" stroke-width="3"/><path d="M468 206 Q507 226 546 206" fill="none" stroke="${T}" stroke-width="4"/><polygon points="556,199 548,215 539,201" fill="${T}"/><polygon points="458,199 466,215 475,201" fill="${T}"/>`, 'sarkaç'));
  return { sVektor, sTopla, s1, s2, sU0, sU1, sU2, sDort, sY0, sY1, sY2, sH1, sH2, sTur };
}

const BIR = 'BİRLİKTE ÇÖZELİM', DENE = 'SEN DENE';

module.exports = (k) => {
  const s = sekiller(k), V = k.V;
  // Sıfırdan sunumlarında yazılar daha iri (motor.css .iri)
  return [
    k.kapak({ etiket: '9. SINIF FİZİK, 1. DÖNEM 2. YAZILI', baslik: 'Sıfırdan anlatım.', vurgu: 'Hiç bilmiyorsan buradan başla.', aciklama: 'Altı konu. Her konuda önce kısa anlatım, sonra birlikte bir kolay soru, sonra sıra sende.' }),

    k.konu({ etiket: 'KONU 1', baslik: 'Vektör nedir?', sekil: s.sVektor, maddeler: [
      'Bazı nicelikleri söylemek için sayı yeter: 5 kg, 20 °C. Bunlar <b>skaler</b> niceliktir.',
      { metin: 'Bazılarında yön de gerekir: 5 N, doğu. Bunlar <b>vektörel</b> niceliktir.', vurgu: 'ok,yon' },
      { metin: 'Vektör okla çizilir. Okun boyu büyüklüğü gösterir.', vurgu: 'ok,boy' },
      { metin: 'Okun ucu yönü gösterir.', vurgu: 'ok,uc,yon' },
    ] }),
    k.konu({ etiket: 'KONU 1', baslik: 'Aynı doğrultudaki kuvvetler', sekil: s.sTopla, maddeler: [
      { metin: 'Kuvvetler <b>aynı yöndeyse</b> toplanır.', vurgu: 'ayni' },
      { metin: '3 + 4 = 7 N', vurgu: 'ayni,r1' },
      { metin: 'Kuvvetler <b>zıt yöndeyse</b> büyükten küçük çıkarılır. Yön, büyük olanın yönüdür.', vurgu: 'zit,r1' },
      { metin: '5 − 3 = 2 N', vurgu: 'zit,r1,r2' },
      'Bulduğumuz bu tek kuvvete <b>bileşke kuvvet</b> denir. R ile gösterilir.',
    ] }),
    k.soru({ etiket: BIR, baslik: 'Bileşke kaç N?', sekil: s.s1, baglam: 'A ve B kutularına şekildeki kuvvetler uygulanıyor.', maddeler: [
      { metin: 'A kutusunda bileşke kuvvet kaç N, hangi yönde?', adimlar: [{ metin: 'Aynı yön, toplarız: 5 + 2', vurgu: 'a' }], cevap: '7 N, doğu' },
      { metin: 'B kutusunda bileşke kuvvet kaç N, hangi yönde?', adimlar: [{ metin: 'Zıt yön, çıkarırız: 5 − 2', vurgu: 'b' }], cevap: '3 N, doğu' },
    ] }),
    k.soru({ etiket: DENE, etiketRenk: 'B', baslik: 'Videoyu durdur, kendin çöz', sekil: s.s2, baglam: 'A ve B kutularına şekildeki kuvvetler uygulanıyor.', maddeler: [
      { metin: 'A kutusunda bileşke kuvvet kaç N, hangi yönde?', adimlar: [{ metin: '6 − 1', vurgu: 'a' }], cevap: '5 N, doğu' },
      { metin: 'B kutusunda bileşke kuvvet kaç N?', adimlar: [{ metin: '4 − 4', vurgu: 'b' }], cevap: '0. Kuvvetler birbirini dengeler.' },
    ] }),

    k.konu({ etiket: 'KONU 2', baslik: 'Uç uca ekleme', sekil: s.sU0, maddeler: [
      { metin: `Farklı doğrultudaki ${V('K')} ve ${V('L')} vektörlerini toplayacağız.`, vurgu: 'K,L' },
      { metin: `<b>1.</b> ${V('L')} vektörünü, boyunu ve yönünü bozmadan ${V('K')} vektörünün ucuna taşı.`, vurgu: 'K,L2' },
      { metin: '<b>2.</b> En baştan en uca bir ok çiz.', vurgu: 'L2,R' },
      { metin: `Bu ok bileşkedir: ${V('R')} = ${V('K')} + ${V('L')}`, vurgu: 'L2,R' },
    ] }),
    k.soru({ etiket: BIR, baslik: 'Taşı ve çiz', sekil: s.sU1, baglam: 'Her kare 1 birimdir.', maddeler: [
      { metin: `${V('K')} + ${V('L')} vektörünü çiziniz.`, adimlar: [{ metin: `${V('L')}, ${V('K')} vektörünün ucuna taşınır.`, vurgu: 'K,L2' }], cevap: 'Baştan uca çizilen ok bileşkedir.', cevapVurgu: 'L2,R' },
      { metin: 'Bileşkenin büyüklüğü kaç birimdir?', adimlar: [{ metin: 'Dik kenarlar 3 ve 4. Bu, 3-4-5 üçgenidir.', vurgu: 'K,L2,R' }], cevap: '5 birim', cevapVurgu: 'L2,R' },
    ] }),
    k.soru({ etiket: DENE, etiketRenk: 'B', baslik: 'Videoyu durdur, kendin çiz', sekil: s.sU2, baglam: 'Her kare 1 birimdir.', maddeler: [
      { metin: `${V('K')} + ${V('L')} vektörünü çiziniz.`, adimlar: [{ metin: `${V('L')}, ${V('K')} vektörünün ucuna taşınır.`, vurgu: 'K,L2' }], cevap: 'Baştan uca ok çizilir.', cevapVurgu: 'L2,R' },
      { metin: 'Bileşke kaç birim sağa, kaç birim yukarı gider?', adimlar: ['Sağa: 1 + 2 = 3', 'Yukarı: 2 + 1 = 3'], cevap: '3 birim sağa, 3 birim yukarı', cevapVurgu: 'L2,R' },
    ] }),

    k.konu({ etiket: 'KONU 3', baslik: 'Doğadaki dört temel kuvvet', sekil: s.sDort, maddeler: [
      { metin: 'Bir şey yere düşüyorsa: <b>kütle çekim</b>.', vurgu: 'kc' },
      { metin: 'Mıknatıs ya da elektrik yükü varsa: <b>elektromanyetik</b>.', vurgu: 'em' },
      { metin: 'Çekirdek bir arada duruyorsa: <b>güçlü nükleer</b>.', vurgu: 'gn' },
      { metin: 'Çekirdek değişiyorsa: <b>zayıf nükleer</b>.', vurgu: 'zn' },
    ] }),
    k.soru({ etiket: BIR, baslik: 'Hangi temel kuvvet?', baglam: 'Önce anahtar sözcüğü bul: düşme, mıknatıs, yük, çekirdek.',
      tablo: { basliklar: ['Olay', 'Temel kuvvet'], doldur: 0, satirlar: [
        ['Yukarı atılan topun yere dönmesi', 'Kütle çekim'], ['İki mıknatısın birbirini itmesi', 'Elektromanyetik'],
        ['Atom çekirdeğinin dağılmaması', 'Güçlü nükleer'], ['Çekirdekteki nötronun protona dönüşmesi', 'Zayıf nükleer']] },
      maddeler: [
        { metin: 'Her olayın karşısına temel kuvveti yazınız.', cevap: 'Çekirdek duruyorsa güçlü, değişiyorsa zayıf.' },
        { metin: '<b>Sen dene:</b> Yağmur damlasının yere düşmesi hangi kuvvetle açıklanır?', cevap: 'Kütle çekim kuvveti' },
        { metin: '<b>Sen dene:</b> Yünlü kumaşa sürtülen balonun duvara yapışması hangi kuvvetle açıklanır?', cevap: 'Elektromanyetik kuvvet. Balon elektrik yüküyle yüklenir.' },
      ] }),

    k.konu({ etiket: 'KONU 4', baslik: 'Alınan yol ve yer değiştirme', sekil: s.sY0, maddeler: [
      { metin: 'Bir çocuk 4 m doğuya yürüyor, sonra 3 m geri dönüyor.', vurgu: 'git,don' },
      { metin: '<b>Alınan yol:</b> yürüdüğün her adımı topla. 4 + 3 = 7 m', vurgu: 'git,don' },
      { metin: '<b>Yer değiştirme:</b> ilk yerinden son yerine bak. 1 m, doğu', vurgu: 'yd' },
      'Alınan yol skaler, yer değiştirme vektöreldir. Yer değiştirmede yönü de yazarız.',
    ] }),
    k.soru({ etiket: BIR, baslik: 'Git ve geri dön', sekil: s.sY1, baglam: 'Bir öğrenci 5 m doğuya, sonra 3 m batıya yürüyor.', maddeler: [
      { metin: 'Alınan yol kaç metredir?', adimlar: [{ metin: 'Hepsini toplarız: 5 + 3', vurgu: 'git,don' }], cevap: '8 m' },
      { metin: 'Yer değiştirme kaç metredir, hangi yöndedir?', adimlar: [{ metin: '0 noktasından başladı, 2 m noktasında durdu.', vurgu: 'yd' }], cevap: '2 m, doğu', cevapVurgu: 'yd' },
    ] }),
    k.soru({ etiket: DENE, etiketRenk: 'B', baslik: 'Videoyu durdur, kendin çöz', sekil: s.sY2, baglam: 'Bir çocuk 10 m doğuya koşuyor, sonra 10 m batıya koşup başladığı yere dönüyor.', maddeler: [
      { metin: 'Alınan yol kaç metredir?', adimlar: [{ metin: '10 + 10', vurgu: 'git,don' }], cevap: '20 m' },
      { metin: 'Yer değiştirme kaç metredir?', adimlar: ['Başladığı yer ile durduğu yer aynı.'], cevap: '0' },
    ] }),

    k.konu({ etiket: 'KONU 5', baslik: 'Sürat ve hız', sekil: '', maddeler: [
      { formul: 'Ortalama sürat = alınan yol / süre', aciklama: 'Skalerdir. Yalnızca sayı ve birim yazarız.' },
      { formul: 'Ortalama hız = yer değiştirme / süre', aciklama: 'Vektöreldir. Yönü de yazarız.' },
      'İkisinin de birimi m/s.',
      'Kolay hatırla: <b>sürat yolla, hız yer değiştirmeyle</b> bulunur.',
    ] }),
    k.soru({ etiket: BIR, baslik: 'Hiç dönmeden koşan çocuk', sekil: s.sH1, baglam: 'Bir çocuk doğuya doğru, hiç geri dönmeden 100 m koşuyor. Koşu 20 s sürüyor.', maddeler: [
      { metin: 'Ortalama sürati kaç m/s’dir?', adimlar: [{ metin: 'Alınan yol / süre: 100 / 20', vurgu: 'git' }], cevap: '5 m/s' },
      { metin: 'Ortalama hızı kaç m/s’dir, hangi yöndedir?', adimlar: [{ metin: 'Yer değiştirme / süre: 100 / 20', vurgu: 'yd' }], cevap: '5 m/s, doğu. Geri dönmediği için sayılar eşit çıktı.' },
    ] }),
    k.soru({ etiket: DENE, etiketRenk: 'B', baslik: 'Videoyu durdur, kendin çöz', sekil: s.sH2, baglam: 'Bir çocuk 60 m doğuya, sonra 20 m batıya koşuyor. Hareket 10 s sürüyor.', maddeler: [
      { metin: 'Ortalama sürati kaç m/s’dir?', adimlar: [{ metin: 'Alınan yol: 60 + 20 = 80 m', vurgu: 'git,don' }, '80 / 10'], cevap: '8 m/s' },
      { metin: 'Ortalama hızı kaç m/s’dir, hangi yöndedir?', adimlar: [{ metin: 'Yer değiştirme: 60 − 20 = 40 m', vurgu: 'yd' }, '40 / 10'], cevap: '4 m/s, doğu', cevapVurgu: 'yd' },
    ] }),

    k.konu({ etiket: 'KONU 6', baslik: 'Hareket türleri', sekil: s.sTur, maddeler: [
      { metin: '<b>Öteleme:</b> cismin her parçası birlikte, aynı yönde ilerler.', vurgu: 'ot' },
      { metin: '<b>Dönme:</b> cisim sabit bir nokta ya da eksen etrafında döner.', vurgu: 'do' },
      { metin: '<b>Titreşim:</b> cisim aynı yerde gidip gelir.', vurgu: 'ti' },
    ] }),
    k.soru({ etiket: DENE, etiketRenk: 'B', baslik: 'Hangi hareket türü?', baglam: 'Kendine sor: ilerliyor mu, dönüyor mu, gidip geliyor mu?',
      tablo: { basliklar: ['Örnek', 'Hareket türü'], doldur: 0, satirlar: [
        ['Çekilerek açılan çekmece', 'Öteleme'], ['Çamaşır makinesinin dönen tamburu', 'Dönme'],
        ['Duvar saatinin sarkacı', 'Titreşim'], ['Yürüyen merdivende duran yolcu', 'Öteleme']] },
      maddeler: [
        { metin: 'Her örneğin karşısına hareket türünü yazınız.', cevap: 'İlerliyorsa öteleme, dönüyorsa dönme, gidip geliyorsa titreşim.' },
      ] }),

    k.soru({ etiket: 'SON KONTROL', baslik: 'Beş soruda öğrendin mi?', baglam: 'Hepsini bildiysen uzun sınav çalışması videosuna geçebilirsin.',
      tablo: { basliklar: ['Soru', 'Cevap'], doldur: 0, satirlar: [
        ['4 N doğu + 1 N doğu, bileşke', '5 N, doğu'],
        ['Hız skaler mi, vektörel mi?', 'Vektörel'],
        ['Pusula iğnesini döndüren temel kuvvet', 'Elektromanyetik'],
        ['Başladığı yere dönenin yer değiştirmesi', '0'],
        ['30 m yolu 10 s’de alan çocuğun sürati', '3 m/s']] },
      maddeler: [
        { metin: 'Cevapları defterine yaz, sonra karşılaştır.', cevap: 'Yanlışın varsa o konunun anlatımına geri dön, bir kez daha izle.' },
      ] }),
    k.kapanis({ baslik: 'Artık sıfırda değilsin.', vurgu: 'Abone olmayı unutma.', aciklama: 'Sıradaki video: 9. sınıf 2. yazılı sınav çalışması. Bu sunumun linki video açıklamasında.' }),
  ].map(h => h.replace(/class="sl (konu|soru)"/, 'class="sl $1 iri"'));
};
