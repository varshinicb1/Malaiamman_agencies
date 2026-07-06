/**
 * Indian Classical Ambient + soft UI sound engine.
 * Everything synthesized via Web Audio API — zero external files.
 */
let ctx: AudioContext | null = null;
let enabled = true;
let ambientStarted = false;
let masterGain: GainNode | null = null;
let ambientGain: GainNode | null = null;
let loopTimer: ReturnType<typeof setInterval> | null = null;

function ac(): AudioContext | null {
  if (!enabled) return null;
  try {
    if (!ctx) {
      ctx = new AudioContext();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.75;
      masterGain.connect(ctx.destination);
      ambientGain = ctx.createGain();
      ambientGain.gain.value = 0;
      ambientGain.connect(masterGain);
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

export function setSoundsEnabled(val: boolean) {
  enabled = val;
  if (!val) stopAmbient();
}
export function getSoundsEnabled() { return enabled; }

/** Synthesize a tanpura string stroke: fundamental + harmonics + slow decay */
function tanpuraStroke(c: AudioContext, dest: AudioNode, freq: number, startT: number, dur: number, vol: number) {
  const harmonics = [1, 2, 3, 4, 5];
  const vols     = [0.5, 0.28, 0.14, 0.06, 0.03];
  harmonics.forEach((h, i) => {
    const osc   = c.createOscillator();
    const gNode = c.createGain();
    osc.type      = h === 1 ? "sawtooth" : "sine";
    osc.frequency.value = freq * h;
    gNode.gain.setValueAtTime(0, startT);
    gNode.gain.linearRampToValueAtTime(vol * vols[i], startT + 0.12);
    gNode.gain.setValueAtTime(vol * vols[i], startT + dur * 0.55);
    gNode.gain.exponentialRampToValueAtTime(0.0001, startT + dur);
    osc.connect(gNode);
    gNode.connect(dest);
    osc.start(startT);
    osc.stop(startT + dur + 0.05);
  });
}

/** Low tabla-style thump */
function tablaDha(c: AudioContext, dest: AudioNode, startT: number, vol = 0.07) {
  const osc   = c.createOscillator();
  const gNode = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(140, startT);
  osc.frequency.exponentialRampToValueAtTime(55, startT + 0.18);
  gNode.gain.setValueAtTime(vol, startT);
  gNode.gain.exponentialRampToValueAtTime(0.001, startT + 0.22);
  osc.connect(gNode); gNode.connect(dest);
  osc.start(startT); osc.stop(startT + 0.25);
}

function tablaTin(c: AudioContext, dest: AudioNode, startT: number, vol = 0.04) {
  const buf  = c.createBuffer(1, Math.floor(c.sampleRate * 0.06), c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 4);
  }
  const src  = c.createBufferSource();
  src.buffer = buf;
  const hpf  = c.createBiquadFilter();
  hpf.type = "bandpass"; hpf.frequency.value = 2400; hpf.Q.value = 3;
  const gNode = c.createGain(); gNode.gain.value = vol;
  src.connect(hpf); hpf.connect(gNode); gNode.connect(dest);
  src.start(startT);
}

/** Schedule one full 16-beat tanpura + tabla cycle (≈12 s) */
function scheduleCycle(c: AudioContext, dest: AudioNode, startT: number) {
  const SA   = 130.813;
  const PA   = SA * 1.5;
  const NI   = SA * 15 / 8;
  const SA2  = SA * 2;

  const beat = 0.75;

  tanpuraStroke(c, dest, SA,  startT,            14, 0.06);
  tanpuraStroke(c, dest, PA,  startT + beat,     14, 0.045);
  tanpuraStroke(c, dest, NI,  startT + beat * 2, 14, 0.03);
  tanpuraStroke(c, dest, SA2, startT + beat * 3, 14, 0.05);
  tanpuraStroke(c, dest, SA,  startT + beat * 5, 14, 0.055);

  const cycleLen = 12;
  for (let b = 0; b < 16; b++) {
    const t = startT + b * beat;
    if (b % 4 === 0) tablaDha(c, dest, t, 0.055);
    else if (b % 2 === 0) tablaDha(c, dest, t, 0.032);
    else tablaTin(c, dest, t, b % 4 === 1 ? 0.038 : 0.022);
  }
  return cycleLen;
}

export function startAmbient() {
  const c = ac();
  if (!c || ambientStarted || !ambientGain) return;
  ambientStarted = true;

  const CYCLE = 12;
  let nextStart = c.currentTime + 0.1;
  scheduleCycle(c, ambientGain, nextStart);
  scheduleCycle(c, ambientGain, nextStart + CYCLE - 0.5);

  ambientGain.gain.setValueAtTime(0, nextStart);
  ambientGain.gain.linearRampToValueAtTime(1, nextStart + 4);

  let offset = CYCLE;
  loopTimer = setInterval(() => {
    if (!c || !ambientGain || !ambientStarted) { if (loopTimer) clearInterval(loopTimer); return; }
    if (c.state === "running") {
      scheduleCycle(c, ambientGain, c.currentTime + 1.5);
    }
  }, (CYCLE - 0.8) * 1000);
}

export function stopAmbient() {
  if (!ambientGain || !ctx) return;
  ambientStarted = false;
  if (loopTimer) { clearInterval(loopTimer); loopTimer = null; }
  const t = ctx.currentTime;
  ambientGain.gain.setValueAtTime(ambientGain.gain.value, t);
  ambientGain.gain.linearRampToValueAtTime(0, t + 2.5);
}

export function isAmbientPlaying() { return ambientStarted; }

/** Soft paper rustle for catalogue flip */
export function playFlip(dir: "left" | "right" = "left") {
  const c = ac();
  if (!c || !masterGain) return;
  const t   = c.currentTime;
  const len = Math.floor(c.sampleRate * 0.08);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d   = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2) * 0.5;
  const src  = c.createBufferSource(); src.buffer = buf;
  const bpf  = c.createBiquadFilter();
  bpf.type = "bandpass";
  bpf.frequency.setValueAtTime(dir === "left" ? 1600 : 1200, t);
  bpf.frequency.exponentialRampToValueAtTime(450, t + 0.08);
  bpf.Q.value = 1.4;
  const gain = c.createGain();
  gain.gain.setValueAtTime(0.14, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
  src.connect(bpf); bpf.connect(gain); gain.connect(masterGain);
  src.start(t); src.stop(t + 0.11);
}

/** Soft bell tap for button presses */
export function playTap() {
  const c = ac();
  if (!c || !masterGain) return;
  const t   = c.currentTime;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(600, t);
  osc.frequency.exponentialRampToValueAtTime(380, t + 0.07);
  gain.gain.setValueAtTime(0.06, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
  osc.connect(gain); gain.connect(masterGain);
  osc.start(t); osc.stop(t + 0.16);
}

/** Four-note Indian-style chime arpeggio */
export function playChime() {
  const c = ac();
  if (!c || !masterGain) return;
  const t      = c.currentTime;
  const mg     = masterGain;
  [392.0, 523.25, 659.25, 784.0].forEach((freq, i) => {
    const osc  = c.createOscillator();
    const gain = c.createGain();
    osc.type   = "triangle";
    osc.frequency.value = freq;
    const s = t + i * 0.09;
    gain.gain.setValueAtTime(0, s);
    gain.gain.linearRampToValueAtTime(0.05, s + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, s + 0.9);
    osc.connect(gain); gain.connect(mg);
    osc.start(s); osc.stop(s + 0.95);
  });
}
