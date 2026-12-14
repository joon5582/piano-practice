// 간단한 표기 → MusicXML 변환기 (체르니·명곡 입력용)
//
// 표기법: "음+음:길이@운지!표시" 공백 구분
//   음 = c4, f#4, bb5, cn5(제자리표 명시) / 쉼표 = r / 마디 전체 쉼표 = R / 안 보이는 쉼표 = x (성부 빈자리 채움)
//   길이 = w h q e s t(32분) — 점음표는 뒤에 '.' 또는 '..', 셋잇단은 '3' (예: e3 = 셋잇단 8분)
//          끝에 '~' 붙이면 다음 같은 음과 붙임줄
//   운지 = 화음의 아래 음부터 한 자리씩, 없는 음은 '-'  예) c4+e4+g4:h.@531, c4+e4+g4:h.@4
//   표시 = !st 스타카토, !ac 악센트, !te 테누토, !fe 페르마타(쉼표에도), !tr 트릴, !pr 짧은 트릴, !mo 모르덴트, !tu 턴,
//          !dt 음 뒤의 턴, !dtx 음 뒤의 턴 + 아래 겹올림표 (여러 개 가능)
//   꾸밈음 = 앞에 'g/'(빗금 있는 짧은 꾸밈음) 또는 'a/'(앞꾸밈음) — 박자에 안 셈  예) g/d5:s, a/b4:e
//   지시(길이 0, 그 자리에 붙음) = P 페달 밟기, * 페달 떼기, ^ 뗐다 바로 밟기, %p %mf %f … 셈여림, %cresc %dim, $낱말 (밑줄은 띄어쓰기)
//          &G &F 마디 중간 음자리표 바꿈, 8va … /8va 한 옥타브 위로 읽기(음은 실제 높이로 적음)
//   !br = 이 음에서 빔을 끊고 새로 시작
//   한 보표 안 여러 성부는 " || " 로 구분
// 마디 = [오른손, 왼손, 옵션]
//   옵션: rs 반복 시작, re 반복 끝, fin 끝세로줄, dbl 겹세로줄, ending: [번호, 'start'|'stop'|'discontinue'|'single'|'single-open']
//         beats: 실제 길이(4분음표 개수, 못갖춘마디), cont: 쪼개진 마디의 뒷부분(beats와 함께, 앞 마디 번호 유지), time: [박, 단위], key: 조표, clef1/clef2: 'G'|'F', tempo: [글자, bpm]
//         beam: 빔 묶음 길이(4분음표 개수) — 기본은 4분음표 하나(4/4·2/2는 8분음표 4개), 3/8·6/8 등은 점4분음표
// 곡 = { time, timeSymbol('cut' = ¢), bpm, tempo, measures, key(조표: 올림표 수, 내림표는 음수), clefs: ['G','F'], div(4분음표 나눔 수), beam }
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const TYPE = { w: 'whole', h: 'half', q: 'quarter', e: 'eighth', s: '16th', t: '32nd' };
const QUARTERS = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25, t: 0.125 };

export const rep = (t, n) => Array(n).fill(t).join(' ');
// 첫 음만 운지가 있고 나머지는 같은 음 반복
export const first = (t, f, n) => `${t}@${f} ${rep(t, n - 1)}`;
export const RE = { re: true };
export const RS = { rs: true };

const int = (x, what) => {
  if (!Number.isInteger(x)) throw new Error(`${what}: 나눔 수(div)가 부족함 — 곡에 div를 더 크게 주세요`);
  return x;
};

function parseDur(d, div) {
  const m = d.match(/^([whqest])(3?)(\.{0,2})$/);
  if (!m) throw new Error(`길이 오류: ${d}`);
  const [, letter, trip, dots] = m;
  const base = QUARTERS[letter] * div;
  let dur = base * (dots === '..' ? 1.75 : dots === '.' ? 1.5 : 1);
  if (trip) dur = (dur * 2) / 3;
  return { dur: int(dur, d), base: int(base, d), type: TYPE[letter], dots: dots.length, triplet: !!trip };
}

function pitchXml(p) {
  const m = p.match(/^([a-g])(#|b|n|##|bb)?(\d)$/);
  if (!m) throw new Error(`음 오류: ${p}`);
  const alter = { '#': 1, b: -1, '##': 2, bb: -2 }[m[2]];
  return `<pitch><step>${m[1].toUpperCase()}</step>${alter ? `<alter>${alter}</alter>` : ''}<octave>${m[3]}</octave></pitch>`;
}
// 'cn5' 는 제자리표를 직접 표시하라는 뜻 (음높이는 c5)
const accidentalXml = (p) => (/^[a-g]n\d$/.test(p) ? '<accidental>natural</accidental>' : '');

const DYN = new Set(['ppp', 'pp', 'p', 'mp', 'mf', 'f', 'ff', 'fff', 'fp', 'sf', 'sfz', 'fz', 'rf', 'rfz']);
const WORDS = { cresc: 'cresc.', dim: 'dim.', decresc: 'decresc.' };

function directionXml(tok, staff) {
  // 페달은 선 모양(└──┘)으로 — 떼고 바로 밟는 자리(^)가 꺾임으로 보여서 연습용으로 알아보기 쉬움
  const PED = { P: 'start', '*': 'stop', '^': 'change' };
  if (tok === '&G' || tok === '&F') return `<attributes>${clefXml(staff, tok[1])}</attributes>`;
  if (tok === '8va' || tok === '/8va') {
    return `<direction placement="above"><direction-type><octave-shift type="${tok === '8va' ? 'down' : 'stop'}" size="8"/></direction-type><staff>${staff}</staff></direction>`;
  }
  if (PED[tok]) return `<direction placement="below"><direction-type><pedal type="${PED[tok]}" line="yes" sign="no"/></direction-type><staff>2</staff></direction>`;
  if (tok.startsWith('%')) {
    const d = tok.slice(1);
    if (DYN.has(d)) return `<direction placement="below"><direction-type><dynamics><${d}/></dynamics></direction-type><staff>${staff}</staff></direction>`;
    if (WORDS[d]) return `<direction placement="below"><direction-type><words font-style="italic">${WORDS[d]}</words></direction-type><staff>${staff}</staff></direction>`;
    throw new Error(`셈여림 오류: ${tok}`);
  }
  if (tok.startsWith('$')) {
    return `<direction placement="above"><direction-type><words font-style="italic">${tok.slice(1).replace(/_/g, ' ')}</words></direction-type><staff>${staff}</staff></direction>`;
  }
  return null;
}

const ART = { st: '<staccato/>', ac: '<accent/>', te: '<tenuto/>' };
const ORN = {
  tr: '<trill-mark/>', pr: '<inverted-mordent/>', mo: '<mordent/>', tu: '<turn/>', dt: '<delayed-turn/>',
  dtx: '<delayed-turn/><accidental-mark placement="below">double-sharp</accidental-mark>',
};

const BEAMABLE = new Set(['eighth', '16th', '32nd']);

// 기본 빔 묶음 길이(4분음표 개수). 4/4·2/2 는 8분음표만 있는 두 박을 하나로 합침(merge)
function defaultBeam(beats, beatType) {
  if (beatType === 8) return beats % 3 === 0 ? 1.5 : beats / 2;
  return 1;
}

// events: 성부 안의 음·쉼표 (꾸밈음 제외) → { 번호: 'begin'|'continue'|'end' }
function beamStates(events, g, merge) {
  let runs = [];
  let run = [];
  const flush = () => { if (run.length) runs.push(run); run = []; };
  for (const e of events) {
    if (!e.beamable) { flush(); continue; }
    const prev = run[run.length - 1];
    if (prev && (e.brk || Math.floor(prev.start / g) !== Math.floor(e.start / g))) flush();
    run.push(e);
  }
  flush();
  if (merge) {
    const pair = (r, beat) => r && r.length === 2 && r.every((e) => e.plain8) && r[0].start === beat * g;
    const out = [];
    for (let i = 0; i < runs.length; i++) {
      const k = runs[i][0].start / g;
      if (k % 2 === 0 && pair(runs[i], k) && pair(runs[i + 1], k + 1)) { out.push([...runs[i], ...runs[i + 1]]); i++; } else out.push(runs[i]);
    }
    runs = out;
  }
  const st = {};
  for (const r of runs) {
    if (r.length < 2) continue;
    r.forEach((e, i) => { st[e.id] = i === 0 ? 'begin' : i === r.length - 1 ? 'end' : 'continue'; });
  }
  return st;
}

// tieState: 성부별로 마디를 넘어 유지되는 붙임줄 대기 음 집합
// beam: { g: 묶음 길이(나눔 수), merge, offset: 못갖춘마디 시작 위치 }
function voiceXml(src, staff, voice, measureLen, where, tieState, div, beam) {
  let total = 0;
  let xml = '';
  const events = [];
  const graceBeams = {}; // 이어진 꾸밈음끼리 빔: { 번호: 상태 }
  let graceRun = [];
  let graceCount = 0;
  const flushGrace = () => {
    if (graceRun.length > 1) graceRun.forEach((id, i) => { graceBeams[id] = i === 0 ? 'begin' : i === graceRun.length - 1 ? 'end' : 'continue'; });
    graceRun = [];
  };
  const place = staff === 1 ? 'above' : 'below';
  let tup = null; // 진행 중인 셋잇단 묶음 { left }
  for (const tok of src.trim().split(/\s+/)) {
    const dir = directionXml(tok, staff);
    if (dir) { xml += dir; continue; }
    if (tok === 'R') {
      xml += `<note><rest measure="yes"/><duration>${measureLen}</duration><voice>${voice}</voice><staff>${staff}</staff></note>`;
      total += measureLen;
      continue;
    }
    const [main, ...flags] = tok.split('!');
    const grace = main.startsWith('g/') || main.startsWith('a/');
    const [notes, rest] = (grace ? main.slice(2) : main).split(':');
    if (rest == null) throw new Error(`${where}: 길이 없음 "${tok}"`);
    let [d, fing = ''] = rest.split('@');
    const tieStart = d.endsWith('~');
    if (tieStart) d = d.slice(0, -1);
    const { dur, base, type, dots, triplet } = parseDur(d, div);
    const dot = '<dot/>'.repeat(dots);
    // 셋잇단: 묶음 시작/끝 표시 (묶음 길이 = 첫 음 기본 길이 × 2)
    let tm = '', tupN = '';
    if (triplet && !grace) {
      tm = '<time-modification><actual-notes>3</actual-notes><normal-notes>2</normal-notes></time-modification>';
      if (!tup) { tup = { left: base * 2 }; tupN = '<tuplet type="start" bracket="no"/>'; }
      tup.left -= dur;
      if (tup.left <= 0) { tupN += '<tuplet type="stop"/>'; tup = null; }
    }
    const art = flags.filter((f) => ART[f]).map((f) => ART[f]).join('');
    const orn = flags.filter((f) => ORN[f]).map((f) => ORN[f]).join('');
    const fermata = flags.includes('fe') ? '<fermata type="upright"/>' : '';
    flags.forEach((f) => { if (!ART[f] && !ORN[f] && f !== 'fe' && f !== 'br') throw new Error(`${where}: 표시 오류 "!${f}"`); });
    const durXml = grace ? '' : `<duration>${dur}</duration>`;
    let beamMark = '';
    if (grace) {
      const id = `g${graceCount++}`;
      if (BEAMABLE.has(type)) graceRun.push(id); else flushGrace();
      beamMark = `\u0001${id}\u0001`;
    } else {
      flushGrace();
      const id = events.length;
      const isRest = notes === 'r' || notes === 'x';
      events.push({ id, start: beam.offset + total, beamable: !isRest && BEAMABLE.has(type), plain8: type === 'eighth' && !dots && !triplet, brk: flags.includes('br') });
      beamMark = `\u0001${id}\u0001`;
    }
    const graceXml = grace ? (main.startsWith('g/') ? '<grace slash="yes"/>' : '<grace/>') : '';
    if (notes === 'r' || notes === 'x') {
      const hidden = notes === 'x' ? ' print-object="no"' : '';
      const n = tupN || fermata ? `<notations>${tupN}${fermata}</notations>` : '';
      xml += `<note${hidden}><rest/>${durXml}<voice>${voice}</voice><type>${type}</type>${dot}${tm}<staff>${staff}</staff>${beamMark}${n}</note>`;
    } else {
      const ps = notes.split('+');
      if (fing.length > ps.length) throw new Error(`${where}: 운지 개수가 음보다 많음 "${tok}"`);
      const pending = tieState.get(voice) || new Set();
      const next = new Set();
      ps.forEach((p0, i) => {
        const p = p0.replace(/^([a-g])n/, '$1'); // 붙임줄 비교용 실제 음
        const stop = !grace && pending.has(p);
        const ties = (stop ? '<tie type="stop"/>' : '') + (tieStart ? '<tie type="start"/>' : '');
        const tied = (stop ? '<tied type="stop"/>' : '') + (tieStart ? '<tied type="start"/>' : '');
        const f = fing[i] && fing[i] !== '-'
          ? `<technical><fingering placement="${place}">${fing[i]}</fingering></technical>` : '';
        // 화음의 표시(스타카토 등)는 첫 음에만
        const extra = i === 0
          ? (tupN) + (art ? `<articulations>${art}</articulations>` : '') + (orn ? `<ornaments>${orn}</ornaments>` : '') + fermata
          : '';
        const notations = tied || f || extra ? `<notations>${tied}${extra}${f}</notations>` : '';
        xml += `<note>${graceXml}${i ? '<chord/>' : ''}${pitchXml(p)}${durXml}${ties}<voice>${voice}</voice><type>${type}</type>${dot}${accidentalXml(p0)}${tm}<staff>${staff}</staff>${i === 0 ? beamMark : ''}${notations}</note>`;
        if (tieStart) next.add(p);
      });
      if (!grace) tieState.set(voice, next);
    }
    if (!grace) total += dur;
  }
  if (tup) throw new Error(`${where}: 셋잇단 묶음이 마디 안에서 끝나지 않음 "${src}"`);
  if (total !== measureLen) throw new Error(`${where}: 박자 합계 ${total} ≠ ${measureLen}  "${src}"`);
  flushGrace();
  const st = { ...beamStates(events, beam.g, beam.merge), ...graceBeams };
  return xml.replace(/\u0001([\w]+)\u0001/g, (_, k) => (st[k] ? `<beam number="1">${st[k]}</beam>` : ''));
}

const clefXml = (n, c) => (c === 'F'
  ? `<clef number="${n}"><sign>F</sign><line>4</line></clef>`
  : `<clef number="${n}"><sign>G</sign><line>2</line></clef>`);

export function build(piece, workTitle, composer = 'Carl Czerny') {
  const div = piece.div || 4;
  const [c1, c2] = piece.clefs || ['G', 'G'];
  const pickup = piece.measures[0]?.[2]?.beats != null;
  let [beats, beatType] = piece.time;
  const tieState = new Map();
  let counter = pickup ? -1 : 0;
  const body = piece.measures.map(([rh, lh, opt = {}], i) => {
    // cont: 반복 기호 등으로 쪼개진 마디의 뒷부분(못갖춘마디) — 앞 마디와 같은 번호
    const no = opt.cont ? counter : ++counter;
    const where = `${workTitle} ${no}마디`;
    if (opt.time) [beats, beatType] = opt.time;
    const fullLen = beats * div * (4 / beatType);
    const mLen = opt.beats != null ? int(opt.beats * div, where) : fullLen;
    let xml = '';
    if (opt.rs || opt.ending) {
      const end = opt.ending ? `<ending number="${opt.ending[0]}" type="start"/>` : '';
      const rep = opt.rs ? '<bar-style>heavy-light</bar-style>' : '';
      xml += `<barline location="left">${rep}${end}${opt.rs ? '<repeat direction="forward"/>' : ''}</barline>`;
    }
    if (i === 0) {
      xml += `<attributes><divisions>${div}</divisions><key><fifths>${piece.key || 0}</fifths></key><time${piece.timeSymbol ? ` symbol="${piece.timeSymbol}"` : ''}><beats>${beats}</beats><beat-type>${beatType}</beat-type></time><staves>2</staves>${clefXml(1, c1)}${clefXml(2, c2)}</attributes>`;
      const words = piece.tempo ? `<direction-type><words font-weight="bold">${piece.tempo}</words></direction-type>` : '<direction-type><words/></direction-type>';
      // tempo: '' → 원본에 빠르기 표시가 없는 곡: 아무것도 안 씀 (OSMD가 ♩=값을 지어내 보여주지 않게)
      if (piece.tempo !== '') xml += `<direction placement="above">${words}<staff>1</staff><sound tempo="${piece.bpm}"/></direction>`;
    } else if (opt.time || opt.key != null || opt.clef1 || opt.clef2) {
      xml += '<attributes>'
        + (opt.key != null ? `<key><fifths>${opt.key}</fifths></key>` : '')
        + (opt.time ? `<time><beats>${beats}</beats><beat-type>${beatType}</beat-type></time>` : '')
        + (opt.clef1 ? clefXml(1, opt.clef1) : '') + (opt.clef2 ? clefXml(2, opt.clef2) : '')
        + '</attributes>';
    }
    if (opt.tempo) {
      xml += `<direction placement="above"><direction-type><words font-weight="bold">${opt.tempo[0]}</words></direction-type><staff>1</staff>${opt.tempo[1] ? `<sound tempo="${opt.tempo[1]}"/>` : ''}</direction>`;
    }
    const beamQ = opt.beam ?? piece.beam;
    const beam = {
      g: int((beamQ ?? defaultBeam(beats, beatType)) * div, `${where} 빔`),
      merge: beamQ == null && ((beats === 4 && beatType === 4) || (beats === 2 && beatType === 2)),
      offset: opt.beats != null && (i === 0 || opt.cont) ? fullLen - mLen : 0,
    };
    const parts = [];
    rh.split('||').forEach((v, k) => parts.push(voiceXml(v, 1, 1 + k, mLen, `${where} 오른손`, tieState, div, beam)));
    lh.split('||').forEach((v, k) => parts.push(voiceXml(v, 2, 5 + k, mLen, `${where} 왼손`, tieState, div, beam)));
    xml += parts.join(`<backup><duration>${mLen}</duration></backup>`);
    const endType = opt.ending && { single: 'stop', 'single-open': 'discontinue', stop: 'stop', discontinue: 'discontinue' }[opt.ending[1]];
    if (opt.re || opt.fin || opt.dbl || endType) {
      const style = opt.re || opt.fin ? '<bar-style>light-heavy</bar-style>' : opt.dbl ? '<bar-style>light-light</bar-style>' : '';
      const end = endType ? `<ending number="${opt.ending[0]}" type="${endType}"/>` : '';
      xml += `<barline location="right">${style}${end}${opt.re ? '<repeat direction="backward"/>' : ''}</barline>`;
    }
    const implicit = opt.beats != null && (i === 0 || opt.cont) ? ' implicit="yes"' : '';
    return `<measure number="${no}"${implicit}>${xml}</measure>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
<work><work-title>${workTitle}</work-title></work>
<identification><creator type="composer">${composer}</creator></identification>
<part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list>
<part id="P1">
${body}
</part>
</score-partwise>`;
}

function updateIndex(folder, entries) {
  const indexPath = 'public/scores/index.json';
  const index = JSON.parse(readFileSync(indexPath, 'utf8')).filter((e) => !e.file.startsWith(`${folder}/`));
  const all = [...index, ...entries].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  writeFileSync(indexPath, JSON.stringify(all, null, 2));
}

// 곡 묶음을 public/scores/<folder>/ 에 쓰고 index.json 갱신
// order: index.json 안에서 묶음 정렬 순서 (작을수록 위)
export function writeCollection({ folder, opus, group, order, pieces }) {
  mkdirSync(`public/scores/${folder}`, { recursive: true });
  const entries = pieces.map((p) => {
    const file = `${folder}/no${String(p.no).padStart(2, '0')}.musicxml`;
    writeFileSync(`public/scores/${file}`, build(p, `Czerny ${opus} No.${p.no}`));
    return { file, title: p.tempo ? `No.${p.no} (${p.tempo})` : `No.${p.no}`, group, level: 1, order };
  });
  updateIndex(folder, entries);
  console.log(`${group}: ${pieces.length}곡 생성 —`, pieces.map((p) => `No.${p.no}(${p.measures.length}마디)`).join(', '));
}

/**
 * 여러 작곡가의 곡 묶음 (명곡 등)
 * pieces: [{ id, title(목록 표시), work(악보 제목), composer, group, order, level, ...곡 }]
 */
export function writePieces(folder, pieces) {
  mkdirSync(`public/scores/${folder}`, { recursive: true });
  const entries = pieces.map((p) => {
    const file = `${folder}/${p.id}.musicxml`;
    writeFileSync(`public/scores/${file}`, build(p, p.work, p.composer));
    return { file, title: p.title, group: p.group, level: p.level ?? 1, order: p.order };
  });
  updateIndex(folder, entries);
  console.log(pieces.map((p) => `${p.title}(${p.measures.length}마디)`).join(', '));
}
