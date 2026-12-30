// Acil Sınav Çalışması (sınavdan önceki akşam) sunumlarının ortak çizim parçaları.
// Kural: sorular Sıfırdan Anlatım ve Sınav Çalışması sunumlarındakilerle aynı olmaz; tek bakışta anlaşılır, işlem kısa.
'use strict';
const R = { T: '#b06a3b', N: '#1d3b8f', G: '#244f40', K: '#a33a2a', S: '#173430', GR: '#6b7d76', M: '#7a3b8f' };
const yz = (x, y, t, renk = R.S, boy = 24, a = 'middle', w = 800) => `<text x="${x}" y="${y}" font-size="${boy}" font-weight="${w}" fill="${renk}" text-anchor="${a}">${t}</text>`;
const alt = (h, t) => `${h}<tspan font-size="0.68em" dy="0.3em">${t}</tspan><tspan dy="-0.2em"> </tspan>`;
const zemin = (x1, x2, y) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${R.GR}" stroke-width="4" stroke-linecap="round"/>`;
const gr = (ad, ic, gizli) => `<g class="vek${gizli ? ' gizli' : ''}" data-ad="${ad}">${ic}</g>`;
// Kart çerçevesi: üstte renkli başlık bandı
const kart = (x, y, w, h, ad, renk) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#fff" stroke="${renk}" stroke-width="3.5"/><path d="M${x} ${y + 50} V${y + 18} q0 -18 18 -18 h${w - 36} q18 0 18 18 V${y + 50}z" fill="${renk}"/>${yz(x + w / 2, y + 35, ad, '#fff', 26)}`;
// İki uçlu ölçü çizgisi (yatay ya da düşey)
const olcu = (x1, y1, x2, y2, t, renk = R.T, dx = 0, dy = -12, boy = 26) => {
  const u = (x, y, a) => `<polygon points="0,0 -13,-6 -13,6" transform="translate(${x} ${y}) rotate(${a})" fill="${renk}"/>`;
  const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${renk}" stroke-width="3.5"/>${u(x2, y2, a)}${u(x1, y1, a + 180)}${yz((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, t, renk, boy)}`;
};
// İnsan figürü: ayakları (x, y) noktasında, h boyunda; eğim derece
const kisi = (x, y, h, renk, egim = 0) => { const b = h / 100; return `<g transform="translate(${x} ${y}) rotate(${egim}) scale(${b})" fill="${renk}"><circle cx="0" cy="-90" r="10"/><path d="M-15 -70 q0 -7 7 -7 h16 q7 0 7 7 v28 q0 5 -5 5 v32 q0 5 -5 5 t-5 -5 v-28 v28 q0 5 -5 5 t-5 -5 v-32 q-5 0 -5 -5z"/></g>`; };
// Yatay soruda şekli geniş göster
const genis = (sv, w = 1560) => sv.replace('<svg ', `<svg style="width:${w}px;max-width:100%" `);
const kapak = (k, s, say) => k.kapak({ etiket: `${s}. SINIF FİZİK, 1. DÖNEM 2. YAZILI`, baslik: 'Yarın fizik yazılın mı var?', vurgu: `Bu ${say} soruyu çöz, öyle gir.`, aciklama: 'MEB senaryolarındaki konulardan yeni sorular. Kısa soru, kısa çözüm. En sık yapılan hataları da gösteriyorum.' });
const kapanis = (k) => k.kapanis({ baslik: 'Sınavında başarılar.', vurgu: 'Abone olmayı unutma.', aciklama: 'Takıldığın konu varsa sıfırdan anlatım videosuna dön. Bu sunumun linki video açıklamasında. Kısa notlar: benfizikyapamiyorum.com/ucretsiz/pdf' });
const tur = (k, s) => k.soru({ etiket: 'HIZLI TUR', etiketRenk: 'B', ...s });
module.exports = { R, yz, alt, zemin, gr, kart, olcu, kisi, genis, kapak, kapanis, tur };
