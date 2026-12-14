import React, { useCallback, useEffect, useRef, useState } from 'react';
import Keyboard from './components/Keyboard.jsx';
import { createOsmd, readScoreFile, notesAtCursor, cursorEnded, advanceCursor, colorNotes, clearNoteColors, wrongNotePosition, noteName } from './lib/score.js';
import { initAudio, isAudioReady, noteOn, noteOff, playNotes, audioNow, stopAll, startMetronome, stopMetronome, setMetronomeTempo, appNotesAt } from './lib/audio.js';
import { connectMidi } from './lib/midi.js';
import { connectMic } from './lib/mic.js';

// 컴퓨터 키보드로도 칠 수 있게 (MIDI 건반이 없을 때 테스트용): A=C4 ... ;=E5
const PC_KEYS = { a: 60, w: 61, s: 62, e: 63, d: 64, f: 65, t: 66, g: 67, y: 68, h: 69, u: 70, j: 71, k: 72, o: 73, l: 74, p: 75, ';': 76 };

const HANDS = [
  { id: 'both', label: '양손', short: '양손' },
  { id: 'right', label: '오른손', short: '오른손' },
  { id: 'left', label: '왼손', short: '왼손' },
];

const MODES = [
  { id: 'learn', label: '배우기', hint: '맞는 음을 칠 때까지 기다려요' },
  { id: 'listen', label: '듣기', hint: '곡을 자동으로 연주해요' },
  { id: 'free', label: '자유 연주', hint: '채점 없이 자유롭게 쳐요' },
];

const loadBest = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const saveBest = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* 무시 */ } };

export default function App() {
  const scoreEl = useRef(null);
  const osmdRef = useRef(null);
  const listenTimer = useRef(null);

  const [scores, setScores] = useState([]);
  const [scoreKey, setScoreKey] = useState('');
  const [scoreTitle, setScoreTitle] = useState('');
  const [sheetInfo, setSheetInfo] = useState({ title: '', composer: '' });
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [mode, setMode] = useState('learn');
  const [hands, setHands] = useState('both');
  const [tempo, setTempo] = useState(80);
  const [listening, setListening] = useState(false);

  const [audioReady, setAudioReady] = useState(false);
  const [midiDevices, setMidiDevices] = useState(null); // null = 연결 전
  const [midiError, setMidiError] = useState('');
  const [micOn, setMicOn] = useState(false);
  const [micError, setMicError] = useState('');
  const micStop = useRef(null);
  const micPending = useRef(false);
  const micGeneration = useRef(0);
  const [micConnecting, setMicConnecting] = useState(false);

  const [pressed, setPressed] = useState(() => new Set());
  const [expected, setExpected] = useState(() => new Set());
  const [wrong, setWrong] = useState(() => new Set());
  const [stats, setStats] = useState({ steps: 0, misses: 0, start: 0, done: false, total: 0 });
  const [best, setBest] = useState(null);

  // 이벤트 핸들러에서 최신 값을 쓰기 위한 ref
  const live = useRef({});
  // MIDI 건반으로 칠 때 컴퓨터에서도 소리를 낼지 (건반 자체 소리가 있으면 끔)
  const [echoMidi, setEchoMidi] = useState(() => { try { return localStorage.getItem('echoMidi') === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem('echoMidi', echoMidi ? '1' : '0'); } catch { /* 무시 */ } }, [echoMidi]);
  live.current = { mode, hands, tempo, stats, echoMidi, metronome: false };
  const hitRef = useRef(new Set());
  const stepMissRef = useRef(false);
  const firstRef = useRef(new Set()); // 곡 첫 자리에서 칠 음들
  const accompTimers = useRef([]);
  const clearAccomp = () => { accompTimers.current.forEach(clearTimeout); accompTimers.current = []; };
  const expectedRef = useRef(new Set());
  const otherRef = useRef({ notes: [], durations: new Map(), expectedObjs: [], refByStaff: new Map() });

  // 화면 설정 (저장됨)
  const [showKeyboard, setShowKeyboard] = useState(() => { try { return localStorage.getItem('showKeyboard') === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem('showKeyboard', showKeyboard ? '1' : '0'); } catch { /* 무시 */ } }, [showKeyboard]);
  const [zoom, setZoom] = useState(() => { try { return +localStorage.getItem('zoom') || 1; } catch { return 1; } });
  useEffect(() => { try { localStorage.setItem('zoom', String(zoom)); } catch { /* 무시 */ } }, [zoom]);
  const [hideFingering, setHideFingering] = useState(() => { try { return localStorage.getItem('hideFingering') === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem('hideFingering', hideFingering ? '1' : '0'); } catch { /* 무시 */ } }, [hideFingering]);
  live.current.hideFingering = hideFingering;

  // ---------- 메트로놈 ----------
  const [metronome, setMetronome] = useState(false);
  live.current.metronome = metronome;

  // 한 손 연습 때 다른 손 자동 반주 (저장됨)
  const [accomp, setAccomp] = useState(() => { try { return localStorage.getItem('accomp') !== '0'; } catch { return true; } });
  useEffect(() => { try { localStorage.setItem('accomp', accomp ? '1' : '0'); } catch { /* 무시 */ } }, [accomp]);
  live.current.accomp = accomp;
  const beatsPerBar = () => osmdRef.current?.Sheet?.SourceMeasures?.[0]?.ActiveTimeSignature?.Numerator || 4;
  useEffect(() => {
    if (metronome) startMetronome(live.current.tempo, beatsPerBar());
    else stopMetronome();
  }, [metronome, scoreKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (metronome) setMetronomeTempo(tempo); }, [tempo, metronome]);
  useEffect(() => () => stopMetronome(), []);

  // 악보 위에 잠깐 보이는 틀린 음표
  const [ghosts, setGhosts] = useState([]);
  const ghostId = useRef(0);
  const showGhost = (midi, kind = 'wrong') => {
    const osmd = osmdRef.current;
    if (!osmd || !scoreEl.current) return;
    const pos = wrongNotePosition(osmd, scoreEl.current, midi, otherRef.current.refByStaff);
    if (!pos) return;
    const id = ++ghostId.current;
    setGhosts((g) => [...g, { id, midi, kind, ...pos }]);
    setTimeout(() => setGhosts((g) => g.filter((x) => x.id !== id)), 900);
  };

  const bestKey = `best:${scoreKey}:${hands}`;

  // ---------- 오디오: 첫 클릭/키 입력 때 켜기 ----------
  const ensureAudio = useCallback(async () => {
    if (isAudioReady()) return;
    try { await initAudio(); setAudioReady(true); } catch (e) { console.error(e); }
  }, []);
  useEffect(() => {
    const once = () => ensureAudio();
    window.addEventListener('pointerdown', once, { once: true });
    window.addEventListener('keydown', once, { once: true });
    return () => { window.removeEventListener('pointerdown', once); window.removeEventListener('keydown', once); };
  }, [ensureAudio]);

  // ---------- 악보 목록 ----------
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}scores/index.json`).then((r) => r.json()).then((list) => {
      setScores(list);
      if (list[0]) openSample(list[0]);
    }).catch(() => setLoadError('샘플 악보 목록을 불러오지 못했어요.'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---------- 배우기 모드: 커서 이동 ----------
  /**
   * 다음에 칠 음이 있는 자리까지 커서 이동.
   * elapsed(방금 친 자리부터 지금 커서까지 걸린 시간, 온음표 단위)가 있으면
   * 건너뛰는 자리의 반주 음(다른 손만 있는 자리)을 박자에 맞춰 예약 재생.
   */
  const setExpectedFromCursor = useCallback((elapsed = null) => {
    const osmd = osmdRef.current;
    while (!cursorEnded(osmd)) {
      const { expected: exp, other, durations, expectedObjs, refByStaff } = notesAtCursor(osmd, live.current.hands);
      if (exp.length) {
        expectedRef.current = new Set(exp);
        otherRef.current = { notes: other, durations, expectedObjs, refByStaff };
        hitRef.current = new Set();
        setExpected(new Set(exp));
        return true;
      }
      if (elapsed != null && other.length && live.current.accomp) {
        const spw = (4 * 60) / live.current.tempo;
        const delayMs = elapsed * spw * 1000;
        const id = setTimeout(() => {
          other.forEach((n) => playNotes([n], (durations.get(n) || 0.25) * spw, 0.5));
        }, delayMs);
        accompTimers.current.push(id);
      }
      const d = advanceCursor(osmd); // 쉼표나 다른 손만 있는 자리는 건너뜀
      if (elapsed != null) elapsed += d;
    }
    expectedRef.current = new Set();
    setExpected(new Set());
    return false;
  }, []);

  const countSteps = useCallback(() => {
    const osmd = osmdRef.current;
    // 커서가 보이면 한 칸마다 화면 갱신·스크롤이 일어나 매우 느려짐 → 숨긴 채로 셈
    osmd.cursor.hide();
    osmd.cursor.reset();
    let n = 0;
    while (!cursorEnded(osmd)) {
      if (notesAtCursor(osmd, live.current.hands).expected.length) n++;
      osmd.cursor.next();
    }
    osmd.cursor.reset();
    return n;
  }, []);

  const finish = useCallback(() => {
    setStats((s) => {
      const done = { ...s, done: true, end: Date.now() };
      const acc = done.steps / Math.max(1, done.steps + done.misses);
      const prev = loadBest(bestKey);
      if (!prev || acc > prev.acc) {
        const rec = { acc, misses: done.misses, sec: Math.round((done.end - done.start) / 1000), at: new Date().toISOString() };
        saveBest(bestKey, rec);
        setBest(rec);
      }
      return done;
    });
  }, [bestKey]);

  // soft = true: 악보를 다시 그리지 않고 색만 지움 (곡 끝난 뒤 첫 음으로 바로 다시 시작할 때)
  const restart = useCallback((soft = false) => {
    const osmd = osmdRef.current;
    if (!osmd || !osmd.Sheet) return;
    if (soft) {
      clearNoteColors(scoreEl.current);
    } else {
      stopListening();
      // 다시 그려서 색칠한 음표 지우기 (줌도 여기서 적용)
      osmd.zoom = zoom;
      osmd.render();
    }
    setGhosts([]);
    clearAccomp();
    stepMissRef.current = false;
    const total = countSteps();
    osmd.cursor.reset();
    osmd.cursor.show();
    setStats({ steps: 0, misses: 0, start: 0, done: false, total });
    setWrong(new Set());
    setBest(loadBest(`best:${scoreKey}:${live.current.hands}`));
    if (live.current.mode === 'learn') setExpectedFromCursor();
    else { expectedRef.current = new Set(); setExpected(new Set()); }
    firstRef.current = new Set(expectedRef.current); // 곡 끝난 뒤 첫 음 치면 다시 시작용
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countSteps, setExpectedFromCursor, scoreKey, zoom]);

  // 모드/손/줌 바꾸면 처음부터
  useEffect(() => { if (loaded) restart(); }, [mode, hands, loaded, zoom]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---------- 악보 불러오기 ----------
  const lastLoad = useRef(null); // 운지 표시를 바꿀 때 같은 악보를 다시 불러오려고
  const loadContent = useCallback(async (content, key, title) => {
    lastLoad.current = [content, key, title];
    setLoadError('');
    setLoaded(false);
    stopListening();
    try {
      if (!osmdRef.current) osmdRef.current = createOsmd(scoreEl.current);
      const osmd = osmdRef.current;
      await osmd.load(content);
      osmd.zoom = zoom;
      // OSMD는 불러온 직후 첫 render에서만 이 설정을 반영함 (다시 render해도 운지가 그대로 남음)
      osmd.EngravingRules.RenderFingerings = !live.current.hideFingering;
      osmd.render();
      setScoreKey(key);
      setScoreTitle(title || osmd.Sheet?.TitleString || key);
      setSheetInfo({ title: osmd.Sheet?.TitleString || title || '', composer: osmd.Sheet?.ComposerString || '' });
      setLoaded(true);
    } catch (e) {
      console.error(e);
      setLoadError('악보를 읽지 못했어요. MusicXML(.musicxml, .xml, .mxl) 파일인지 확인하세요.');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 운지 표시를 바꾸면 지금 악보를 다시 불러옴 (처음부터 다시 시작)
  useEffect(() => { if (lastLoad.current) loadContent(...lastLoad.current); }, [hideFingering]); // eslint-disable-line react-hooks/exhaustive-deps

  const openSample = (s) => loadContent(`${import.meta.env.BASE_URL}scores/${s.file}`, s.file, s.title);

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await readScoreFile(file);
      loadContent(text, `file:${file.name}`, file.name.replace(/\.(musicxml|xml|mxl)$/i, ''));
    } catch {
      setLoadError('파일을 읽지 못했어요.');
    }
  };

  // ---------- 건반 입력 (MIDI / 마이크 / 화면 / 컴퓨터 키보드 공통) ----------
  // src: 'screen'(화면·컴퓨터 키보드) | 'midi' | 'mic'. 마이크는 피아노 소리가 이미 나므로 앱에서 다시 내지 않음
  const sounds = (src) => src === 'screen' || (src === 'midi' && live.current.echoMidi);
  const handleNoteOn = useCallback((m, v = 0.8, src = 'screen') => {
    if (sounds(src)) noteOn(m, v);
    setPressed((p) => new Set(p).add(m));
    if (!osmdRef.current?.Sheet) return;
    if (live.current.mode !== 'learn') {
      // 자유 연주/듣기: 친 음을 커서 위치에 파란색으로 잠깐 표시
      const cur = notesAtCursor(osmdRef.current, 'both');
      otherRef.current = { ...otherRef.current, refByStaff: cur.refByStaff };
      showGhost(m, 'played');
      return;
    }
    if (live.current.stats.done) {
      // 곡이 끝난 뒤 첫 음(첫 화음 중 하나)을 치면 처음부터 다시 시작하고, 그 음을 첫 타로 인정
      if (!firstRef.current.has(m)) return;
      restart(true);
    }

    if (expectedRef.current.has(m)) {
      hitRef.current.add(m);
      setStats((s) => (s.start ? s : { ...s, start: Date.now() }));
      const allHit = [...expectedRef.current].every((n) => hitRef.current.has(n));
      if (allHit) {
        // 선택 안 한 손은 자동 반주
        const { notes, durations } = otherRef.current;
        const spw = (4 * 60) / live.current.tempo; // 온음표 1개 = 초
        if (live.current.accomp) notes.forEach((n) => playNotes([n], (durations.get(n) || 0.25) * spw, 0.5));
        // 악보에 결과 표시: 한 번에 맞으면 초록, 틀렸다가 맞으면 주황
        colorNotes(osmdRef.current, otherRef.current.expectedObjs, stepMissRef.current ? '#e67e22' : '#27ae60');
        stepMissRef.current = false;
        setStats((s) => ({ ...s, steps: s.steps + 1 }));
        clearAccomp();
        const dt = advanceCursor(osmdRef.current); // 도돌이표로 되돌아가도 박자 유지
        if (!setExpectedFromCursor(dt)) finish();
      }
    } else {
      setStats((s) => ({ ...s, misses: s.misses + 1, start: s.start || Date.now() }));
      stepMissRef.current = true;
      showGhost(m);
      setWrong((w) => new Set(w).add(m));
      setTimeout(() => setWrong((w) => { const n = new Set(w); n.delete(m); return n; }), 450);
    }
  }, [finish, setExpectedFromCursor, restart]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleNoteOff = useCallback((m, src = 'screen') => {
    if (sounds(src)) noteOff(m);
    setPressed((p) => { const n = new Set(p); n.delete(m); return n; });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // 컴퓨터 키보드
  useEffect(() => {
    const down = (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
      const m = PC_KEYS[e.key.toLowerCase()];
      if (m != null) { e.preventDefault(); handleNoteOn(m); }
    };
    const up = (e) => { const m = PC_KEYS[e.key.toLowerCase()]; if (m != null) handleNoteOff(m); };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, [handleNoteOn, handleNoteOff]);

  // MIDI 연결
  const midiHandlers = useRef({});
  midiHandlers.current = { onNoteOn: handleNoteOn, onNoteOff: handleNoteOff };
  const onConnectMidi = async () => {
    setMidiError('');
    await ensureAudio();
    try {
      await connectMidi({
        onNoteOn: (n, v) => midiHandlers.current.onNoteOn(n, v, 'midi'),
        onNoteOff: (n) => midiHandlers.current.onNoteOff(n, 'midi'),
        onDevices: setMidiDevices,
      });
    } catch (e) {
      setMidiError(e.message || 'MIDI 연결에 실패했어요.');
    }
  };

  // 마이크 켜기/끄기
  const onToggleMic = async () => {
    if (micPending.current) return;
    setMicError('');
    if (micStop.current) { micStop.current(); micStop.current = null; setMicOn(false); return; }
    micPending.current = true;
    setMicConnecting(true);
    const generation = micGeneration.current;
    try {
      const stop = await connectMic({
        onNoteOn: (n, v) => midiHandlers.current.onNoteOn(n, v, 'mic'),
        onNoteOff: (n) => midiHandlers.current.onNoteOff(n, 'mic'),
        getExpected: () => (live.current.mode === 'learn' ? expectedRef.current : new Set()),
        getAppNotes: (at) => appNotesAt(at),
        onNotes: (notes) => {
          const wrongNotes = live.current.mode === 'learn' && !live.current.stats.done
            ? notes.filter(n => !expectedRef.current.has(n)) : [];
          for (const n of wrongNotes.length ? wrongNotes : notes) midiHandlers.current.onNoteOn(n, .7, 'mic');
        },
        onError: (message) => { setMicError(message); setMicOn(false); micStop.current = null; },
      });
      if (generation !== micGeneration.current) { stop(); return; }
      micStop.current = stop;
      setMicOn(true);
    } catch (e) {
      if (generation === micGeneration.current) setMicError(e.message || '마이크를 켜지 못했어요.');
    } finally {
      micPending.current = false;
      if (generation === micGeneration.current) setMicConnecting(false);
    }
  };
  useEffect(() => () => { micGeneration.current++; micStop.current?.(); micStop.current = null; }, []);

  // ---------- 듣기 모드 ----------
  function stopListening() {
    clearTimeout(listenTimer.current);
    listenTimer.current = null;
    setListening(false);
    stopAll();
  }

  const startListening = async () => {
    await ensureAudio();
    const osmd = osmdRef.current;
    if (!osmd?.Sheet) return;
    stopListening();
    osmd.cursor.reset();
    osmd.cursor.show();
    setListening(true);
    // 음 시각은 오디오 시계에 미리 예약 (setTimeout 지연·화면 작업에 박자가 흔들리지 않게).
    // 첫 음도 살짝 뒤(START_LEAD)에 예약해서 시작 직후 처리 지연으로 첫 음만 늦어지는 일 방지
    const START_LEAD = 0.15, AHEAD = 0.08;
    let tNext = audioNow() + START_LEAD;
    if (live.current.metronome) startMetronome(live.current.tempo, beatsPerBar(), tNext); // 첫 음과 같이 시작
    const step = () => {
      if (cursorEnded(osmd)) { setListening(false); setExpected(new Set()); return; }
      const spw = (4 * 60) / live.current.tempo;
      const { expected: exp, other, durations } = notesAtCursor(osmd, live.current.hands);
      const all = [...exp, ...other];
      const at = Math.max(tNext, audioNow()); // 혹시 많이 밀렸으면 바로 재생
      all.forEach((n) => playNotes([n], (durations.get(n) || 0.25) * spw * 0.95, exp.includes(n) ? 0.75 : 0.45, at));
      setExpected(new Set(exp));
      const dt = advanceCursor(osmd); // 도돌이표로 되돌아가도 마지막 음 길이만큼 기다림
      tNext = at + dt * spw;
      // 다음 음보다 조금 먼저 깨어나서 예약
      listenTimer.current = setTimeout(step, Math.max(0, (tNext - audioNow() - AHEAD) * 1000));
    };
    step();
  };

  useEffect(() => () => clearTimeout(listenTimer.current), []);

  // ---------- 화면 ----------
  const acc = stats.steps + stats.misses ? Math.round((stats.steps / (stats.steps + stats.misses)) * 100) : 100;
  const progress = stats.total ? Math.round((stats.steps / stats.total) * 100) : 0;

  return (
    <div className="app">
      <header className="bar">
        <select className="pick" title="샘플 악보" value={scores.some((s) => s.file === scoreKey) ? scoreKey : ''} onChange={(e) => { const s = scores.find((x) => x.file === e.target.value); if (s) openSample(s); }}>
          <option value="" disabled>{scoreTitle || '악보 선택'}</option>
          {[...new Set(scores.map((s) => s.group || '샘플'))].map((g) => (
            <optgroup key={g} label={g}>
              {scores.filter((s) => (s.group || '샘플') === g).map((s) => <option key={s.file} value={s.file}>{s.title}</option>)}
            </optgroup>
          ))}
        </select>
        <label className="ib" title="악보 파일 열기 (.musicxml, .mxl)">
          📂
          <input type="file" accept=".musicxml,.xml,.mxl" onChange={onFile} hidden />
        </label>

        <span className="sep" />

        <div className="seg" role="tablist" aria-label="모드">
          {MODES.map((m) => (
            <button key={m.id} className={mode === m.id ? 'on' : ''} onClick={() => setMode(m.id)} title={m.hint}>{m.label}</button>
          ))}
        </div>
        <div className="seg" aria-label="손">
          {HANDS.map((h) => (
            <button key={h.id} className={hands === h.id ? 'on' : ''} onClick={() => setHands(h.id)}>{h.short}</button>
          ))}
        </div>

        <label className="tempo" title="템포 (4분음표 기준)">
          ♩<b>{tempo}</b>
          <input type="range" min="40" max="160" value={tempo} onChange={(e) => setTempo(+e.target.value)} />
        </label>
        <button className={`ib ${metronome ? 'on' : ''}`} onClick={() => { ensureAudio(); setMetronome((v) => !v); }} title={metronome ? '메트로놈 끄기' : '메트로놈 켜기'}>
          ⏱
        </button>
        {mode === 'listen' && (
          listening
            ? <button className="ib on" onClick={stopListening} title="정지">■</button>
            : <button className="ib" onClick={startListening} disabled={!loaded} title="듣기 시작">▶</button>
        )}
        <button className="ib" onClick={() => restart()} disabled={!loaded} title="처음부터">↺</button>

        <div className="seg zoom" aria-label="악보 크기">
          <button onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(1)))} title="악보 작게">－</button>
          <button disabled title="악보 크기">{Math.round(zoom * 100)}%</button>
          <button onClick={() => setZoom((z) => Math.min(2, +(z + 0.1).toFixed(1)))} title="악보 크게">＋</button>
        </div>

        {mode === 'learn' && loaded && (
          <span className="mini-stats" title="진행 · 정확도 · 틀린 음 · 최고 기록">
            {stats.steps}/{stats.total} · <b>{acc}%</b> · <span className="bad">✗{stats.misses}</span>
            {best ? ` · 최고 ${Math.round(best.acc * 100)}%` : ''}
          </span>
        )}

        <span className="grow" />

        {!audioReady && <span className="hint" title="화면을 한 번 클릭하면 소리가 켜져요">🔇</span>}
        <button className={`ib midi ${midiDevices?.length ? 'on' : ''}`} onClick={onConnectMidi} title={midiDevices?.length ? `연결됨: ${midiDevices.join(', ')} (다시 연결)` : 'MIDI 건반 연결'}>
          🎹{midiDevices?.length ? '' : ' 연결'}
        </button>
        <button className={`ib midi ${micOn ? 'on' : ''}`} disabled={micConnecting} onClick={onToggleMic} title={micOn ? '마이크 끄기' : '마이크로 피아노 소리 인식 (스피커 소리가 섞이지 않게 이어폰 권장)'}>
          🎤{micConnecting ? ' AI 준비 중…' : micOn ? ' AI' : ' 마이크'}
        </button>
        <details className="settings">
          <summary className="ib" title="설정">⚙</summary>
          <div className="menu">
            {mode === 'learn' && hands !== 'both' && (
              <label><input type="checkbox" checked={accomp} onChange={(e) => setAccomp(e.target.checked)} /> 다른 손 자동 반주</label>
            )}
            <label><input type="checkbox" checked={showKeyboard} onChange={(e) => setShowKeyboard(e.target.checked)} /> 화면 건반 보기</label>
            <label><input type="checkbox" checked={hideFingering} onChange={(e) => setHideFingering(e.target.checked)} /> 운지 번호 숨기기</label>
            <label title="건반 자체 스피커가 없을 때만 켜세요"><input type="checkbox" checked={echoMidi} onChange={(e) => setEchoMidi(e.target.checked)} /> 건반 연주를 컴퓨터로도 소리내기</label>
          </div>
        </details>
      </header>

      {mode === 'learn' && loaded && <div className="progress"><i style={{ width: `${progress}%` }} /></div>}

      {(loadError || midiError || micError || (midiDevices && !midiDevices.length && !micOn)) && (
        <div className="notice">
          {loadError || midiError || micError || 'MIDI 장치를 찾지 못했어요. 건반을 USB로 연결하고 전원을 켠 뒤 🎹를 다시 눌러주세요.'}
        </div>
      )}

      {stats.done && mode === 'learn' && (
        <div className="result">
          🎉 완주! 정확도 <b>{acc}%</b>, 틀린 음 {stats.misses}개
          {stats.end && stats.start ? `, ${Math.round((stats.end - stats.start) / 1000)}초` : ''}
          <button className="ib on" onClick={() => restart()}>다시 하기</button>
          <span className="hint"> (첫 음을 치면 바로 다시 시작)</span>
        </div>
      )}

      <main className="score-wrap">
        {!loaded && !loadError && <div className="muted pad">악보를 불러오는 중…</div>}
        {loaded && (sheetInfo.title || sheetInfo.composer) && (
          <div className="score-title">
            <b>{sheetInfo.title}</b>{sheetInfo.composer && <span> — {sheetInfo.composer}</span>}
          </div>
        )}
        <div className="score-layer">
          <div ref={scoreEl} className="score" aria-label={scoreTitle} />
          {ghosts.map((g) => (
            <div
              key={g.id}
              className={`ghost ${g.kind}`}
              style={{ left: g.x, top: g.y, width: g.space * 1.35, height: g.space }}
            >
              <span>{noteName(g.midi)}</span>
            </div>
          ))}
        </div>
      </main>

      {showKeyboard && (
        <footer className="kb-wrap">
          <Keyboard pressed={pressed} expected={expected} wrong={wrong} onDown={(m) => { ensureAudio(); handleNoteOn(m); }} onUp={handleNoteOff} />
          <div className="muted small">컴퓨터 키보드: A S D F G H J K = 도레미파솔라시도 (W E T Y U = 검은 건반)</div>
        </footer>
      )}
    </div>
  );
}
