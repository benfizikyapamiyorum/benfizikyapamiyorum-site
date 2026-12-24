// THE SCORE — the single source of truth for music AND picture.
// Every visual beat is an event here, and song.js renders sound for the very same events.
// Change a time here and both the audio and the animation move together.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  // '16:9' (YouTube, X), '9:16' (Reels / TikTok / Shorts), '1:1' or '4:5' (feeds). The film lays itself out for any,
  // and `render.js formats 16:9,9:16` renders it in several at once (pickFormat honours that override).
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H); // keep captions and titles inside this box
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 120, offset: 0 }); // 120 BPM: 1 beat = 0.5s, 1 bar = 2s
  const { T, BEAT } = clock;
  const DURATION = T(13, 2);
  const S = { hook: [0, T(2)], secim: [T(2), T(5)], soru: [T(5), T(7, 2.5)], nefes: [T(7, 2.5), T(8)], sonuc: [T(8), T(11)], son: [T(11), DURATION] };

  // ---------- harmony ----------
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
    Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' },
    Fmaj9: { notes: ['A3', 'C4', 'E4', 'G4'], bass: 'F1' },
  }, [
    [0, 0, 4, 'Dm'], [1, 0, 4, 'Bb'],
    [2, 0, 4, 'F'], [3, 0, 4, 'C'], [4, 0, 4, 'Dm'], [5, 0, 4, 'Bb'], [6, 0, 4, 'F'], [7, 0, 2.5, 'C'],
    [8, 0, 4, 'F'], [9, 0, 4, 'C'], [10, 0, 2, 'Bb'], [10, 2, 2, 'C'],
    [11, 0, 4, 'F'], [12, 0, 4, 'C'], [13, 0, 2, 'Fmaj9'],
  ]);

  // ---------- the hook (8th-note grid: [note, start8th, dur8ths]) ----------
  const HOOK = {
    1: [['C5', 0, 2], ['A4', 2, 1], ['C5', 3, 1], ['F5', 4, 2], ['E5', 6, 1], ['D5', 7, 1]],
    2: [['C5', 0, 3], ['G4', 3, 1], ['C5', 4, 2], ['E5', 6, 2]],
    3: [['D5', 0, 2], ['A4', 2, 1], ['D5', 3, 1], ['F5', 4, 2], ['E5', 6, 1], ['D5', 7, 1]],
    4: [['D5', 0, 3], ['C5', 3, 1], ['Bb4', 4, 2]],
    end: [['D5', 0, 2], ['C5', 2, 1], ['Bb4', 3, 1], ['C5', 4, 4]],
  };

  const ev = { damga: T(1, 2), telefon: T(2), nefes: T(7, 2.5), drop: T(8), konu: T(9), plan: T(10), son: T(11), pil: T(12) };
  // not dairesindeki sayılar: her 16'lıkta bir tık, sona doğru yavaşlar
  const R = U.mulberry32(11);
  const tik = []; for (let i = 0, t = 0.25; t < ev.damga - 0.2; i++) { tik.push({ t, n: Math.round((25 + R() * 70) / 5) * 5 }); t += i < 12 ? BEAT / 4 : BEAT / 2; }
  // ekrana dokunuşlar: x,y sitenin gerçek ekranındaki css pikseli
  const dokun = [
    { t: T(2, 3), x: 195, y: 425, img: 'a1' }, { t: T(3, 2), x: 122, y: 554, img: 'a2' }, { t: T(4, 2), x: 195, y: 769, img: 'a2' },
    { t: T(5, 2), x: 195, y: 296, img: 'b0s' }, { t: T(6, 0.5), x: 195, y: 380, img: 'b1s' }, { t: T(6, 2.5), x: 195, y: 746, img: 'b2s' },
  ];
  const soru = [{ t: T(5), img: 'b0' }, { t: T(5, 3), img: 'b1' }, { t: T(6, 1.5), img: 'b2' }];
  for (let i = 0; i < 7; i++) soru.push({ t: T(6, 3) + i * BEAT / 2, img: 'b' + (3 + i) });
  const SCALE = ['F4', 'G4', 'A4', 'C5', 'D5', 'F5', 'G5', 'A5', 'C6', 'D6'].map(m);
  soru.forEach((q, i) => { q.midi = SCALE[i]; });
  const brass = [...placeBar(clock, HOOK[1], 8), ...placeBar(clock, HOOK[2], 9), ...placeBar(clock, HOOK.end, 10)];
  const mar = [...placeBar(clock, HOOK[1], 2), ...placeBar(clock, HOOK[2], 3), ...placeBar(clock, HOOK[3], 4), ...placeBar(clock, HOOK[1], 11), ...placeBar(clock, HOOK[2], 12), { t: T(13), dur: 1, midi: m('F5') }];
  // seslendirme yuvaları: vo/<no>.wav varsa song.js buraya koyar ve müziği kısar
  const vo = [
    { at: 0.25, no: 1, max: 2.6, text: 'Fizik yazılısından kaç alırsın?' },
    { at: T(2, 0.5), no: 2, max: 5.2, text: 'Önce sınıfını, sonra okulunun senaryosunu seç.' },
    { at: T(5, 0.4), no: 3, max: 4.6, text: 'On soru çöz. Yaklaşık sekiz dakika sürüyor.' },
    { at: T(8, 0.8), no: 4, max: 1.6, text: 'İşte tahmini notun!' },
    { at: T(9, 0.3), no: 5, max: 3.8, text: 'Hangi konuda eksiksin, önce neye çalışmalısın, hepsini gör.' },
    { at: T(11, 0.4), no: 6, max: 4.5, text: 'Ücretsiz. Bağlantı profilimde. Bakalım sen kaç alacaksın?' },
  ];
  const markers = {
    damga: { t: ev.damga, sync: 'av' }, telefon: { t: ev.telefon, sync: 'av' }, soru: T(5), nefes: ev.nefes,
    drop: { t: ev.drop, sync: 'av' }, konu: ev.konu, plan: ev.plan, son: { t: ev.son, sync: 'av' },
  };

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, HOOK, ev, markers, tik, dokun, soru, brass, mar, vo };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
