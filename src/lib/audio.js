// 피아노 소리: Tone.js Sampler + Salamander Grand Piano 샘플
import * as Tone from 'tone';

let sampler = null;
let loading = null;

function salamanderUrls() {
  const urls = { A0: 'A0.mp3', C8: 'C8.mp3' };
  for (let o = 1; o <= 7; o++) {
    urls[`C${o}`] = `C${o}.mp3`;
    urls[`D#${o}`] = `Ds${o}.mp3`;
    urls[`F#${o}`] = `Fs${o}.mp3`;
    urls[`A${o}`] = `A${o}.mp3`;
  }
  return urls;
}

/** 브라우저 정책상 첫 클릭/키 입력 후에 호출해야 소리가 납니다. */
export async function initAudio() {
  await Tone.start();
  if (!loading) {
    sampler = new Tone.Sampler({
      urls: salamanderUrls(),
      release: 1,
      baseUrl: 'https://tonejs.github.io/audio/salamander/',
    }).toDestination();
    loading = Tone.loaded();
  }
  await loading;
}

export const isAudioReady = () => !!(sampler && sampler.loaded);

const name = (midi) => Tone.Frequency(midi, 'midi').toNote();

export function noteOn(midi, velocity = 0.8) {
  if (isAudioReady()) sampler.triggerAttack(name(midi), Tone.immediate(), velocity);
}

export function noteOff(midi) {
  if (isAudioReady()) sampler.triggerRelease(name(midi), Tone.immediate());
}

/** 오디오 시계 기준 현재 시각(초) */
export const audioNow = () => Tone.immediate();

/** time을 주면 그 오디오 시각에 정확히 재생 (듣기 모드처럼 미리 예약할 때) */
export function playNotes(midis, durationSec, velocity = 0.7, time = Tone.immediate()) {
  if (!isAudioReady() || !midis.length) return;
  sampler.triggerAttackRelease(midis.map(name), Math.max(0.05, durationSec), time, velocity);
}

// ---------- 메트로놈 ----------
let click = null;
let loop = null;
let beat = 0;

/**
 * @param {number} bpm 4분음표 기준 템포  @param {number} beatsPerBar 첫 박 강세용
 * @param {number} [at] 시작할 오디오 시각 (듣기 모드 첫 음과 맞출 때)
 */
export async function startMetronome(bpm, beatsPerBar = 4, at) {
  await Tone.start();
  if (!click) {
    click = new Tone.Synth({
      oscillator: { type: 'square' },
      envelope: { attack: 0.001, decay: 0.04, sustain: 0, release: 0.01 },
      volume: -12,
    }).toDestination();
  }
  stopMetronome();
  const transport = Tone.getTransport();
  transport.bpm.value = bpm;
  beat = 0;
  loop = new Tone.Loop((time) => {
    const accent = beat % beatsPerBar === 0;
    click.triggerAttackRelease(accent ? 'A5' : 'E5', '32n', time, accent ? 1 : 0.55);
    beat++;
  }, '4n').start(0);
  transport.start(at ?? '+0.05');
}

export function setMetronomeTempo(bpm) {
  Tone.getTransport().bpm.value = bpm;
}

export function stopMetronome() {
  if (loop) { loop.stop(); loop.dispose(); loop = null; }
  const transport = Tone.getTransport();
  transport.stop();
  transport.position = 0;
}

export function stopAll() {
  if (sampler) sampler.releaseAll();
}
