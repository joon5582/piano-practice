// Local-only neural recognition: AudioWorklet capture -> dedicated Worker.
export async function connectMic(h) {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('마이크를 쓰려면 HTTPS 또는 localhost에서 열어 주세요.');
  let stream, ctx, source, capture, mute, worker, stopped = false;
  const timers = new Map();
  const stop = () => {
    if (stopped) return;
    stopped = true;
    if (capture) { capture.port.onmessage = null; capture.port.close(); }
    source?.disconnect(); capture?.disconnect(); mute?.disconnect(); worker?.terminate();
    stream?.getTracks().forEach(t => t.stop());
    if (ctx && ctx.state !== 'closed') void ctx.close().catch(() => {});
    for (const [m, timer] of timers) { clearTimeout(timer); h.onNoteOff(m); }
    timers.clear();
  };
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    ctx = new AudioContext({ sampleRate: 16000, latencyHint: 'interactive' });
    if (ctx.sampleRate !== 16000) throw new Error('이 브라우저가 피아노 인식용 오디오 형식을 지원하지 않아요. Chrome 또는 Edge에서 열어 주세요.');
    await ctx.resume();
    worker = new Worker(new URL('./amt-worker.js', import.meta.url), { type: 'module' });
    const base = new URL(import.meta.env.BASE_URL, document.baseURI);
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('음 인식 모델을 불러오지 못했어요. 네트워크를 확인해 주세요.')), 120000);
      worker.onerror = e => { clearTimeout(timeout); reject(new Error(e.message)); };
      worker.onmessage = ({ data }) => {
        if (data.type === 'ready') { clearTimeout(timeout); resolve(); }
        if (data.type === 'error') { clearTimeout(timeout); reject(new Error(data.message)); }
      };
      worker.postMessage({ type: 'initialize', modelUrl: new URL('amt/piano.onnx', base).href, wasmUrl: new URL('amt/runtime.wasm', base).href, acousticUrl: new URL('amt/acoustic.json', base).href });
    });
    const fail = message => { stop(); h.onError?.(message); };
    worker.onerror = e => fail(e.message || '음 인식이 중단됐어요. 다시 연결해 주세요.');
    worker.onmessage = ({ data }) => {
      if (stopped) return;
      if (data.type === 'error') { fail(data.message); return; }
      if (data.type !== 'result' || performance.now() - data.capturedAtMs > 500) return;
      const appNotes = h.getAppNotes(data.capturedAtMs);
      const notes = data.notes.filter(m => !appNotes.has(m));
      if (!notes.length) return;
      if (h.onNotes) h.onNotes(notes);
      else notes.forEach(m => h.onNoteOn(m, .7));
      for (const m of notes) {
        clearTimeout(timers.get(m));
        timers.set(m, setTimeout(() => { timers.delete(m); if (!stopped) h.onNoteOff(m); }, 180));
      }
    };
    await ctx.audioWorklet.addModule(new URL('amt-capture.js', base).href);
    source = ctx.createMediaStreamSource(stream);
    capture = new AudioWorkletNode(ctx, 'piano-capture', { channelCount: 1 });
    mute = ctx.createGain(); mute.gain.value = 0;
    const clockOffset = performance.now() - ctx.currentTime * 1000;
    capture.port.onmessage = ({ data }) => {
      if (!stopped) worker.postMessage({ type: 'audio', audio: data.audio, capturedAtMs: clockOffset + data.audioTimeMs }, [data.audio]);
    };
    source.connect(capture); capture.connect(mute); mute.connect(ctx.destination);
    stream.getTracks().forEach(track => track.addEventListener('ended', () => { if (!stopped) fail('마이크 연결이 끊겼어요. 다시 연결해 주세요.'); }, { once: true }));
    return stop;
  } catch (error) {
    stop();
    if (error.name === 'NotAllowedError') throw new Error('주소창 왼쪽 아이콘에서 마이크 사용을 허용해 주세요.');
    if (error.name === 'NotFoundError') throw new Error('연결된 마이크를 찾지 못했어요.');
    throw error;
  }
}
