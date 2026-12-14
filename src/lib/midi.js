// Web MIDI 입력 (디지털 피아노 USB/블루투스 연결)

/**
 * @param {{ onNoteOn:(n:number,v:number)=>void, onNoteOff:(n:number)=>void, onDevices:(names:string[])=>void }} h
 * @returns {Promise<() => void>} 연결 해제 함수
 */
export async function connectMidi(h) {
  if (!navigator.requestMIDIAccess) {
    throw new Error('이 브라우저는 Web MIDI를 지원하지 않아요. Chrome이나 Edge를 사용하세요.');
  }
  const access = await navigator.requestMIDIAccess();

  const onMessage = (e) => {
    const [status, note, vel] = e.data;
    const cmd = status & 0xf0;
    if (cmd === 0x90 && vel > 0) h.onNoteOn(note, vel / 127);
    else if (cmd === 0x80 || (cmd === 0x90 && vel === 0)) h.onNoteOff(note);
  };

  const bind = () => {
    const names = [];
    access.inputs.forEach((input) => {
      input.onmidimessage = onMessage;
      names.push(input.name);
    });
    h.onDevices(names);
  };

  bind();
  access.onstatechange = bind;

  return () => {
    access.onstatechange = null;
    access.inputs.forEach((input) => { input.onmidimessage = null; });
  };
}
