import assert from 'node:assert/strict';
import { analyze, decide, createDetector, midiToFreq } from '../src/lib/pitch.js';

// Deterministic fixtures: no network, microphone, or browser globals required.
function render(notes, rate, seconds = 1.5) {
  const out = new Float32Array(Math.round(seconds * rate));
  for (const [midi, at = 0.25] of notes) {
    for (let i = Math.round(at * rate); i < out.length; i++) {
      const t = i / rate - at;
      for (let h = 1; h <= 6; h++) {
        const f = midiToFreq(midi) * h * Math.sqrt(1 + 0.0004 * h * h);
        if (f >= rate / 2) break;
        out[i] += 0.15 / h ** 1.5 * Math.min(1, t / 0.004) * Math.exp(-8 * t) * Math.sin(2 * Math.PI * f * t);
      }
    }
  }
  return out;
}
let checks = 0;
function check(actual, expected, label) {
  assert.deepEqual(actual, expected, label); checks++;
}
for (const rate of [44100, 48000]) {
  for (let m = 36; m <= 96; m++) {
    const buf = render([[m]], rate);
    const a = analyze(buf.subarray(Math.round(rate * 0.28), Math.round(rate * 0.28) + 4096), rate);
    check(decide(a, new Set([m])).hits, [m], `single ${m} @ ${rate}`);
    check(decide(a, new Set([m + 1])).hits, [], `semitone ${m} @ ${rate}`);
    check(decide(a, new Set([m]), new Set([m])).hits, [], `app ${m}`);
  }
  const events = [];
  let done = false;
  const detector = createDetector({ sampleRate: rate, onCheck(a, stage) {
    if (stage === 1) done = false;
    if (done) return;
    const result = decide(a, new Set([67]));
    if (result.hits.length) { events.push(...result.hits); done = true; }
  } });
  const buf = render([[67, 0.25], [67, 0.55], [67, 0.85], [67, 1.15]], rate, 1.6);
  for (let i = 0; i < buf.length; i += 1024) detector.push(buf.subarray(i, i + 1024));
  check(events, [67, 67, 67, 67], `repeated strikes @ ${rate}`);
  check(decide(analyze(new Float32Array(4096), rate), new Set([60])).hits, [], 'silence');
}
const harmonic = { pitch: 72, present: () => true, sal: () => 1, maxSal: 1 };
check(decide(harmonic, new Set([72]), new Set([60])), { hits: [], other: null }, 'app harmonic must not advance score');
console.log(`${checks} pitch checks passed`);
