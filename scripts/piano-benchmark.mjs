// Recorded Salamander samples, separate template and evaluation attack windows.
// This is a feasibility experiment, not a room/microphone accuracy claim.
import fs from 'node:fs/promises';
import decode from 'audio-decode';
import { spectrum, analyze, decide } from '../src/lib/pitch.js';
import { createTemplateDetector } from './experimental-template.mjs';

const SR = 22050, N = 2048;
const dir = new URL('../.cache/piano/', import.meta.url);
await fs.mkdir(dir, { recursive: true });
const sources = [];
for (let o = 2; o <= 7; o++) for (const [key, semitone] of [['C', 0], ['Ds', 3], ['Fs', 6], ['A', 9]]) {
  sources.push({ midi: 12 * (o + 1) + semitone, file: `${key}${o}.mp3` });
}
const decoded = new Map();
for (const s of sources) {
  const path = new URL(s.file, dir);
  let bytes;
  try { bytes = await fs.readFile(path); } catch {
    const response = await fetch(`https://tonejs.github.io/audio/salamander/${s.file}`);
    if (!response.ok) throw new Error(`${s.file}: ${response.status}`);
    bytes = Buffer.from(await response.arrayBuffer()); await fs.writeFile(path, bytes);
  }
  const audio = await decode(bytes);
  const mono = new Float32Array(audio.channelData[0].length);
  for (const channel of audio.channelData) for (let i = 0; i < mono.length; i++) mono[i] += channel[i] / audio.channelData.length;
  let start = 0;
  while (start < mono.length && Math.abs(mono[start]) < 0.002) start++;
  decoded.set(s.midi, { mono, rate: audio.sampleRate, start });
}
function render(midi, seconds = 0.5) {
  const source = sources.reduce((a, b) => Math.abs(a.midi - midi) <= Math.abs(b.midi - midi) ? a : b);
  const { mono, rate, start } = decoded.get(source.midi);
  const ratio = rate / SR * 2 ** ((midi - source.midi) / 12);
  return Float32Array.from({ length: Math.round(seconds * SR) }, (_, i) => {
    const p = start + i * ratio, k = Math.floor(p), frac = p - k;
    return (mono[k] || 0) * (1 - frac) + (mono[k + 1] || 0) * frac;
  });
}
const clips = Array.from({ length: 61 }, (_, i) => render(i + 36));
const templates = clips.map((clip) => {
  const result = new Float32Array(N / 2);
  for (const at of [0.10, 0.16, 0.22]) {
    const frame = spectrum(clip.subarray(Math.round(at * SR), Math.round(at * SR) + N));
    for (let k = 0; k < result.length; k++) result[k] += frame[k] / 3;
  }
  return result;
});
const weights = Float32Array.from({ length: N / 2 }, (_, k) => 1 / Math.sqrt(0.02 + templates.reduce((s, t) => s + t[k], 0) / templates.length));
const dictionary = templates.map(t => {
  const v = t.map((x, k) => x * weights[k]);
  const norm = Math.hypot(...v);
  return v.map(x => x / norm);
});
function detect(frame) {
  const y = spectrum(frame).map((x, k) => x * weights[k]);
  const residual = new Float32Array(y), gains = new Float32Array(61);
  for (let pass = 0; pass < 18; pass++) for (let m = 0; m < 61; m++) {
    const d = dictionary[m];
    let dot = 0;
    for (let k = 1; k < y.length; k++) dot += d[k] * residual[k];
    const next = Math.max(0, gains[m] + dot), delta = next - gains[m];
    gains[m] = next;
    for (let k = 1; k < y.length; k++) residual[k] -= delta * d[k];
  }
  const max = Math.max(...gains);
  return Array.from(gains, (x, i) => x > max * 0.22 && x > 0.5 ? i + 36 : null).filter(x => x !== null);
}
const cases = [];
for (let m = 36; m <= 96; m++) cases.push([m]);
cases.push([60, 64, 67], [48, 60], [48, 52, 55], [60, 67], [72, 76, 79], [53, 57, 60], [43, 55, 59, 62]);
const failures = [], timings = [];
let correct = 0, oldFalse = 0, templateFalse = 0;
for (const notes of cases) {
  // Earlier attack segment is excluded from the template construction.
  const frame = new Float32Array(N);
  for (const m of notes) for (let i = 0; i < N; i++) frame[i] += clips[m - 36][i + Math.round(0.025 * SR)] / notes.length;
  const start = performance.now();
  const got = detect(frame); timings.push(performance.now() - start);
  if (JSON.stringify(got) === JSON.stringify(notes)) correct++;
  else failures.push({ notes, got });
  if (notes.length === 1) {
    const a = analyze(clips[notes[0] - 36].subarray(Math.round(0.025 * SR), Math.round(0.025 * SR) + 4096), SR);
    for (let expected = 36; expected <= 96; expected++) if (expected !== notes[0]) {
      if (decide(a, new Set([expected])).hits.length) oldFalse++;
      if (got.includes(expected)) templateFalse++;
    }
  }
}
timings.sort((a,b) => a-b);
const report = { sampleSource: 'Salamander Grand Piano', caveat: 'Same instrument, disjoint time windows; not independent microphone recordings.', sampleRate: SR, windowMs: N / SR * 1000, cases: cases.length, exact: correct, wrongExpectedAccepted: { current: oldFalse, template: templateFalse }, inferenceMs: { median: timings[Math.floor(timings.length / 2)], p95: timings[Math.floor(timings.length * .95)] }, failures };
console.log(JSON.stringify(report, null, 2));
await fs.writeFile(new URL('report.json', dir), JSON.stringify(report, null, 2));
const model = { sampleRate: SR, size: N, weights: Array.from(weights), dictionary: dictionary.map(d => Array.from(d)) };
await fs.writeFile(new URL('piano-templates.json', dir), JSON.stringify(model));
const streamCases = [
  { name: 'repeated', notes: [[60, .25], [60, .55], [60, .85], [60, 1.15]] },
  { name: 'melody', notes: [[60, .25], [62, .5], [64, .75], [65, 1], [67, 1.25]] },
  { name: 'chord', notes: [[60, .25], [64, .25], [67, .25]] },
];
for (let m = 36; m <= 96; m++) streamCases.push({ name: `single-${m}`, notes: [[m, .25]] });
const streamFailures = [];
let streamPass = 0;
for (const test of streamCases) {
  const buf = new Float32Array(SR * 2), events = [];
  for (const [m, at] of test.notes) {
    const clip = clips[m - 36];
    for (let i = 0; i < clip.length && i + Math.round(at * SR) < buf.length; i++) buf[i + Math.round(at * SR)] += clip[i] * Math.exp(-i / SR * 4);
  }
  const detector = createTemplateDetector(model, (notes, time) => events.push({ notes, time: +time.toFixed(3) }));
  detector.push(buf);
  const got = events.flatMap(e => e.notes).sort((a,b) => a-b);
  const want = test.notes.map(n => n[0]).sort((a,b) => a-b);
  if (JSON.stringify(got) === JSON.stringify(want)) streamPass++;
  else streamFailures.push({ name: test.name, expected: test.notes, events });
}
console.log(JSON.stringify({ streamPass, total: streamCases.length, streamFailures }, null, 2));
await fs.writeFile(new URL('stream-report.json', dir), JSON.stringify({ streamPass, total: streamCases.length, streamFailures }, null, 2));
