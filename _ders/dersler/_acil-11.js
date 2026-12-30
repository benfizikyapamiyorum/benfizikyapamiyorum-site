// 11. sınıf, 1. dönem 2. yazılı: Acil Sınav Çalışması. g = 10 m/s², π = 3.
'use strict';
const { R, yz, alt, zemin, gr, kart, olcu, genis, kapak, kapanis, tur } = require('./_acil-ortak.js');
const { T, N, G, K, S, GR } = R;

function sekiller(k) {
  // Sürtünme kuvveti - uygulanan kuvvet grafiği
  const g = k.grafik({ x1: 160, y1: 120, xt: [0, 40, 80, 100, 120, 160], yt: [0, 20, 40, 60, 80, 100, 120], xad: 'F (N)', yad: 'sürtünme (N)', w: 600, h: 430 });
  const nk = (x, y, ad) => { const [a, b] = g.p(x, y); return gr(ad, `<circle cx="${a}" cy="${b}" r="10" fill="${N}"/>`, true); };
  const surt = k.svg(g.w, g.h, g.zemin + g.cizgi([[0, 0], [100, 100]], N, 's', false, 5.5) + `<line x1="${g.p(100, 100)[0]}" y1="${g.p(100, 100)[1]}" x2="${g.p(100, 80)[0]}" y2="${g.p(100, 80)[1]}" stroke="${GR}" stroke-width="3" stroke-dasharray="6 5"/>` + g.cizgi([[100, 80], [155, 80]], K, 'k', false, 5.5) +
    g.yazi(44, 74, 'duruyor', N, 's', false, 24) + g.yazi(132, 62, 'kayıyor', K, 'k', false, 24) + nk(60, 60, 'p1') + nk(100, 100, 'p2') + nk(120, 80, 'p3'));

  // Düşen topun üç anı
  const an = (i, x, ad, f, uz, iv) => gr('t' + i, yz(x, 24, ad, S, 24) + (uz ? k.ok({ x1: x, y1: 184, x2: x, y2: 184 - uz, renk: K, kalin: 7 }) + yz(x + 52, 184 - uz / 2, f, K, 24) : yz(x, 160, 'hava direnci 0', K, 20)) + k.ok({ x1: x, y1: 236, x2: x, y2: 336, renk: N, kalin: 7 }) + yz(x + 52, 300, '20 N', N, 24) + `<circle cx="${x}" cy="210" r="30" fill="#e9a774" stroke="${T}" stroke-width="3.5"/>${yz(x, 218, '2 kg', S, 20)}`) + gr('a' + i, yz(x, 386, iv, T, 26), true);
  const dusen = k.svg(660, 410, an(0, 110, '1. Bırakıldığı an', '', 0, 'a = 10 m/s²') + an(1, 330, '2. Hızlanırken', '8 N', 40, 'a = 6 m/s²') + an(2, 550, '3. Limit hızda', '20 N', 100, 'a = 0'));

  // Dört ok: K noktasında, saat yönünün tersine dönen taş
  const cx = 390, cy = 215, r = 150, kx = cx - r;
  const say = (x, y, n, renk) => `<circle cx="${x}" cy="${y}" r="20" fill="#fff" stroke="${renk}" stroke-width="3.5"/>${yz(x, y + 9, n, renk, 26)}`;
  const o = (dx, dy, n, ad) => k.ok({ x1: kx + dx * 20, y1: cy + dy * 20, x2: kx + dx * 84, y2: cy + dy * 84, renk: S, kalin: 7, ad }) + gr(ad, say(kx + dx * 108, cy + dy * 108, n, S));
  const dort = k.svg(620, 430, `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GR}" stroke-width="3" stroke-dasharray="9 8"/><circle cx="${cx}" cy="${cy}" r="7" fill="${S}"/>${yz(cx + 24, cy + 9, 'O', S, 26)}` +
    `<path d="M${cx + 104} ${cy - 62} A 121 121 0 0 0 ${cx + 20} ${cy - 119}" fill="none" stroke="${T}" stroke-width="5"/><polygon points="${cx + 6},${cy - 121} ${cx + 28},${cy - 131} ${cx + 26},${cy - 107}" fill="${T}"/>` +
    o(-1, 0, '1', 'o1') + o(0, -1, '2', 'o2') + o(1, 0, '3', 'o3') + o(0, 1, '4', 'o4') + `<circle cx="${kx}" cy="${cy}" r="18" fill="#e9a774" stroke="${T}" stroke-width="3.5"/>${yz(kx - 28, cy - 28, 'K', S, 28)}`);

  // Viraj: kuş bakışı
  const vx = 120, vy = 380, vr = 280, a0 = -48 * Math.PI / 180, ax = vx + vr * Math.cos(a0), ay = vy + vr * Math.sin(a0);
  const yay = (rr, st) => `<path d="M${vx} ${vy - rr} A${rr} ${rr} 0 0 1 ${vx + rr} ${vy}" fill="none" ${st}/>`;
  const viraj = k.svg(620, 420, yay(vr, `stroke="#8b958f" stroke-width="92"`) + yay(vr, `stroke="#fff" stroke-width="4" stroke-dasharray="22 16"`) + `<circle cx="${vx}" cy="${vy}" r="7" fill="${S}"/>${yz(vx - 22, vy + 10, 'O', S, 26)}` +
    `<line x1="${vx}" y1="${vy}" x2="${vx + vr * Math.cos(-12 * Math.PI / 180) - 0}" y2="${vy + vr * Math.sin(-12 * Math.PI / 180)}" stroke="${GR}" stroke-width="3" stroke-dasharray="8 7"/>${yz(vx + 150, vy - 48, '50 m', GR, 26)}` +
    `<g transform="translate(${ax} ${ay}) rotate(42)"><rect x="-40" y="-22" width="80" height="44" rx="13" fill="#e9a774" stroke="${T}" stroke-width="3.5"/><rect x="8" y="-16" width="14" height="32" rx="4" fill="#fff"/><rect x="-30" y="-15" width="10" height="30" rx="4" fill="#fff"/></g>` +
    k.ok({ x1: ax + 45 * Math.cos(.733), y1: ay + 45 * Math.sin(.733), x2: ax + 142 * Math.cos(.733), y2: ay + 142 * Math.sin(.733), renk: N, ad: 'v', etiket: 'ϑ', ex: 26, ey: 4 }) +
    k.ok({ x1: ax - 28 * Math.cos(a0), y1: ay - 28 * Math.sin(a0), x2: ax - 140 * Math.cos(a0), y2: ay - 140 * Math.sin(a0), renk: K, ad: 'f', etiket: 'sürtünme', ex: -84, ey: 4, gizli: true }));

  // Dönme dolap
  const dx = 300, dy = 200, dr = 150; let d = `<path d="M${dx} ${dy} L${dx - 92} 392 M${dx} ${dy} L${dx + 92} 392" stroke="${GR}" stroke-width="9" stroke-linecap="round"/><circle cx="${dx}" cy="${dy}" r="${dr}" fill="none" stroke="${N}" stroke-width="8"/>`;
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, px = dx + dr * Math.cos(a), py = dy + dr * Math.sin(a); d += `<line x1="${dx}" y1="${dy}" x2="${px}" y2="${py}" stroke="${N}" stroke-width="${i ? 2.5 : 0}"/><path d="M${px - 17} ${py + 5} h34 l-5 24 h-24z" fill="#e9a774" stroke="${T}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${px}" cy="${py}" r="5" fill="${S}"/>`; }
  const dolap = k.svg(620, 420, d + zemin(130, 470, 394) + `<circle cx="${dx}" cy="${dy}" r="10" fill="${S}"/>` + `<line x1="${dx}" y1="${dy}" x2="${dx + dr}" y2="${dy}" stroke="${K}" stroke-width="5"/>` + `<rect x="${dx + 42}" y="${dy - 44}" width="76" height="36" rx="8" fill="#f7f5ee"/>` + yz(dx + 80, dy - 16, '10 m', K, 27));

  // Üç yük çifti
  const yuk = (x, y, t, r = 26) => { const e = t[0] === '−'; return `<circle cx="${x}" cy="${y}" r="${r}" fill="${e ? '#d3def3' : '#f6d6c4'}" stroke="${e ? N : K}" stroke-width="3.5"/>${yz(x, y + 8, t, e ? N : K, 24)}`; };
  const W = 380, cif = (i, ad, a, b, u, dd, F, renk) => { const x0 = 10 + i * (W + 20), m = x0 + W / 2; return gr('s' + i, kart(x0, 8, W, 276, ad, renk) + yuk(m - u, 118, a, 32) + yuk(m + u, 118, b, 32) + olcu(m - u, 178, m + u, 178, dd, GR, 0, 32, 26)) + gr('F' + i, yz(m, 264, F, T, 34), true); };
  const cift = k.svg(1200, 294, cif(0, '1. sistem', '+q', '+q', 62, 'd', 'F', N) + cif(1, '2. sistem', '+4q', '−q', 124, '2d', 'F', G) + cif(2, '3. sistem', '+2q', '+2q', 62, 'd', '4F', K));

  // Alan: P (d) ve R (3d)
  const alan = k.svg(740, 250, yuk(80, 100, '+q', 34) + `<circle cx="250" cy="100" r="8" fill="${S}"/>${yz(250, 74, 'P', S, 28)}<circle cx="590" cy="100" r="8" fill="${S}"/>${yz(590, 74, 'R', S, 28)}` + olcu(80, 176, 250, 176, 'd', GR, 0, 32) + olcu(80, 222, 590, 222, '3d', GR, 0, -12) +
    k.ok({ x1: 262, y1: 100, x2: 380, y2: 100, renk: N, ad: 'E1', etiket: 'E', ex: 24, ey: 10, gizli: true }) + k.ok({ x1: 602, y1: 100, x2: 646, y2: 100, renk: N, kalin: 5, ad: 'E2', etiket: 'E / 9', ex: 44, ey: 10, gizli: true }));

  // İple bağlı iki kutu
  const iki = k.svg(700, 230, zemin(20, 680, 176) + k.kutu(130, 134, 80, '2 kg') + k.kutu(370, 126, 96, '3 kg') + `<line x1="171" y1="134" x2="321" y2="134" stroke="${S}" stroke-width="5"/>` + yz(246, 118, 'ip', GR, 24) +
    k.ok({ x1: 420, y1: 134, x2: 560, y2: 134, renk: N, ad: 'F', etiket: '20 N', ex: 48, ey: 10 }) + k.ok({ x1: 176, y1: 160, x2: 240, y2: 160, renk: K, kalin: 6, ad: 'Tt', gizli: true }) + gr('Tt', yz(262, 169, 'T', K, 28), true) + k.ok({ x1: 270, y1: 46, x2: 370, y2: 46, renk: T, kalin: 6, ad: 'a', etiket: 'a', ex: 22, ey: 8, gizli: true }));
  return { surt, dusen, dort, viraj, dolap, cift, alan, iki };
}

module.exports = (k) => {
  const s = sekiller(k);
  return [
    kapak(k, 11, 'sekiz'),
    k.konu({ etiket: 'SON BAKIŞ', baslik: 'Sınava girerken aklında olsun', maddeler: [
      { formul: 'f<sub>k</sub> = k<sub>k</sub> N', aciklama: 'Kayan cisimde sürtünme. Duran cisimde sürtünme, uygulanan yatay kuvvete eşittir.' },
      { formul: 'ϑ = 2 π r / T &nbsp;&nbsp;&nbsp; ω = 2 π / T', aciklama: 'Periyot: bir tur kaç saniye? Frekans: f = 1 / T' },
      { formul: 'a = ϑ² / r &nbsp;&nbsp;&nbsp; F = m a', aciklama: 'Merkezcil ivme ve kuvvet. İkisi de merkeze doğru.' },
      { formul: 'F = k q<sub>1</sub> q<sub>2</sub> / d² &nbsp;&nbsp;&nbsp; E = k q / d²', aciklama: 'Uzaklık 2 kat, kuvvet ve alan 4’te 1. Uzaklık 3 kat, 9’da 1.' },
    ] }),
    k.soru({ etiket: 'GRAFİK', kod: 'FİZ.11.1.6, FİZ.11.1.7', baslik: 'Dolap ne zaman kayar?', sekil: s.surt, baglam: 'Yatay zeminde duran 20 kg kütleli dolaba uygulanan yatay F kuvveti yavaş yavaş artırılıyor. Sürtünme kuvveti grafikteki gibi değişiyor. (g = 10 m/s²)', maddeler: [
      { metin: 'F = 60 N iken dolap hareket eder mi? Sürtünme kaç N’dır?', adimlar: [{ metin: 'Dolap 100 N’a kadar duruyor.', vurgu: 's,p1' }], cevap: 'Etmez. Sürtünme 60 N, uygulanan kuvvete eşit.', cevapVurgu: 's,p1' },
      { metin: 'Statik ve kinetik sürtünme katsayılarını bulunuz.', adimlar: [{ metin: 'N = m g = 200 N,  en büyük statik 100 N', vurgu: 's,p2' }, { metin: 'k<sub>s</sub> = 100 / 200 = 0,5', vurgu: 's,p2' }], cevap: 'k<sub>k</sub> = 80 / 200 = 0,4', cevapVurgu: 'k' },
      { metin: 'F = 120 N iken dolabın ivmesi kaç m/s²’dir?', adimlar: [{ metin: 'Kayıyor, sürtünme 80 N:  120 − 80 = 20 × a', vurgu: 'k,p3' }], cevap: 'a = 2 m/s²', cevapVurgu: 'k,p3' },
    ] }),
    k.soru({ etiket: 'YORUM', kod: 'FİZ.11.1.8', baslik: 'Düşen topun üç anı', sekil: s.dusen, baglam: '2 kg kütleli top yüksekten bırakılıyor. Mavi ok ağırlık, kırmızı ok hava direncidir.', maddeler: [
      { metin: 'Topun her andaki ivmesi kaç m/s²’dir?', adimlar: [{ metin: '1. an: 20 / 2 = 10', vurgu: 't0,a0' }, { metin: '2. an: (20 − 8) / 2 = 6', vurgu: 't1,a0,a1' }], cevap: '3. an: (20 − 20) / 2 = 0', cevapVurgu: 't2,a0,a1,a2' },
      { metin: '3. anda top durur mu?', cevap: 'Durmaz. İvme sıfır, hız sabit: limit hızla düşer.', cevapVurgu: 't2,a2' },
      { metin: 'Aynı boyutta ama kütlesi 4 katı olan topun limit hızı nasıl olurdu?', adimlar: ['Limit hızda m g = K A ϑ². m 4 kat, ϑ² de 4 kat.'], cevap: '2 katına çıkardı.' },
    ] }),
    k.soru({ etiket: 'DOĞRU OKU BUL', kod: 'FİZ.11.1.9', baslik: 'İp koparsa taş nereye gider?', sekil: s.dort, baglam: 'İpe bağlı taş, yatay düzlemde O merkezli çemberde <b>saat yönünün tersine</b> sabit süratle dönüyor. Taş şu an K noktasında.', maddeler: [
      { metin: 'Taşın hız vektörü hangi numaralı oktur?', adimlar: [{ metin: 'Hız çembere teğettir: 2 ya da 4', vurgu: 'o2,o4' }], cevap: '4. Dönme yönü saat yönünün tersi.', cevapVurgu: 'o4' },
      { metin: 'Taşın ivmesi hangi numaralı oktur?', adimlar: [{ metin: 'İvme merkeze doğrudur.', vurgu: 'o3' }], cevap: '3', cevapVurgu: 'o3' },
      { metin: 'İp tam bu anda koparsa taş hangi yönde gider?', cevap: '4. O andaki hızının yönünde düz gider. 1’i seçme: dışarı doğru gitmez!', cevapVurgu: 'o4' },
    ] }),
    k.soru({ etiket: 'DERS KİTABI TİPİ', kod: 'FİZ.11.1.10', baslik: 'Dönme dolapta bir tur', sekil: s.dolap, baglam: 'Yarıçapı 10 m olan dönme dolap, sabit süratle <b>2 dakikada</b> 4 tur atıyor. (π = 3)', maddeler: [
      { metin: 'Periyodu ve frekansı bulunuz.', adimlar: ['Önce birim: 2 dakika = 120 s', 'T = 120 / 4 = 30 s'], cevap: 'T = 30 s,  f = 1/30 s⁻¹' },
      { metin: 'Çizgisel sürat kaç m/s’dir?', adimlar: ['ϑ = 2 π r / T = 2 × 3 × 10 / 30'], cevap: 'ϑ = 2 m/s' },
      { metin: 'Merkezden 5 m uzaktaki bir noktanın periyodu ve sürati nedir?', adimlar: ['Aynı çark: periyot değişmez, 30 s'], cevap: 'Yarıçap yarısı, sürat de yarısı: 1 m/s' },
    ] }),
    k.soru({ etiket: 'GÜNLÜK HAYAT', kod: 'FİZ.11.1.10', baslik: 'Araba virajda kayar mı?', sekil: s.viraj, baglam: '1000 kg kütleli araba, yatay ve yarıçapı 50 m olan virajı sabit süratle dönüyor. Yol ile lastikler arasındaki sürtünme kuvveti en çok 6000 N olabiliyor.', maddeler: [
      { metin: 'Merkezcil kuvvet görevini hangi kuvvet yapar?', cevap: 'Yol ile lastikler arasındaki sürtünme kuvveti', cevapVurgu: 'f' },
      { metin: 'Araba 10 m/s süratle dönerken gereken kuvvet kaç N’dır?', adimlar: [{ metin: 'a = ϑ² / r = 100 / 50 = 2 m/s²', vurgu: 'v,f' }], cevap: 'F = 1000 × 2 = 2000 N. Kaymadan döner.', cevapVurgu: 'f' },
      { metin: 'Sürat 20 m/s olursa araba virajı dönebilir mi?', adimlar: [{ metin: 'a = 400 / 50 = 8 m/s²,  F = 8000 N', vurgu: 'v,f' }], cevap: 'Dönemez, kayar. 8000 N gerekir, sürtünme en çok 6000 N olur.', cevapVurgu: 'v,f' },
    ] }),
    k.soru({ etiket: 'KARŞILAŞTIR', kod: 'FİZ.11.2.1', baslik: 'Hangisinde kuvvet en büyük?', sekil: genis(s.cift), yatay: true, maddeler: [
      { metin: '1. sistemde yükler arasındaki kuvvet F ise diğerlerinde kaç F’dir?', adimlar: [{ metin: '2. sistem: yük 4 kat, uzaklık 2 kat.<br>4 / 2² = 1', vurgu: 's1,F0,F1' }, { metin: '3. sistem: 2 × 2 = 4 kat, uzaklık aynı.', vurgu: 's2,F0,F1,F2' }], cevap: '2. sistemde F, 3. sistemde 4F', cevapVurgu: 's0,s1,s2,F0,F1,F2' },
      { metin: 'Hangi sistemde yükler birbirini çeker?', cevap: '2. sistemde. Zıt cins yükler çeker, aynı cins yükler iter.', cevapVurgu: 's1,F0,F1,F2' },
      { metin: '2. sistemde +4q yükü, −q yüküne daha büyük kuvvet mi uygular?', cevap: 'Hayır. İkisi birbirine eşit büyüklükte ve zıt yönlü kuvvet uygular.', cevapVurgu: 's1,F0,F1,F2' },
    ] }),
    k.soru({ etiket: 'BAZI SENARYOLARDA', etiketRenk: 'C', kod: 'FİZ.11.2.2', baslik: 'Uzaklaştıkça alan', sekil: s.alan, baglam: '+q yükünün P noktasında oluşturduğu elektriksel alanın büyüklüğü E’dir.', maddeler: [
      { metin: 'R noktasındaki alan kaç E’dir?', adimlar: [{ metin: 'Uzaklık 3 kat, 3² = 9’a bölünür.', vurgu: 'E1,E2' }], cevap: 'E / 9', cevapVurgu: 'E1,E2' },
      { metin: 'P noktasındaki alan hangi yöndedir?', cevap: 'Sağa. Artı yükün alanı yükten dışarı doğrudur.', cevapVurgu: 'E1,E2' },
      { metin: '+q yerine −2q konursa P noktasındaki alan nasıl olur?', cevap: 'Büyüklüğü 2E olur, yönü sola döner. Eksi yükte alan yüke doğrudur.' },
    ] }),
    k.soru({ etiket: 'BAZI SENARYOLARDA', etiketRenk: 'C', kod: 'FİZ.11.1.5', baslik: 'İpteki gerilme 20 N mu?', sekil: s.iki, baglam: 'Sürtünmesiz yatay düzlemde iple bağlı iki kutu, 20 N büyüklüğündeki yatay kuvvetle çekiliyor.', maddeler: [
      { metin: 'Kutuların ivmesi kaç m/s²’dir?', adimlar: [{ metin: 'İkisi birlikte: 20 = (2 + 3) × a', vurgu: 'F,a' }], cevap: 'a = 4 m/s²', cevapVurgu: 'a' },
      { metin: 'İpteki gerilme kuvveti kaç N’dır?', adimlar: [{ metin: 'Arkadaki kutuyu yalnızca ip çeker: T = 2 × 4', vurgu: 'Tt,a' }], cevap: 'T = 8 N', cevapVurgu: 'Tt' },
      { metin: 'Gerilme neden 20 N değildir?', cevap: '20 N iki kutuyu birden hızlandırır. İp ise yalnızca 2 kg’lık kutuyu hızlandırır.', cevapVurgu: 'F,Tt' },
    ] }),
    tur(k, { baslik: 'Doğru mu, yanlış mı?', tablo: { buyuk: true, basliklar: ['İfade', 'D / Y'], doldur: 0, satirlar: [
      ['Duran cisme etki eden sürtünme her zaman k<sub>s</sub> N kadardır.', 'Y'],
      ['Limit hızda hava direnci ağırlığa eşittir.', 'D'],
      ['Düzgün çembersel harekette hız sabittir.', 'Y'],
      ['Periyot artarsa frekans azalır.', 'D'],
      ['Uzaklık yarıya inerse elektriksel kuvvet 2 katına çıkar.', 'Y'],
    ] }, maddeler: [
      { metin: 'İfadelerin karşısına D ya da Y yazınız.', cevap: 'Üç yanlış var: 1, 3 ve 5. ifade.' },
      { metin: 'Yanlışları düzeltiniz.', adimlar: ['Yatay zeminde duran cisimde sürtünme, yatay itme kuvvetine eşittir. k<sub>s</sub> N en büyük değeridir.', 'Sürat sabittir. Hızın yönü sürekli değişir.'], cevap: 'Uzaklık yarıya inerse kuvvet 4 katına çıkar.' },
    ] }),
    kapanis(k),
  ];
};
