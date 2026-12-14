// 마이크 음 인식: 순수 계산 (브라우저·테스트 공용, Web Audio 의존 없음)
//
// 흐름: 소리 조각을 push → 에너지가 갑자기 커지면 "타건" → 조금 뒤 소리를 분석
//   - YIN: 단음 음높이 (가장 또렷한 음 하나)
//   - 배음 합(salience): 악보상 칠 음들이 소리 안에 있는지 확인 (화음용)
// 판정(decide): 칠 음이 들렸으면 그 음들, 아니면 또렷한 단음 하나(틀린 음일 수 있음)

export const midiToFreq = (m) => 440 * 2 ** ((m - 69) / 12);
export const freqToMidi = (f) => 69 + 12 * Math.log2(f / 440);

export const LOW = 36;  // C2
export const HIGH = 96; // C7

// ---------- YIN 음높이 ----------
export function yin(buf, sampleRate, fmin = 60, fmax = 2200, threshold = 0.15) {
  const maxLag = Math.min(Math.floor(sampleRate / fmin), Math.floor(buf.length / 2) - 1);
  const minLag = Math.max(2, Math.floor(sampleRate / fmax));
  const W = buf.length - maxLag - 1;
  const d = new Float32Array(maxLag + 2);
  for (let tau = 1; tau <= maxLag + 1; tau++) {
    let s = 0;
    for (let i = 0; i < W; i++) { const x = buf[i] - buf[i + tau]; s += x * x; }
    d[tau] = s;
  }
  let run = 0;
  d[0] = 1;
  for (let tau = 1; tau < d.length; tau++) { run += d[tau]; d[tau] = run > 0 ? (d[tau] * tau) / run : 1; }
  let tau = -1;
  for (let t = minLag; t <= maxLag; t++) {
    if (d[t] < threshold) {
      while (t + 1 <= maxLag && d[t + 1] < d[t]) t++;
      tau = t;
      break;
    }
  }
  if (tau < 0) {
    tau = minLag;
    for (let t = minLag; t <= maxLag; t++) if (d[t] < d[tau]) tau = t;
  }
  // 포물선 보간으로 소수점 지연
  let better = tau;
  if (tau > 1 && tau < d.length - 1) {
    const a = d[tau - 1], b = d[tau], c = d[tau + 1];
    const den = a - 2 * b + c;
    if (den > 0) better = tau + (a - c) / (2 * den);
  }
  return { freq: sampleRate / better, clarity: 1 - d[tau] };
}

// ---------- 스펙트럼 ----------
function fft(re, im) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const a = i + k, b = a + len / 2;
        const tr = re[b] * cr - im[b] * ci;
        const ti = re[b] * ci + im[b] * cr;
        re[b] = re[a] - tr; im[b] = im[a] - ti;
        re[a] += tr; im[a] += ti;
        const nr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = nr;
      }
    }
  }
}

/** 버퍼(길이 2의 거듭제곱)에 Hann 창을 씌운 진폭 스펙트럼 */
export function spectrum(buf) {
  const n = buf.length;
  const re = new Float64Array(n), im = new Float64Array(n);
  for (let i = 0; i < n; i++) re[i] = buf[i] * (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (n - 1)));
  fft(re, im);
  const mags = new Float32Array(n / 2);
  for (let i = 0; i < n / 2; i++) mags[i] = Math.hypot(re[i], im[i]);
  return mags;
}

/** 스펙트럼 봉우리들: 정확한 주파수(로그 포물선 보간)와 크기 */
export function peaks(mags, sampleRate) {
  const n = mags.length * 2;
  let max = 0;
  for (let k = 1; k < mags.length; k++) if (mags[k] > max) max = mags[k];
  const out = [];
  for (let k = 2; k < mags.length - 1; k++) {
    const m = mags[k];
    if (m > max * 0.003 && m >= mags[k - 1] && m > mags[k + 1]) {
      const a = Math.log(mags[k - 1] + 1e-12), b = Math.log(m + 1e-12), c = Math.log(mags[k + 1] + 1e-12);
      const den = a - 2 * b + c;
      const off = den < 0 ? (0.5 * (a - c)) / den : 0;
      out.push({ f: ((k + off) * sampleRate) / n, mag: m });
    }
  }
  return { list: out, max };
}

const WEIGHTS = [1, 0.9, 0.8, 0.7, 0.6, 0.5];
const CENTS = 45; // 배음 위치 허용 오차

/** 한 음의 배음별 크기 (1~6배음 자리 ±45센트 안의 가장 큰 봉우리) */
export function harmonics(pk, midi) {
  const f0 = midiToFreq(midi);
  const out = [];
  for (let h = 1; h <= WEIGHTS.length; h++) {
    const f = f0 * h * Math.sqrt(1 + 0.0004 * h * h); // 피아노 현의 비조화성(배음이 살짝 높음)
    const lo = f * 2 ** (-CENTS / 1200), hi = f * 2 ** (CENTS / 1200);
    let m = 0;
    for (const p of pk.list) if (p.f >= lo && p.f <= hi && p.mag > m) m = p.mag;
    out.push(m);
  }
  return out;
}

const sumW = (hm) => hm.reduce((s, m, i) => s + m * WEIGHTS[i], 0);

/** 소리 조각 분석 결과: 단음 추정 + 음별 확인 함수 */
export function analyze(buf, sampleRate) {
  const yinLen = Math.min(2048, buf.length);
  const p = yin(buf.subarray(buf.length - yinLen), sampleRate);
  const pk = peaks(spectrum(buf), sampleRate);
  const cache = new Map();
  const hm = (m) => { if (!cache.has(m)) cache.set(m, harmonics(pk, m)); return cache.get(m); };
  const sal = (m) => sumW(hm(m));
  let maxSal = 0;
  for (let m = LOW; m <= HIGH; m++) maxSal = Math.max(maxSal, sal(m));
  const midi = freqToMidi(p.freq);
  const round = Math.round(midi);
  let pitch = p.clarity >= 0.85 && Math.abs(midi - round) < 0.4 && round >= LOW && round <= HIGH ? round : null;
  // 화음이면 YIN이 공통 저음(실제로 없는 음)을 고르기도 함 → 기본음 봉우리가 실제로 있어야 인정
  if (pitch != null && hm(pitch)[0] < 0.1 * pk.max) pitch = null;

  /** 이 음이 소리 안에 있나: 충분히 크고, 옆 반음보다 뚜렷하고, 홀수 배음이 있어야 함(한 옥타브 아래로 착각 방지) */
  const present = (m) => {
    const s = sal(m);
    if (s <= 0 || s < 0.2 * maxSal) return false;
    if (s < 1.3 * Math.max(sal(m - 1), sal(m + 1))) return false;
    const h = hm(m);
    return h[0] + h[2] + h[4] >= 0.1 * (h[1] + h[3]);
  };
  return { pitch, clarity: p.clarity, present, sal, maxSal };
}

/**
 * 분석 결과로 "친 음" 판정
 * @param {Set<number>} expected 지금 칠 음 (없으면 자유 연주)
 * @param {Set<number>} appNotes 앱이 지금 내는 소리(반주·메트로놈) — 무시
 * @returns {{ hits:number[], other:number|null }}
 *   hits: 들린 칠 음들 / other: 칠 음이 하나도 안 들렸을 때 또렷한 단음 (틀린 음 후보)
 */
// 한 음의 1~6배음이 몇 반음 위에 있는지
const HARM = [0, 12, 19, 24, 28, 31];

export function decide(a, expected, appNotes = new Set()) {
  // 앱 소리와 그 배음은 실제 연주와 확실히 구별할 수 없어 정답 후보에서 제외한다.
  const app = [...appNotes];
  const masked = (m) => app.some((x) => HARM.includes(m - x));
  const nearApp = (m) => app.some((x) => HARM.includes(m - x) || HARM.includes(x - m));
  const hits = [...expected].filter((m) => !masked(m) && a.present(m));
  if (a.pitch != null && expected.has(a.pitch) && !hits.includes(a.pitch) && !nearApp(a.pitch)) hits.push(a.pitch);
  if (hits.length) return { hits, other: null };
  if (a.pitch == null || nearApp(a.pitch)) return { hits, other: null };
  // 배음 에너지만으로 다른 옥타브를 정답 처리하지 않는다.
  return { hits, other: a.pitch };
}

// ---------- 타건 감지 ----------
/**
 * 소리를 조각조각 push하면 타건마다 분석 시점에 onCheck(analysis, stage)를 부름.
 * stage 1: 타건 후 약 60ms, stage 2: 약 120ms (틀린 음은 두 번 다 같을 때만 인정하려고)
 */
export function createDetector({ sampleRate, onCheck, size = 4096 }) {
  const HOP = 256;
  const ring = new Float32Array(size);
  let pos = 0;      // ring 쓰기 위치
  let filled = 0;
  let hopAcc = 0, hopN = 0;
  const env = [];   // 최근 hop별 RMS
  let noise = 0.002;
  let lastOnset = -Infinity;
  let peak = 0, peakAt = 0;
  let sample = 0;   // 지금까지 받은 샘플 수
  const pending = []; // [{ at, stage }]
  const ms = (x) => Math.round((x * sampleRate) / 1000);

  const snapshot = () => {
    const out = new Float32Array(size);
    for (let i = 0; i < size; i++) out[i] = ring[(pos + i) % size];
    return out;
  };

  const hops = []; // hop별 제곱합 (최근 4개 = 약 21ms로 음량 계산: 저음 파형 주기보다 길어야 흔들리지 않음)
  const onHop = () => {
    hops.push(hopAcc);
    if (hops.length > 4) hops.shift();
    hopAcc = 0; hopN = 0;
    const rms = Math.sqrt(hops.reduce((s, x) => s + x, 0) / (hops.length * HOP));
    env.push(rms);
    if (env.length > 14) env.shift();
    // 조용할 때 소음 수준을 천천히 따라감
    noise = rms < noise ? noise * 0.9 + rms * 0.1 : noise * 0.999 + rms * 0.001;
    // 최근 최고 음량 (1초마다 절반으로 줄어드는 기준)
    const now = env[env.length - 1];
    const peakRef = peak * 0.5 ** ((sample - peakAt) / sampleRate);
    if (now > peakRef) { peak = now; peakAt = sample; }
    if (env.length < 14) return;
    // 지금 음량 vs 25~70ms 전 최저 음량 (긴 창이라 상승이 몇 hop에 걸쳐 나타남).
    // 울리던 음의 맥놀이로 음량이 조금 다시 오르는 건 무시: 최근 최고 음량의 20% 이상 올라야 새 타건
    const before = Math.min(...env.slice(0, env.length - 5));
    if (now > Math.max(0.003, noise * 4) && now > before * 1.8 && now - before >= 0.2 * peakRef && sample - lastOnset > ms(100)) {
      lastOnset = sample;
      pending.length = 0; // 새 타건이 오면 이전 타건 분석은 취소
      pending.push({ at: sample + ms(60), stage: 1 }, { at: sample + ms(120), stage: 2 });
    }
  };

  return {
    push(chunk) {
      for (let i = 0; i < chunk.length; i++) {
        const x = chunk[i];
        ring[pos] = x;
        pos = (pos + 1) % size;
        if (filled < size) filled++;
        hopAcc += x * x; hopN++;
        sample++;
        if (hopN === HOP) onHop();
        if (pending.length && sample >= pending[0].at && filled === size) {
          const { stage } = pending.shift();
          onCheck(analyze(snapshot(), sampleRate), stage);
        }
      }
    },
  };
}
