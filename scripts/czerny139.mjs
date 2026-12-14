// 체르니 Op.139 "100 Progressive Studies" No.1~10 → MusicXML
// 음·리듬: Czerny (퍼블릭 도메인) / 운지: M. Vogrich 편집판 (1916 사망, 퍼블릭 도메인)
// 실행 (app 폴더에서): node scripts/czerny139.mjs   — 표기법은 musicxml.mjs 참고
import { rep, first, RE, RS, writeCollection } from './musicxml.mjs';

// ---------- No.1 ----------
const n1 = {
  no: 1, tempo: 'Moderato', bpm: 96, time: [4, 4],
  measures: [
    ['e5:h@3 f5:h@4', 'c4:q@5 g4:q@1 d4:q@4 g4:q@1'],
    ['g5:h@5 c5+e5:h@24', 'e4:q@3 g4:q@1 c4:q@5 g4:q@1'],
    ['b4+d5:q@13 b4+d5:q@13 c5+e5:q@24 d5+f5:q@35', 'g3:q@5 g4:q@1 g4:q@1 g4:q@1'],
    ['d5+f5:h@35 c5+e5:h@24', 'b3:q@5 g4:q@1 c4:q@4 g4:q@1'],
    ['e5:h@3 f5:h@4', 'c4:q@5 g4:q@1 d4:q@4 g4:q@1'],
    ['g5:h@5 c5+e5:h@24', 'e4:q@3 g4:q@1 c4:q@5 g4:q@1'],
    ['b4+d5:q@13 c5+e5:q@24 d5+f5:q@35 b4+d5:q@13', 'g3:q@5 g4:q@1 g4:q@1 f4:q@2'],
    ['c5:q@2 e5:q@4 c5:q@2 r:q', 'c4+e4:q@53 g4:q@1 c4+e4:q@53 r:q', RE],
    ['b4+d5:h@13 b4+d5:h', 'g3:q@5 g4:q@1 g4:q@1 g4:q@1', RS],
    ['c5+e5:h@24 c5+e5:h@13', 'c4:q@5 g4:q@1 g4:q@1 g4:q@1'],
    ['d5+f#5:h@24 d5+f#5:h@13', 'd4:q@5 c5:q@1 c5:q@1 c5:q@1'],
    ['d5+g5:q@14 a5:q@5 f5:q@3 g5:q@4', 'g4+b4:h@42 r:h'],
    ['e5:h@2 f5:h@3', 'c4:q@5 g4:q d4:q g4:q'],
    ['g5:h@5 c5+e5:h@24', 'e4:q g4:q c4:q g4:q'],
    ['b4+d5:q@13 c5+e5:q d5+f5:q b4+d5:q', 'g3:q g4:q g4:q f4:q'],
    ['c5:q e5:q c5:q r:q', 'c4+e4:q@53 g4:q c4+e4:q r:q', RE],
  ],
};

// ---------- No.2 ----------
const n2 = {
  no: 2, tempo: 'Allegretto', bpm: 108, time: [4, 4],
  measures: [
    ['e5:q@3 e5:q@3 g5:q@5 e5:q@3', 'c4+g4:w@41'],
    ['c5:q@1 c5:q@1 e5:q@3 c5:q@1', 'e4+g4:w@21'],
    ['d5:q@2 d5:q@2 f5:q@4 d5:q@2', 'b3+g4:h b3+g4:h'],
    [first('e5:q', 3, 4), 'c4+g4:w@41'],
    ['e5:q@3 e5:q g5:q e5:q', 'c4+g4:w@41'],
    ['c5:q@2 c5:q e5:q c5:q', 'e4+g4:w@21'],
    ['d5:q@2 f5:q e5:q d5:q', 'g3+b3+f4:h@531 g3+b3+f4:h'],
    ['c5:q@1 e5:q@3 c5:h@1', 'c4+e4:w@21', RE],
    [rep('d5:q@2', 4), 'g3+b3:w@53', RS],
    [rep('e5:q@3', 4), 'g3+c4:w@52'],
    ['f5:q@4 f5:q@4 g5:q@5 f5:q@4', 'g3+d4:h@51 g3+b3:h'],
    ['e5:q@3 g5:q@5 e5:q@3 c5:q@1', 'g3+c4:w@52'],
    [first('d5:q', 2, 4), 'g3+b3:w@53'],
    [first('e5:q', 3, 4), 'g3+c4:w@52'],
    ['g5:q@5 f5:q@4 d5:q@2 b4:q@1', 'g3+d4:h@51 g3+f4:h@51'],
    ['c5:q@2 e5:q@4 c5:h@2', 'c4+e4:w@42', RE],
  ],
};

// ---------- No.3 ----------
const up = 'd5:e e5:e f5:e g5:e f5:e e5:e d5:e';
const n3 = {
  no: 3, tempo: 'Moderato', bpm: 96, time: [4, 4],
  measures: [
    ['c5:e@1 d5:e e5:e f5:e g5:e@5 f5:e e5:e d5:e', 'e4:q@3 g4:q@1 f4:q@2 g4:q@1'],
    [`c5:e ${up}`, 'e4:q g4:q f4:q g4:q'],
    ['c5:e d5:e e5:e f5:e g5:e@5 e5:e@3 g5:e e5:e', 'e4:q g4:q c4:q g4:q'],
    ['b4+d5:q@12 b4+d5:q b4+d5:h', 'g3:q g4:q f4:q@2 d4:q@4'],
    ['c5:e@1 d5:e e5:e f5:e g5:e@5 f5:e e5:e d5:e', 'e4:q@3 g4:q f4:q g4:q'],
    [`c5:e ${up}`, 'e4:q g4:q f4:q g4:q'],
    ['c5:e@1 g5:e@5 f5:e e5:e d5:e@2 f5:e@4 e5:e d5:e', 'e4:q g4:q g3+b3:q@53 f4:q'],
    ['c5:e@1 e5:e@3 g5:e@5 e5:e c5:q r:q', 'c4+e4:q@53 g4:q c4+e4:q r:q', RE],
    ['b4:e@1 c5:e d5:e e5:e f5:e@5 d5:e@3 f5:e d5:e', 'f4:q@2 g4:q@1 f4:q g4:q', RS],
    ['c5:e@1 d5:e e5:e f5:e g5:e@5 e5:e@3 g5:e e5:e', 'e4:q@3 g4:q e4:q g4:q'],
    ['d5:e@1 e5:e f5:e g5:e a5:e@5 f5:e@3 a5:e f5:e', 'b3:q@5 g4:q b3:q g4:q'],
    ['e5:q@2 g5:q@4 e5:q g5:q@5', 'c4:q@5 g4:q c4:q g4:q'],
    ['b4:e@1 c5:e d5:e e5:e f5:e@5 d5:e f5:e d5:e', 'f4:q@2 g4:q f4:q g4:q'],
    ['c5:e@1 d5:e e5:e f5:e g5:e e5:e g5:e e5:e', 'e4:q@3 g4:q e4:q g4:q'],
    ['f5:e@4 g5:e f5:e d5:e@2 b4:e@1 d5:e@2 b4:e@1 d5:e@2', 'g3+d4:q@52 f4:q g3+d4:q f4:q'],
    ['c5:q@1 c6:q@5 c5:q r:q', 'c4+e4:q@42 c4+e4:q c4+e4:q r:q', RE],
  ],
};

// ---------- No.4 ----------
const C3 = 'c4+e4+g4:h.', G3 = 'b3+d4+g4:h.';
const n4 = {
  no: 4, tempo: 'Andantino', bpm: 88, time: [3, 4],
  measures: [
    [rep('c5:q@1', 3), `${C3}@421`],
    ['e5:q@3 d5:q@2 c5:q@1', 'R'],
    [rep('d5:q@2', 3), `${G3}@531`],
    ['f5:q@4 e5:q@3 d5:q@2', 'R'],
    [first('c5+e5:q', 13, 3), `${C3}@421`],
    ['e5+g5:q@35 d5+f5:q@24 c5+e5:q@13', 'R'],
    ['c5+e5:q@24 b4+d5:q@13 b4+d5:q', 'g3:h@5 g4:q@1'],
    ['b4+d5:h.', 'f4:q@2 d4:q@4 g4:q@1'],
    [first('c5:q', 2, 3), `${C3}@531`],
    ['e5:q@4 d5:q@3 c5:q@1', 'R'],
    [first('d5:q', 2, 3), `${G3}@531`],
    ['f5:q@4 e5:q d5:q', 'R'],
    ['c5+e5:q@13 d5+f5:q@24 e5+g5:q@35', C3],
    ['e5+g5:q@24 f5+a5:q@35 e5+g5:q@24', 'R'],
    ['d5+f5:q@13 c5+e5:q@24 b4+d5:q@13', 'g3:q@5 g4:q@1 f4:q@2'],
    ['c5:q@2 c5:q@1 c5:q@1', 'c4+e4:h.@53', RE],
    ['g5:q@5 e5:q@3 c5:q@1', `${C3}@4`, RS],
    ['g5:q e5:q c5:q', C3],
    ['g5:q@5 f5:q@4 d5:q@2', `${G3}@5`],
    ['g5:q f5:q d5:q', G3],
    ['g5:q e5:q c5:q', C3],
    ['g5:q e5:q c5:q@1', C3],
    ['b4:q@3 d5:q@5 c5:q@4', 'g3:h.'],
    ['b4:q@3 a4:q@2 g4:q@1', 'R'],
    ['c5:q@3 c5:q@1 c5:q@1', `${C3}@4`],
    ['c5:q d5:q e5:q', C3],
    [first('d5:q', 2, 3), `${G3}@5`],
    ['d5:q e5:q f5:q', G3],
    ['e5:q@3 e5+g5:q@35 e5+g5:q', `${C3}@4`],
    ['e5+g5:q@24 f5+a5:q e5+g5:q', C3],
    ['d5+f5:q@13 c5+e5:q@24 b4+d5:q', 'g3+f4:h.@51'],
    ['c5:q@2 c5:q@1 c5:q@1', 'c4+e4:h.@42', RE],
  ],
};

// ---------- No.5 ----------
const ceg = 'c4:q e4:q g4:q', bdg = 'b3:q d4:q g4:q', bfg = 'b3:q f4:q g4:q', cfa = 'c4:q f4:q a4:q';
const n5 = {
  no: 5, tempo: 'Allegretto', bpm: 120, time: [3, 4],
  measures: [
    ['e5:h@3 e5:q@3', 'c4:q@4 e4:q@2 g4:q@1'],
    ['e5:h@3 e5:q@3', ceg],
    ['g5:h@5 f5:q', 'b3:q@5 d4:q@3 g4:q@1'],
    ['e5:h.', 'c4:q@4 e4:q g4:q'],
    ['d5:h@2 d5:q', 'b3:q@5 f4:q@2 g4:q@1'],
    ['d5:h d5:q', bfg],
    ['e5:h.@3', 'c4:q@5 e4:q@3 g4:q'],
    ['c5:h@1 c5:e@1 d5:e@2', 'c4:q@5 e4:q@3 g4:q'],
    ['e5:h@3 e5:q', 'c4:q@4 e4:q@2 g4:q'],
    ['e5:h e5:q', ceg],
    ['g5:h@5 f5:q', 'b3:q@5 d4:q@3 g4:q'],
    ['e5:h e5+g5:q@35', 'c4:q@4 e4:q@2 g4:q'],
    ['c5+e5:h@13 c5+e5:q@24', 'g3:q@5 c4:q@2 e4:q@1'],
    ['b4+d5:h@13 b4+d5:q', 'g3:q@5 b3:q@3 d4:q@1'],
    ['c5:h.@2', 'c4:q@5 e4:q@3 g4:q@1'],
    ['R', ceg, RE],
    ['e5+g5:h@13 e5+g5:q', 'c4:q@5 e4:q@3 g4:q@1', RS],
    ['f5+a5:h@24 f5+a5:q', 'c4:q@5 f4:q@2 a4:q@1'],
    ['e5+g5:h.@13', ceg],
    ['e5+c6:h.', ceg],
    ['e5+g5:h e5+g5:q', ceg],
    ['f5+a5:h.', cfa],
    ['e5+g5:h.', ceg],
    ['e5+c6:h.', ceg],
    ['e5:h@1 e5:q@3', 'c4:q@4 e4:q g4:q'],
    [rep('e5:q@3', 3), ceg],
    ['g5:h f5:q', 'b3:q@5 d4:q g4:q'],
    ['e5:h e5+g5:q@35', 'c4:q@4 e4:q g4:q'],
    ['c5+e5:h@13 c5+e5:q@24', 'g3:q@5 c4:q@2 e4:q@1'],
    ['b4+d5:h@13 b4+d5:q@13', 'g3:q b3:q d4:q'],
    ['c5:h.@2', 'c4:q@5 e4:q@3 g4:q'],
    ['R', 'c4:h.', RE],
  ],
};

// ---------- No.6 ----------
// 왼손 두 성부: 위 = 쉼표 + 화음 두 번, 아래 = 점2분음표 베이스
const pat = (ch, bass, fc = '', fb = '') =>
  `r:q ${ch}:q${fc && '@' + fc} ${ch}:q || ${bass}:h.${fb && '@' + fb}`;
const EG = 'e4+g4', FA = 'f4+a4';
const run = 'c5:e d5:e e5:e f5:e g5:e e5:e', runF = 'c5:e@1 d5:e e5:e f5:e g5:e@5 e5:e@3';
const stop = 'c5:q r:q r:q';
const P = pat(EG, 'c4');
const n6 = {
  no: 6, tempo: 'Allegro vivace', bpm: 132, time: [3, 4],
  measures: [
    [runF, pat(EG, 'c4', '31', '5')],
    ['c5:q@1 r:q r:q', P],
    [run, P],
    [stop, P],
    ['a5+c6:h@35 f5+a5:q@13', pat(FA, 'c4', '21', '5')],
    ['e5+g5:h@35 c5+e5:q@13', P],
    ['e5+g5:q@35 d5+f5:q@24 c5+e5:q@13', 'c4:q@5 g4:q@1 g4:q@1'],
    ['c5+e5:h@35 b4+d5:q@24', 'g3:q g4:q g4:q'],
    [runF, pat(EG, 'c4', '', '5')],
    [stop, P],
    [run, P],
    [stop, P],
    ['a5+c6:h@35 f5+a5:q@13', pat(FA, 'c4', '21', '5')],
    ['e5+g5:h@35 c5+e5:q@24', P],
    ['d5+f5:q@35 c5+e5:q b4+d5:q', 'g3:q g4:q g4:q'],
    ['c5:q@2 r:q r:q', pat(EG, 'c4', '', '5'), RE],
    ['g4:e@1 a4:e b4:e c5:e d5:e@5 b4:e', pat('b3+d4', 'g3', '', '5'), RS],
    ['g4:q r:q r:q', pat('b3+d4', 'g3')],
    [run, pat('c4+e4', 'g3', '21')],
    [stop, pat('c4+e4', 'g3')],
    ['f5:q@1 d6:q@5 f5:q@1', pat('d4+g4', 'b3')],
    ['e5:q@2 c6:q@5 c5+e5:q@13', pat(EG, 'c4', '21', '4')],
    ['b4+d5:q@12 b4+d5+g5:q@125 b4+d5+g5:q', 'g3:q g4:q g4:q'],
    ['b4+d5+g5:q r:q r:q', 'g4:q f4:q@2 d4:q@4'],
    [run, P],
    [stop, P],
    [run, P],
    [stop, P],
    ['a5+c6:h f5+a5:q@13', pat(FA, 'c4')],
    ['e5+g5:h@35 c5+e5:q@24', P],
    ['d5+f5:q@35 c5+e5:q b4+d5:q', 'g3:q g4:q g4:q'],
    [stop, pat(EG, 'c4', '', '5'), RE],
  ],
};

// ---------- No.7 ----------
const n7 = {
  no: 7, tempo: 'Allegretto', bpm: 116, time: [3, 4],
  measures: [
    [rep('g4+e5:q@14', 3), 'c4:h.@1'],
    ['g4+e5:q@14 a4+f5:q@15 g4+e5:q@14', 'c4:h.'],
    [first('f4+d5:q', 14, 3), 'g3+b3:h.@42'],
    ['f4+d5:q@14 g4+e5:q@15 f4+d5:q@14', 'g3+b3:h.'],
    [first('e4+c5:q', 14, 3), 'c4:h.'],
    ['e4+c5:q@14 f4+d5:q@15 e4+c5:q@14', 'c4:h.'],
    [first('d4+b4:q', 14, 3), 'g3:q@4 g3:q g3:q'],
    ['d4+b4:h@14 g4:q@2', 'g3:h.'],
    ['g4+e5:q@15 g4+e5:q@14 g4+e5:q', 'c4:h.@1'],
    ['g4+e5:q@14 a4+f5:q@15 g4+e5:q@14', 'c4:h.@2'],
    ['g4+e5:q@15 f4+d5:q@14 f4+d5:q', 'g3+b3:h.@53'],
    ['f4+d5:q@14 g4+e5:q@15 f4+d5:q@14', 'g3+b3:h.'],
    ['e4+c5:q@13 f4+d5:q@14 g4+e5:q@15', 'c4:h.@2'],
    ['f4+d5:q@15 e4+c5:q@14 d4+b4:q@13', 'g3:h.'],
    [rep('e4+c5:q@14', 3), 'c4:h.'],
    ['e4+c5:h.@14', 'c4:h.', RE],
    ['b4+d5:q@12 d5+b5:q@15 d5+b5:q@15', 'g3:h.@5', RS],
    ['d5+b5:q@14 e5+c6:q@15 d5+b5:q@14', 'g3:h.@5'],
    ['d5+b5:q@15 c5+a5:q@14 c5+a5:q@14', 'd4:h.@1'],
    ['c5+a5:h.@14', rep('d4:q@2', 3)],
    [first('c5+a5:q', 14, 3), 'd4:h.'],
    ['c5+a5:q@14 d5+b5:q@15 c5+a5:q@14', 'd4:h.'],
    ['c5+a5:q@15 b4+g5:q@14 b4+g5:q', 'g4:h.'],
    ['b4+g5:h.', 'g3:q@5 g3:q@4 g3:q@4'],
    [first('d5+f5:q', 13, 3), 'g3+b3:h.@42'],
    ['f5+a5:q@35 e5+g5:q@24 d5+f5:q@13', 'g3+b3:h.'],
    [first('c5+e5:q', 13, 3), 'c4:h.@1'],
    ['e5+g5:q@35 d5+f5:q c5+e5:q', 'c4:h.'],
    ['a4+f5:q@15 g4+e5:q@14 f4+d5:q@13', 'f3:h.@5'],
    ['f4+d5:q@15 e4+c5:q@14 d4+b4:q@13', 'g3:h.@4'],
    ['e4+c5:q@14 e4+c5:q@14 g4+e5:q@15', 'c4:h.@1'],
    ['e4+c5:h.@14', 'c4:h.@2', RE],
  ],
};

// ---------- No.8 ----------
const n8 = {
  no: 8, tempo: 'Allegretto con moto', bpm: 112, time: [3, 4],
  measures: [
    ['e5:q.@3 d5:e c5:q', 'c4:q@5 e4:q@3 g4:q@1'],
    ['e5:q. d5:e c5:q', ceg],
    ['c5:h.@2', 'd4:q@4 f4:q@2 g4:q@1'],
    ['b4:h.', 'd4:q@4 f4:q@2 g4:q'],
    ['f5+a5:q.@35 e5+g5:e@24 d5+f5:q@13', 'b3:q@5 d4:q@3 g4:q'],
    ['f5+a5:q. e5+g5:e d5+f5:q@13', bdg],
    ['d5+f5:h.@24', bdg],
    ['c5+e5:h.@13', 'c4:q@4 e4:q g4:q'],
    [first('a4+f#5:q', 14, 3), first('c4+d4:q', 32, 3)],
    ['a4+f#5:q d5:e@1 f#5:e@2 a5:e@4 f#5:e', 'c4+d4:h.'],
    [rep('d5+g5:q@13', 3), first('b3+d4:q', 42, 3)],
    ['d5+g5:q@13 g5:e@1 b5:e@2 d6:e@4 b5:e@2', 'b3+d4:h.'],
    ['e6:q@5 d6:e c6:e b5:e a5:e@1', 'c4+e4:h.@31'],
    ['d6:e@5 c6:e b5:e a5:e g5:e@1 f#5:e@2', 'd4+a4+c5:h.@521'],
    ['g5:e@1 g6:e@5 f#6:e@4 g6:e@5 f#6:e@4 g6:e@5', first('g4+b4:q', 31, 3)],
    ['g5:h.@1', 'g4+b4:h.', RE],
    ['d5:q.@1 e5:e f5:q@3', 'b3:q@5 d4:q g4:q', RS],
    ['f5:q.@2 g5:e@3 f5:q@2', bdg],
    ['e5:q@1 e6:e@5 c6:e@3 e6:e c6:e', 'c4:q@4 e4:q g4:q'],
    ['g5:h.@1', ceg],
    ['g5:q.@1 a5:e bb5:q@3', 'e4:q@5 g4:q c5:q'],
    ['bb5:q.@2 a5:e bb5:q', 'e4:q g4:q c5:q'],
    ['a5:q@1 f6:e@5 d6:e@3 f6:e d6:e', 'f4:q@4 a4:q c5:q'],
    ['c6:h.', 'f4:q a4:q c5:q'],
    [first('g5+b5:q', 13, 3), first('f4+g4:q', 32, 3)],
    ['g5+b5:q g5:e@1 b5:e@2 d6:e@4 b5:e@2', 'f4+g4:h.'],
    [first('g5+c6:q', 13, 3), first('e4+g4:q', 42, 3)],
    ['g5+c6:q c6:e@1 e6:e@2 g6:e@4 e6:e@2', 'e4+g4:h.'],
    ['a6:e@5 g6:e f6:e e6:e d6:e@1 c6:e@4', 'g3+b3+d4:h.@531'],
    ['b5:e a5:e g5:e@1 f5:e@4 e5:e d5:e', 'g3+b3+f4:h.@531'],
    ['c5:e@1 c6:e@5 b5:e@4 c6:e b5:e c6:e', first('c4+e4:q', 21, 3)],
    ['c5:h.@1', 'c4+e4:h.', RE],
  ],
};

// ---------- No.9 ----------
const A16 = rep('c4+e4:s g4:s', 4), B16 = rep('b3+d4:s g4:s', 4);
const A16f = `c4+e4:s@53 g4:s ${rep('c4+e4:s g4:s', 3)}`;
const B16f = `b3+d4:s@52 g4:s ${rep('b3+d4:s g4:s', 3)}`;
const n9 = {
  no: 9, tempo: 'Allegro', bpm: 112, time: [2, 4],
  measures: [
    ['g5:e@1 c6:e@3 c6:e@3 c6:e@3', `c4+e4:s@53 g4:s@1 ${rep('c4+e4:s g4:s', 3)}`],
    ['c6:e@1 e6:e@3 e6:e@3 e6:e@3', A16],
    ['d6:e@2 g6:e@5 g6:e g6:e', B16f],
    ['g6:q@5 e6:q@3', A16f],
    ['g5:e@1 c6:e@3 c6:e c6:e', A16],
    ['c6:e@1 e6:e@3 e6:e e6:e', A16],
    ['d6:e@2 g6:e@5 g6:e g6:e', B16f],
    ['c6:q@1 r:q', 'c4+e4:s@53 g4:s c4+e4:s g4:s c4+e4:q', RE],
    ['d6:e@3 d6:e@3 e6:s d6:s c6:s d6:s', B16f, RS],
    ['e6:e@4 c6:e@2 c6:e@2 c6:e@2', A16],
    ['d6:e@3 d6:e e6:s d6:s c6:s d6:s', B16],
    ['e6:e c6:e c6:e c6:e', A16],
    ['g5:e@1 c6:e@3 c6:e c6:e', A16],
    ['c6:e@1 e6:e@3 e6:e e6:e', A16],
    ['d6:e@2 g6:e@5 g6:e g6:e', B16],
    ['c6:q@1 r:q', 'c4+e4:s g4:s c4+e4:s g4:s c4+e4:q', RE],
  ],
};

// ---------- No.10 ----------
const Cc = rep('c4+e4+g4:e', 4), G7c = rep('d4+f4+g4:e', 4), Fc = rep('c4+f4+a4:e', 4);
const g4e = rep('g4:e', 4), Dc = rep('d4+f#4:e', 4), d4e = rep('d4:e', 4);
const n10 = {
  no: 10, tempo: 'Allegro molto', bpm: 132, time: [2, 4],
  measures: [
    ['c5:h@1', first('c4+e4+g4:e', 531, 4)],
    ['e5:h@2', Cc],
    ['g5:h@3', Cc],
    ['c6:h@5', Cc],
    ['b5:q@3 b5:q', first('d4+f4+g4:e', 421, 4)],
    ['c6:e@4 b5:e a5:e b5:e', G7c],
    ['c6:q@4 c6:q', Cc],
    ['g5:h@1', Cc],
    ['a5:q@3 f5:q', first('c4+f4+a4:e', 521, 4)],
    ['c6:q@5 a5:q@3', Fc],
    ['g5:q@2 e5:q@1', Cc],
    ['c6:q@5 g5:q@3', Cc],
    ['f5:q@2 d5:q@1', first('b3+d4+g4:e', 531, 4)],
    ['e5:q@3 c5:q@1', first('c4+e4+g4:e', 531, 4)],
    ['c5+e5:h@24', 'g4:e@1 f#4:e@2 g4:e f#4:e'],
    ['b4+d5:q@13 r:q', 'g4:q r:q', RE],
    ['b4+d5:h@12', rep('g4:e@1', 4), RS],
    ['b4+d5:q b4+d5:q', g4e],
    ['e5+g5:q@35 c5+e5:q@13', g4e],
    ['b4+d5:h@24', g4e],
    ['a4+c5:q@13 a4+c5:q', first('d4+f#4:e', 42, 4)],
    ['a4+c5:q d5:q@4', Dc],
    ['a4+c5:h@13', 'g3:e@5 f#4:e@2 g4:e@1 f#4:e'],
    ['b4:e@2 a4+c5:e@13 b4+d5:e@24 c5+e5:e@35', 'g4:q r:q'],
    ['b4+d5:h@24', g4e],
    ['b4+d5:q@12 b4+d5:q', g4e],
    ['e5+g5:q@35 c5+e5:q@13', g4e],
    ['b4+d5:h@12', g4e],
    ['a4+f#5:q@14 b4+g5:q@15', first('d4:e', 3, 4)],
    ['c5+a5:q@15 a4+f#5:q@14', first('d4:e', 2, 4)],
    ['b4+g5:h@15', 'g3:e@5 f#4:e@2 g4:e@1 f#4:e'],
    ['R', 'g4:e f4:e e4:e d4:e@4'],
    ['c5:h@1', Cc],
    ['e5:h@2', Cc],
    ['g5:h@3', Cc],
    ['c6:h@5', Cc],
    ['b5:q@3 b5:q', G7c],
    ['c6:e b5:e a5:e b5:e', G7c],
    ['c6:q c6:q', Cc],
    ['g5:h', Cc],
    ['a5:q@3 f5:q', Fc],
    ['c6:q@5 a5:q', Fc],
    ['g5:q@2 e5:q@1', Cc],
    ['c6:q g5:q', Cc],
    ['e5+g5:q@35 d5+f5:q@24', g4e],
    ['c5+e5:q@13 b4+d5:q@24', g4e],
    ['c5:h@3', 'c4:e e4:e g4:e e4:e'],
    ['R', 'c4:q r:q', RE],
  ],
};

// ---------- 출력 ----------
writeCollection({
  folder: 'czerny139', opus: 'Op.139', order: 2,
  group: '체르니 Op.139 (100 Progressive Studies)',
  pieces: [n1, n2, n3, n4, n5, n6, n7, n8, n9, n10],
});
