// 화면 건반: 눌린 음(파랑), 칠 음(초록), 틀린 음(빨강) 표시. 마우스로도 칠 수 있음.
import React, { useMemo } from 'react';

const BLACK = new Set([1, 3, 6, 8, 10]);
const NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export default function Keyboard({ from = 36, to = 96, pressed, expected, wrong, onDown, onUp }) {
  const keys = useMemo(() => {
    const whites = [];
    const blacks = [];
    let wi = 0;
    for (let m = from; m <= to; m++) {
      if (BLACK.has(m % 12)) blacks.push({ m, left: wi });
      else whites.push({ m, i: wi++ });
    }
    return { whites, blacks, count: wi };
  }, [from, to]);

  const cls = (m, base) => [
    base,
    pressed.has(m) && 'is-pressed',
    expected.has(m) && 'is-expected',
    wrong.has(m) && 'is-wrong',
  ].filter(Boolean).join(' ');

  const handlers = (m) => ({
    onPointerDown: (e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); onDown(m); },
    onPointerUp: () => onUp(m),
    onPointerCancel: () => onUp(m),
  });

  const w = 100 / keys.count;
  return (
    <div className="keyboard" role="group" aria-label="피아노 건반">
      {keys.whites.map(({ m, i }) => (
        <div key={m} className={cls(m, 'key white')} style={{ left: `${i * w}%`, width: `${w}%` }} {...handlers(m)}>
          {m % 12 === 0 && <span className="label">{NAMES[0]}{Math.floor(m / 12) - 1}</span>}
        </div>
      ))}
      {keys.blacks.map(({ m, left }) => (
        <div key={m} className={cls(m, 'key black')} style={{ left: `${(left - 0.32) * w}%`, width: `${w * 0.64}%` }} {...handlers(m)} />
      ))}
    </div>
  );
}
