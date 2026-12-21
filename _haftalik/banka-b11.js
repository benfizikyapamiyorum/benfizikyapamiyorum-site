// 11. sınıf "2. Prova" bankası (banka-b.js yükler). A kâğıtlarındaki soruları tekrar etmez.
module.exports = ({ tablo, C, svg, ok, txt }) => {
  // Serbest cisim diyagramı: kuvvetler [{yon: 'u'|'d'|'l'|'r', boy (px), et, c}]
  const scd = (kuvvetler, w = 330, h = 270) => {
    const cx = w / 2, cy = h / 2;
    let b = `<rect x="${cx - 26}" y="${cy - 20}" width="52" height="40" rx="5" fill="#f1ecfd" stroke="#7c3aed" stroke-width="2"/>`;
    kuvvetler.forEach(k => {
      const d = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[k.yon];
      const x1 = cx + d[0] * 26, y1 = cy + d[1] * 20, x2 = x1 + d[0] * k.boy, y2 = y1 + d[1] * k.boy;
      b += ok(x1, y1, x2, y2, k.c, 3.6, 13);
      if (d[0] === 0) b += txt(x2 + 12, y2 + (d[1] < 0 ? 14 : -4), k.et, { size: 16, c: k.c, a: 'start' });
      else b += txt((x1 + x2) / 2 + d[0] * 8, y1 - 12, k.et, { size: 16, c: k.c });
    });
    return svg(b, w, h, 60);
  };
  const dolap = () => {
    const cx = 200, cy = 160, r = 105;
    let b = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#94a3b8" stroke-width="2.4"/><circle cx="${cx}" cy="${cy}" r="5" fill="${C.k}"/>` + txt(cx + 14, cy + 6, 'O', { size: 17, a: 'start' });
    [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([x, y]) => { b += `<line x1="${cx}" y1="${cy}" x2="${cx + x * r}" y2="${cy + y * r}" stroke="#cbd5e1" stroke-width="1.6"/>`; });
    [['K', cx, cy - r, 0, -18], ['L', cx + r, cy, 22, 6], ['M', cx, cy + r, 0, 30], ['N', cx - r, cy, -22, 6]].forEach(([t, x, y, dx, dy]) => { b += `<rect x="${x - 11}" y="${y - 9}" width="22" height="18" rx="4" fill="${C.t}"/>` + txt(x + dx, y + dy, t, { size: 19 }); });
    // dönme yönü: saat yönünde (çemberin dışında yay, sağ üstte)
    const RR = r + 28, P = d => [cx + RR * Math.cos(d * Math.PI / 180), cy - RR * Math.sin(d * Math.PI / 180)];
    const [sx, sy] = P(72), [ex, ey] = P(32), th = 32 * Math.PI / 180, tx = Math.sin(th), ty = Math.cos(th), nx = Math.cos(th), ny = -Math.sin(th);
    b += `<path d="M ${sx} ${sy} A ${RR} ${RR} 0 0 1 ${ex} ${ey}" fill="none" stroke="${C.y}" stroke-width="2.8"/><polygon points="${ex + tx * 13},${ey + ty * 13} ${ex + nx * 6.5},${ey + ny * 6.5} ${ex - nx * 6.5},${ey - ny * 6.5}" fill="${C.y}"/>`;
    b += txt(cx + RR - 8, cy - 112, 'dönme yönü', { size: 14, c: C.y, a: 'start' });
    return `<svg class="sk" viewBox="50 14 400 296" style="width:84mm;max-width:100%">${b}</svg>`;
  };
  const ucYuk = () => {
    const y = 78, X = { A: 70, B: 270, C: 370 };
    let b = `<line x1="40" y1="${y}" x2="410" y2="${y}" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="5 4"/>`;
    [['A', '+1 µC', '#c0262d', '#fdecec', '+'], ['B', '+4 µC', '#c0262d', '#fdecec', '+'], ['C', '−9 µC', '#1d4ed8', '#e8efff', '−']].forEach(([n, q, c, f, s]) => { b += `<circle cx="${X[n]}" cy="${y}" r="21" fill="${f}" stroke="${c}" stroke-width="2.5"/>` + txt(X[n], y + 8, s, { size: 25, c }) + txt(X[n], y - 34, q, { size: 16, c }) + txt(X[n], y + 46, n, { size: 18 }); });
    b += ok(96, 146, 246, 146, C.g, 1.8, 9) + ok(246, 146, 96, 146, C.g, 1.8, 9) + txt(170, 168, '0,2 m', { size: 15, c: C.g });
    b += ok(294, 146, 346, 146, C.g, 1.8, 9) + ok(346, 146, 294, 146, C.g, 1.8, 9) + txt(320, 168, '0,1 m', { size: 15, c: C.g });
    return svg(b, 450, 178, 100);
  };
  const K = '(k = 9 · 10⁹ N · m²/C², 1 µC = 10⁻⁶ C alınız.)';
  return {
    '11.1.1': [
      { b: 'Kuyuya bırakılan taş', p: 2, g: 'Bir taş, kuyunun ağzından ilk hızsız bırakılıyor ve 2 s sonra suya çarpıyor. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
        ['Kuyunun ağzı ile su yüzeyi arasındaki uzaklık kaç metredir?', 'h = ½ g t² = 5 × 4 = <b>20 m</b>.', 4],
        ['Taş suya kaç m/s süratle çarpar?', 'v = g t = 10 × 2 = <b>20 m/s</b>.', 3],
        ['Taşın 1. saniyede ve 2. saniyede aldığı yolları bulunuz. Yollar neden eşit değildir?', '1. saniyede 5 × 1² = <b>5 m</b>. 2. saniyede 20 − 5 = <b>15 m</b>. Taş sürekli hızlandığı için her saniye bir öncekinden daha çok yol alır.', 3]] },
    ],
    '11.1.2': [
      { b: 'Havası boşaltılmış tüp', p: 2, g: 'Bir deneyde havası boşaltılmış uzun bir cam tüpün içinde bir çelik bilye ile bir kuş tüyü aynı anda bırakılıyor. İkisi tüpün tabanına aynı anda ulaşıyor. Tüpe hava verilip deney tekrarlandığında bilye tabana tüyden çok önce ulaşıyor. Havasız tüpte bilyenin hızı sensörle ölçülmüştür.' + tablo(['t (s)', '0', '0,1', '0,2', '0,3'], [['v (m/s)', '0', '1', '2', '3']]), s: [
        ['Havasız tüpteki gözlem hangi iddiayı çürütür? Nedenini yazınız.', '“Ağır cisimler daha hızlı düşer.” iddiasını çürütür. Hava yokken kütleleri çok farklı iki cisim <b>aynı ivmeyle</b> düşmüştür; serbest düşme ivmesi kütleye bağlı değildir.', 4],
        ['Tablodaki verilerden bilyenin ivmesini bulunuz. İvmenin sabit olduğunu verilerle gösteriniz.', 'Her 0,1 s’de hız 1 m/s artıyor. a = Δv / Δt = 1 / 0,1 = <b>10 m/s²</b>. Eşit sürelerde hız eşit miktarda arttığı için ivme sabittir.', 3],
        ['Hava varken tüyün geç düşmesinin nedeni nedir?', '<b>Hava direnci.</b> Tüyün kütlesi küçük, yüzeyi geniştir; hava direnci ağırlığına göre büyük kalır ve tüyü yavaşlatır.', 3]] },
    ],
    '11.1.3': [
      { b: 'Masadan yuvarlanan bilye', p: 2, g: 'Bir bilye, yerden 1,25 m yükseklikteki yatay masanın kenarından 2 m/s hızla ayrılıyor. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
        ['Bilyenin havada kalma süresini bulunuz.', 'Düşeyde ilk hız sıfırdır: 1,25 = 5 t², t² = 0,25, <b>t = 0,5 s</b>.', 4],
        ['Bilye masanın kenarının düşeyinden kaç metre uzağa düşer?', 'Yatayda hız sabittir: x = 2 × 0,5 = <b>1 m</b>.', 3],
        ['Bilye masadan 4 m/s hızla ayrılsaydı havada kalma süresi ve düştüğü uzaklık nasıl değişirdi?', 'Süre <b>değişmezdi</b> (0,5 s), çünkü yalnızca yüksekliğe bağlıdır. Uzaklık <b>2 katına çıkardı</b>: 4 × 0,5 = 2 m.', 3]] },
      { b: 'Kaleciden çıkan top', p: 2, g: 'Bir kaleci topa yerden vuruyor. Topun ilk hızının yatay bileşeni 12 m/s, düşey bileşeni 20 m/s’dir. Hava direnci ihmal ediliyor. (g = 10 m/s² alınız.)', s: [
        ['Topun tepe noktasına çıkış süresini ve havada kalma süresini bulunuz.', 'Düşey hız her saniye 10 m/s azalır: çıkış süresi 20 / 10 = <b>2 s</b>. Havada kalma süresi 2 × 2 = <b>4 s</b>.', 3],
        ['Topun çıkabildiği en büyük yüksekliği ve yere düştüğü noktanın uzaklığını bulunuz.', 'h = 5 t² = 5 × 4 = <b>20 m</b>. Yatay uzaklık = 12 × 4 = <b>48 m</b>.', 4],
        ['Top tepe noktasındayken hızı ve ivmesi için ne söylenebilir?', 'Düşey hız sıfırdır, yatay hız değişmez: hız <b>12 m/s, yatay</b>. İvme tepe noktasında da <b>10 m/s², aşağı yönlüdür</b>.', 3]] },
    ],
    '11.1.4': [
      { b: 'Aynı kuvvet, farklı kütleler', p: 2, g: 'Sürtünmesiz yatay düzlemdeki üç arabaya ayrı ayrı 12 N’lık yatay kuvvet uygulanıyor. Arabaların kütleleri 2 kg, 3 kg ve 6 kg’dır.', s: [
        ['Her arabanın ivmesini bulunuz.', 'a = F / m. 2 kg: <b>6 m/s²</b>. 3 kg: <b>4 m/s²</b>. 6 kg: <b>2 m/s²</b>.', 4],
        ['Kuvvet sabitken kütle ile ivme arasında nasıl bir ilişki vardır? Verilerle gösteriniz.', '<b>Ters orantı.</b> Kütle 3 katına çıkınca (2 kg → 6 kg) ivme üçte birine iner (6 → 2). Her arabada m × a = 12 N’dır.', 3],
        ['5 kg kütleli bir arabaya 4 m/s² ivme kazandırmak için kaç newtonluk net kuvvet gerekir?', 'F = m a = 5 × 4 = <b>20 N</b>.', 3]] },
      { b: 'Masadaki kitap ve etki-tepki', p: 1, g: 'Bir kitap yatay masanın üzerinde hareketsiz duruyor.', s: [
        ['Dünya kitabı aşağı doğru çeker (kitabın ağırlığı). Bu kuvvetin tepkisi hangi kuvvettir?', '<b>Kitabın Dünya’yı yukarı doğru çekmesi.</b> Etki ve tepki farklı cisimlere uygulanır.', 3],
        ['Masa kitabı yukarı doğru iter. Bu kuvvetin tepkisi hangi kuvvettir?', '<b>Kitabın masayı aşağı doğru itmesi.</b>', 2],
        ['Kitabın ağırlığı ile masanın kitaba uyguladığı tepki kuvveti eşit büyüklükte ve zıt yönlüdür. Bu iki kuvvet bir etki-tepki çifti midir? Nedenini yazınız.', '<b>Değildir.</b> İkisi de aynı cisme (kitaba) etki eder. Etki-tepki çiftindeki kuvvetler farklı cisimlere etki eder. Bu iki kuvvetin eşit olması, kitabın dengede olmasının sonucudur.', 3]] },
    ],
    '11.1.5': [
      { b: 'Asansördeki öğrenci', p: 2, g: 'Kütlesi 50 kg olan bir öğrenci asansörün içinde duruyor. Asansör yukarı doğru 2 m/s² ivmeyle hızlanıyor. (g = 10 m/s² alınız.)', s: [
        ['Öğrencinin serbest cisim diyagramını çiziniz. Kuvvetlerin adını yazınız.', 'Öğrenciye iki kuvvet etki eder: ağırlık <b>G = m g = 500 N aşağı</b> ve asansör tabanının tepki kuvveti <b>N yukarı</b>. İvme yukarı olduğundan N oku G okundan uzun çizilir.', 4, () => scd([{ yon: 'u', boy: 96, et: 'N', c: C.m }, { yon: 'd', boy: 76, et: 'G = 500 N', c: C.t }])],
        ['Asansör tabanının öğrenciye uyguladığı tepki kuvvetini bulunuz.', 'F<sub>net</sub> = m a: N − 500 = 50 × 2, <b>N = 600 N</b>.', 4],
        ['Asansör sabit hızla yukarı çıkarken tepki kuvveti kaç newton olur?', 'Sabit hızda net kuvvet sıfırdır: N = G = <b>500 N</b>.', 2]] },
      { b: 'Masada itilen kitap', p: 2, g: 'Kütlesi 2 kg olan bir kitap, yatay masada 12 N’lık yatay kuvvetle sağa doğru itiliyor. Kitaba etki eden sürtünme kuvveti 4 N’dır. (g = 10 m/s² alınız.)', s: [
        ['Kitabın serbest cisim diyagramını çiziniz. Dört kuvvetin adını, yönünü ve büyüklüğünü yazınız.', 'Ağırlık <b>G = 20 N aşağı</b>, masanın tepkisi <b>N = 20 N yukarı</b>, itme kuvveti <b>F = 12 N sağa</b>, sürtünme <b>f = 4 N sola</b>.', 4, () => scd([{ yon: 'u', boy: 70, et: 'N = 20 N', c: C.m }, { yon: 'd', boy: 70, et: 'G = 20 N', c: C.t }, { yon: 'r', boy: 96, et: 'F = 12 N', c: C.y }, { yon: 'l', boy: 40, et: 'f = 4 N', c: '#be185d' }], 360, 260)],
        ['Düşey doğrultuda net kuvvet kaçtır? Nedenini yazınız.', '<b>Sıfırdır.</b> Kitap düşeyde hareket etmez; N ile G birbirini dengeler.', 3],
        ['Kitabın ivmesini yönüyle bulunuz.', 'F<sub>net</sub> = 12 − 4 = 8 N sağa. a = 8 / 2 = <b>4 m/s² sağa</b>.', 3]] },
    ],
    '11.1.6': [
      { b: 'Dinamometreyle çekilen blok', p: 2, g: 'Yatay masadaki tahta blok dinamometreyle yatay doğrultuda çekiliyor. Çekme kuvveti yavaşça artırılıyor. Blok, kuvvet 8 N’a ulaşana kadar hareketsiz kalıyor; 8 N aşıldığında harekete geçiyor. Blok hareket ederken sabit hızla kayması için 6 N’lık kuvvet yetiyor.', s: [
        ['Çekme kuvveti 5 N iken bloğa etki eden sürtünme kuvveti kaç newtondur? Türünü yazınız.', 'Blok hareketsizdir. <b>Statik sürtünme</b>, uygulanan kuvvete eşittir: <b>5 N</b>.', 3],
        ['En büyük statik sürtünme kuvveti ve kinetik sürtünme kuvveti kaç newtondur?', 'En büyük statik sürtünme <b>8 N</b>. Blok 6 N ile sabit hızla kaydığına göre kinetik sürtünme <b>6 N</b>.', 4],
        ['Blok hareket hâlindeyken çekme kuvveti 6 N’ın altına düşürülürse ne olur?', 'Net kuvvet harekete zıt yönde olur. Blok <b>yavaşlar ve durur</b>.', 3]] },
      { b: 'Sürtünme nelere bağlıdır?', p: 1, g: 'Bir tuğla yatay beton zeminde yatay kuvvetle çekilerek kaydırılıyor.', s: [
        ['Tuğla geniş yüzü yerine dar yüzü üzerine konup çekilirse kinetik sürtünme kuvveti değişir mi?', '<b>Değişmez.</b> Sürtünme kuvveti temas yüzeyinin büyüklüğüne bağlı değildir.', 3],
        ['Tuğlanın üzerine özdeş ikinci bir tuğla konursa kinetik sürtünme kuvveti nasıl değişir?', 'Zeminin tepki kuvveti 2 katına çıkar. Sürtünme kuvveti de <b>2 katına çıkar</b>.', 3],
        ['Kışın buzlanan yollara neden kum ya da tuz dökülür?', 'Buzlu yüzeyin sürtünme katsayısı çok küçüktür. Kum yüzeyi pürüzlendirir, tuz buzu eritir; lastik ile yol arasındaki <b>sürtünme artar</b>, kayma azalır.', 2]] },
    ],
    '11.1.7': [
      { b: 'Sandığın üzerine oturan çocuk', p: 2, g: 'Yatay zemindeki 10 kg kütleli sandık ile zemin arasındaki kinetik sürtünme katsayısı 0,2’dir. Sandık yatay kuvvetle çekilerek kaydırılıyor. (g = 10 m/s² alınız.)', s: [
        ['Sandığa etki eden kinetik sürtünme kuvvetini bulunuz.', 'N = m g = 100 N. f = k N = 0,2 × 100 = <b>20 N</b>.', 3],
        ['Sandığın üzerine 30 kg kütleli bir çocuk oturuyor. Sürtünme kuvveti kaç newton olur?', 'Toplam kütle 40 kg, N = 400 N. f = 0,2 × 400 = <b>80 N</b>.', 4],
        ['Çocuk sandığın üzerindeyken sandığı sabit hızla çekmek için kaç newtonluk yatay kuvvet gerekir?', 'Sabit hızda net kuvvet sıfırdır: çekme kuvveti sürtünmeye eşittir, <b>80 N</b>.', 3]] },
      { b: 'Kamyon kasasındaki sandık', p: 2, g: 'Düz yolda duran bir kamyonun yatay kasasında 50 kg kütleli bir sandık bulunuyor. Sandık ile kasa arasındaki statik sürtünme katsayısı 0,4’tür. Kamyon ileri doğru hızlanmaya başlıyor. (g = 10 m/s² alınız.)', s: [
        ['Kamyon hızlanırken sandığın da kamyonla birlikte hızlanmasını sağlayan kuvvet hangisidir? Yönünü yazınız.', 'Kasanın sandığa uyguladığı <b>statik sürtünme kuvveti</b>. Yönü <b>ileri doğru</b>, kamyonun ivmesiyle aynıdır.', 3],
        ['Kamyon 3 m/s² ivmeyle hızlanırsa sandığa etki eden sürtünme kuvveti kaç newtondur? Sandık kayar mı?', 'Gereken kuvvet F = m a = 50 × 3 = <b>150 N</b>. En büyük statik sürtünme 0,4 × 500 = 200 N’dır. 150 N < 200 N olduğundan sandık <b>kaymaz</b>.', 4],
        ['Sandığın kaymadan kalabileceği en büyük ivme kaç m/s²’dir?', 'm a = k m g: a = k g = 0,4 × 10 = <b>4 m/s²</b>. Kamyon bundan büyük ivmeyle hızlanırsa sandık kasada geriye doğru kayar.', 3]] },
      { b: 'Buzda kayan disk', p: 2, g: 'Bir hokey diski yatay buz üzerinde 8 m/s hızla fırlatılıyor ve yalnızca sürtünmenin etkisiyle düzgün yavaşlayarak 4 s sonra duruyor. (g = 10 m/s² alınız.)', s: [
        ['Diskin ivmesinin büyüklüğünü bulunuz.', 'a = Δv / Δt = 8 / 4 = <b>2 m/s²</b>.', 3],
        ['Disk ile buz arasındaki kinetik sürtünme katsayısını bulunuz.', 'Net kuvvet sürtünmedir: m a = k m g, k = a / g = 2 / 10 = <b>0,2</b>.', 4],
        ['Diskin kütlesi bilinmeden katsayı nasıl bulunabildi? Disk durana kadar kaç metre yol alır?', 'Kütle eşitliğin iki yanında sadeleşir; sonuç kütleye bağlı değildir. Yol: ortalama hız 4 m/s, 4 × 4 = <b>16 m</b>.', 3]] },
      { b: 'Üç farklı zemin', p: 2, g: 'Kütlesi 4 kg olan bir blok üç farklı yatay zeminde 20 N’lık yatay kuvvetle çekilerek kaydırılıyor. Kinetik sürtünme katsayıları tablodaki gibidir. (g = 10 m/s² alınız.)' + tablo(['Zemin', 'Halı', 'Parke', 'Buz'], [['Kinetik sürtünme katsayısı', '0,5', '0,2', '0,05']]), s: [
        ['Her zeminde bloğa etki eden kinetik sürtünme kuvvetini bulunuz.', 'N = 40 N. Halı: 0,5 × 40 = <b>20 N</b>. Parke: 0,2 × 40 = <b>8 N</b>. Buz: 0,05 × 40 = <b>2 N</b>.', 4],
        ['Blok her zeminde hangi ivmeyle hareket eder?', 'a = (20 − f) / 4. Halı: <b>0</b> (sabit hız). Parke: 12 / 4 = <b>3 m/s²</b>. Buz: 18 / 4 = <b>4,5 m/s²</b>.', 4],
        ['Sürtünme katsayısı neye bağlıdır?', '<b>Temas eden yüzeylerin cinsine</b> (pürüzlülüğüne) bağlıdır. Cismin kütlesine ve temas yüzeyinin büyüklüğüne bağlı değildir.', 2]] },
    ],
    '11.1.8': [
      { b: 'Düşen cismin hız tablosu', p: 2, g: 'Yüksekten bırakılan 2 kg kütleli bir cismin hızı her saniye ölçülmüştür. Hava direnci ihmal edilmemektedir. (g = 10 m/s² alınız.)' + tablo(['t (s)', '0', '1', '2', '3', '4', '5'], [['v (m/s)', '0', '9', '16', '19', '20', '20']]), s: [
        ['Cismin limit hızı kaç m/s’dir? Verilerden nasıl anlaşılır?', '<b>20 m/s.</b> 4. saniyeden sonra hız artık değişmemektedir.', 3],
        ['Cismin hızındaki artış saniyeden saniyeye nasıl değişmektedir? Bunun nedeni nedir?', 'Artışlar 9, 7, 3, 1, 0 m/s’dir; <b>giderek azalır</b>. Hız arttıkça hava direnci büyür, net kuvvet ve ivme küçülür.', 4],
        ['Cisim limit hızla düşerken ona etki eden hava direnci kaç newtondur?', 'Limit hızda net kuvvet sıfırdır: hava direnci = ağırlık = 2 × 10 = <b>20 N</b>.', 3]] },
      { b: 'Paraşütün limit hızı', p: 2, g: 'Açık bir paraşüte etki eden hava direnci F = K · A · v² bağıntısıyla hesaplanıyor. Paraşütün kesit alanı A = 32 m², K = 1 N · s²/m⁴’tür. Paraşütçünün donanımıyla birlikte kütlesi 80 kg’dır. (g = 10 m/s² alınız.)', s: [
        ['Paraşütçü limit hıza ulaştığında ona etki eden hava direnci kaç newtondur?', 'Limit hızda hava direnci ağırlığa eşittir: 80 × 10 = <b>800 N</b>.', 3],
        ['Paraşütçünün limit hızını bulunuz.', '800 = 1 × 32 × v², v² = 25, <b>v = 5 m/s</b>.', 4],
        ['Aynı paraşütle 20 kg kütleli bir yük bırakılsaydı limit hız kaç m/s olurdu?', '200 = 32 × v², v² = 6,25, <b>v = 2,5 m/s</b>. Kütle dörtte birine inince limit hız yarıya iner.', 3]] },
      { b: 'Atlayıştan limit hıza', p: 1, g: 'Bir paraşütçü uçaktan atlıyor ve paraşütünü açmadan bir süre düşüyor. Aşağıdaki üç an için paraşütçüye etki eden hava direncini ağırlığıyla karşılaştırınız ve ivmesi için ne söylenebileceğini yazınız.', s: [
        ['Uçaktan ayrıldığı an (düşey hızı sıfır).', 'Hava direnci <b>sıfırdır</b>. Net kuvvet ağırlıktır, ivme <b>g</b>’dir (en büyük değerinde).', 3],
        ['Hızlanarak düşerken.', 'Hava direnci <b>ağırlıktan küçüktür</b> ve hızla birlikte artar. İvme aşağı yönlüdür ve <b>giderek azalır</b>.', 3],
        ['Limit hıza ulaştığında.', 'Hava direnci <b>ağırlığa eşittir</b>. Net kuvvet ve ivme <b>sıfırdır</b>; paraşütçü sabit hızla düşer.', 2]] },
      { b: 'Limit hız: doğru mu, yanlış mı?', p: 1, g: 'Aşağıdaki ifadelerin doğru ya da yanlış olduğunu yazınız. Yanlış olanların doğrusunu yazınız.', s: [
        ['“Limit hızla düşen cisme hiçbir kuvvet etki etmez.”', '<b>Yanlış.</b> Ağırlık ve hava direnci etki eder; birbirini dengeledikleri için <b>net kuvvet</b> sıfırdır.', 2],
        ['“Cismin havayı karşılayan kesit alanı büyüdükçe limit hızı küçülür.”', '<b>Doğru.</b> Geniş yüzey daha küçük hızda ağırlığı dengeleyecek hava direncine ulaşır.', 2],
        ['“Limit hıza ulaşan cisim havada durur.”', '<b>Yanlış.</b> Cisim durmaz, <b>sabit hızla</b> düşmeyi sürdürür.', 2],
        ['“Havasız ortamda düşen cisim limit hıza ulaşamaz.”', '<b>Doğru.</b> Hava direnci yoktur; cisim yere çarpana kadar g ivmesiyle hızlanır.', 2]] },
    ],
    '11.1.9': [
      { b: 'Dönme dolaptaki kabinler', p: 1, g: 'Bir dönme dolap sabit süratle, şekildeki ok yönünde dönüyor. K, L, M ve N kabinleri şekilde gösterilen konumlardadır.', sekil: dolap, s: [
        ['K ve M kabinlerinin hız vektörlerinin yönünü yazınız.', 'Hız vektörü çembere teğettir ve dönme yönündedir. K’de <b>sağa</b>, M’de <b>sola</b> doğrudur.', 3],
        ['L ve N kabinlerinin hız vektörlerinin yönünü yazınız.', 'L’de <b>aşağı</b>, N’de <b>yukarı</b> doğrudur.', 3],
        ['Kabinlerin yörüngesi nasıl bir çizgidir? Hız vektörü ile yarıçap arasındaki açı kaç derecedir?', 'Yörünge <b>çemberdir</b>. Hız vektörü her noktada yarıçapa <b>diktir (90°)</b>.', 2]] },
      { b: 'Düzgün çembersel hareket: doğru mu, yanlış mı?', p: 1, g: 'Düzgün çembersel hareket yapan bir cisim için aşağıdaki ifadelerin doğru ya da yanlış olduğunu yazınız. Yanlış olanların doğrusunu yazınız.', s: [
        ['“Cismin sürati sabittir.”', '<b>Doğru.</b>', 2],
        ['“Cismin hızı sabittir.”', '<b>Yanlış.</b> Hızın büyüklüğü sabittir ama yönü sürekli değişir; hız vektörü değişkendir.', 2],
        ['“Cismin ivmesi sıfırdır.”', '<b>Yanlış.</b> Hız vektörü değiştiği için ivme vardır; merkeze doğrudur.', 2],
        ['“Hız vektörü her noktada yörüngeye teğettir.”', '<b>Doğru.</b>', 2]] },
      { b: 'Yarım tur sonra', p: 1, g: 'Bir bisikletli çembersel pistte 5 m/s sabit süratle dönüyor. Pistin en doğusundaki P noktasından geçerken hız vektörü kuzeye doğrudur.', s: [
        ['Bisikletli yarım tur sonra pistin en batısındaki R noktasından geçerken hız vektörünün büyüklüğü ve yönü nedir?', 'Büyüklüğü <b>5 m/s</b>, yönü <b>güneye</b> doğrudur.', 3],
        ['P’den R’ye giderken bisikletlinin sürati ne kadar değişmiştir?', 'Sürat <b>değişmemiştir</b> (0).', 2],
        ['P’den R’ye giderken hız vektörü değişmiş midir? Hız değişiminin büyüklüğünü bulunuz.', '<b>Değişmiştir.</b> Hız 5 m/s kuzeyden 5 m/s güneye dönmüştür. Değişimin büyüklüğü 5 − (−5) = <b>10 m/s</b>’dir.', 3]] },
      { b: 'Sapanla atılan taş', p: 1, g: 'Bir çoban, sapanına koyduğu taşı başının üzerinde yatay bir çember üzerinde döndürüyor ve uygun anda sapanın bir ucunu bırakarak taşı fırlatıyor.', s: [
        ['Taş sapandan ayrıldığı anda hangi doğrultuda hareket eder?', 'Ayrıldığı noktada <b>çembere teğet doğrultuda</b>, o andaki hız vektörünün yönünde.', 3],
        ['Taşın hedefe gitmesi için çoban sapanı hangi anda bırakmalıdır?', 'Taşın hız vektörünün, yani çemberin teğetinin <b>hedefi gösterdiği anda</b>. Taş hedefe en yakın noktadayken bırakılırsa hedefi tutturamaz.', 3],
        ['Taş dönerken sapan taşa hangi yönde kuvvet uygular?', '<b>Çemberin merkezine doğru.</b> Bu kuvvet taşın yönünü sürekli değiştirerek onu çember üzerinde tutar.', 2]] },
    ],
    '11.1.10': [
      { b: 'Tavan vantilatörü', p: 2, g: 'Bir tavan vantilatörü sabit süratle dönüyor ve 1 dakikada 300 tur atıyor. Kanatların ucu dönme ekseninden 0,4 m uzaktadır. (π = 3 alınız.)', s: [
        ['Hareketin frekansını ve periyodunu bulunuz.', 'f = 300 / 60 = <b>5 s⁻¹</b>. T = 1 / f = <b>0,2 s</b>.', 3],
        ['Kanat ucunun çizgisel süratini bulunuz.', 'v = 2 π r / T = 2 × 3 × 0,4 / 0,2 = <b>12 m/s</b>.', 4],
        ['Kanat ucunun merkezcil ivmesini bulunuz.', 'a = v² / r = 144 / 0,4 = <b>360 m/s²</b>.', 3]] },
      { b: 'Virajdaki koşucu', p: 2, g: 'Kütlesi 60 kg olan bir atlet, yarıçapı 36 m olan pist virajını 6 m/s sabit süratle dönüyor.', s: [
        ['Atletin merkezcil ivmesini bulunuz.', 'a = v² / r = 36 / 36 = <b>1 m/s²</b>, virajın merkezine doğru.', 4],
        ['Atlete etki eden merkezcil kuvvet kaç newtondur?', 'F = m a = 60 × 1 = <b>60 N</b>.', 3],
        ['Bu kuvveti ne sağlar? Pist ıslak ve kaygansa atlet neden virajı aynı süratle dönemeyebilir?', 'Ayakkabı ile pist arasındaki <b>sürtünme kuvveti</b> sağlar. Islak pistte sürtünme azalır; gereken 60 N sağlanamazsa atlet dışa doğru kayar.', 3]] },
      { b: 'Merkezcil kuvveti ne sağlıyor?', p: 1, g: 'Aşağıdaki çembersel hareketlerin her birinde merkezcil kuvveti sağlayan kuvveti yazınız.', s: [
        ['İpin ucunda yatay düzlemde döndürülen taş.', '<b>İpteki gerilme kuvveti.</b>', 2],
        ['Yatay virajı dönen otomobil.', 'Lastikler ile yol arasındaki <b>sürtünme kuvveti</b>.', 2],
        ['Dünya çevresinde dolanan yapay uydu.', '<b>Kütle çekim kuvveti.</b>', 2],
        ['Merkezcil kuvvet, cisme etki eden kuvvetlere ek olarak ortaya çıkan ayrı bir kuvvet midir?', '<b>Değildir.</b> Merkezcil kuvvet, cisme etki eden kuvvetlerin merkeze doğru olan bileşkesine verilen addır.', 2]] },
      { b: 'Periyottan ip gerilmesine', p: 2, g: 'Sürtünmesiz yatay masada, 0,5 m uzunluğundaki ipin ucuna bağlı 2 kg kütleli cisim düzgün çembersel hareket yapıyor ve bir turu 1 s’de tamamlıyor. (π = 3 alınız.)', s: [
        ['Cismin çizgisel süratini bulunuz.', 'v = 2 π r / T = 2 × 3 × 0,5 / 1 = <b>3 m/s</b>.', 3],
        ['Cismin merkezcil ivmesini bulunuz.', 'a = v² / r = 9 / 0,5 = <b>18 m/s²</b>.', 3],
        ['İpteki gerilme kuvvetini bulunuz.', 'Merkezcil kuvveti ip sağlar: F<sub>ip</sub> = m a = 2 × 18 = <b>36 N</b>.', 4]] },
      { b: 'Deney verilerinden ilişki bulmak', p: 2, g: 'Bir deneyde 1 kg kütleli cisim sabit uzunluktaki ipin ucunda yatay düzlemde döndürülüyor. Farklı süratlerde ipteki gerilme kuvveti ölçülüyor.' + tablo(['v (m/s)', '1', '2', '3'], [['F (N)', '2', '8', '18']]), s: [
        ['Kuvvet ile sürat arasında nasıl bir ilişki vardır? Verilerle gösteriniz.', 'F / v² oranı sabittir: 2 / 1 = 8 / 4 = 18 / 9 = 2. Kuvvet <b>süratin karesiyle doğru orantılıdır</b>.', 4],
        ['Sürat 4 m/s yapılırsa ipteki gerilme kaç newton olur?', 'F = 2 × v² = 2 × 16 = <b>32 N</b>.', 3],
        ['İpin uzunluğunu (yörünge yarıçapını) bulunuz.', 'F = m v² / r: m / r = 2, r = 1 / 2 = <b>0,5 m</b>.', 3]] },
      { b: 'Hızlanan oyuncak araba', p: 2, g: 'Bir oyuncak araba yarıçapı 1 m olan çembersel pistte dönüyor. Arabanın periyodu önce 4 s’dir; hızı artırıldığında periyodu 2 s oluyor. (π = 3 alınız.)', s: [
        ['Arabanın iki durumdaki çizgisel süratini bulunuz.', 'v = 2 π r / T. Birinci: 2 × 3 × 1 / 4 = <b>1,5 m/s</b>. İkinci: 6 / 2 = <b>3 m/s</b>.', 4],
        ['Arabanın iki durumdaki merkezcil ivmesini bulunuz.', 'a = v² / r. Birinci: 2,25 / 1 = <b>2,25 m/s²</b>. İkinci: 9 / 1 = <b>9 m/s²</b>.', 4],
        ['Periyot yarıya inince merkezcil ivme kaç katına çıkmıştır?', 'Sürat 2 katına, ivme <b>4 katına</b> çıkmıştır.', 2]] },
      { b: 'İp uzarsa', p: 2, g: 'Kütlesi 0,2 kg olan bir top, sürtünmesiz yatay masada 0,6 m uzunluğundaki ipin ucunda 6 m/s süratle düzgün çembersel hareket yapıyor. (π = 3 alınız.)', s: [
        ['İpteki gerilme kuvvetini bulunuz.', 'F<sub>ip</sub> = m v² / r = 0,2 × 36 / 0,6 = <b>12 N</b>.', 4],
        ['Topun periyodunu bulunuz.', 'T = 2 π r / v = 2 × 3 × 0,6 / 6 = <b>0,6 s</b>.', 3],
        ['İpin uzunluğu 1,2 m yapılıp top yine 6 m/s süratle döndürülürse gerilme ve periyot nasıl değişir?', 'Yarıçap 2 katına çıkar. Gerilme <b>yarıya iner (6 N)</b>, periyot <b>2 katına çıkar (1,2 s)</b>.', 3]] },
      { b: 'Çözümdeki hatayı bul', p: 2, g: 'Soru: “Yarıçapı 2 m olan çember üzerinde 4 m/s süratle düzgün çembersel hareket yapan 3 kg kütleli cismin merkezcil ivmesini bulunuz.” Bir öğrencinin çözümü: “a = v / r = 4 / 2 = 2 m/s².”', s: [
        ['Öğrencinin çözümündeki hatayı açıklayınız.', 'Merkezcil ivme bağıntısında <b>süratin karesi</b> alınır: a = v² / r. Öğrenci kare almayı unutmuştur.', 3],
        ['Merkezcil ivmeyi doğru olarak bulunuz.', 'a = v² / r = 16 / 2 = <b>8 m/s²</b>.', 3],
        ['Cisme etki eden merkezcil kuvvet kaç newtondur?', 'F = m a = 3 × 8 = <b>24 N</b>, merkeze doğru.', 4]] },
    ],
    '11.2.1': [
      { b: 'Zıt işaretli iki yük', p: 2, g: `Havada, aralarında 0,1 m uzaklık bulunan iki noktaya q₁ = +1 µC ve q₂ = −4 µC yüklü noktasal cisimler sabitleniyor. ${K}`, s: [
        ['Yükler arasındaki elektriksel kuvvetin büyüklüğünü bulunuz. Kuvvet itme midir, çekme midir?', 'F = k q₁ q₂ / d² = 9 · 10⁹ × 1 · 10⁻⁶ × 4 · 10⁻⁶ / (0,1)² = 0,036 / 0,01 = <b>3,6 N</b>. Yükler zıt cins olduğundan kuvvet <b>çekmedir</b>.', 4],
        ['Yükler arasındaki uzaklık 0,2 m yapılırsa kuvvet kaç newton olur?', 'Uzaklık 2 katına çıkınca kuvvet dörtte birine iner: 3,6 / 4 = <b>0,9 N</b>.', 3],
        ['q₂ yükü +4 µC olsaydı ilk durumdaki kuvvetin büyüklüğü ve türü nasıl olurdu?', 'Büyüklük değişmezdi: <b>3,6 N</b>. Yükler aynı cins olacağından kuvvet <b>itme</b> olurdu.', 3]] },
      { b: 'Doğru üzerinde üç yük', p: 2, g: `Havada aynı doğru üzerindeki A, B ve C noktalarına şekildeki yükler sabitlenmiştir. ${K}`, sekil: ucYuk, s: [
        ['B’deki yükün A’daki yüke uyguladığı kuvvetin büyüklüğünü ve yönünü bulunuz.', 'F = 9 · 10⁹ × 1 · 10⁻⁶ × 4 · 10⁻⁶ / (0,2)² = 0,036 / 0,04 = <b>0,9 N</b>. Yükler aynı cins: itme, yönü <b>B’den uzağa (sola)</b>.', 4],
        ['C’deki yükün A’daki yüke uyguladığı kuvvetin büyüklüğünü ve yönünü bulunuz.', 'Uzaklık 0,3 m’dir. F = 9 · 10⁹ × 1 · 10⁻⁶ × 9 · 10⁻⁶ / (0,3)² = 0,081 / 0,09 = <b>0,9 N</b>. Yükler zıt cins: çekme, yönü <b>C’ye doğru (sağa)</b>.', 4],
        ['A’daki yüke etki eden bileşke kuvvet kaç newtondur?', 'İki kuvvet eşit büyüklükte ve zıt yönlüdür: bileşke <b>sıfırdır</b>.', 2]] },
      { b: 'Kuvvet-uzaklık tablosu', p: 2, g: 'İki noktasal yük arasındaki elektriksel kuvvet, farklı uzaklıklarda ölçülmüştür.' + tablo(['d (m)', '0,1', '0,2', '0,4'], [['F (N)', '16', '4', '1']]), s: [
        ['Uzaklık 2 katına çıktığında kuvvet nasıl değişmektedir? Verilerle gösteriniz.', '0,1 m’den 0,2 m’ye: 16 N’dan 4 N’a. 0,2 m’den 0,4 m’ye: 4 N’dan 1 N’a. Her seferinde <b>dörtte birine</b> inmektedir.', 3],
        ['Bu veriler kuvvet ile uzaklık arasında nasıl bir ilişki olduğunu gösterir?', 'Kuvvet <b>uzaklığın karesiyle ters orantılıdır</b>. F × d² her ölçümde aynıdır: 16 × 0,01 = 4 × 0,04 = 1 × 0,16 = 0,16.', 4],
        ['Uzaklık 0,8 m yapılırsa kuvvet kaç newton olur?', '0,4 m’deki değerin dörtte biri: <b>0,25 N</b>.', 3]] },
      { b: 'Elektriksel kuvvet ve kütle çekim', p: 1, g: 'Elektriksel kuvvet ile kütle çekim kuvveti karşılaştırılacaktır.', s: [
        ['İki kuvvetin uzaklığa bağlılığı bakımından ortak yanı nedir?', 'İkisi de <b>uzaklığın karesiyle ters orantılıdır</b> ve cisimler birbirine değmeden etki eder.', 3],
        ['İki kuvvet arasındaki temel fark nedir?', 'Kütle çekim <b>yalnızca çekicidir</b>. Elektriksel kuvvet yüklerin cinsine göre <b>itici ya da çekici</b> olabilir.', 3],
        ['Kütle çekim kütleye bağlıdır. Elektriksel kuvvet hangi niceliğe bağlıdır?', 'Cisimlerin <b>elektrik yüküne</b> bağlıdır.', 2]] },
      { b: 'Kuvvetten uzaklığı bulmak', p: 2, g: `Havada her biri +1 µC yüklü iki noktasal cisim birbirine 10 N büyüklüğünde elektriksel kuvvet uyguluyor. ${K}`, s: [
        ['Yükler arasındaki uzaklığı bulunuz.', 'd² = k q₁ q₂ / F = 9 · 10⁹ × 10⁻¹² / 10 = 9 · 10⁻⁴ m². <b>d = 3 · 10⁻² m = 3 cm</b>.', 4],
        ['Uzaklık 6 cm yapılırsa kuvvet kaç newton olur?', 'Uzaklık 2 katına çıkınca kuvvet dörtte birine iner: <b>2,5 N</b>.', 3],
        ['Kuvvet itme midir, çekme midir? Her yüke etki eden kuvvetin yönünü yazınız.', '<b>İtme.</b> Her yüke etki eden kuvvet, diğer yükten <b>uzağa doğrudur</b>.', 3]] },
    ],
    '11.2.2': [
      { b: 'Eksi yükün elektrik alanı', p: 2, g: `Havada sabit duran q = −8 µC yüklü noktasal cisimden 0,2 m uzakta P noktası bulunuyor. ${K}`, s: [
        ['P noktasındaki elektrik alanın büyüklüğünü ve yönünü bulunuz.', 'E = k q / d² = 9 · 10⁹ × 8 · 10⁻⁶ / (0,2)² = 72 000 / 0,04 = <b>1,8 · 10⁶ N/C</b>. Yük eksi olduğundan alan <b>yüke doğrudur</b> (P’den q’ya).', 4],
        ['P noktasına +1 µC’luk yük konulursa bu yüke etki eden kuvvetin büyüklüğü ve yönü ne olur?', 'F = q E = 1 · 10⁻⁶ × 1,8 · 10⁶ = <b>1,8 N</b>. Artı yüke etki eden kuvvet alanla aynı yöndedir: <b>q yüküne doğru</b>.', 3],
        ['q yükünden 0,6 m uzaktaki bir noktada elektrik alanın büyüklüğü kaç N/C olur?', 'Uzaklık 3 katına çıkınca alan dokuzda birine iner: 1,8 · 10⁶ / 9 = <b>2 · 10⁵ N/C</b>.', 3]] },
      { b: 'Elektrik alan ne anlatır?', p: 1, g: 'Elektrik alan kavramıyla ilgili aşağıdaki soruları cevaplayınız.', s: [
        ['Bir noktadaki elektrik alanı tanımlayınız, bağıntısını ve birimini yazınız.', 'O noktaya konan <b>artı birim yüke etki eden elektriksel kuvvettir</b>. E = F / q, birimi <b>N/C</b>.', 3],
        ['Artı ve eksi noktasal yüklerin çevresindeki elektrik alanın yönünü yazınız.', 'Artı yükün alanı <b>yükten dışarı</b>, eksi yükün alanı <b>yüke doğrudur</b>.', 3],
        ['Bir noktadaki elektrik alan, o noktaya konan yükün büyüklüğüne bağlı mıdır? Yüke etki eden kuvvet için ne söylenebilir?', 'Alan <b>bağlı değildir</b>; alanı oluşturan kaynak yüke ve uzaklığa bağlıdır. Konan yük büyüdükçe ona etki eden <b>kuvvet büyür</b> (F = q E).', 2]] },
    ],
  };
};
