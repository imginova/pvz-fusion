/* =====================================================================
   sound.js: every sound, made on the spot with the Web Audio API.

   There are no sound files: each sound is a short beep or burst of
   noise shaped in code. tone() plays a note that slides from one pitch
   to another; noise() plays a hiss (good for explosions and chomps).
   Browsers only allow sound after the player clicks or presses a key,
   so the audio engine starts on the first click (see input.js).
   ===================================================================== */

let audio = null;          // the Web Audio engine, made on the first click
let muted = store.get('muted', false);
const lastPlayed = {};     // stops the same sound piling up 60 times a second

function startAudio() {
  if (audio) { if (audio.state === 'suspended') audio.resume(); return; }
  try { audio = new (window.AudioContext || window.webkitAudioContext)(); } catch { audio = null; }
}

// A note: wave shape, start and end pitch (Hz), length (s), loudness.
function tone(type, from, to, len, vol = 0.15) {
  if (!audio || muted) return;
  const t = audio.currentTime;
  const osc = audio.createOscillator();
  const gain = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, t);
  osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
  gain.gain.setValueAtTime(vol, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + len);
  osc.connect(gain).connect(audio.destination);
  osc.start(t);
  osc.stop(t + len);
}

// A burst of hiss, `len` seconds long.
function noise(len, vol = 0.2, lowpass = 1200) {
  if (!audio || muted) return;
  const t = audio.currentTime;
  const buf = audio.createBuffer(1, Math.floor(audio.sampleRate * len), audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = audio.createBufferSource();
  const filter = audio.createBiquadFilter();
  const gain = audio.createGain();
  src.buffer = buf;
  filter.type = 'lowpass';
  filter.frequency.value = lowpass;
  gain.gain.value = vol;
  src.connect(filter).connect(gain).connect(audio.destination);
  src.start(t);
}

// Plays fn only if this sound hasn't played in the last `gap` seconds.
function throttle(name, gap, fn) {
  const now = performance.now() / 1000;
  if (now - (lastPlayed[name] || 0) < gap) return;
  lastPlayed[name] = now;
  fn();
}

const sfx = {
  plant: () => { noise(0.08, 0.15, 600); tone('sine', 220, 120, 0.1, 0.1); },
  sun: () => { tone('sine', 660, 990, 0.12, 0.12); tone('sine', 990, 1320, 0.12, 0.06); },
  fuse: () => { tone('triangle', 440, 880, 0.18, 0.12); setTimeout(() => tone('triangle', 660, 1320, 0.25, 0.12), 90); },
  chomp: () => throttle('chomp', 0.35, () => noise(0.07, 0.12, 900)),
  boom: () => throttle('boom', 0.1, () => { noise(0.5, 0.35, 500); tone('sine', 120, 40, 0.5, 0.25); }),
  mower: () => { tone('sawtooth', 90, 140, 0.6, 0.08); noise(0.6, 0.1, 400); },
  gong: () => throttle('gong', 0.3, () => { tone('sine', 196, 180, 1.2, 0.15); tone('sine', 392, 370, 0.8, 0.06); }),
  wave: () => { tone('sawtooth', 300, 600, 0.6, 0.06); setTimeout(() => tone('sawtooth', 300, 600, 0.6, 0.06), 650); },
  win: () => [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone('triangle', f, f, 0.25, 0.12), i * 130)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => setTimeout(() => tone('sawtooth', f, f * 0.95, 0.35, 0.08), i * 200)),
};
