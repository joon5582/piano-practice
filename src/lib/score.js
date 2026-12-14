// OpenSheetMusicDisplay(OSMD) 도우미: 악보 표시 + 커서 위치의 음 읽기
import { OpenSheetMusicDisplay } from 'opensheetmusicdisplay';

export function createOsmd(container) {
  return new OpenSheetMusicDisplay(container, {
    autoResize: true,
    backend: 'svg',
    drawTitle: false,
    drawComposer: false,
    drawPartNames: false,
    followCursor: true,
    cursorsOptions: [{ type: 0, color: '#2f80ed', alpha: 0.35, follow: true }],
  });
}

/** 파일(.musicxml/.xml/.mxl)을 OSMD가 읽을 수 있는 문자열로 변환 */
export function readScoreFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onerror = () => reject(r.error);
    r.onload = () => resolve(r.result);
    if (/\.mxl$/i.test(file.name)) r.readAsBinaryString(file); // 압축 MusicXML
    else r.readAsText(file);
  });
}

/** 보표 번호: 0 = 오른손(높은음자리), 1 = 왼손(낮은음자리) */
const staffOf = (note) => note.ParentStaffEntry.ParentStaff.idInMusicSheet;

/** 붙임줄로 이어지는 뒷음은 새로 칠 필요가 없음 */
const isTieContinuation = (note) => note.NoteTie && note.NoteTie.StartNote !== note;

/**
 * 커서 위치에서 새로 눌러야 할 음들
 * @param {'both'|'right'|'left'} hands
 * @returns {{ expected:number[], other:number[], durations:Map<number,number> }}
 *   durations: midi -> 길이(온음표 단위)
 */
export function notesAtCursor(osmd, hands) {
  const expected = new Set();
  const other = new Set();
  const durations = new Map();
  const expectedObjs = [];       // 맞게 치면 초록색으로 칠할 음표들
  const refByStaff = new Map();  // 틀린 음 위치 계산용 기준 음표 (보표별)
  const notes = osmd.cursor.NotesUnderCursor() || [];
  for (const n of notes) {
    if (n.isRest() || n.halfTone == null) continue;
    // 꾸밈음은 OSMD가 본음과 같은 자리로 주므로 빼기 (화음처럼 동시에 누르라고 하면 안 됨)
    if (n.ParentVoiceEntry?.IsGrace) continue;
    const staff = staffOf(n);
    if (!refByStaff.has(staff)) refByStaff.set(staff, n);
    if (isTieContinuation(n)) continue;
    const midi = n.halfTone + 12;
    const mine = hands === 'both' || (hands === 'right' ? staff === 0 : staff !== 0);
    (mine ? expected : other).add(midi);
    if (mine) expectedObjs.push(n);
    let len = n.Length.RealValue;
    // 붙임줄 시작음이면 이어지는 길이까지 포함
    if (n.NoteTie && n.NoteTie.StartNote === n) {
      len = n.NoteTie.Notes.reduce((s, t) => s + t.Length.RealValue, 0);
    }
    durations.set(midi, Math.max(durations.get(midi) || 0, len));
  }
  return { expected: [...expected], other: [...other], durations, expectedObjs, refByStaff };
}

// ---------- 악보 위 표시 ----------

function noteEl(osmd, note) {
  const g = osmd.EngravingRules.GNote(note);
  return g && g.getSVGGElement ? g.getSVGGElement() : null;
}

/** 음표(머리+기둥) 색 바꾸기 */
export function colorNotes(osmd, notes, color) {
  for (const n of notes) {
    const el = noteEl(osmd, n);
    if (!el) continue;
    el.querySelectorAll('path, rect, ellipse').forEach((p) => {
      // 원래 색을 기억해 두었다가 clearNoteColors로 되돌림 (다시 그리지 않고 초기화하려고)
      if (!p.hasAttribute('data-of')) {
        p.setAttribute('data-of', p.getAttribute('fill') ?? '');
        p.setAttribute('data-os', p.getAttribute('stroke') ?? '');
      }
      if (p.getAttribute('fill') !== 'none') p.setAttribute('fill', color);
      if (p.getAttribute('stroke') && p.getAttribute('stroke') !== 'none') p.setAttribute('stroke', color);
    });
  }
}

/** colorNotes로 칠한 색을 모두 원래대로 */
export function clearNoteColors(container) {
  container.querySelectorAll('[data-of]').forEach((p) => {
    const f = p.getAttribute('data-of');
    const s = p.getAttribute('data-os');
    if (f) p.setAttribute('fill', f); else p.removeAttribute('fill');
    if (s) p.setAttribute('stroke', s); else p.removeAttribute('stroke');
    p.removeAttribute('data-of');
    p.removeAttribute('data-os');
  });
}

function noteheadRect(osmd, note) {
  const g = osmd.EngravingRules.GNote(note);
  if (!g) return null;
  const heads = g.getNoteheadSVGs ? g.getNoteheadSVGs() : [];
  const el = (heads && heads[0]) || (g.getSVGGElement && g.getSVGGElement());
  return el ? el.getBoundingClientRect() : null;
}

// 반음 번호 -> 온음계 위치 (샾 기준: C#은 C 자리)
const DIATONIC = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
const diatonic = (midi) => Math.floor(midi / 12) * 7 + DIATONIC[midi % 12];
const NAMES = ['도', '도#', '레', '레#', '미', '파', '파#', '솔', '솔#', '라', '라#', '시'];
export const noteName = (midi) => NAMES[midi % 12];

/**
 * 틀린 음을 그릴 위치 (scoreEl 기준 좌표). 기준 음표가 없으면 커서 위.
 * @returns {{x:number,y:number,space:number}|null}
 */
export function wrongNotePosition(osmd, scoreEl, midi, refByStaff) {
  const base = scoreEl.getBoundingClientRect();
  const staff = midi >= 60 ? 0 : 1;
  const ref = refByStaff.get(staff);
  const cur = osmd.cursor.cursorElement?.getBoundingClientRect();
  if (ref) {
    const r = noteheadRect(osmd, ref);
    if (r && r.height > 0) {
      const space = r.height; // 음표 머리 높이 ≈ 오선 한 칸
      const steps = diatonic(ref.halfTone + 12) - diatonic(midi);
      return {
        x: r.left - base.left + r.width / 2 + space * 1.6,
        y: r.top - base.top + r.height / 2 + steps * (space / 2),
        space,
      };
    }
  }
  if (cur) return { x: cur.left - base.left + cur.width / 2, y: cur.top - base.top + 12, space: 10 };
  return null;
}

export const cursorTime = (osmd) => osmd.cursor.Iterator.currentTimeStamp.RealValue;
export const cursorEnded = (osmd) => osmd.cursor.Iterator.EndReached;

/**
 * 커서를 다음 자리로 옮기고, 지금 자리에서 다음 자리까지 걸리는 시간(온음표 단위)을 돌려줌.
 * 도돌이표로 앞으로 되돌아가거나 건너뛸 때는 악보상 시간이 연속이 아니므로
 * 지금 마디가 끝나는 시점까지의 길이를 씀.
 */
export function advanceCursor(osmd) {
  const it = osmd.cursor.Iterator;
  const t0 = it.currentTimeStamp.RealValue;
  const m = it.CurrentMeasure;
  const mEnd = m ? m.AbsoluteTimestamp.RealValue + m.Duration.RealValue : t0 + 0.25;
  osmd.cursor.next();
  if (cursorEnded(osmd)) return Math.max(0, mEnd - t0);
  const t1 = cursorTime(osmd);
  return t1 >= t0 && t1 <= mEnd + 1e-6 ? t1 - t0 : Math.max(0, mEnd - t0);
}
