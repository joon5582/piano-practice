// Web MIDI 입력 (디지털 피아노 USB/블루투스 연결)

// MIDIAccess는 한 번만 받아서 계속 씀. 🎹를 누를 때마다 새로 받으면 이전 것도 살아 있어서
// 건반 한 번에 같은 음이 연결한 횟수만큼 중복으로 들어옴 (배우기 모드에서 다음 음을 틀린 것으로 처리).
let accessPromise = null;
let handlers = null;

const onMessage = (e) => {
  if (!handlers) return;
  const [status, note, vel] = e.data;
  const cmd = status & 0xf0;
  if (cmd === 0x90 && vel > 0) handlers.onNoteOn(note, vel / 127);
  else if (cmd === 0x80 || (cmd === 0x90 && vel === 0)) handlers.onNoteOff(note);
};

function bind(access) {
  const names = [];
  access.inputs.forEach((input) => {
    input.onmidimessage = onMessage;
    names.push(input.name);
  });
  handlers?.onDevices(names);
}

/**
 * 여러 번 불러도 연결은 하나만 유지하고, 건반 목록만 다시 읽음.
 * @param {{ onNoteOn:(n:number,v:number)=>void, onNoteOff:(n:number)=>void, onDevices:(names:string[])=>void }} h
 * @returns {Promise<() => void>} 연결 해제 함수
 */
export async function connectMidi(h) {
  if (!navigator.requestMIDIAccess) {
    throw new Error('이 브라우저는 Web MIDI를 지원하지 않아요. Chrome이나 Edge를 사용하세요.');
  }
  if (!accessPromise) {
    accessPromise = navigator.requestMIDIAccess().then((access) => {
      access.onstatechange = () => bind(access); // 건반을 나중에 꽂거나 뺄 때
      return access;
    });
    accessPromise.catch(() => { accessPromise = null; }); // 거부·실패하면 다음에 다시 시도
  }
  const access = await accessPromise;
  handlers = h;
  bind(access);

  return () => {
    handlers = null;
    access.inputs.forEach((input) => { input.onmidimessage = null; });
  };
}
