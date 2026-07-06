/**
 * Indian Classical Ambient + soft UI sound engine.
 * Auto-plays on first user interaction — no manual button needed.
 */
let ctx: AudioContext | null = null;
let ambientStarted = false;
let masterGain: GainNode | null = null;
let ambientGain: GainNode | null = null;
let loopTimer: ReturnType<typeof setInterval> | null = null;
let autoInitDone = false;
let uiSoundsEnabled = true;

export function setSoundsEnabled(val: boolean) { uiSoundsEnabled = val; }
export function getSoundsEnabled() { return uiSoundsEnabled; }

function ac(): AudioContext | null {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.7;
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

/** Register one-time listeners so ambient starts on first user gesture */
export function initAutoAmbient() {
  if (autoInitDone) return;
  autoInitDone = true;
  const trigger = () => {
    startAmbient();
    ["click", "touchstart", "keydown", "scroll"].forEach(e =>
      window.removeEventListener(e, trigger)
    );
  };
  ["click", "touchstart", "keydown", "scroll"].forEach(e =>
    window.addEventListener(e, trigger, { once: true, passive: true })
  );
}

function tanpuraStroke(c: AudioContext, dest: AudioNode, freq: number, startT: number, dur: number, vol: number) {
  const harmonics = [1, 2, 3, 4, 5];
  const vols      = [0.5, 0.28, 0.14, 0.06, 0.03];
  harmonics.forEach((h, i) => {
    const osc   = c.createOscillator();
    const gNode = c.createGain();
    osc.type          = h === 1 ? "sawtooth" : "sine";
    osc.frequency.value = freq * h;
    gNode.gain.setValueAtTime(0, startT);
    gNode.gain.linearRampToValueAtTime(vol * vols[i], startT + 0.12);
    gNode.gain.setValueAtTime(vol * vols[i], startT + dur * 0.55);
    gNode.gain.exponentialRampToValueAtTime(0.0001, startT + dur);
    osc.connect(gNode); gNode.connect(dest);
    osc.start(startT); osc.stop(startT + dur + 0.05);
  });
}

function tablaDha(c: AudioContext, dest: AudioNode, startT: number, vol = 0.06) {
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
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / data.length, 4);
  const src  = c.createBufferSource(); src.buffer = buf;
  const hpf  = c.createBiquadFilter();
  hpf.type = "bandpass"; hpf.frequency.value = 2400; hpf.Q.value = 3;
  const gNode = c.createGain(); gNode.gain.value = vol;
  src.connect(hpf); hpf.connect(gNode); gNode.connect(dest);
  src.start(startT);
}

function scheduleCycle(c: AudioContext, dest: AudioNode, startT: number) {
  const SA  = 130.813;
  const PA  = SA * 1.5;
  const NI  = SA * 15 / 8;
  const SA2 = SA * 2;
  const beat = 0.75;
  tanpuraStroke(c, dest, SA,  startT,            14, 0.055);
  tanpuraStroke(c, dest, PA,  startT + beat,     14, 0.04);
  tanpuraStroke(c, dest, NI,  startT + beat * 2, 14, 0.028);
  tanpuraStroke(c, dest, SA2, startT + beat * 3, 14, 0.045);
  tanpuraStroke(c, dest, SA,  startT + beat * 5, 14, 0.05);
  for (let b = 0; b < 16; b++) {
    const t = startT + b * beat;
    if (b % 4 === 0) tablaDha(c, dest, t, 0.05);
    else if (b % 2 === 0) tablaDha(c, dest, t, 0.03);
    else tablaTin(c, dest, t, b % 4 === 1 ? 0.035 : 0.02);
  }
}

export function startAmbient() {
  const c = ac();
  if (!c || ambientStarted || !ambientGain) return;
  ambientStarted = true;
  const CYCLE = 12;
  const start = c.currentTime + 0.2;
  scheduleCycle(c, ambientGain, start);
  scheduleCycle(c, ambientGain, start + CYCLE - 0.5);
  ambientGain.gain.setValueAtTime(0, start);
  ambientGain.gain.linearRampToValueAtTime(1, start + 5);
  loopTimer = setInterval(() => {
    if (!c || !ambientGain || !ambientStarted) { if (loopTimer) clearInterval(loopTimer); return; }
    if (c.state === "running") scheduleCycle(c, ambientGain, c.currentTime + 1.5);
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
  gain.gain.setValueAtTime(0.12, t);
  gain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
  src.connect(bpf); bpf.connect(gain); gain.connect(masterGain);
  src.start(t); src.stop(t + 0.11);
}

export function playTap() {
  const c = ac();
  if (!c || !masterGain) return;
  const t   = c.currentTime;
  const osc = c.createOscillator();
  const g   = c.createGain();
  osc.type  = "sine";
  osc.frequency.setValueAtTime(560, t);
  osc.frequency.exponentialRampToValueAtTime(320, t + 0.07);
  g.gain.setValueAtTime(0.055, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
  osc.connect(g); g.connect(masterGain);
  osc.start(t); osc.stop(t + 0.14);
}

export function playChime() {
  const c = ac();
  if (!c || !masterGain) return;
  const t  = c.currentTime;
  const mg = masterGain;
  [392.0, 523.25, 659.25, 784.0].forEach((freq, i) => {
    const osc  = c.createOscillator();
    const gain = c.createGain();
    osc.type   = "triangle";
    osc.frequency.value = freq;
    const s = t + i * 0.09;
    gain.gain.setValueAtTime(0, s);
    gain.gain.linearRampToValueAtTime(0.045, s + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.001, s + 0.85);
    osc.connect(gain); gain.connect(mg);
    osc.start(s); osc.stop(s + 0.9);
  });
}
