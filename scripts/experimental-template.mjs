import { spectrum } from '../src/lib/pitch.js';

export function createTemplateDetector(model, onNotes) {
  const { sampleRate: rate, size, weights, dictionary } = model;
  const ring = new Float32Array(size);
  const gains = new Float32Array(dictionary.length);
  const previous = new Float32Array(gains.length);
  const active = new Uint8Array(gains.length);
  const stable = new Uint8Array(gains.length);
  const quiet = new Uint8Array(gains.length);
  const last = new Float64Array(gains.length).fill(-Infinity);
  let position = 0, count = 0, hop = 0;
  const step = 256;
  function frame() {
    const window = Float32Array.from({ length: size }, (_, i) => ring[(position + i) % size]);
    const y = spectrum(window).map((x, k) => x * weights[k]);
    const residual = new Float32Array(y);
    gains.fill(0);
    for (let pass = 0; pass < 18; pass++) for (let m = 0; m < gains.length; m++) {
      const d = dictionary[m];
      let dot = 0;
      for (let k = 1; k < y.length; k++) dot += d[k] * residual[k];
      const next = Math.max(0, gains[m] + dot), delta = next - gains[m];
      gains[m] = next;
      for (let k = 1; k < y.length; k++) residual[k] -= delta * d[k];
    }
    const max = Math.max(...gains), hits = [];
    for (let m = 0; m < gains.length; m++) {
      const present = gains[m] > Math.max(0.5, max * 0.28);
      stable[m] = present ? Math.min(255, stable[m] + 1) : 0;
      quiet[m] = present ? 0 : Math.min(255, quiet[m] + 1);
      if (quiet[m] >= 3) active[m] = 0;
      const attack = gains[m] > previous[m] * 1.7 && gains[m] - previous[m] > max * 0.2;
      if (stable[m] >= 5 && (!active[m] || attack) && count - last[m] > rate * 0.12) {
        hits.push(m + 36); active[m] = 1; last[m] = count;
      }
      previous[m] = gains[m];
    }
    if (hits.length) onNotes(hits, count / rate);
  }
  return { push(chunk) {
    for (const x of chunk) {
      ring[position] = x; position = (position + 1) % size; count++;
      if (++hop === step) { hop = 0; if (count >= size) frame(); }
    }
  } };
}
