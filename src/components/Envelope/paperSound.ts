/**
 * Тихий шурхіт паперу, згенерований у браузері (Web Audio): власний ефект без аудіофайлів,
 * тож ліцензійних обмежень немає. Грає лише за явною дією людини (натискання), ніколи на hover.
 * Налаштування «звук увімкнено» зберігається в localStorage; за замовчуванням звук увімкнений.
 */

const STORAGE_KEY = "contact-envelope-sound";
const CHANGE_EVENT = "envelope-sound-change";
const COOLDOWN_MS = 1500;
const VOLUME = 0.05;

let context: AudioContext | null = null;
let lastPlayed = 0;

export function subscribeSoundEnabled(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getSoundEnabled() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function getServerSoundEnabled() {
  return true;
}

export function setSoundEnabled(enabled: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // сховище недоступне: налаштування діє до перезавантаження
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function getContext() {
  const AudioCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;
  context ??= new AudioCtor();
  if (context.state === "suspended") void context.resume();
  return context;
}

/**
 * М'який «ляп» приклеюваної марки (~0,15 с): низький тон, що швидко падає, і короткий приглушений
 * шумовий дотик паперу. Те саме налаштування звуку, що й у шурхоту; без охолодження.
 */
export function playStampThud() {
  if (typeof window === "undefined" || !getSoundEnabled()) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = getContext();
  if (!ctx) return;
  const t = ctx.currentTime;

  const tone = ctx.createOscillator();
  tone.type = "sine";
  tone.frequency.setValueAtTime(190, t);
  tone.frequency.exponentialRampToValueAtTime(70, t + 0.12);
  const toneGain = ctx.createGain();
  toneGain.gain.setValueAtTime(0.0001, t);
  toneGain.gain.exponentialRampToValueAtTime(0.16, t + 0.008);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
  tone.connect(toneGain).connect(ctx.destination);
  tone.start(t);
  tone.stop(t + 0.18);

  const length = Math.floor(ctx.sampleRate * 0.06);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 1400;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.06;
  noise.connect(lowpass).connect(noiseGain).connect(ctx.destination);
  noise.start(t);
}

/** Короткий шурхіт (~0,6 с): кілька шумових «зерен» з високочастотним забарвленням. */
export function playPaperRustle() {
  if (typeof window === "undefined" || !getSoundEnabled()) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const now = performance.now();
  if (now - lastPlayed < COOLDOWN_MS) return;
  lastPlayed = now;

  const AudioCtor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return;
  context ??= new AudioCtor();
  const ctx = context;
  if (ctx.state === "suspended") void ctx.resume();

  const length = Math.floor(ctx.sampleRate * 0.7);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  // Шум, що складається з коротких «хрускотів» різної гучності, як м'яке гнуття паперу.
  let grain = 0;
  let level = 0;
  for (let i = 0; i < length; i += 1) {
    if (grain <= 0) {
      grain = Math.floor(ctx.sampleRate * (0.004 + Math.random() * 0.03));
      level = Math.random() ** 2;
    }
    grain -= 1;
    const t = i / length;
    const envelope = Math.sin(Math.PI * t) ** 1.5; // м'який вступ і спад
    data[i] = (Math.random() * 2 - 1) * level * envelope;
  }

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const highpass = ctx.createBiquadFilter();
  highpass.type = "highpass";
  highpass.frequency.value = 1800;
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 7000;
  const gain = ctx.createGain();
  gain.gain.value = VOLUME;

  source.connect(highpass).connect(lowpass).connect(gain).connect(ctx.destination);
  source.start();
}

/**
 * Тихий звук відклеювання марки (~0,25 с): м'який шурхіт, що «ривками» піднімається по частоті,
 * відрізняється від глухого «ляп» наклеювання. Те саме налаштування звуку.
 */
export function playStampPeel() {
  if (typeof window === "undefined" || !getSoundEnabled()) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = getContext();
  if (!ctx) return;
  const length = Math.floor(ctx.sampleRate * 0.28);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let grain = 0;
  let level = 0;
  for (let i = 0; i < length; i += 1) {
    if (grain <= 0) {
      grain = Math.floor(ctx.sampleRate * (0.002 + Math.random() * 0.012));
      level = 0.35 + Math.random() * 0.65;
    }
    grain -= 1;
    const t = i / length;
    data[i] = (Math.random() * 2 - 1) * level * Math.sin(Math.PI * t) ** 1.2;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.9;
  band.frequency.setValueAtTime(1600, ctx.currentTime);
  band.frequency.exponentialRampToValueAtTime(5200, ctx.currentTime + 0.26);
  const gain = ctx.createGain();
  gain.gain.value = 0.07;
  source.connect(band).connect(gain).connect(ctx.destination);
  source.start();
}
