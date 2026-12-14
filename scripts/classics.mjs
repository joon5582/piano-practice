// 명곡 (퍼블릭 도메인) → MusicXML
// 음·리듬은 각 곡의 옛 판본(퍼블릭 도메인) 스캔을 보고 옮김. 출처는 곡마다 적어 둠.
// 실행 (app 폴더에서): node scripts/classics.mjs   — 표기법은 musicxml.mjs 참고
import { RE, RS, rep, writePieces } from './musicxml.mjs';

const EASY = { group: '명곡 (입문)', order: 3, level: 1 };
const MID = { group: '명곡 (초중급)', order: 4, level: 2 };

// ---------- 페촐트(전 바흐): 미뉴에트 G장조 BWV Anh.114 ----------
// 출처: Bach-Gesellschaft Ausgabe Bd.43.2 (Leipzig: Breitkopf & Härtel, 1894), IMSLP #532968
// 원본은 오른손이 소프라노 음자리표 → 높은음자리표로 옮김. 운지 없음(원본에 없음)
const minuetG = {
  ...EASY, id: 'bach-minuet-g', title: '바흐(페촐트) - 미뉴에트 G장조 (BWV Anh.114)',
  work: 'Minuet in G major, BWV Anh.114', composer: 'Christian Petzold (attr. J.S. Bach)',
  time: [3, 4], key: 1, clefs: ['G', 'F'], bpm: 100, tempo: 'Menuet', beam: 3, // 원본처럼 한 마디 8분음표를 한 빔으로
  measures: [
    ['d5:q g4:e a4:e b4:e c5:e', 'g3+b3+d4:h a3:q'],
    ['d5:q g4:q g4:q', 'b3:h.'],
    ['e5:q c5:e!mo d5:e e5:e f#5:e', 'c4:h.'],
    ['g5:q g4:q g4:q', 'b3:h.'],
    ['c5:q!mo d5:e c5:e b4:e a4:e', 'a3:h.'],
    ['b4:q c5:e b4:e a4:e g4:e', 'g3:h.'],
    ['f#4:q g4:e a4:e b4:e g4:e', 'd4:q b3:q g3:q'],
    ['a/b4:e a4:h.', 'd4:q d3:e c4:e b3:e a3:e'],
    ['d5:q g4:e a4:e b4:e c5:e', 'b3:h a3:q'],
    ['d5:q g4:q g4:q', 'g3:q b3:q g3:q'],
    ['e5:q c5:e!mo d5:e e5:e f#5:e', 'c4:h.'],
    ['g5:q g4:q g4:q', 'b3:q c4:e b3:e a3:e g3:e'],
    ['c5:q!mo d5:e c5:e b4:e a4:e', 'a3:h f#3:q'],
    ['b4:q c5:e b4:e a4:e g4:e', 'g3:h b3:q'],
    ['a4:q b4:e a4:e g4:e f#4:e', 'c4:q d4:q d3:q'],
    ['g4:h.', 'g3:h g2:q', RE],
    ['b5:q g5:e a5:e b5:e g5:e', 'g3:h.', RS],
    ['a5:q d5:e e5:e f#5:e d5:e', 'f#3:h.'],
    ['g5:q e5:e f#5:e g5:e d5:e', 'e3:q g3:q e3:q'],
    ['c#5:q b4:e c#5:e a4:q', 'a3:h a2:q'],
    ['a4:e b4:e c#5:e d5:e e5:e f#5:e', 'a3:h.'],
    ['g5:q f#5:q e5:q', 'b3:q d4:q c#4:q'],
    ['f#5:q a4:q c#5:q', 'd4:q f#3:q a3:q'],
    ['d5:h.', 'd4:q d3:q cn4:q'],
    ['d5:q g4:e f#4:e g4:q', 'r:q d4:h || b3:h b3:q'],
    ['e5:q g4:e f#4:e g4:q', 'r:q e4:h || c4:h c4:q'],
    ['d5:q c5:q b4:q', 'b3:q a3:q g3:q'],
    ['a4:e g4:e f#4:e g4:e a4:q', 'd4:h r:q'],
    ['d4:e e4:e f#4:e g4:e a4:e b4:e', 'r:q r:q f#3:q || d3:h.'],
    ['c5:q b4:q!pr a4:q', 'e3:q g3:q f#3:q'],
    ['b4:e d5:e g4:q f#4:q', 'g3:q b2:q d3:q'],
    ['b3+d4+g4:h.', 'g3:q d3:q g2:q', RE],
  ],
};

// ---------- 페촐트(전 바흐): 미뉴에트 G단조 BWV Anh.115 ----------
// 출처: 같은 BG Bd.43.2 p.26 (V. Menuet), IMSLP #02320
// 원본 조표는 플랫 1개(옛 표기) → 지금 쓰는 플랫 2개로 바꾸고, 원본에서 임시표 없는 E는 제자리 E(en)로 적음
const minuetGm = {
  ...EASY, id: 'bach-minuet-gm', title: '바흐(페촐트) - 미뉴에트 G단조 (BWV Anh.115)',
  work: 'Minuet in G minor, BWV Anh.115', composer: 'Christian Petzold (attr. J.S. Bach)',
  time: [3, 4], key: -2, clefs: ['G', 'F'], bpm: 100, tempo: 'Menuet', beam: 3,
  measures: [
    ['bb5:q a5:q g5:q', 'g3:h.'],
    ['a5:q d5:q d5:q', 'f3:h.'],
    ['g5:q g4:e a4:e bb4:e c5:e', 'eb3:h.'],
    ['d5:h.', 'd3:q d4:e c4:e bb3:e a3:e'],
    ['eb5:q f5:e eb5:e d5:e c5:e', 'g3+bb3:h a3:q'],
    ['d5:q eb5:e d5:e c5:e bb4:e', 'bb3:h g3:q'],
    ['c5:q d5:e c5:e bb4:e c5:e', 'a3:q f#3:q g3:q'],
    ['a4:h.!pr', 'd3:q d4:e c4:e bb3:e a3:e'],
    ['bb5:q a5:q!pr g5:q', 'g3:h.'],
    ['a5:q d5:q d5:q', 'f3:h.'],
    ['g5:q g4:e a4:e bb4:e c5:e', 'eb3:h.'],
    ['d5:h.', 'd3:q d4:e c4:e bn3:e a3:e'],
    ['f5:q!mo g5:e f5:e eb5:e d5:e', 'd4:h. || bn3:h g3:q'],
    ['eb5:q f5:e eb5:e d5:e c5:e', 'c4:q a3:q f3:q'],
    ['d5:q g5:q c5:q!pr', 'bb3:q eb3:q f3+a3:q'],
    ['d4+f4+bb4:h.', 'bb3:q bb2:h', RE],
    ['d5:q bb4:e c5:e d5:e en5:e', 'bb3:h.', RS],
    ['f5:q g5:q a5:q', 'a3:q g3:q f3:q'],
    ['bb5:q g5:e a5:e bb5:e g5:e', 'g3:q en3:q c3:q'],
    ['a5:q g5:e a5:e f5:q', 'f3:h r:q'],
    ['f4:e g4:e a4:e bb4:e c5:e d5:e', 'a3:q g3:q f3:q'],
    ['eb5:q d5:q!mo c5:q', 'g3:q f3:q eb3:q'],
    ['f5:q bb4:q a4:q', 'd3:q eb3:q f3:q'],
    ['bb4:h.', 'bb2:q d4:q c4:q'],
    ['g4:q d5:e c5:e d5:q', 'bn3+d4:h.'],
    ['g4:q eb5:e d5:e eb5:q', 'c4:h.'],
    ['g4:e d5:e f#4:e c5:e g4:e bb4:e', 'bb3:q a3:q g3:q'],
    ['a4:h r:q', 'd4:q a3:e g3:e f#3:e en3:e'],
    ['d4:e en4:e f#4:e g4:e a4:e bb4:e', 'd3:h r:q'],
    ['c5:q bb4:q a4:q', 'eb3:q d3:q c3:q'],
    ['bb4:e!pr c5:s d5:s g4:q f#4:q', 'bb2:q c3:q d3:q'],
    ['bb3+d4+g4:h.', 'g3:q g2:h', RE],
  ],
};

// ---------- 모차르트: '반짝반짝 작은 별' 변주곡 K.265 주제 ----------
// 출처: Mozarts Werke Serie 21 No.6 (Leipzig: Breitkopf & Härtel, 1878), IMSLP #24784. 운지 없음(원본에 없음)
const twinkle = {
  ...EASY, id: 'mozart-k265-theme', title: '모차르트 - 반짝반짝 작은 별 변주곡 주제 (K.265)',
  work: '12 Variations on "Ah, vous dirai-je, Maman", K.265 — Thema', composer: 'W. A. Mozart',
  time: [2, 4], key: 0, clefs: ['G', 'F'], bpm: 100, tempo: 'Thema',
  measures: [
    ['%mf c5:q c5:q', 'c3:q c4:q'],
    ['g5:q g5:q', 'e4:q c4:q'],
    ['a5:q a5:q', 'f4:q c4:q'],
    ['g5:q g5:q', 'e4:q c4:q'],
    ['f5:q f5:q', 'd4:q b3:q'],
    ['e5:q e5:q', 'c4:q a3:q'],
    ['d5:q d5:e. e5:s', 'f3:q g3:q'],
    ['c5:h', 'c3:h', RE],
    ['g5:q g5:q', 'e4:q g3:q', RS],
    ['f5:q f5:q', 'd4:q g3:q'],
    ['e5:q e5:q', 'c4:q g3:q'],
    ['d5:q d5:q', 'b3:q g3:q'],
    ['g5:q g5:q', 'e4:q g3:q'],
    ['f5:q f5:q', 'd4:q g3:q'],
    ['e5:q a/f5:s a/e5:s a/d5:s e5:e. f5:s', 'c4:q c4:e. d4:s'],
    ['e5:q d5:q', 'c4:q b3:q || g3:h'],
    ['c5:q c5:q', 'c3:q c4:q'],
    ['g5:q g5:q', 'e4:q c4:q'],
    ['a5:q a5:q', 'f4:q c4:q'],
    ['g5:q g5:q', 'e4:q c4:q'],
    ['f5:q f5:q', 'd4:q b3:q'],
    ['e5:q e5:q', 'c4:q a3:q'],
    ['d5:q a/e5:s a/d5:s a/c5:s d5:e. e5:s', 'f3:q g3:q'],
    ['c5:h', 'c3:h', RE],
  ],
};

// ---------- 슈만: 즐거운 농부 Op.68-10 ----------
// 출처: Album für die Jugend, 2판 (Hamburg: Schuberth, 1849), IMSLP #300406. 운지·페달 없음(원본에 없음)
const farmerA = {
  m1: ['r:e c4+f4+a4:e c4+f4+a4:e r:e r:e f4+a4+c5:e f4+a4+c5:e r:e', 'f3:q. a3:e c4:q. f3:e'],
  m2: ['r:e f4+bb4+d5:e bb4+d5:e r:e r:e f4+a4+c5:e f4+a4+c5:e r:e', 'bb3:e d4:e f4:e d4:e c4:q. a3:e'],
  m3: ['r:e e4+bb4+c5:e e4+bb4+c5:q r:e c4+f4+a4:e c4+f4+a4:q', 'bb3:e g3:e c3:e bb3:e a3:e f3:e c3:e a3:e'],
};
const farmerB = [
  ['bb4:q.!ac a4:e g4:q. c4:e || r:e c4+e4:e c4+e4:e r:e r:e bb3+c4:e bb3+c4:e r:e', 'g3:q.!ac f3:e e3:q. c3:e'],
  ['bb4:e!ac a4:e!st g4:e!st f4:e!st g4:q. %f c4:e || r:e c4:e c4:e bn3:e r:e c4:e c4:e r:e', 'g3:e!ac f3:e!st e3:e!st d3:e!st e3:q. %f c3:e'],
  ['f4:q. a4:e c5:q. f4:e || r:e a3+c4:e a3+c4:e r:e r:e f4+a4:e f4+a4:e r:e', 'f3:q. a3:e c4:q. f3:e'],
  ['bb4:e d5:e f5:e d5:e c5:q. r:e || r:e f4+bb4:e r:e f4+bb4:e r:e f4+a4:e f4+a4:e r:e', 'bb3:e d4:e f4:e d4:e c4:q. a3:e'],
  ['r:e e4+bb4+c5:e e4+bb4+c5:q r:e c4+f4+a4:e c4+f4+a4:e c4+f4+a4:e', farmerA.m3[1]],
];
const farmer = {
  ...EASY, id: 'schumann-happy-farmer', title: '슈만 - 즐거운 농부 (Op.68-10)',
  work: 'Album für die Jugend, Op.68 — No.10 Fröhlicher Landmann', composer: 'Robert Schumann',
  time: [4, 4], key: -1, clefs: ['G', 'F'], bpm: 100, tempo: 'Frisch und munter',
  beam: 2, // 원본처럼 반 마디 안에서 8분음표 묶음
  measures: [
    ['r:e', '%f c3:e', { beats: 0.5 }],
    farmerA.m1, farmerA.m2, farmerA.m3,
    ['r:e c4+g4:e r:e f4+g4+bn4:e r:e e4+g4+c5:e e4+g4+c5:q', 'e3:q d3:q c3:q r:e %f c3:e'],
    farmerA.m1, farmerA.m2, farmerA.m3,
    ['r:e c4+g4:e r:e f4+g4+bn4:e r:e e4+g4+c5:e e4+g4+c5:e c4:e', 'e3:q d3:q c3:q r:e c3:e'],
    ...farmerB,
    ['r:e d4+g4:e r:e bb3+c4:e r:e a3+c4+f4:e a3+c4+f4:e c4:e', 'bb2+g3:q c3+e3:q f3:q r:e c3:e'],
    ...farmerB,
    ['r:e d4+g4:e r:e bb3+c4:e r:e a3+c4+f4:e a3+c4+f4:e r:e', 'bb2+g3:q c3+e3:q f3:q r:q', { fin: true }],
  ],
};

// ---------- 슈만: 용감한 기수(거친 기수) Op.68-8 ----------
// 출처: 같은 Schuberth 1849판 p.8 (IMSLP #300406). 운지·페달 없음(원본에 없음)
// 왼손 음자리표가 원본처럼 높은음/낮은음을 오감
const riderA = [
  ['a4:e!st e4:e!st a4:e!st c5:e!st a4:e!st c5:e!st', 'a3+c4:e!st r:e r:e a3+c4+e4:e!st r:e r:e', { clef2: 'G' }],
  ['%sf e5:e c5:e f5:e!st e5:e!st c5:e!st a4:e!st', 'a3+c4+e4:q a3+d4+f4:e a3+c4+e4:e r:e r:e'],
  ['%sf b4:e g#4:e c5:e!st b4:e!st g#4:e!st e4:e!st', 'e3+g#3+b3:q e3+a3+c4:e e3+g#3+b3:e r:e r:e', { clef2: 'F' }],
];
const riderAEnd = ['a4:e!st e4:e!st g#4:e!st a4:e!st r:e', 'a3+c4:e!st r:e e3+b3:e!st a3+c4:e!st r:e'];
const riderA8 = [
  ...riderA,
  ['a4:e!st e4:e!st c5:e!st b4:e!st r:e e4:e!st', 'a3+c4:e!st r:e a3+c4:e!st e3+g#3+b3:e!st r:e r:e'],
  ...riderA,
];
const riderB = [
  ['c4+f4+a4:e!st r:e r:e c4+f4+a4:e!st r:e r:e', 'f3:e!st c3:e!st f3:e!st a3:e!st f3:e!st a3:e!st'],
  ['f4+a4:q f4+a4:e f4+a4:e r:e r:e', '%sf c4:e a3:e d4:e!st c4:e!st a3:e!st f3:e!st'],
  ['e4+g4+c5:q e4+g4+c5:e e4+g4+c5:e r:e r:e', '%sf g3:e e3:e a3:e!st g3:e!st e3:e!st c3:e!st'],
];
const rider = {
  ...EASY, id: 'schumann-wild-rider', title: '슈만 - 용감한 기수 (Op.68-8)',
  work: 'Album für die Jugend, Op.68 — No.8 Wilder Reiter', composer: 'Robert Schumann',
  time: [6, 8], key: 0, clefs: ['G', 'F'], bpm: 120, tempo: '', // 원본에 빠르기 표시 없음
  measures: [
    ['%mf e4:e!st', 'r:e', { beats: 0.5 }],
    ...riderA8,
    [...riderAEnd, { beats: 2.5, re: true }],
    ['r:e', 'c3:e!st', { beats: 0.5, cont: true }],
    ...riderB,
    ['f4+a4+c5:e!st a4:e!st f4:e!st e4+g4:e!st r:e r:e', 'f3:e!st c3:e!st a3:e!st c3+g3:e!st r:e c3:e!st'],
    ...riderB,
    ['c4+f4+a4:e!st r:e c4+g4:e!st f4:e!st r:e', 'f3:e!st c3:e!st e3:e!st f3:e!st r:e', { beats: 2.5, dbl: true }],
    ['%mf e4:e!st', 'r:e', { beats: 0.5, cont: true }],
    ...riderA8,
    [...riderAEnd, { beats: 2.5, fin: true }],
  ],
};

// ---------- 부르크뮐러: 25개의 연습곡 Op.100 ----------
// 출처: 초판 (Paris: Benoît aîné, 1851, Plate 410.B), IMSLP #888592. 운지는 초판에 있는 작곡가 운지
// 셈여림 쐐기(<, >)는 표기 못 해서 뺐음. 마디 중간 음자리표 바뀜은 마디 처음으로 옮김
const candeurRun = 'f5:e@5 d5:e c5:e b4:e f5:e d5:e c5:e b4:e';
const candeurLH = 'g3:e@5 b3:e c4:e d4:e g3:e b3:e c4:e d4:e';
const candeurLH2 = 'g3:e@5 a3:e b3:e c4:e d4:e@1 c4:e@2 e4:e@1 c4:e@2';
const candeur = {
  ...EASY, id: 'burgmuller-candeur', title: '부르크뮐러 - 순진한 마음 (Op.100-1)',
  work: '25 Études faciles et progressives, Op.100 — No.1 La candeur', composer: 'Friedrich Burgmüller',
  time: [4, 4], key: 0, clefs: ['G', 'F'], bpm: 152, tempo: 'Allegro moderato',
  measures: [
    ['%p $dolce g5:e@5 e5:e@3 d5:e c5:e g5:e e5:e d5:e c5:e', 'c3+e3+g3:w'],
    ['c6:e@5 a5:e g5:e f5:e c6:e a5:e g5:e f5:e@1', 'c3+f3+a3:w'],
    ['g5:e@5 e5:e d5:e c5:e@1 b4:e@2 c5:e@1 e5:e@3 f5:e', 'c3+e3+g3:w~'],
    ['g5:e@5 e5:e d5:e c5:e@1 b4:e@2 c5:e@1 d5:e e5:e', 'c3+e3+g3:w'],
    ['%cresc g5:e@5 f5:e e5:e d5:e g5:e f5:e e5:e d5:e', 'b2+f3+g3:w'],
    ['f5:e@4 e5:e d5:e c5:e f5:e e5:e d5:e c5:e@1', 'c3+e3+g3:w'],
    ['b4:e@3 a4:e@2 c5:e@4 b4:e d5:e c5:e b4:e a4:e', 'd3+f#3+c4:w'],
    ['g4:e b4:e c5:e d5:e g4:q r:q', 'g3+b3:h~ g3+b3:q r:q', RE],
    [`%p ${candeurRun}`, candeurLH, RS],
    ['c5+e5:w@24', candeurLH2],
    [candeurRun, candeurLH],
    ['c5+e5:w@24', candeurLH2],
    ['g5:h@5 f#5:h || r:e eb5:e d5:e c5:e r:e eb5:e d5:e c5:e', 'a3:h a3+c4:h'],
    ['%sf a5:e@5 g5:e c5:e@1 d5:e@2 f5:e@5 e5:e@4 g4:e@1 a4:e@2', 'g3+c4+e4:w'],
    ['%p $dolce_e_poco_riten. c5:e@4 b4:e g4:e a4:e c5:e@4 b4:e@1 e5:e@5 d5:e@4', 'g3+f4:h g3+f4:h', { clef2: 'G' }],
    ['c5:h~ c5:q r:q', 'c4:e@5 e4:e f4:e g4:e c4:q r:q', { ending: [1, 'single'], re: true }],
    ['c5:e@3 b4:e@2 c5:e@1 d5:e e5:e f5:e g5:e c5:e@1', 'c4+e4:h r:h', { ending: [2, 'single-open'] }],
    [`${candeurRun.slice(0, -4)}b4:e@1`, 'c4+f4+ab4:h@521 c4+f4+ab4:h'],
    ['c5:e@3 b4:e@2 c5:e@1 d5:e e5:e f5:e g5:e c5:e', 'c4+e4+g4:w@531'],
    [candeurRun, 'c4+f4+ab4:h c4+f4+ab4:h'],
    ['c5:q r:q r:h', 'c4+e4+g4:q r:q %p c3:e@5 e3:e f3:e g3:e', { clef2: 'F' }],
    ['$dim._e_poco_riten. g4+c5+e5:h r:h', 'c3:h c3:e e3:e f3:e g3:e~'],
    ['%pp e4+c5:w', 'c3+g3:w', { fin: true }],
  ],
};

const ACE = 'a3+c4+e4:q a3+c4+e4:q';
const ADF = 'a3+d4+f4:q a3+d4+f4:q';
const ADE = 'a3+d4+e4:q a3+d4+e4:q';
const B2 = { beam: 2 }; // 원본처럼 8분음표 네 개를 한 빔으로
const arabesque = {
  ...EASY, id: 'burgmuller-arabesque', title: '부르크뮐러 - 아라베스크 (Op.100-2)',
  work: '25 Études faciles et progressives, Op.100 — No.2 Arabesque', composer: 'Friedrich Burgmüller',
  time: [2, 4], key: 0, clefs: ['G', 'F'], bpm: 152, tempo: 'Allegro scherzando',
  measures: [
    ['R', '%p a3+c4+e4:q!st a3+c4+e4:q!st'],
    ['R', 'a3+c4+e4:q!st a3+c4+e4:q!st'],
    ['%p $legg. a4:s@1 b4:s c5:s b4:s a4:e!st r:e', ACE, RS],
    ['a4:s b4:s c5:s d5:s e5:e!st r:e', ACE],
    ['%cresc d5:s@1 e5:s f5:s g5:s a5:e!st r:e', ADF],
    ['a5:s@1 b5:s c6:s d6:s e6:e!st r:e', ACE],
    ['r:e e5:e@3!st e5:e f5:e', 'g3+c4+e4:q@521 g3+c4+e4:q', B2],
    ['d5:e!st r:e d5:q~!ac', 'g3+b3+f4:q g3+b3+f4:q'],
    ['d5:e g5:e d5:e e5:e', 'g3+b3+f4:q g3+b3+f4:q', B2],
    ['c5:e!st r:e %sf e5:q@5', 'c4+e4:e!st r:e e4:q', { ending: [1, 'single'], re: true }],
    ['c5:q c6:e!st r:e', 'c4+e4:q. r:e', { ending: [2, 'single-open'] }],
    ['%f e5:q.@5 b4:e', 'g#3:s@3 a3:s b3:s a3:s g#3:e!st r:e', RS],
    ['c5:q. a4:e', 'a3:s@5 b3:s c4:s d4:s e4:e!st r:e'],
    ['e5:q. b4:e', 'g#3:s@3 a3:s b3:s a3:s g#3:e!st r:e'],
    ['c5:q. a4:e', 'a3:s@5 b3:s c4:s d4:s e4:e!st r:e'],
    ['a5:q.!ac e5:e', 'c#4:s@3 d4:s e4:s d4:s c#4:e!st r:e'],
    ['f5:q.@3 e5:e', 'd4:s@5 e4:s f4:s g4:s a4:e g4:e@2', { clef2: 'G' }],
    ['$dimin._e_poco_rall. d5:e@1 c5:e@3 b4:e a4:e', 'f4:e@1 e4:e d4:e d#4:e@2', B2],
    ['g#4:q@2 e5:q@5', 'e4:e@1 d4:e c4:e b3:e', B2],
    ['%p a4:s@1 b4:s c5:s b4:s a4:e!st r:e', ACE, { clef2: 'F', tempo: ['In Tempo'] }],
    ['a4:s b4:s c5:s d5:s e5:e!st r:e', ACE],
    ['%cresc d5:s@1 e5:s f5:s g5:s a5:e!st r:e', ADF],
    ['a5:s@1 b5:s c6:s d6:s e6:e!st r:e', ACE],
    ['%p $dolce r:e b4:e@2!st b4:e c5:e', ADE, B2],
    ['a4:q e5:q~!ac', ACE],
    ['e5:e b4:e!st b4:e c5:e', ADE, B2],
    ['a4:h', ACE, { ending: [1, 'single'], re: true }],
    ['a4:s b4:s c5:s b4:s a4:e!st r:e', ACE, { ending: [2, 'single-open'] }],
    ['%cresc d5:s@1 e5:s f5:s g5:s a5:e!st r:e', ADF],
    ['a5:s@1 b5:s c6:s b5:s a5:e!st r:e', ACE],
    ['d6:s@1 e6:s f6:s g6:s a6:e!st r:e', ADF],
    ['%f $Risoluto e4:s d4:s c4:s b3:s a3:e!st r:e', 'e3:s d3:s c3:s b2:s a2:e!st r:e'],
    ['%sf c5+a5:h!fe', 'a3+e4:h!fe', { fin: true }],
  ],
};

// ---------- 클레멘티: 소나티네 Op.36-1, 1악장 ----------
// 출처: Sei Sonatine Op.36 (Milano: Ricordi, 19세기 초, Plate 1118), IMSLP #173510. 운지는 이 판에 있는 클레멘티 운지
// (얼룩 때문에 확실히 안 읽히는 운지는 뺐음). 2부 처음 왼손 F4·E♭4는 원본에선 오른손 보표에 적혀 있음
const clementi1 = {
  ...MID, id: 'clementi-op36-1', title: '클레멘티 - 소나티네 Op.36-1 1악장',
  work: 'Sonatina Op.36 No.1 — I. Allegro', composer: 'Muzio Clementi',
  time: [4, 4], key: 0, clefs: ['G', 'F'], bpm: 132, tempo: 'Allegro',
  measures: [
    ['%f c5:q@2 e5:e@4 c5:e@2 g4:q@1 g4:q@1', 'c3:q r:q r:h'],
    ['c5:q@2 e5:e@4 c5:e@2 g4:q@1 g5:q@5', 'c3:q r:q r:h'],
    ['f5:e@4 e5:e@3 d5:e@2 c5:e@1 b4:e@2 c5:e@3 b4:e c5:e', 'c3:q r:q c3:q r:q'],
    ['d5:e@5 c5:e@4 b4:e a4:e g4:q r:q', 'g2:q r:q g3:e@5 f3:e@4 e3:e@3 d3:e'],
    ['%p c5:q@2 e5:e@4 c5:e g4:q g4:q', 'c3:q r:q r:h'],
    ['e5:q@3 g5:e@5 e5:e@3 c5:q@1 e5:e@4 c5:e@2', 'c4:q r:q r:q f#3:q@2'],
    ['d5:e@4 b4:e@2 c5:e@4 a4:e@2 b4:e@4 g4:e@2 a4:e@4 f#4:e@2', 'g3:q@1 c3:q@4 d3:q@1 d2:q@5'],
    ['g4:e@1 a4:e b4:e c5:e@1 d5:e@2 e5:e f#5:e g5:e', 'g2:q r:q r:h'],
    ['a4:q@1 a5:q@5 a5:q@5 a5:q@5', 'f#3:e d4:e a3:e d4:e f#3:e d4:e a3:e d4:e'],
    ['b4:e@1 c5:e d5:e e5:e@1 f#5:e g5:e a5:e b5:e', 'g3:q r:q r:h'],
    ['c5:q c6:q c6:q c6:q', 'a3:e d4:e c4:e d4:e a3:e d4:e c4:e d4:e'],
    ['d5:e@1 g5:e@2 b5:e@3 d6:e@5 c6:e@4 b5:e@3 a5:e@2 g5:e@1', 'b3:q r:q r:h'],
    ['f#5:e@3 e5:e@2 g5:e@4 f#5:e@3 a5:e@5 g5:e@4 f#5:e@3 e5:e@2', 'c4:q r:q c3:q r:q'],
    ['e5:e@4 d5:e@3 c5:e@2 b4:e@1 d5:e@5 c5:e@4 b4:e@3 a4:e@2', 'd3:q r:q d2:q r:q'],
    ['g4:h@1 r:h', 'g2:e@5 b2:e@4 d3:e@2 g3:e g2:q@5 r:q', RE],
    ['%p b4:q@2 d5:e@4 b4:e g4:q g4:q', 'f4:w', RS],
    ['c5:q@2 eb5:e@4 c5:e g4:q g5:q@5', 'eb4:w'],
    ['f5:q@4 d5:q@2 eb5:q@3 c5:q@1', 'b3:h@4 c4:h@3'],
    ['b4:e@2 c5:e@3 d5:e b4:e g4:q g4:q', 'g3:h r:h'],
    ['%f g5:e g4:e g5:e g4:e g5:e g4:e g5:e g4:e', 'f4:q@1 g3:q d4:q@1 g3:q'],
    ['g5:e g4:e g5:e g4:e g5:e g4:e g5:e g4:e', 'eb4:q@2 g3:q c4:q@1 g3:q'],
    ['d5:e@3 eb5:e@4 f5:e@5 d5:e@3 f5:e@5 eb5:e@4 d5:e@3 c5:e@2', 'b3:q@3 r:q c4:q@2 r:q'],
    ['b4+g5:q r:q r:h', 'g3:q@1 g2:q g3:e f3:e e3:e d3:e'],
    ['%p c5:q@2 e5:e@4 c5:e@2 g4:q@1 g4:q@1', 'c3:q r:q r:h'],
    ['c5:q@2 e5:e c5:e g4:q g5:q', 'c3:q r:q r:h'],
    ['f5:e e5:e d5:e c5:e b4:e c5:e b4:e c5:e', 'c3:q r:q c3:q r:q'],
    ['d5:e@5 c5:e b4:e a4:e g4:q r:q', 'g2:q@4 r:q g2:e f2:e e2:e d2:e'],
    ['c5:q@2 g4:e@1 c5:e@2 e5:q@4 e5:q@4', 'c2:q r:q r:h'],
    ['e5:q@2 c5:e@1 e5:e@2 g5:q@3 c6:q@5', 'c3:q r:q r:h'],
    ['e5+g5:q@13 d5+f5:q@13 c5+e5:q@13 b4+d5:q@13', 'g3:q@1 r:q g2:q r:q'],
    ['%f c5:e@1 d5:e@2 e5:e@3 f5:e@1 g5:e@2 a5:e b5:e c6:e', 'c3:q r:q r:h'],
    ['d5:q d6:q d6:q d6:q', 'b2:e@5 g3:e d3:e@3 g3:e b2:e g3:e d3:e g3:e'],
    ['e5:e@1 f5:e@2 g5:e@3 a5:e@1 b5:e@2 c6:e d6:e e6:e', 'c3:q@4 r:q r:h'],
    ['f5:q f6:q f6:q f6:q', 'd3:e@4 g3:e f3:e g3:e d3:e g3:e f3:e g3:e'],
    ['g5:e@1 c6:e@2 e6:e@3 g6:e@5 f6:e@4 e6:e d6:e c6:e', 'e3:q@3 r:q r:h'],
    ['a6:e@5 g6:e@4 f6:e@3 e6:e@2 d6:e@1 c6:e@4 b5:e@3 a5:e@2', 'f3:q@2 r:q f3:q r:q'],
    ['g5:e@1 a5:e@3 f5:e@1 g5:e@3 e5:e@1 f5:e@3 d5:e@1 e5:e@3', 'g3:q@1 r:q g2:q r:q'],
    ['c5:q@1 r:q r:h', 'c2:e@5 e2:e@3 g2:e@2 c3:e@1 c2:q r:q', RE],
  ],
};

// ---------- 베토벤: 엘리제를 위하여 WoO 59 ----------
// 출처: Clavierstück in A moll 'Für Elise' (Leipzig: Breitkopf & Härtel, 1888, B.298), IMSLP #993345.
// 운지 없음(원본에 없음). 페달·마디 중간 음자리표 바꿈·8va는 원본 위치 그대로
const FE = {
  e1: 'e5:s d#5:s e5:s b4:s d5:s c5:s',
  r2: 'a4:e r:s c4:s e4:s a4:s',
  r3: 'b4:e r:s e4:s g#4:s b4:s',
  r4: 'c5:e r:s e4:s e5:s d#5:s',
  r7: 'b4:e r:s e4:s c5:s b4:s',
  r8: 'a4:e r:s b4:s c5:s d5:s',
  r9: 'e5:e. g4:s!br f5:s e5:s',
  r10: 'd5:e. f4:s!br e5:s d5:s',
  r11: 'c5:e. e4:s!br d5:s c5:s',
  r12: 'b4:e r:s e4:s e5:s r:s',
  r13: 'r:s e5:s e6:s r:s r:s d#5:s',
  aea: 'a2:s e3:s a3:s r:s r:e',
  eeg: 'e2:s e3:s g#3:s r:s r:e',
  cgc: 'c3:s g3:s c4:s r:s r:e',
  ggb: 'g2:s g3:s b3:s r:s r:e',
  l12: 'e2:s e3:s e4:s r:s r:s &G e4:s',
  l13: 'e5:s r:s r:s d#5:s e5:s r:s',
  l14: 'r:s d#5:s e5:s r:s r:e',
  t30: 'c5:t g5:t g4:t g5:t a4:t!br g5:t b4:t g5:t c5:t!br g5:t d5:t g5:t',
  t31: 'e5:t g5:t c6:t b5:t a5:t!br g5:t f5:t e5:t d5:t!br g5:t f5:t d5:t',
  c60: 'e4+g4+bb4+c#5:q.',
  c61: 'f4+a4+d5:q c#5+e5:s d5+f5:s',
  ace: 'a3+c4+e4:e r:e a3+c4+e4:e',
};
const ped = (lh) => `P ${lh} *`;
const A2 = rep('a2:s', 6);
const BB2 = rep('bb2:s', 6);
const T3 = { beam: 0.5 }; // 셋잇단 16분음표 3개씩 빔
const furElise = {
  ...MID, id: 'beethoven-fur-elise', title: '베토벤 - 엘리제를 위하여 (WoO 59)',
  work: 'Für Elise, WoO 59', composer: 'Ludwig van Beethoven',
  time: [3, 8], key: 0, clefs: ['G', 'F'], bpm: 72, tempo: 'Poco moto.', div: 24,
  measures: [
    ['%pp e5:s d#5:s', 'r:e', { beats: 0.5 }],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea)],
    [FE.r3, ped(FE.eeg)],
    [FE.r4, ped(FE.aea)],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea)],
    [FE.r7, ped(FE.eeg)],
    ['a4:q', 'a2:s e3:s a3:s r:s', { beats: 1, ending: [1, 'single'], re: true }],
    [FE.r8, FE.aea, { ending: [2, 'single-open'] }],
    [FE.r9, ped(FE.cgc), RS],
    [FE.r10, ped(FE.ggb)],
    [FE.r11, `P ${FE.aea}`],
    [FE.r12, FE.l12],
    [FE.r13, `${FE.l13} *`],
    ['e5:e r:s d#5:s e5:s d#5:s', FE.l14],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea), { clef2: 'F' }],
    [FE.r3, ped(FE.eeg)],
    [FE.r4, ped(FE.aea)],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea)],
    [FE.r7, FE.eeg],
    [FE.r8, FE.aea, { ending: [1, 'single'], re: true }],
    ['a4:e r:s e4+c5:s f4+c5:s e4+g4+c5:s', 'a2:s e3:s a3:s bb3+c4:s!br a3+c4:s g3+bb3+c4:s', { ending: [2, 'single-open'] }],
    // 가운데 부분 (F장조 느낌, 조표 그대로)
    ['a/f4:s a/a4:s c5:q f5:s. e5:t', 'f3:s a3:s c4:s a3:s c4:s a3:s'],
    ['e5:e d5:e bb5:s.!br a5:t', 'f3:s bb3:s d4:s bb3:s d4:s bb3:s'],
    ['a5:s g5:s f5:s e5:s d5:s c5:s', 'f3:s e4:s f3+g3+bb3:s e4:s f3+g3+bb3:s e4:s'],
    ['bb4:e a4:e a/bb4:t a4:t!br g4:t a4:t bb4:t', 'f3:s a3:s c4:s a3:s c4:s a3:s'],
    ['c5:q d5:s d#5:s', 'f3:s a3:s c4:s a3:s c4:s a3:s'],
    ['e5:e. e5:s!br f5:s a4:s', 'e3:s a3:s c4:s a3:s d3+d4:s f3:s'],
    ['c5:q d5:s. b4:t', 'g3:s e4:s g3:s e4:s g3:s f4:s'],
    [FE.t30, 'c4+e4:e r:s f4+g4:s e4+g4:s d4+f4+g4:s', { clef2: 'G' }],
    [FE.t31, 'c4+e4+g4:e &F f3+a3:e!br g3+b3:e'],
    [FE.t30, 'c4:e r:s f4+g4:s e4+g4:s d4+f4+g4:s', { clef2: 'G' }],
    [FE.t31, 'c4+e4:e &F f3+a3:e!br g3+b3:e'],
    ['e5:t f5:t e5:t d#5:t e5:t!br b4:t e5:t d#5:t e5:t!br b4:t e5:t d#5:t', 'g#3+b3:e r:e r:e'],
    ['e5:e. b4:s!br e5:s d#5:s', 'R'],
    ['e5:e. b4:s!br e5:s d#5:s', 'R'],
    ['e5:s d#5:s e5:s d#5:s e5:s d#5:s', 'R'],
    [FE.e1, 'R'],
    // 처음 부분 다시
    [FE.r2, FE.aea],
    [FE.r3, ped(FE.eeg)],
    [FE.r4, ped(FE.aea)],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea)],
    [FE.r7, ped(FE.eeg)],
    [FE.r8, FE.aea],
    [FE.r9, ped(FE.cgc)],
    [FE.r10, FE.ggb],
    [FE.r11, FE.aea],
    [FE.r12, `P ${FE.l12}`],
    [FE.r13, `${FE.l13} *`],
    ['e5:s r:s r:s d#5:s e5:s d#5:s', FE.l14],
    [FE.e1, 'R'],
    [FE.r2, FE.aea, { clef2: 'F' }],
    [FE.r3, FE.eeg],
    [FE.r4, FE.aea],
    [FE.e1, 'R'],
    [FE.r2, FE.aea],
    [FE.r7, FE.eeg],
    // 왼손 A 지속음 부분
    ['a4:e r:e r:e', A2],
    [FE.c60, A2],
    [FE.c61, A2],
    ['g#4+d5+f5:q g#4+d5+f5:e', A2],
    ['a4+cn5+e5:q.', A2],
    ['f4+d5:q e4+c5:s d4+b4:s', rep('d2+a2:s', 6)],
    ['c4+f#4+a4:q c4+a4:e', rep('d#2+a2:s', 6)],
    ['c4+a4:e e4+c5:e d4+b4:e', `${rep('e2+a2:s', 4)} e2+g#2:s e2+g#2:s`],
    ['c4+a4:q.', `a1+a2:s ${rep('a2:s', 5)}`],
    [FE.c60, A2],
    [FE.c61, A2],
    ['d5+f5:q d5+f5:e', A2],
    ['d5+f5:q.', BB2],
    ['g4+eb5:q f4+d5:s eb4+c5:s', BB2],
    ['d4+f4+bb4:q d4+f4+a4:e', BB2],
    ['d4+f4+g#4:q d4+f4+g#4:e', `bn2:s ${rep('b2:s', 5)}`],
    ['c4+en4+a4:q r:e', 'c3:q r:e'],
    ['e4+b4:e r:e r:e', 'e3+g#3:e r:e r:e'],
    // 셋잇단 아르페지오
    ['%pp a3:s3 c4:s3 e4:s3 a4:s3 c5:s3 e5:s3 d5:s3 c5:s3 b4:s3', 'P a1:e r:e a3+c4+e4:e', T3],
    ['a4:s3 c5:s3 e5:s3 a5:s3 c6:s3 e6:s3 d6:s3 c6:s3 b5:s3', FE.ace, T3],
    ['8va a5:s3 c6:s3 e6:s3 a6:s3 c7:s3 e7:s3 d7:s3 c7:s3 b6:s3', FE.ace, T3],
    ['bb6:s3 a6:s3 g#6:s3 g6:s3 /8va f#6:s3 f6:s3 e6:s3 d#6:s3 d6:s3', 'a3+c4+e4:e r:e r:e', T3],
    ['c#6:s3 c6:s3 b5:s3 bb5:s3 a5:s3 g#5:s3 g5:s3 f#5:s3 f5:s3', 'R *', T3],
    // 처음 부분 마지막
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea)],
    [FE.r3, ped(FE.eeg)],
    [FE.r4, ped(FE.aea)],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea)],
    [FE.r7, ped(FE.eeg)],
    [FE.r8, FE.aea],
    [FE.r9, ped(FE.cgc)],
    [FE.r10, ped(FE.ggb)],
    [FE.r11, ped(FE.aea)],
    [FE.r12, `P ${FE.l12}`],
    [FE.r13, `${FE.l13} *`],
    ['e5:s r:s r:s d#5:s e5:s d#5:s', FE.l14],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea), { clef2: 'F' }],
    [FE.r3, ped(FE.eeg)],
    [FE.r4, FE.aea],
    [FE.e1, 'R'],
    [FE.r2, ped(FE.aea)],
    [FE.r7, ped(FE.eeg)],
    ['a4:e r:e', 'a1+a2:e r:e', { beats: 1, fin: true }],
  ],
};

// ---------- 바흐: 평균율 클라비어 곡집 1권, 프렐류드 C장조 BWV 846 ----------
// 출처: Bach-Gesellschaft Ausgabe Bd.14 (Leipzig: Breitkopf & Härtel, 1866), IMSLP #02206. 운지·페달 없음(원본에 없음)
// 원본은 1~9마디의 가운데 성부(붙임줄 음)를 위 보표에 적었지만, 왼손이 치는 음이라 연습용으로 아래 보표에 통일
// 마디마다 같은 꼴: [오른손 세 음 | 왼손 붙임줄 음 | 왼손 베이스]
const BWV846 = [
  'g4 c5 e5|e4|c4',
  'a4 d5 f5|d4|c4',
  'g4 d5 f5|d4|b3',
  'g4 c5 e5|e4|c4',
  'a4 e5 a5|e4|c4',
  'f#4 a4 d5|d4|c4',
  'g4 d5 g5|d4|b3',
  'e4 g4 c5|c4|b3',
  'e4 g4 c5|c4|a3',
  'd4 f#4 c5|a3|d3',
  'd4 g4 b4|b3|g3',
  'e4 g4 c#5|bb3|g3',
  'd4 a4 d5|a3|f3',
  'd4 f4 b4|ab3|f3',
  'c4 g4 c5|g3|e3',
  'a3 c4 f4|f3|e3',
  'a3 c4 f4|f3|d3',
  'g3 b3 f4|d3|g2',
  'g3 c4 e4|e3|c3',
  'bb3 c4 e4|g3|c3',
  'a3 c4 e4|f3|f2',
  'a3 c4 eb4|c3|f#2',
  'b3 c4 d4|f3|ab2',
  'g3 b3 d4|f3|g2',
  'g3 c4 e4|e3|g2',
  'g3 c4 f4|d3|g2',
  'g3 b3 f4|d3|g2',
  'a3 c4 f#4|eb3|g2',
  'g3 c4 g4|en3|g2',
  'g3 c4 f4|d3|g2',
  'g3 b3 f4|d3|g2',
  'g3 bb3 e4|c3|c2'
].map((row) => {
  const [rh, mid, bass] = row.split('|');
  const [a, b, c] = rh.split(' ');
  const half = `r:e ${a}:s ${b}:s ${c}:s ${a}:s ${b}:s ${c}:s`;
  const m = mid.replace(/^([a-g])n/, '$1'); // 제자리표(en3)는 첫 음에만
  return [`${half} ${half}`, `r:s ${mid}:e.~ ${m}:q r:s ${m}:e.~ ${m}:q || ${bass}:h ${bass}:h`];
});
const prelude1 = {
  ...MID, id: 'bach-prelude-c', title: '바흐 - 평균율 1권 프렐류드 C장조 (BWV 846)',
  work: 'Prelude in C major, BWV 846 (Das Wohltemperirte Clavier I)', composer: 'Johann Sebastian Bach',
  time: [4, 4], key: 0, clefs: ['G', 'F'], bpm: 66, tempo: '',
  measures: [
    ...BWV846,
    ['r:e f3:s a3:s c4:s f4:s c4:s a3:s c4:s a3:s f3:s a3:s f3:s d3:s f3:s d3:s', 'r:s c3:e.~ c3:q~ c3:h || c2:w', { clef1: 'F' }],
    ['r:e g4:s b4:s d5:s f5:s d5:s b4:s d5:s b4:s g4:s b4:s d4:s f4:s e4:s d4:s', 'r:s b2:e.~ b2:q~ b2:h || c2:w', { clef1: 'G' }],
    ['e4+g4+c5:w!fe', 'c3:w || c2:w!fe', { fin: true }],
  ],
};

// ---------- 사티: 짐노페디 1번 ----------
// 출처: 1re Gymnopédie (Paris: Erik Satie, 6 rue Cortot, 1895년 판), IMSLP #965445 (BnF). 운지·페달 없음(원본에 없음)
// 원본처럼 되풀이를 모두 풀어 적음(78마디). 반주 화음은 원본에서 두 보표에 걸쳐 있지만 왼손이 치는 음이라 아래 보표에 모음
// [오른손 선율, 반주 화음, 베이스, 셈여림]
const GYM_A = [
  ['R', 'b3+d4+f#4', 'g2', 'pp'], ['R', 'a3+c#4+f#4', 'd2'], ['R', 'b3+d4+f#4', 'g2'], ['R', 'a3+c#4+f#4', 'd2'],
  ['r:q f#5:q a5:q', 'b3+d4+f#4', 'g2', 'pp'], ['g5:q f#5:q c#5:q', 'a3+c#4+f#4', 'd2'], ['b4:q c#5:q d5:q', 'b3+d4+f#4', 'g2'],
  ['a4:h.', 'a3+c#4+f#4', 'd2'], ['f#4:h.~', 'b3+d4+f#4', 'g2', 'f'], ['f#4:h.~', 'a3+c#4+f#4', 'd2'], ['f#4:h.~', 'b3+d4+f#4', 'g2'],
  ['f#4:h.', 'a3+c#4+f#4', 'd2'], ['r:q f#5:q a5:q', 'b3+d4+f#4', 'g2', 'pp'], ['g5:q f#5:q c#5:q', 'a3+c#4+f#4', 'd2'],
  ['b4:q c#5:q d5:q', 'b3+d4+f#4', 'g2'], ['a4:h.', 'a3+c#4+f#4', 'd2'], ['c#5:h.', 'a3+c#4+f#4', 'f#2'], ['f#5:h.', 'b3+d4+f#4', 'b1'],
  ['e4:h.~', 'g3+b3', 'e2'], ['e4:h.~', 'b3+d4+g4', 'e2'], ['e4:h.', 'f3+a3+d4', 'd2'], ['a4:q b4:q c5:q', 'a3+c4+e4', 'a1', 'p'],
  ['e5:q d5:q b4:q', 'g3+b3+e4', 'd2'], ['d5:q c5:q b4:q', 'd3+g3+b3+e4', 'd2'], ['d5:h.~', 'c3+e3+a3+d4', 'd2'],
  ['d5:h d5:q', 'c3+f#3+a3+d4', 'd2'], ['e5:q f5:q g5:q', 'a3+c4+f4', 'd2'], ['a5:q c5:q d5:q', 'a3+c4+e4', 'd2'],
  ['e5:q d5:q b4:q', 'd3+g3+b3+e4', 'd2'], ['d5:h.~', 'c3+e3+a3+d4', 'd2'], ['d5:h d5:q', 'c3+f#3+a3+d4', 'd2'],
];
const gymBar = ([rh, chord, bass, dyn]) => [`${dyn ? `%${dyn} ` : ''}${rh}`, `r:q ${chord}:h || ${bass}:h.`];
// 끝 부분: 둘째 박부터 오른손이 D4·G4, 왼손이 B2·E3 를 더함 (원본 보표 배치 그대로)
const gymTurn = (rh) => [`${rh}:h. || r:q d4:q d4+g4:q`, 'r:q b2+a3:q e3+b3:q || e2:h.'];
const gymnopedie1 = {
  ...MID, id: 'satie-gymnopedie-1', title: '사티 - 짐노페디 1번',
  work: '1re Gymnopédie', composer: 'Erik Satie',
  time: [3, 4], key: 2, clefs: ['G', 'F'], bpm: 66, tempo: 'Lent et douloureux',
  measures: [
    ...GYM_A.map(gymBar),
    ...[['g5:h.', 'b3+e4+g4', 'e2'], ['f#5:h.', 'a3+c#4+f#4', 'f#2'], ['b4:q a4:q b4:q', 'b3+d4+f#4', 'b1'],
      ['c#5:q d5:q e5:q', 'c#4+e4+a4', 'e2'], ['c#5:q d5:q e5:q', 'a3+c#4+f#4+a4', 'e2']].map(gymBar),
    gymTurn('f#4'),
    ['c4+e4+a4+c5:h.', 'a2+g3:h.'],
    ['d4+f#4+a4+d5:h.', 'd2+a2+d3:h.'],
    ...GYM_A.map(gymBar),
    ...[['g5:h.', 'b3+e4+g4', 'e2'], ['f5:h.', 'a3+d4+f4+a4', 'e2'], ['b4:q c5:q f5:q', 'a3+c4+f4', 'e2'],
      ['e5:q d5:q c5:q', 'c4+e4+a4', 'e2'], ['e5:q d5:q c5:q', 'a3+c4+f4+a4', 'e2']].map(gymBar),
    gymTurn('f4'),
    ['c4+e4+a4+c5:h.', 'a2+g3:h.'],
    ['d4+f4+a4+d5:h.', 'd2+a2+d3:h.', { fin: true }],
  ],
};

// 쇼팽 전주곡 Op.28-4 — Peters판(1879, H. Scholtz 편, IMSLP #86359)에서 옮김
// 운지·페달(17·18마디만)·셈여림 모두 원본대로. 괄호 친 운지 바꿈(4⌒3 등)과 턴 위 운지는 생략
// 왼손 화음 철자(E♭·A♭ 등)도 원본대로. 24~25마디의 오른손 안쪽 화음은 원본처럼 왼손 보표에 적음
const ch = (c, n, f) => `${c}:e${f ? `@${f}` : ''} ${rep(`${c}:e`, n - 1)}`.trim();
const prelude4 = {
  ...MID, id: 'chopin-prelude-4', title: '쇼팽 - 전주곡 Op.28-4 (E단조)',
  work: 'Prélude Op.28 No.4', composer: 'Frédéric Chopin',
  time: [2, 2], timeSymbol: 'cut', key: 1, clefs: ['G', 'F'], div: 12, bpm: 56, tempo: 'Largo',
  measures: [
    ['%p $espressivo b3:e. b4:s@5', 'r:q', { beats: 1 }],
    ['b4:h. c5:q', ch('g3+b3+e4', 8, '4')],
    ['b4:h. c5:q', `${ch('f#3+a3+e4', 4, '5')} ${ch('f#3+a3+eb4', 4)}`],
    ['b4:h. c5:q', `${ch('f3+a3+eb4', 4, '4')} ${ch('f3+a3+d4', 2)} ${ch('f3+g#3+d4', 2)}`],
    ['b4:h. bb4:q', `${ch('e3+g#3+d4', 4)} ${ch('e3+g3+d4', 2, '4')} ${ch('e3+g3+c#4', 2)}`],
    ['a4:h.@1 bn4:q@3', `${ch('e3+g3+c4', 4)} ${ch('e3+f#3+c4', 4)}`],
    ['a4:h.@2 b4:q@3', `${ch('e3+f#3+c4', 4, '3')} ${ch('d#3+f#3+c4', 4, '4')}`],
    ['a4:h.@1 b4:e.@3 a4:s@2', ch('d3+f#3+c4', 8, '5')],
    ['a4:h.@3 g#4:q~!ac', `${ch('d3+f3+c4', 4, '4')} ${ch('d3+f3+b3', 4)}`],
    // 9
    ['g#4:q a4:e@1 b4:e@3 d5:e@5 c5:e e4:e a4:e@4',
      `c3+e3+b3:e@531 c3+e3+b3:e@-4 c3+e3+a3:e@--2 c3+e3+a3:e c3+e3+a3:e@421 ${ch('c3+e3+a3', 3)}`],
    ['f#4:h.@2 a4:q', `${ch('b2+e3+a3', 2)} ${ch('b2+d#3+a3', 2)} ${ch('c3+e3+a3', 4, '4')}`],
    ['f#4:h. g/b4:e a4:q', `${ch('b2+d#3+a3', 4)} ${ch('c3+e3+a3', 4, '4')}`],
    ['gn4:e f#4:e c4:e@1!ac b3:e@2 d#4:e f#4:e dn5:e3 c5:e3 b4:e3@3', 'b2+d#3+a3:q r:q r:h', { beam: 2 }],
    // 13
    ['%p b4:h.@2 c5:q@4', ch('g3+b3+e4', 8, '4')],
    ['b4:h.@3 c5:q@4', `${ch('f#3+a3+e4', 4, '5')} ${ch('f3+a3+eb4', 4, '4')}`],
    ['b4:h.@2 c5:q@3', `${ch('f3+ab3+eb4', 2)} ${ch('f3+ab3+d4', 2)} ${ch('e3+g#3+d4', 4)}`],
    ['$stretto b4:e.@1 a#4:s@3 a#4:q@2!dtx g5:q@5 f#5:e.!te e5:s@3!te',
      `${ch('e3+g3+d4', 2)} ${ch('e3+g3+c#4', 2)} ${ch('c#3+e3+a#3', 2, '3')} ${ch('c3+e3+a3', 2, '4')}`],
    // 17
    ['%f e5:e@2 d#5:e@1 c6:e d#5:e d#5:e@2 e5:e g5:e b4:e',
      `P b1+b2:e ${ch('a3+c4+f#4+a4', 2)} * a3+c4+f#4+a4:e g3+b3+d#4+f#4:e g3+b3+e4:e@--1 ${ch('g3+b3+e4', 2)}`],
    ['dn5:e@4 c5:e e5:e3 e4:e3 a4:e3@4 %dim f#4:q.@2 a4:e',
      'a3+c4+e4:e@4 a3+c4+e4:e P a2:e!br * e3+f#3+c4:e@3 b2+e3+b3:e@52 b2+e3+b3:e c3+e3+a3:e@4 c3+e3+a3:e', { beam: 2 }],
    ['%p f#4:h. g/b4:e a4:q', `${ch('b2+e3+b3', 4)} ${ch('c3+e3+a3', 4, '4')}`],
    ['f#4:h.~ f#4:e. e4:s@1', `${ch('b2+e3+b3', 4)} ${ch('b2+d#3+b3', 2)} ${ch('b2+d#3+a3', 2, '--1')}`],
    // 21
    ['$smorz. e4:h.@2 f#4:q', `${ch('c3+g3', 3, '41')} c3+g3:e@52 ${ch('c3+bb3', 2)} c3+e3+a3:e c3+e3+a3:e@4`],
    ['e4:h. f#4:q', `${ch('b2+e3+a3', 2)} ${ch('b2+e3+g#3', 2)} ${ch('b2+e3+g3', 2, '5')} ${ch('b2+e3+g3', 2, '4')}`],
    ['e4:h r:h!fe', 'bb2+c3+g3:h r:h!fe'],
    ['%pp e4:h d#4:h', 'e3+f#3+b3:h d#3+f#3+b3:h || b1+b2:h b1+f#2+b2:h'],
    ['e4:w!fe', 'e3+g3+b3:w || e1+e2:w!fe', { fin: true }],
  ],
};

// 모차르트 소나타 K.545 1악장 — Schirmer판(1893, IMSLP #00226)에서 옮김. 운지·셈여림·악센트 모두 원본대로
// (원본에 페달 표시 없음). 3·25·70마디 위 작은 보표(꾸밈음 풀이)와 각주는 생략
const s16 = (t, n) => rep(t, n); // 16분음표 무늬 반복
const ALB = (a, b, c, d) => `${a}:s ${b}:s ${c}:s ${d}:s`;
const k545LH11 = 'g2:s@5 b2:s@4 d3:s@2 g3:s g2:s@5 c3:s@3 e3:s@2 g3:s g2:s b2:s d3:s g3:s g2:s c3:s e3:s g3:s';
const k545RH11 = 'b4:e!ac g5:e e5:e@3!st c5:e@1!st d5:e@2 g5:e!st e5:e!st c5:e!st';
const k545RH12 = 'd5:q!st b4+d5+g5:q!st g4:q@2!st r:q';
const k545LH12 = 'g2:q!st g3:q!st g2:q!st r:q';
const B1 = { beam: 1 }; // 원본처럼 8분음표 두 개씩 빔
const mozart545 = {
  ...MID, id: 'mozart-k545-1', title: '모차르트 - 소나타 K.545 1악장',
  work: 'Sonate K.545 — I. Allegro', composer: 'W. A. Mozart',
  time: [4, 4], timeSymbol: 'common', key: 0, clefs: ['G', 'G'], div: 8, bpm: 132, tempo: 'Allegro',
  measures: [
    ['%mp c5:h@1 e5:q@3 g5:q@5', '%p c4:e@5 g4:e@1 e4:e@3 g4:e c4:e g4:e e4:e g4:e'],
    ['b4:q.@4!ac c5:s d5:s c5:q r:q', 'd4:e@4 g4:e@1 f4:e@2 g4:e c4:e@5 g4:e@1 e4:e@3 g4:e'],
    ['a5:h@3!ac g5:q c6:q', 'c4:e a4:e@1 f4:e@2 a4:e c4:e g4:e@1 e4:e@3 g4:e'],
    ['g5:q@3!ac f5:e!tr e5:s f5:s e5:q r:q', 'b3:e@5 g4:e@1 d4:e@3 g4:e c4:e@4 g4:e@1 e4:e@2 g4:e'],
    ['%p a4:e b4:s c5:s d5:s@1 e5:s f5:s g5:s a5:s g5:s f5:s e5:s d5:s c5:s@4 b4:s a4:s', 'f4:q r:q r:q &F f3+c4:q@4!st'],
    ['g4:e a4:s b4:s c5:s@1 d5:s e5:s f5:s g5:s f5:s e5:s d5:s c5:s b4:s@4 a4:s g4:s', 'e3+c4:q!st r:q r:q e3+c4:q@4!st'],
    ['f4:e g4:s a4:s b4:s@1 c5:s d5:s e5:s f5:s e5:s d5:s c5:s b4:s a4:s@4 g4:s f4:s', 'd3+c4:q!st r:q r:q d3+b3:q@4!st'],
    ['e4:e f4:s g4:s a4:s@1 b4:s c5:s d5:s e5:s d5:s c5:s b4:s a4:s g4:s@4 f4:s e4:s', 'c3+c4:q!st r:q r:q c3+e3:q@53!st'],
    // 9
    ['%p d4:e e4:s f4:s g4:s@1 a4:s b4:s c#5:s d5:s %cresc a4:s@1 b4:s c#5:s d5:s@1 e5:s f5:s g5:s@1', 'f3+a3:w@21'],
    ['a5:s b5:s cn6:s b5:s a5:s g5:s f5:s@3 e5:s f5:s g5:s a5:s g5:s f5:s e5:s d5:s cn5:s@2', 'f3:q.@3 g3:e a3:q. f#3:e@2'],
    [`%f ${k545RH11}`, k545LH11, B1],
    [k545RH12, k545LH12],
    // 13 둘째 주제
    ['R', `%p c#4:s@2!ac ${s16('d4:s c#4:s', 3)} d4:s cn4:s@2!ac ${s16('d4:s c4:s', 3)} d4:s`],
    ['%mp d6:e@5!ac b5:e@3!st g5:q.@1 a5:s b5:s a5:e g5:e', `b3:s@3!ac d4:s ${s16('b3:s d4:s', 7)}`],
    ['g/a5:e@4 g5:e.@3!tr!ac f#5:s@2!st f#5:q@3 r:h',
      '%mp c4:s@2 d4:s b3:s@3 d4:s a3:s@4 d4:s b3:s@3 d4:s c4:s d4:s b3:s d4:s c4:s d4:s a3:s d4:s'],
    ['%mp d6:e!ac b5:e!st g5:q. a5:s b5:s a5:e g5:e', `%p ${s16('b3:s d4:s', 8)}`],
    ['g/a5:e g5:e.!tr!ac f#5:s!st f#5:q r:h',
      '%mp c4:s d4:s b3:s d4:s a3:s d4:s b3:s d4:s c4:s d4:s b3:s d4:s c4:s d4:s a3:s d4:s'],
    ['%mf d6:q@5!ac r:s d6:s@5 b5:s@4 g5:s@2 e5:q@1 r:s e5:s@1 g5:s@2 e5:s',
      'r:s b3:s@5 d4:s@4 g4:s@2 b4:q r:s c4:s@5 e4:s@4 g4:s@2 c5:q', { clef2: 'G' }],
    ['c6:q@5!ac r:s c6:s@5 a5:s@4 f#5:s@2 d5:q r:s d5:s@1 f#5:s@2 d5:s',
      'r:s a3:s@5 c4:s@4 f#4:s@2 a4:q r:s b3:s@5 d4:s@4 f#4:s@2 b4:q'],
    ['b5:q@5!ac r:s b5:s@5 g5:s@4 e5:s@2 c5:q r:s c5:s@1 e5:s@2 c5:s@1',
      'r:s g3:s@5 b3:s@4 e4:s@2 g4:q r:s a3:s@5 c4:s@4 e4:s@2 a4:q'],
    ['a5:q@5!ac r:s a5:s@5 f#5:s@4 d5:s@2 b4:q r:s g5:s@5 d5:s@3 b4:s@2',
      'r:s f#3:s@5 a3:s@4 d4:s@2 f#4:q r:s g3:s@5 b3:s@4 d4:s@2 g4:q', { clef2: 'F' }],
    // 22
    ['%p a4:h g/b4:e@2 c5:q@3!st %cresc g/d#5:e@2 e5:q@3!st', `c4+e4:e@31!st ${rep('c4+e4:e!st', 7)}`, { clef2: 'G' }],
    ['g/g#5:e@2 a5:q.!ac b5:t a5:t g#5:t a5:t c6:e@5 a5:e@3 c6:e a5:e', rep('c4+e4:e!st', 8)],
    ['%f b5:e@3 g5:e@1 %sf d6:h@5 c6:s b5:s a5:s g5:s', `d4:s@5 b4:s@1 g4:s@2 b4:s ${rep(ALB('d4', 'b4', 'g4', 'b4'), 3)}`],
    ['g/b5:e@3 a5:w!tr a/g5:s a/a5:s', `d4:s c5:s@1 f#4:s@3 c5:s ${rep(ALB('d4', 'c5', 'f#4', 'c5'), 3)}`],
    ['g5:q!st g5:s@2 d5:s g5:s b5:s@4 d6:s@5!ac b5:s@4 g5:s b5:s@4 c6:s@5!ac a5:s@3 f#5:s@2 a5:s@4',
      'g4+b4:q@21 r:q r:q d4+a4+c5:q@-21'],
    ['g5:q!st g4:s@2 d4:s g4:s b4:s@4 d5:s!ac b4:s@4 g4:s b4:s@4 c5:s!ac a4:s@3 f#4:s@2 a4:s@4',
      'g4+b4:q@31 r:q r:q &F d3+a3+c4:q'],
    ['g4:q!st d5+b5:q!st b4+g5:q@-4!st r:q', 'g3+b3:q!st g2+g3:q!st g2+g3:q!st r:q', RE],
    // 29 전개부
    ['%f g4:q!st g5:s@2 d5:s g5:s bb5:s@3 d6:s@5!ac bb5:s@3 g5:s bb5:s c6:s@5!ac a5:s@3 f#5:s@2 a5:s@4',
      'g2+g3:q!st r:q r:q &G d4+a4+c5:q', RS],
    ['g5:q!st g4:s@2 d4:s g4:s bb4:s@3 d5:s!ac bb4:s@3 g4:s bb4:s c5:s@5 a4:s@3 f#4:s@2 a4:s@4',
      'g4+bb4:q@31!st r:q r:q &F d3+a3+c4:q'],
    ['g4:q!st r:q r:s g5:s@2 bb5:s@4 a5:s g5:s f5:s e5:s@4 d5:s',
      'r:s g2:s@5 a2:s bb2:s c3:s d3:s e3:s@3 f#3:s %sf g3:q!st r:q'],
    ['%sf c#5:q!st r:q r:s c#6:s@3 e6:s d6:s c#6:s bb5:s a5:s g5:s@3',
      'r:s a2:s@5 bn2:s c#3:s d3:s e3:s f#3:s@3 g#3:s %sf a3:q!st r:q'],
    ['%sf fn5:q d5:s@2 a4:s@1 d5:s f5:s@4 a5:s!ac f5:s@4 d5:s@2 f5:s g5:s@5!ac e5:s@3 c#5:s@2 e5:s@4',
      'd2+d3:q!st r:q r:q &G a3+e4+g4:q'],
    ['d5:q!st d4:s@2 a3:s d4:s f4:s@4 a4:s!ac f4:s d4:s@2 f4:s g4:s@5!ac e4:s@3 c#4:s e4:s',
      'd4+f4:q@31!st r:q r:q &F a2+e3+g3:q'],
    ['r:s d4:s@1 e4:s f4:s g4:s@1 a4:s b4:s c#5:s %sf d5:q!st r:q',
      'd3+f3:q@54!st r:q r:s d4:s@3 f4:s e4:s d4:s cn4:s@1 b3:s a3:s'],
    ['r:s b4:s@1 c5:s d5:s e5:s@1 f#5:s g#5:s a5:s %sf b5:q!st r:q',
      '%sf g#3:q!st r:q r:s g#3:s@3 b3:s a3:s g#3:s fn3:s@1 e3:s d3:s'],
    ['r:s a5:s@1 e6:s@5 d6:s c6:s b5:s a5:s g5:s@3 %sf fn5:q!st r:q',
      '%sf c3:q!st r:q &G r:s d4:s@5 a4:s@1 g4:s f4:s e4:s@1 d4:s c4:s'],
    ['r:s g5:s@1 d6:s@5 c6:s b5:s a5:s g5:s f5:s@3 %sf e5:q!st r:q',
      '%sf b3:q!st r:q r:s c4:s@5 g4:s@1 f4:s e4:s d4:s@1 c4:s b3:s'],
    ['r:s f5:s@1 c6:s@5 b5:s a5:s g5:s f5:s e5:s@3 %sf d5:q!st r:q',
      '%sf a3:q!st r:q &F r:s b3:s@5 f4:s@1 e4:s d4:s c4:s@1 b3:s a3:s'],
    ['r:s e5:s@1 b5:s@5 a5:s g#5:s f5:s e5:s d5:s@3 %sf c5:q!st r:q',
      '%sf g#3:q!st r:q r:s a3:s@3 c4:s@1 b3:s a3:s gn3:s@1 f3:s e3:s'],
    ['r:s bb4:s@3 d5:s c5:s bb4:s a4:s g4:s f4:s@3 e4:s f4:s@1 g4:s a4:s bb4:s c5:s@1 d5:s e5:s',
      '%sf d3:h %sf c3+g3+bb3:h'],
    // 42 재현부
    ['%mp $dolce f5:h@1 a5:q c6:q', '%p f4:e@5 c5:e@1 a4:e c5:e f4:e c5:e a4:e c5:e', { clef2: 'G' }],
    ['e5:q.!ac f5:s g5:s f5:q r:q', 'g4:e@4 c5:e@1 bb4:e c5:e f4:e@5 c5:e a4:e c5:e'],
    ['d6:h@3!ac c6:q f6:q', 'f4:e d5:e@1 bb4:e@2 d5:e f4:e c5:e@1 a4:e@3 c5:e'],
    ['c6:q@3!ac bb5:e!tr a5:s bb5:s a5:q r:q', 'e4:e@5 c5:e@1 g4:e@3 c5:e f4:e@5 c5:e a4:e c5:e'],
    ['%p d5:e@1 e5:s f5:s g5:s@1 a5:s bb5:s c6:s d6:s c6:s bb5:s a5:s g5:s f5:s@4 e5:s d5:s', 'bb4:q r:q r:q &F bb3+f4:q@4!st'],
    ['c5:e d5:s e5:s f5:s@1 g5:s a5:s bb5:s c6:s bb5:s a5:s g5:s f5:s e5:s@3 d5:s c5:s', 'a3+f4:q@5!st r:q r:q a3+f4:q@4!st'],
    ['bb4:e@2 c5:s d5:s e5:s@1 f5:s g5:s a5:s bb5:s a5:s g5:s f5:s e5:s@3 d5:s c5:s bb4:s@2', 'g3+f4:q@5!st r:q r:q g3+e4:q@4!st'],
    ['a4:e bb4:s c5:s d5:s@1 e5:s f5:s g5:s a5:s g5:s f5:s e5:s d5:s c5:s@3 bb4:s a4:s', 'f3+f4:q!st r:q r:h'],
    // 50
    ['a5:q!st r:q r:q c5+a5:q@-5!st',
      '%mf f3:e@5 g3:s a3:s bb3:s c4:s d4:s@3 e4:s f4:s e4:s d4:s@1 c4:s bb3:s a3:s@1 g3:s f3:s'],
    ['c5+g5:q@-4!st r:q r:q c5+g5:q@-5!st', 'e3:e f3:s g3:s a3:s bn3:s@4 c4:s d4:s e4:s d4:s c4:s b3:s a3:s@1 g3:s f3:s e3:s'],
    ['c5+f5:q@-4!st r:q r:q b4+f5:q@-5!st', 'd3:e e3:s f3:s g3:s a3:s b3:s@3 c4:s d4:s c4:s b3:s a3:s g3:s@1 f3:s e3:s d3:s'],
    ['c5+e5:q@24!st r:q r:q c5+e5:q!st', 'c3:e@5 d3:s e3:s f3:s g3:s a3:s@3 b3:s c4:s b3:s a3:s@1 g3:s f3:s e3:s@1 d3:s c3:s'],
    ['%p d5:s@5 d4:s e4:s f4:s g4:s@1 a4:s b4:s c#5:s %cresc d5:s a4:s@1 b4:s c#5:s d5:s@1 e5:s f5:s g5:s@1', 'f3+a3:w@21'],
    ['a5:s b5:s cn6:s b5:s a5:s g5:s f5:s@3 e5:s f5:s g5:s a5:s g5:s f5:s e5:s d5:s cn5:s@2', 'f3:q.@3 g3:e a3:q. f#3:e@2'],
    [`%f ${k545RH11}`, k545LH11, B1],
    [k545RH12, k545LH12],
    // 58 둘째 주제 (C장조)
    ['R', `%p f#4:s@2!ac ${s16('g4:s f#4:s', 3)} g4:s fn4:s@2!ac ${s16('g4:s f4:s', 3)} g4:s`, { clef2: 'G' }],
    ['%mp g5:e@5!ac e5:e@3!st c5:q.@1 d5:s e5:s d5:e c5:e', `e4:s@3!ac g4:s ${s16('e4:s g4:s', 7)}`],
    ['g/d5:e c5:e.@3!tr!ac b4:s!st b4:q@3 r:h',
      '%mp f4:s@2 g4:s e4:s@3 g4:s d4:s@4 g4:s e4:s@3 g4:s f4:s g4:s e4:s g4:s f4:s g4:s d4:s g4:s'],
    ['g5:e!ac e5:e!st c5:q. d5:s e5:s d5:e c5:e', `%p ${s16('e4:s g4:s', 8)}`],
    ['g/d5:e c5:e.!tr!ac b4:s!st b4:q r:h',
      '%mp f4:s g4:s e4:s g4:s d4:s g4:s e4:s g4:s f4:s g4:s e4:s g4:s f4:s g4:s d4:s g4:s'],
    ['%mf g5:q@5!ac r:s g5:s@5 e5:s@4 c5:s@2 a4:q@1 r:s a4:s@1 c5:s@2 a4:s',
      'r:s e3:s@5 g3:s@4 c4:s e4:q r:s f3:s@5 a3:s@4 c4:s f4:q', { clef2: 'F' }],
    ['f5:q!ac r:s f5:s@5 d5:s@4 b4:s g4:q r:s g5:s@1 b5:s@2 g5:s',
      'r:s d3:s@5 f3:s@4 b3:s d4:q r:s e3:s@5 g3:s@4 b3:s e4:q'],
    ['e6:q!ac r:s e6:s@5 c6:s@4 a5:s f5:q r:s f5:s@1 a5:s@2 f5:s',
      'r:s c4:s@5 e4:s@4 a4:s c5:q r:s d4:s@5 f4:s@4 a4:s d5:q', { clef2: 'G' }],
    ['d6:q!ac r:s d6:s@5 b5:s@4 g5:s e5:q r:s c6:s@5 g5:s@3 e5:s@2',
      'r:s b3:s@5 d4:s@4 g4:s b4:q r:s c4:s@5 e4:s@4 g4:s c5:q'],
    // 67
    ['%p d5:h!te g/c#5:e@2 d5:q!te %cresc g/c#5:e d5:q!te', `r:e f4+a4:e@31!st ${rep('f4+a4:e!st', 6)}`, { beam: 2 }],
    ['a5:h@3!ac g/g#5:e@2 a5:q!te g/g#5:e a5:q!te', `r:e ${rep('f#3+c4+eb4:e!st', 7)}`, { beam: 2, clef2: 'F' }],
    ['%f gn5:e@1 a5:s b5:s c6:s@1 d6:s e6:s d6:s c6:s b5:s@4 a5:s g5:s f5:s e5:s@3 d5:s c5:s',
      `g3:s@5 en4:s c4:s@2 e4:s ${rep(ALB('g3', 'e4', 'c4', 'e4'), 3)}`],
    ['g/e5:e@3 d5:w!tr a/c5:s a/d5:s', rep(ALB('g3', 'f4', 'b3', 'f4'), 4)],
    ['c5:q!st c5:s@2 g4:s c5:s e5:s@4 g5:s!ac e5:s@4 c5:s e5:s@4 f5:s!ac d5:s@3 b4:s d5:s@3',
      'c4+e4:q@21!st r:q r:q g3+d4+f4:q'],
    ['c5:q!st c4:s@2 g3:s c4:s e4:s@4 g4:s!ac e4:s c4:s e4:s f4:s@5!ac d4:s@3 b3:s d4:s',
      'c4+e4:q@31!st r:q r:q g2+d3+f3:q'],
    ['c4:q!st e5+g5+c6:q@125!st c5:q@2!st r:q', 'c3+e3:q!st c3+c4:q!st c2+c3:q!st r:q', RE],
  ],
};

writePieces('classics', [twinkle, minuetG, minuetGm, farmer, rider, candeur, arabesque, clementi1, furElise, prelude1, gymnopedie1, prelude4, mozart545]);
