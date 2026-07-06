/**
 * Zero-dependency sound engine using Web Audio API.
 * All sounds are synthesized — no audio files, zero extra bytes.
 */
let ctx: AudioContext | null = null;
let enabled = true;

function ac(): AudioContext | null {
  if (!enabled) return null;
  try {
    if (!ctx) ctx = new AudioContext();
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

export function setSoundsEnabled(val: boolean) { enabled = val; }
export function getSoundsEnabled() { return enabled; }

/** Soft paper whoosh — played on catalogue page flip */
export function playFlip(dir: "left" | "right" = "left") {
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  const len = c.sampleRate * 0.13;
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.8);

  const src = c.createBufferSource();
  src.buffer = buf;

  const bpf = c.createBiquadFilter();
  bpf.type = "bandpass";
  bpf.frequency.setValueAtTime(dir === "left" ? 2400 : 1800, t);
  bpf.frequency.exponentialRampToValueAtTime(700, t + 0.13);
  bpf.Q.value = 0.8;

  const gain = c.createGain();
  gain.gain.setValueAtTime(0.35, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.13);

  src.connect(bpf); bpf.connect(gain); gain.connect(c.destination);
  src.start(t); src.stop(t + 0.15);
}

/** Short tap click — for button presses */
export function playTap() {
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(900, t);
  osc.frequency.exponentialRampToValueAtTime(300, t + 0.04);
  gain.gain.setValueAtTime(0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  osc.connect(gain); gain.connect(c.destination);
  osc.start(t); osc.stop(t + 0.06);
}

/** Golden chime — for brand switch or WhatsApp */
export function playChime() {
  const c = ac();
  if (!c) return;
  const t = c.currentTime;
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "triangle";
    osc.frequency.value = freq;
    const start = t + i * 0.07;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(0.07, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.5);
    osc.connect(gain); gain.connect(c.destination);
    osc.start(start); osc.stop(start + 0.55);
  });
}
