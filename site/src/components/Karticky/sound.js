// Social credit jingles, synthesised with Web Audio: no recordings are
// shipped (the meme clips are someone else's audio). `up` is a bright
// rising arpeggio, `down` a sinking brass "wah-wah", `big` a fanfare for a
// clean session. The context starts on the first answer, which is a user
// gesture, so browsers allow it.

let ctx = null;
function audio() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx ??= new AC();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

const NOTE = (n) => 440 * 2 ** ((n - 69) / 12); // MIDI note -> Hz

function tone(a, { at, dur, freq, to, type = 'triangle', gain = 0.18, cutoff = 6000, vibrato = 0 }) {
  const t = a.currentTime + at;
  const osc = a.createOscillator();
  const amp = a.createGain();
  const lp = a.createBiquadFilter();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  if (vibrato) {
    const lfo = a.createOscillator();
    const depth = a.createGain();
    lfo.frequency.value = 6;
    depth.gain.value = vibrato;
    lfo.connect(depth).connect(osc.frequency);
    lfo.start(t);
    lfo.stop(t + dur);
  }
  lp.type = 'lowpass';
  lp.frequency.value = cutoff;
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(lp).connect(amp).connect(a.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function play(kind) {
  const a = audio();
  if (!a) return;
  if (kind === 'up') {
    // C major arpeggio up an octave, with a sparkle on top
    [72, 76, 79, 84].forEach((n, i) => tone(a, { at: i * 0.075, dur: 0.22, freq: NOTE(n), type: 'square', gain: 0.07, cutoff: 3500 }));
    tone(a, { at: 0.3, dur: 0.45, freq: NOTE(88), type: 'triangle', gain: 0.12 });
  } else if (kind === 'down') {
    // three falling steps, the last one long and wobbling
    [[55, 0.22], [54, 0.22], [53, 0.22]].forEach(([n, d], i) => tone(a, { at: i * 0.26, dur: d, freq: NOTE(n), type: 'sawtooth', gain: 0.12, cutoff: 900 }));
    tone(a, { at: 0.78, dur: 0.9, freq: NOTE(52), to: NOTE(50), type: 'sawtooth', gain: 0.13, cutoff: 800, vibrato: 4 });
  } else if (kind === 'big') {
    const melody = [[67, 0], [72, 0.14], [76, 0.28], [79, 0.42], [76, 0.62], [79, 0.76], [84, 0.9]];
    melody.forEach(([n, at]) => tone(a, { at, dur: 0.3, freq: NOTE(n), type: 'square', gain: 0.07, cutoff: 3000 }));
    [60, 64, 67, 72].forEach((n) => tone(a, { at: 0.9, dur: 1.2, freq: NOTE(n), type: 'triangle', gain: 0.07 }));
  }
}
