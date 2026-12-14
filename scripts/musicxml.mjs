// 간단한 표기 → MusicXML 변환기 (체르니 등 연습곡 입력용)
//
// 표기법: "음+음:길이@운지" 공백 구분
//   음 = c4, f#4, bb5 / 쉼표 = r / 마디 전체 쉼표 = R
//   길이 = w h q e s (점음표는 뒤에 '.'), 끝에 '~' 붙이면 다음 같은 음과 붙임줄
//   운지 = 화음의 아래 음부터 한 자리씩, 없는 음은 '-'  예) c4+e4+g4:h.@531, c4+e4+g4:h.@4
//   한 보표 안 여러 성부는 " || " 로 구분
// 마디 = [오른손, 왼손, 옵션]  옵션: { rs: 반복 시작, re: 반복 끝 }
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';

const DIV = 4; // 4분음표 = 4
const LEN = { w: 16, h: 8, q: 4, e: 2, s: 1 };
const TYPE = { 16: 'whole', 8: 'half', 4: 'quarter', 2: 'eighth', 1: '16th' };

export const rep = (t, n) => Array(n).fill(t).join(' ');
// 첫 음만 운지가 있고 나머지는 같은 음 반복
export const first = (t, f, n) => `${t}@${f} ${rep(t, n - 1)}`;
export const RE = { re: true };
export const RS = { rs: true };

function parseDur(d) {
  const dotted = d.endsWith('.');
  const base = LEN[d.replace('.', '')];
  if (!base) throw new Error(`길이 오류: ${d}`);
  return { dur: dotted ? base * 1.5 : base, type: TYPE[base], dotted };
}

function pitchXml(p) {
  const m = p.match(/^([a-g])(#|b)?(\d)$/);
  if (!m) throw new Error(`음 오류: ${p}`);
  const alter = m[2] === '#' ? '<alter>1</alter>' : m[2] === 'b' ? '<alter>-1</alter>' : '';
  return `<pitch><step>${m[1].toUpperCase()}</step>${alter}<octave>${m[3]}</octave></pitch>`;
}

// tieState: 성부별로 마디를 넘어 유지되는 붙임줄 대기 음 집합
function voiceXml(src, staff, voice, measureLen, where, tieState) {
  let total = 0;
  let xml = '';
  const place = staff === 1 ? 'above' : 'below';
  for (const tok of src.trim().split(/\s+/)) {
    if (tok === 'R') {
      xml += `<note><rest measure="yes"/><duration>${measureLen}</duration><voice>${voice}</voice><staff>${staff}</staff></note>`;
      total += measureLen;
      continue;
    }
    const [notes, rest] = tok.split(':');
    let [d, fing = ''] = rest.split('@');
    const tieStart = d.endsWith('~');
    if (tieStart) d = d.slice(0, -1);
    const { dur, type, dotted } = parseDur(d);
    const dot = dotted ? '<dot/>' : '';
    if (notes === 'r') {
      xml += `<note><rest/><duration>${dur}</duration><voice>${voice}</voice><type>${type}</type>${dot}<staff>${staff}</staff></note>`;
    } else {
      const ps = notes.split('+');
      if (fing.length > ps.length) throw new Error(`${where}: 운지 개수가 음보다 많음 "${tok}"`);
      const pending = tieState.get(voice) || new Set();
      const next = new Set();
      ps.forEach((p, i) => {
        const stop = pending.has(p);
        const ties = (stop ? '<tie type="stop"/>' : '') + (tieStart ? '<tie type="start"/>' : '');
        const tied = (stop ? '<tied type="stop"/>' : '') + (tieStart ? '<tied type="start"/>' : '');
        const f = fing[i] && fing[i] !== '-'
          ? `<technical><fingering placement="${place}">${fing[i]}</fingering></technical>` : '';
        const notations = tied || f ? `<notations>${tied}${f}</notations>` : '';
        xml += `<note>${i ? '<chord/>' : ''}${pitchXml(p)}<duration>${dur}</duration>${ties}<voice>${voice}</voice><type>${type}</type>${dot}<staff>${staff}</staff>${notations}</note>`;
        if (tieStart) next.add(p);
      });
      tieState.set(voice, next);
    }
    total += dur;
  }
  if (total !== measureLen) throw new Error(`${where}: 박자 합계 ${total} ≠ ${measureLen}  "${src}"`);
  return xml;
}

export function build(piece, workTitle) {
  const [beats, beatType] = piece.time;
  const mLen = beats * DIV * (4 / beatType);
  const tieState = new Map();
  const body = piece.measures.map(([rh, lh, opt = {}], i) => {
    const where = `${workTitle} ${i + 1}마디`;
    let xml = '';
    if (opt.rs) xml += '<barline location="left"><bar-style>heavy-light</bar-style><repeat direction="forward"/></barline>';
    if (i === 0) {
      xml += `<attributes><divisions>${DIV}</divisions><key><fifths>0</fifths></key><time><beats>${beats}</beats><beat-type>${beatType}</beat-type></time><staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>G</sign><line>2</line></clef></attributes>`;
      const words = piece.tempo ? `<direction-type><words font-weight="bold">${piece.tempo}</words></direction-type>` : '<direction-type><words/></direction-type>';
      xml += `<direction placement="above">${words}<staff>1</staff><sound tempo="${piece.bpm}"/></direction>`;
    }
    const parts = [];
    rh.split('||').forEach((v, k) => parts.push(voiceXml(v, 1, 1 + k, mLen, `${where} 오른손`, tieState)));
    lh.split('||').forEach((v, k) => parts.push(voiceXml(v, 2, 5 + k, mLen, `${where} 왼손`, tieState)));
    xml += parts.join(`<backup><duration>${mLen}</duration></backup>`);
    if (opt.re) xml += '<barline location="right"><bar-style>light-heavy</bar-style><repeat direction="backward"/></barline>';
    return `<measure number="${i + 1}">${xml}</measure>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
<work><work-title>${workTitle}</work-title></work>
<identification><creator type="composer">Carl Czerny</creator></identification>
<part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list>
<part id="P1">
${body}
</part>
</score-partwise>`;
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
  const indexPath = 'public/scores/index.json';
  const index = JSON.parse(readFileSync(indexPath, 'utf8')).filter((e) => !e.file.startsWith(`${folder}/`));
  const all = [...index, ...entries].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  writeFileSync(indexPath, JSON.stringify(all, null, 2));
  console.log(`${group}: ${pieces.length}곡 생성 —`, pieces.map((p) => `No.${p.no}(${p.measures.length}마디)`).join(', '));
}
