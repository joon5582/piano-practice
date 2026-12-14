import { spectrum } from './pitch.js';
// Fit all proposed pitches together; the score never participates in recognition.
export function confirmPitches(audio, candidates, model) {
  if (!candidates.length) return [];
  const y = spectrum(audio).map((v,k) => v * model.weights[k]);
  const columns = candidates.flatMap(m => (model.templates[m - 36] || []).map(d => ({ m, d })));
  const residual = new Float32Array(y), gains = new Float32Array(columns.length);
  for (let pass = 0; pass < 24; pass++) for (let j = 0; j < columns.length; j++) {
    const d = columns[j].d;
    let dot = 0;
    for (let k = 1; k < y.length; k++) dot += d[k] * residual[k];
    const next = Math.max(0, gains[j] + dot), delta = next - gains[j]; gains[j] = next;
    for (let k = 1; k < y.length; k++) residual[k] -= delta * d[k];
  }
  const energy = new Map();
  for (let j = 0; j < columns.length; j++) energy.set(columns[j].m, (energy.get(columns[j].m) || 0) + gains[j]);
  const maximum = Math.max(...energy.values());
  return candidates.filter(m => energy.get(m) > Math.max(.5, maximum * .18));
}
