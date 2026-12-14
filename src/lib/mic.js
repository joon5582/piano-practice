// 마이크 입력: 피아노 소리를 듣고 친 음을 알아냄 (MIDI가 없는 어쿠스틱·디지털 피아노용)
import { createDetector, decide } from './pitch.js';

/**
 * @param {{
 *   onNoteOn:(n:number,v:number)=>void, onNoteOff:(n:number)=>void,
 *   getExpected:()=>Set<number>,   // 지금 칠 음 (배우기 모드가 아니면 빈 집합)
 *   getAppNotes:()=>Set<number>,   // 앱이 지금 내는 소리 (무시할 음)
 * }} h
 * @returns {Promise<() => void>} 끄기 함수
 */
export async function connectMic(h) {
  if (!navigator.mediaDevices?.getUserMedia) {
    throw new Error('이 주소에서는 마이크를 쓸 수 없어요. https 주소(또는 이 컴퓨터의 localhost)로 열어 주세요.');
  }
  let stream;
  try {
    // 음색을 바꾸는 처리(에코·소음 제거, 자동 음량)는 끄고 원음 그대로 받음
    stream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
  } catch (e) {
    if (e.name === 'NotAllowedError') throw new Error('마이크 사용이 막혀 있어요. 주소창 왼쪽 아이콘에서 마이크를 허용해 주세요.');
    if (e.name === 'NotFoundError') throw new Error('마이크를 찾지 못했어요.');
    throw e;
  }

  let ctx, src, proc, mute;
  const timers = new Map();
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (proc) proc.onaudioprocess = null;
    src?.disconnect();
    proc?.disconnect();
    mute?.disconnect();
    stream.getTracks().forEach((t) => t.stop());
    for (const [m, timer] of timers) { clearTimeout(timer); h.onNoteOff(m); }
    timers.clear();
    if (ctx && ctx.state !== 'closed') void ctx.close().catch(() => {});
  };
  try {
  ctx = new AudioContext();
  await ctx.resume();
  src = ctx.createMediaStreamSource(stream);
  proc = ctx.createScriptProcessor(1024, 1, 1);
  mute = ctx.createGain();
  mute.gain.value = 0;

  const emit = (m) => {
    if (stopped) return;
    clearTimeout(timers.get(m));
    h.onNoteOn(m, 0.7);
    timers.set(m, setTimeout(() => { timers.delete(m); h.onNoteOff(m); }, 200));
  };

  // 타건마다 두 번 확인: 칠 음이 들리면 바로 인정, 다른 음은 두 번 다 같을 때만 (오인식 줄이기)
  let done = false;
  let first = null;
  const det = createDetector({
    sampleRate: ctx.sampleRate,
    onCheck(a, stage) {
      if (stage === 1) { done = false; first = null; }
      if (done) return;
      const r = decide(a, h.getExpected(), h.getAppNotes());
      if (r.hits.length) { done = true; r.hits.forEach(emit); return; }
      if (stage === 1) first = r.other;
      else if (r.other != null && r.other === first) { done = true; emit(r.other); }
    },
  });
  proc.onaudioprocess = (e) => det.push(e.inputBuffer.getChannelData(0));
  src.connect(proc);
  proc.connect(mute);
  mute.connect(ctx.destination); // 연결해 둬야 처리가 돌아감 (소리는 0)

  return stop;
  } catch (e) { stop(); throw e; }
}
