// Capture only: expensive recognition stays in a dedicated Worker.
class PianoCapture extends AudioWorkletProcessor {
  constructor() { super(); this.buffer = new Float32Array(512); this.used = 0; }
  process(inputs) {
    const channels = inputs[0];
    if (!channels?.length) return true;
    for (let i = 0; i < channels[0].length; i++) {
      let sample = 0;
      for (const channel of channels) sample += channel[i] / channels.length;
      this.buffer[this.used++] = sample;
      if (this.used === 512) {
        this.port.postMessage({ audio: this.buffer.buffer, audioTimeMs: (currentFrame + i + 1) / sampleRate * 1000 }, [this.buffer.buffer]);
        this.buffer = new Float32Array(512); this.used = 0;
      }
    }
    return true;
  }
}
registerProcessor('piano-capture', PianoCapture);
