import { OnlineAmtSession, OnlineAmtOutputDecoder } from '@fschuh/piano-transcription-engine';
import { confirmPitches } from './acoustic-check.js';
let session, decoder, acousticModel, running = false, failed = false;
const window = new Float32Array(2048);
const queue = [];
function fail(error) {
  failed = true; queue.length = 0;
  self.postMessage({ type: 'error', message: error.message || String(error) });
}
async function drain() {
  if (running || !session || failed) return;
  running = true;
  try {
    while (queue.length && !failed) {
      const { audio, capturedAtMs } = queue.shift();
      const chunk = new Float32Array(audio);
      window.copyWithin(0, 512); window.set(chunk, 1536);
      const result = await session.run(chunk);
      const decoded = decoder.decode(result.scores, result.states, result.signalActive, capturedAtMs);
      const attacks = decoded.noteEvents.filter(e => e.type !== 'offset' && e.confidence >= .5).map(e => e.midi);
      const candidates = [...new Set([...attacks, ...decoded.recognizedActivePitches.map(p => p.midi)])];
      const confirmed = attacks.length ? confirmPitches(window, candidates, acousticModel) : [];
      const notes = attacks.filter(m => confirmed.includes(m));
      self.postMessage({ type: 'result', notes, capturedAtMs, processingTimeMs: result.inferenceTimeMs });
    }
  } catch (error) { fail(error); }
  finally { running = false; }
}
self.onmessage = async ({ data }) => {
  try {
    if (data.type === 'initialize') {
      const response = await fetch(data.acousticUrl);
      if (!response.ok) throw new Error('피아노 음색 데이터를 불러오지 못했어요.');
      acousticModel = await response.json();
      session = await OnlineAmtSession.create({ modelUrl: data.modelUrl, wasmUrl: data.wasmUrl, numThreads: 1 });
      decoder = new OnlineAmtOutputDecoder();
      // Warm up before capture starts, so initialization is not part of the live queue.
      await session.run(new Float32Array(512)); session.reset();
      self.postMessage({ type: 'ready' });
    } else if (data.type === 'audio' && !failed) {
      if (queue.length >= 12) throw new Error('이 기기에서 음 인식이 실시간 속도를 따라가지 못해 중지했어요. 다른 앱을 닫고 다시 연결해 주세요.');
      queue.push(data); void drain();
    }
  } catch (error) { fail(error); }
};
