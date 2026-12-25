// BFY · Şahin Kuvvet Görevi — gerçek Tofaş egzoz kaydı ve lastik sesi (kaynaklar sayfanın altında)
import { RecordedEngine } from '../bfy-sahin-audio.mjs?v=20261121-grip2';
import { RecordedTires } from '../bfy-tire-audio.mjs?v=20261113-grip1';
const G = window.BFY_GAME, E = new RecordedEngine(), L = new RecordedTires(E); E.setVolume(.34); let is = 0;
const dur = () => { E.stop(); L.stop(); };
G.ses = t => { if (t === 'kalk' && G.sesli) { E.start().then(ok => ok && L.start()).catch(() => { }); } if (t === 'sahne') dur(); };
function dongu() {
  requestAnimationFrame(dongu); if (!E.enabled) return; if (!G.sesli || G.durum !== 'play' || document.hidden) return dur();
  const q = G.an(), S = G.s.S, sur = G.s.faz === 'sur', f = q.faz; if (!sur && is++ > 90) { is = 0; return dur(); } if (sur) is = 0;
  const gaz = !sur ? 0 : f === 'hizlan' ? .9 : f === 'surus' || f === 'viraj' ? (q.F.motor ? .3 + Math.min(.6, q.F.motor / 3000) : .3) : f === 'dur' && S.tur === 'hizlan' ? .8 : 0;
  E.update(q.v, sur, { throttle: gaz }); L.update(sur && q.v > .4 ? f === 'fren' ? (S.islak ? .4 : .85) : f === 'kay' ? .9 : f === 'viraj' ? Math.min(.45, G.s.son.ger / G.s.son.en * .4) : 0 : 0, q.v);
}
requestAnimationFrame(dongu); addEventListener('pagehide', dur);
