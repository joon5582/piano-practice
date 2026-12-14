// 체르니 100 (Op.599 "Erster Lehrmeister") No.1~10 → MusicXML
// 음·리듬: Czerny (퍼블릭 도메인) / 운지: Adolf Ruthardt 편집 Peters판 (1934 사망, 퍼블릭 도메인)
// 실행 (app 폴더에서): node scripts/czerny599.mjs   — 표기법은 musicxml.mjs 참고
import { RE, RS, writeCollection } from './musicxml.mjs';

const T = [4, 4];
const BPM = 80;

// ---------- No.1 ----------
const n1 = {
  no: 1, time: T, bpm: BPM,
  measures: [
    ['c5:w@1', 'c4:h@5 e4:h@3'],
    ['d5:h@2 e5:h@3', 'g4:w@1'],
    ['c5:w@1', 'c4:h@5 e4:h@3'],
    ['d5:h@2 e5:h@3', 'g4:w@1'],
    ['c5:h@1 e5:h@3', 'c4:w@5'],
    ['g5:h@5 f5:h@4', 'e4:h@3 f4:h@2'],
    ['e5:h@3 d5:h@2', 'g4:h@1 f4:h@2'],
    ['c5:w@1', 'e4:w@3', RE],
    ['d5:h@2 e5:h@3', 'g4:w@1', RS],
    ['f5:h@4 d5:h@2', 'g4:w@1'],
    ['e5:h@3 f5:h@4', 'c4:h@5 d4:h@4'],
    ['g5:h@5 e5:h@3', 'e4:h@3 c4:h@5'],
    ['d5:h@2 e5:h@3', 'g4:w@1'],
    ['f5:h@4 d5:h@2', 'g4:w@1'],
    ['c5:h@1 e5:h@3', 'e4:h@3 g4:h@1'],
    ['c5:w@1', 'c4:w@5', RE],
  ],
};

// ---------- No.2 ----------
const n2 = {
  no: 2, time: T, bpm: BPM,
  measures: [
    ['g5:h@2 c6:h@5', 'e4:h@3 c4:h@5'],
    ['b5:h@4 a5:h@3', 'f4:h@2 c4:h@5'],
    ['g5:h@2 g5:h@2', 'e4:h@3 c4:h@5'],
    ['g5:w@2', 'e4:h@3 c4:h@5'],
    ['b5:w@4', 'd4:h@4 g4:h@1'],
    ['b5:w@4', 'f4:h@2 d4:h@4'],
    ['c6:h@5 g5:h@2', 'e4:h@3 g4:h@1'],
    ['g5:w@2', 'e4:h@3 g4:h@1'],
    ['g5:h@2 c6:h@5', 'e4:h@3 c4:h@5'],
    ['b5:h@4 a5:h@3', 'f4:h@2 c4:h@5'],
    ['g5:h@2 g5:h@2', 'e4:h@3 c4:h@5'],
    ['g5:w@2', 'e4:h@3 c4:h@5'],
    ['b5:h@4 b5:h@4', 'd4:h@4 g4:h@1'],
    ['b5:h@4 b5:h@4', 'f4:h@2 d4:h@4'],
    ['c6:h@5 c6:h@5', 'c4:h@5 e4:h@3'],
    ['c6:w@5', 'c4:w@5', RE],
    ['b5:h@3 c6:h@4', 'g4:w@1', RS],
    ['d6:h@5 b5:h@3', 'g4:w@1'],
    ['c6:h@4 g5:h@1', 'c4:h@5 g4:h@1'],
    ['g5:w@1', 'e4:h@3 c4:h@5'],
    ['b5:h@3 c6:h@4', 'g4:w@1'],
    ['d6:h@5 b5:h@3', 'g4:h@1 g4:h@1'],
    ['c6:h@4 g5:h@1', 'c4:h@5 e4:h@3'],
    ['g5:w@1', 'g4:h@1 f4:h@2'],
    ['g5:h@1 c6:h@4', 'e4:h@3 c4:h@5'],
    ['b5:h@3 a5:h@2', 'f4:h@2 c4:h@5'],
    ['g5:h@1 g5:h@1', 'e4:h@3 c4:h@5'],
    ['g5:w@1', 'e4:h@3 c4:h@5'],
    ['b5:w@3', 'd4:h@4 g4:h@1'],
    ['b5:w@3', 'f4:h@2 d4:h@4'],
    ['c6:h@4 c6:h@4', 'c4:h@5 e4:h@3'],
    ['c6:w@4', 'c4:w@5', RE],
  ],
};

// ---------- No.3 ----------
const n3 = {
  no: 3, time: T, bpm: BPM,
  measures: [
    ['g4:h@1 b4:h@3', 'g3:w@5'],
    ['d5:h@5 d5:h@5', 'g3:w@5'],
    ['d5:w@5', 'g3:h@5 b3:h@3'],
    ['b4:w@3', 'd4:h@1 d4:h@1'],
    ['a4:h@2 b4:h@3', 'd4:w@1'],
    ['c5:h@4 a4:h@2', 'd4:w@1'],
    ['b4:h@3 d5:h@5', 'g3:h@5 b3:h@3'],
    ['g4:w@1', 'g3:w@5', RE],
    ['a4:w@2', 'd4:h@1 c4:h@2', RS],
    ['g4:h@1 a4:h@2', 'b3:h@3 a3:h@4'],
    ['b4:h@3 c5:h@4', 'g3:h@5 a3:h@4'],
    ['d5:w@5', 'b3:h@3 g3:h@5'],
    ['d5:h@5 b4:h@3', 'd4:w@1'],
    ['c5:h@4 a4:h@2', 'd4:w@1'],
    ['b4:h@3 g4:h@1', 'g3:h@5 b3:h@3'],
    ['g4:w@1', 'g3:w@5', RE],
  ],
};

// ---------- No.4 ----------
const n4 = {
  no: 4, time: T, bpm: BPM,
  measures: [
    ['c6:h@1 d6:h@2', 'e4:h@3 g4:h@1'],
    ['e6:w@3', 'c4:h@5 g4:h@1'],
    ['c6:h@1 d6:h@2', 'e4:h@3 g4:h@1'],
    ['e6:w@3', 'c4:h@5 g4:h@1'],
    ['f6:h@4 f6:h@4', 'd4:h@4 g4:h@1'],
    ['g6:h@5 f6:h@4', 'd4:h@4 g4:h@1'],
    ['e6:w@3', 'c4:h@5 g4:h@1'],
    ['c6:w@1', 'e4:w@3', RE],
    ['d6:h@2 d6:h@2', 'g4:h@1 f4:h@2', RS],
    ['e6:h@3 f6:h@4', 'e4:h@3 d4:h@4'],
    ['g6:h@5 e6:h@3', 'c4:h@5 g4:h@1'],
    ['c6:w@1', 'e4:h@3 c4:h@5'],
    ['d6:h@2 d6:h@2', 'g4:w@1'],
    ['f6:h@4 d6:h@2', 'g4:w@1'],
    ['c6:h@1 e6:h@3', 'c4:w@5'],
    ['c6:w@1', 'c4:w@5', RE],
  ],
};

// ---------- No.5 ----------
const arpC = 'g4:q@1 c5:q@2 e5:q@4 g5:q@5', fdfd = 'f5:q@4 d5:q@2 f5:q@4 d5:q@2';
const arpF = 'c5:q@1 f5:q@2 a5:q@4 c6:q@5', downC = 'c6:q@5 g5:q@3 e5:q@2 c5:q@1';
const n5 = {
  no: 5, time: T, bpm: BPM,
  measures: [
    [arpC, 'c4:h@5 c4:h@5'],
    [fdfd, 'g4:h@1 g4:h'],
    ['b4:q@1 b4:q@1 d5:q@3 f5:q@5', 'g4:h g4:h'],
    ['e5:q@4 c5:q@2 e5:q@4 c5:q@2', 'c4:h@5 c4:h'],
    [arpC, 'c4:h c4:h'],
    [fdfd, 'g4:h@1 g4:h'],
    ['b4:q@1 d5:q@3 b4:q@1 d5:q@3', 'g4:h g4:h'],
    ['c5:q@2 e5:q@4 c5:h@2', 'c4:w@5', RE],
    [arpF, 'f4:h@2 f4:h@2', RS],
    [downC, 'e4:h@3 c4:h@5'],
    [arpF, 'f4:h@2 f4:h@2'],
    [downC, 'e4:h@3 c4:h@5'],
    ['g5:q@2 c6:q@5 b5:q@4 a5:q@3', 'e4:h@3 f4:h@2'],
    ['g5:q@2 e5:q@1 g5:q@3 e5:q@1', 'e4:h@3 c4:h@5'],
    [fdfd, 'g4:h@1 g4:h'],
    ['c5:q@1 e5:q@3 c5:h@1', 'c4:w@5', RE],
  ],
};

// ---------- No.6 ----------
const n6 = {
  no: 6, time: T, bpm: BPM,
  measures: [
    ['g4:q@1 b4:q@2 d5:q@3 g5:q@5', 'g3:w@5'],
    ['d5:w@2', 'g3:q@5 a3:q@4 b3:q@3 c4:q@2'],
    ['c5:q@1 a5:q@5 c5:q@1 a5:q@5', 'd4:h@1 d4:h@1'],
    ['b4:q@1 g5:q@5 b4:q@1 g5:q@5', 'g3:h@5 g3:h@5'],
    ['d5:q@1 g5:q@2 b5:q@4 d6:q@5', 'g3:w@5'],
    ['b5:w@3', 'g3:q@5 d4:q@1 b3:q@3 g3:q@5'],
    ['c6:q@4 a5:q@2 c6:q@4 a5:q@2', 'd4:h@1 d4:h@1'],
    ['g5:q@1 g5:q g5:h', 'g3:w@5', RE],
    ['a5:h@2 g5:q@1 a5:q@2', 'd4:q@1 c4:q@2 b3:q@3 a3:q@4', RS],
    ['b5:w@3', 'g3:q@5 d4:q@1 b3:q@3 g3:q@5'],
    ['a5:h@2 g5:q@1 a5:q@2', 'd4:q@1 c4:q@2 b3:q@3 a3:q@4'],
    ['b5:w@3', 'g3:q@5 b3:q@3 d4:q@1 b3:q@3'],
    ['d6:q@5 b5:q@3 d6:q@5 b5:q@3', 'g3:w@5'],
    ['g5:q@1 b5:q@3 g5:q@1 b5:q@3', 'g3:w@5'],
    ['c6:q@4 a5:q@2 c6:q@4 a5:q@2', 'd4:h@1 d4:h@1'],
    ['g5:q@1 g5:q g5:h', 'g3:w@5', RE],
  ],
};

// ---------- No.7 ----------
const n7 = {
  no: 7, time: T, bpm: BPM,
  measures: [
    ['c6:q@1 d6:q@2 e6:q@3 f6:q@4', 'c4:w@5'],
    ['g6:h@5 g6:h@5', 'c4:h@5 e4:h@3'],
    ['f6:q@4 d6:q@2 f6:q@4 d6:q@2', 'g4:h@1 g4:h'],
    ['c6:h@1 c6:h@1', 'c4:w@5', RE],
    ['f6:q@4 e6:q@3 d6:q@2 g6:q@5', 'g4:h@1 g4:h', RS],
    ['e6:h@3 c6:h@1', 'c4:h@5 e4:h@3'],
    ['f6:q@4 e6:q@3 d6:q@2 g6:q@5', 'g4:h@1 g4:h'],
    ['c6:w@1', 'c4:h@5 c4:h', RE],
  ],
};

// ---------- No.8 ----------
const CEG = 'c5+e5+g5:w@135';
const n8 = {
  no: 8, time: T, bpm: BPM,
  measures: [
    [CEG, 'c4:h@5 e4:h@3'],
    [CEG, 'c4:h@5 e4:h@3'],
    ['b4+d5+g5:w@125', 'g4:h@1 g4:h@1'],
    [CEG, 'c4:w@5', RE],
    ['b4+d5+f5:w@135', 'g4:h@1 g4:h@1', RS],
    ['c5+e5:w@24', 'c4:w@5'],
    ['b4+d5+f5:w@135', 'g4:h@1 g4:h@1'],
    ['c5+e5:w@24', 'c4:w@5'],
    ['g4+c5+e5:w@135', 'c4:h@2 e4:h@1'],
    ['g4+c5+e5:w@135', 'c4:h@2 e4:h@1'],
    ['f4+b4+d5:w@135', 'g3:h@5 g3:h@5'],
    ['e4+g4+c5:w@125', 'c4:w@2', RE],
  ],
};

// ---------- No.9 ----------
const C3 = 'c4+e4+g4:w@421';
const n9 = {
  no: 9, time: T, bpm: BPM,
  measures: [
    ['c5:q@1 e5:q@3 g5:q@5 e5:q@3', C3],
    ['c5:q@1 e5:q@3 g5:q@5 e5:q@3', C3],
    ['f5:q@4 d5:q@2 f5:q@4 d5:q@2', 'b3+d4+g4:w@531'],
    ['e5:h@3 c5:h@1', C3, RE],
    ['d5:q@2 d5:q d5:q d5:q', 'g3+b3+d4:w@531', RS],
    ['e5:q@3 c5:q@1 g5:h@5', 'g3+c4+e4:w@521'],
    ['g5:q@5 f5:q@4 d5:q@2 b4:q@1', 'g3+d4+f4:w@521'],
    ['c5:q@2 c5:q c5:h', C3, RE],
  ],
};

// ---------- No.10 ----------
const n10 = {
  no: 10, time: T, bpm: BPM,
  measures: [
    ['e5+g5+c6:h@125 e5+g5+c6:h', 'c4+e4+g4:h@421 c4+e4+g4:h'],
    ['c5+e5+g5:h@124 c5+e5+g5:h', 'c4+e4+g4:h c4+e4+g4:h'],
    ['d5+g5+b5:h@135 d5+g5+b5:h', 'g3+d4+f4:h@521 g3+d4+f4:h'],
    ['e5+g5+c6:w@125', 'c4+e4+g4:w@421', RE],
    ['c5+f5+a5:h@135 c5+f5+a5:h', 'c4+f4+a4:h@521 c4+f4+a4:h', RS],
    ['c5+e5+g5:w@124', 'c4+e4+g4:w@531'],
    ['b4+d5+f5:h@245 b4+d5+f5:h', 'g3+d4+f4:h@521 g3+d4+f4:h'],
    ['g4+c5+e5:w@135', 'c4+e4:w@31'],
    ['g4+b4+d5:h@124 g4+b4+d5:h', 'g3+d4:h@52 g3+d4:h'],
    ['g4+c5+e5:h@135 g4+c5+e5:h', 'c4+e4:h@31 c4+e4:h'],
    ['d5+f5:h@35 b4+d5:h@13', 'g3+b3+d4:h@531 g3+d4+f4:h@521'],
    ['c5:w@2', 'c4+e4:w@31', RE],
  ],
};

writeCollection({
  folder: 'czerny599', opus: 'Op.599', order: 1,
  group: '체르니 100 (Op.599)',
  pieces: [n1, n2, n3, n4, n5, n6, n7, n8, n9, n10],
});
