// 샘플 MusicXML 생성기 (퍼블릭 도메인 곡을 직접 편곡)
// 실행: node scripts/make-samples.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const DIV = 2; // quarter = 2 divisions
const TYPES = { 1: 'eighth', 2: 'quarter', 3: 'quarter', 4: 'half', 6: 'half', 8: 'whole' };

function note(pitch, dur, staff, voice, { chord = false } = {}) {
  const dot = dur === 3 || dur === 6 ? '<dot/>' : '';
  if (pitch === 'R') {
    return `<note><rest/><duration>${dur}</duration><voice>${voice}</voice><type>${TYPES[dur]}</type>${dot}<staff>${staff}</staff></note>`;
  }
  const m = pitch.match(/^([A-G])(#|b)?(\d)$/);
  const alter = m[2] === '#' ? '<alter>1</alter>' : m[2] === 'b' ? '<alter>-1</alter>' : '';
  return `<note>${chord ? '<chord/>' : ''}<pitch><step>${m[1]}</step>${alter}<octave>${m[3]}</octave></pitch><duration>${dur}</duration><voice>${voice}</voice><type>${TYPES[dur]}</type>${dot}<staff>${staff}</staff></note>`;
}

// rh/lh: 마디별 배열, 각 원소는 [pitch | [pitch,...], dur]
function score(title, composer, rh, lh, fingeringNote = '') {
  const measures = rh.map((r, i) => {
    const attrs = i === 0
      ? `<attributes><divisions>${DIV}</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time><staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes><direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>90</per-minute></metronome></direction-type><staff>1</staff><sound tempo="90"/></direction>`
      : '';
    const part = (items, staff, voice) => items.map(([p, d]) => Array.isArray(p)
      ? p.map((pp, k) => note(pp, d, staff, voice, { chord: k > 0 })).join('')
      : note(p, d, staff, voice)).join('');
    const total = r.reduce((s, [, d]) => s + d, 0);
    return `<measure number="${i + 1}">${attrs}${part(r, 1, 1)}<backup><duration>${total}</duration></backup>${part(lh[i], 2, 5)}</measure>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">
<score-partwise version="3.1">
<work><work-title>${title}</work-title></work>
<identification><creator type="composer">${composer}</creator></identification>
<part-list><score-part id="P1"><part-name>Piano</part-name></score-part></part-list>
<part id="P1">
${measures}
</part>
</score-partwise>`;
}

// 1) 환희의 송가 (Beethoven, 쉬운 편곡)
const q = 2, h = 4, w = 8, dq = 3, e = 1;
const odeRH = [
  [['E4', q], ['E4', q], ['F4', q], ['G4', q]],
  [['G4', q], ['F4', q], ['E4', q], ['D4', q]],
  [['C4', q], ['C4', q], ['D4', q], ['E4', q]],
  [['E4', dq], ['D4', e], ['D4', h]],
  [['E4', q], ['E4', q], ['F4', q], ['G4', q]],
  [['G4', q], ['F4', q], ['E4', q], ['D4', q]],
  [['C4', q], ['C4', q], ['D4', q], ['E4', q]],
  [['D4', dq], ['C4', e], ['C4', h]],
];
const odeLH = [
  [[['C3', 'G3'], w]],
  [[['B2', 'G3'], w]],
  [[['C3', 'G3'], w]],
  [['G2', h], ['G2', h]],
  [[['C3', 'G3'], w]],
  [[['B2', 'G3'], w]],
  [[['C3', 'G3'], w]],
  [['G2', h], ['C3', h]],
];

// 2) C장조 스케일 (양손 한 옥타브 상행·하행)
const up = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const scaleNotes = (oct) => [...up.map(n => n + oct), 'C' + (oct + 1), ...[...up].reverse().map(n => n + oct)];
const rhS = scaleNotes(4), lhS = scaleNotes(3);
const chunk = (arr) => { const out = []; for (let i = 0; i < arr.length; i += 4) out.push(arr.slice(i, i + 4).map(p => [p, q])); return out; };
const scaleRH = chunk(rhS), scaleLH = chunk(lhS);
// 마지막 마디를 온음표로 채우기
const fill = (m) => { const used = m.reduce((s, [, d]) => s + d, 0); if (used < w) m.push(['R', w - used]); return m; };
scaleRH.forEach(fill); scaleLH.forEach(fill);

mkdirSync('public/scores', { recursive: true });
writeFileSync('public/scores/ode-to-joy.musicxml', score('Ode to Joy (easy)', 'L. v. Beethoven', odeRH, odeLH));
writeFileSync('public/scores/c-major-scale.musicxml', score('C Major Scale', 'Exercise', scaleRH, scaleLH));
writeFileSync('public/scores/index.json', JSON.stringify([
  { file: 'ode-to-joy.musicxml', title: '환희의 송가 (쉬운 편곡)', level: 1 },
  { file: 'c-major-scale.musicxml', title: 'C장조 스케일 (양손)', level: 1 },
], null, 2));
console.log('samples written');
