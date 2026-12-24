// THE SONG — score.js'teki her olayın sesi. vo/<no>.wav varsa seslendirmeyi de ekler.
const path = require('path'), fs = require('fs');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;
const N = Math.ceil(DURATION * SR), bus = () => new Bus(N);
const drums = bus(), bass = bus(), pad = bus(), keys = bus(), brass = bus(), fx = bus(), voice = bus(), verb = bus(), dly = bus();
const sus = (t) => t >= ev.nefes - 1e-6 && t < ev.drop - 1e-6;
const K = I.kick(), SN = I.snare(), CL = I.clap(), HC = [I.hat(false, 11), I.hat(false, 12)], HO = I.hat(true, 14), CR = I.crash(18), SH = [I.shaker(1, 15), I.shaker(1, 16)];
const kicks = [];
clock.eachStep(2, 13, 16, (t, b, s) => {
  if (sus(t)) return;
  const d = b >= 8;
  if (s % 4 === 0 && (d || s % 8 === 0 || b >= 5)) { drums.addMono(K, t, 0.95); kicks.push(t); }
  if (s % 8 === 4) { drums.addMono(CL, t, 0.55); verb.addMono(CL, t, 0.25); if (d) drums.addMono(SN, t, 0.2); }
  if (d) { drums.addMono(HC[s % 2], t, s % 2 ? 0.2 : 0.1, -0.3); if (s % 4 === 2) drums.addMono(HO, t, 0.1, 0.3); }
  else if (s % 2 === 0) drums.addMono(s % 4 === 2 ? HC[0] : SH[s % 2], t, 0.16, s % 4 === 2 ? -0.3 : 0.35);
});
for (const b of [0, 1, 2, 3, 4, 5]) { const t = T(0, b); if (b % 2 === 0) drums.addMono(K, t, 0.85); else drums.addMono(CL, t, 0.4); } // kanca: ilk kareden itibaren vuruş
[['D4', 0], ['F4', 1], ['A4', 2], ['Bb4', 3], ['A4', 4], ['F4', 5]].forEach(([n, b]) => { const x = I.marimba(m(n)); keys.addMono(x, T(0, b), 0.5); verb.addMono(x, T(0, b), 0.2); });
for (const [n, b] of [['D2', 0], ['D2', 2], ['Bb1', 4]]) bass.addMono(I.bass(m(n) + 12, 0.8, { sub: 0.8 }), T(0, b), 0.55);
drums.addMono(K, T(13), 0.9); drums.addMono(CR, T(13), 0.25);
drums.addMono(CR, ev.drop, 0.42, -0.2); drums.addMono(CR, ev.son, 0.32, 0.2); drums.addMono(CR, ev.telefon, 0.22, 0.2);
clock.eachStep(2, 13, 8, (t, b, s) => {
  if (sus(t)) return; const c = sc.chordAt(t); if (!c) return; const R = c.bass + 12;
  if (b >= 8) bass.addMono(I.bass(s % 2 ? R + 12 : R, BEAT / 2 * 0.8, { sub: 0.8 }), t, 0.58);
  else if (s === 0 || s === 3 || s === 4 || s === 7) bass.addMono(I.bass(s === 4 ? R + 7 : R, BEAT / 2 * (s % 4 === 0 ? 1.4 : 0.7)), t, 0.55);
});
bass.addMono(I.bass(m('F2'), 0.9, { bright: 0.3, sub: 1 }), T(13), 0.5);
for (const c of sc.chords) {
  const o = c.t0 >= ev.drop ? { cutoff: 2400, attack: 0.05 } : { cutoff: 1000, attack: c.t0 < 1 ? 0.05 : 0.3, release: 1 };
  for (const n of c.notes) { const { L, R } = I.padNote(n, c.t1 - c.t0, o); pad.addStereo(L, R, c.t0, 0.09); }
}
for (const n of sc.mar) { const x = I.marimba(n.midi, { thock: 0 }); keys.addMono(x, n.t, 0.3); verb.addMono(x, n.t, 0.15); }
for (const n of sc.brass) {
  const a = I.brassNote(n.midi, n.dur * 0.92), b = I.brassNote(n.midi - 12, n.dur * 0.92, { bright: 0.8, seed: 99 });
  brass.addStereo(a.L, a.R, n.t, 0.22); brass.addStereo(b.L, b.R, n.t, 0.12); verb.addStereo(a.L, a.R, n.t, 0.1); dly.addStereo(a.L, a.R, n.t, 0.04);
}
sc.tik.forEach((k, i) => fx.addMono(I.woodTick ? I.woodTick() : I.rim(), k.t, 0.5, i % 2 ? 0.15 : -0.15));
fx.addMono(I.thud(80, 0.08), ev.damga, 0.9); fx.addMono(I.thwack ? I.thwack() : I.rim(), ev.damga, 0.6);
fx.addMono(I.noiseSweep(0.45, 400, 5000, { q: 0.9, pink: true }), ev.telefon - 0.6, 0.25); fx.addMono(I.thud(70, 0.1), ev.telefon, 0.8);
for (const d of sc.dokun) { fx.addMono(I.pop(), d.t, 0.5); const x = I.marimba(m('C6'), { thock: 0.3 }); keys.addMono(x, d.t, 0.35); verb.addMono(x, d.t, 0.2); }
for (const q of sc.soru) { const x = I.marimba(q.midi); keys.addMono(x, q.t, 0.5); verb.addMono(x, q.t, 0.2); fx.addMono(I.paperFwip(0.8, Math.round(q.t * 10)), q.t - 0.03, 0.2); }
fx.addMono(I.noiseSweep(ev.nefes - T(6, 2), 200, 8000, { q: 0.9, shape: (x) => x * x, pink: true }), T(6, 2), 0.35);
fx.addMono(I.subBoom(2), ev.drop, 0.7);
for (const t of [ev.konu, ev.plan]) fx.addMono(I.paperFwip(1, Math.round(t)), t - 0.03, 0.35);
fx.addMono(I.thud(80, 0.08), ev.son, 0.7); fx.addMono(I.pop(), ev.pil, 0.6);
let sesli = 0;
for (const v of sc.vo) {
  const f = path.join(__dirname, 'vo', v.no + '.wav'); if (!fs.existsSync(f)) continue;
  const a = MIX.loadAudio(f); const sure = a.n / SR; if (sure > v.max + 0.15) console.log(`UYARI ses ${v.no}: ${sure.toFixed(2)} s, yuva ${v.max} s`);
  voice.addStereo(a.L, a.R, v.at, 1); sesli++;
}
MIX.sidechain([pad, bass], kicks.filter((t) => t >= ev.drop));
if (sesli) MIX.duck([drums, bass, pad, keys, brass, fx], voice, { depth: 0.72 });
const stems = { drums, bass, pad, keys, brass, fx, voice, verb: reverb(verb, { room: 0.8, damp: 0.3 }), dly: pingpong(dly, BEAT * 0.75, 0.35, 3500) };
const GAIN = { drums: 0.4, bass: 0.65, pad: 2.4, keys: 0.95, brass: 1.7, fx: 0.8, voice: 2.1, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out'); fs.mkdirSync(out, { recursive: true });
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 22); MIX.gate(mix, ev.nefes + 0.12, ev.drop); MIX.fadeOut(mix, DURATION - 0.5, DURATION);
const M = MIX.master(mix, 0.8, undefined, { lufs: parseFloat(process.env.LUFS || '-13') });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`out/music.wav ${DURATION.toFixed(2)}s, ses satırı: ${sesli}, ${M.lufs && M.lufs.toFixed(1)} LUFS`);
