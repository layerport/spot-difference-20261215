// audio.js — every sound in Senja Spots, synthesized with WebAudio.
// No audio files: each effect is a few oscillators shaped in code.
// One clear job: make noise on demand. Nothing else.

let audioCtx = null;
let muted = false;

export function ensureAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  return true;
}

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

function tone(freq, startAt, length, type, volume, slideTo) {
  if (!audioCtx || muted) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime + startAt);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + startAt + length);
  gain.gain.setValueAtTime(0, audioCtx.currentTime + startAt);
  gain.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + startAt + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + startAt + length);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + startAt);
  osc.stop(audioCtx.currentTime + startAt + length + 0.05);
}

// A bright two-note chime when a difference is found.
export function playFound(combo) {
  if (!ensureAudio()) return;
  const lift = Math.min(combo, 8) * 12;
  tone(660 + lift, 0, 0.16, 'sine', 0.22);
  tone(990 + lift, 0.09, 0.26, 'sine', 0.2);
  tone(1320 + lift, 0.18, 0.2, 'triangle', 0.08);
}

// A low dull buzz for a wrong click.
export function playMiss() {
  if (!ensureAudio()) return;
  tone(160, 0, 0.22, 'sawtooth', 0.14, 90);
}

// A soft shimmer when a hint is spent.
export function playHint() {
  if (!ensureAudio()) return;
  tone(880, 0, 0.3, 'sine', 0.1, 1320);
  tone(1174, 0.12, 0.3, 'sine', 0.08, 1568);
}

// A rising arpeggio when a level is cleared.
export function playLevelClear() {
  if (!ensureAudio()) return;
  const notes = [523, 659, 784, 1046];
  notes.forEach((freq, i) => tone(freq, i * 0.11, 0.3, 'triangle', 0.18));
}

// A little fanfare for finishing all three scenes.
export function playGameComplete() {
  if (!ensureAudio()) return;
  const notes = [523, 659, 784, 1046, 784, 1046, 1318];
  notes.forEach((freq, i) => tone(freq, i * 0.13, 0.32, 'triangle', 0.18));
}

// A short tick when the clock drops under ten seconds.
export function playTick() {
  if (!ensureAudio()) return;
  tone(1200, 0, 0.06, 'square', 0.05);
}

// A short two-note cue when a level starts.
export function playLevelStart() {
  if (!ensureAudio()) return;
  tone(523, 0, 0.12, 'triangle', 0.14);
  tone(784, 0.1, 0.18, 'triangle', 0.14);
}

// A soft click for buttons and level picks.
export function playClick() {
  if (!ensureAudio()) return;
  tone(700, 0, 0.07, 'sine', 0.1, 500);
}
