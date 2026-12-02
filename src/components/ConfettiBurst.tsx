import React from 'react';

const BURST_PARTICLES = [
  { id: 1, x: '-130px', y: '-110px', rotate: '-25deg', color: '#F279A2', kind: 'heart' },
  { id: 2, x: '120px', y: '-125px', rotate: '22deg', color: '#9EC6FA', kind: 'star' },
  { id: 3, x: '-165px', y: '-25px', rotate: '-40deg', color: '#C6B4FC', kind: 'heart' },
  { id: 4, x: '160px', y: '-30px', rotate: '35deg', color: '#FCE08B', kind: 'star' },
  { id: 5, x: '-85px', y: '-155px', rotate: '15deg', color: '#F7A1C4', kind: 'star' },
  { id: 6, x: '75px', y: '-160px', rotate: '-18deg', color: '#F279A2', kind: 'heart' },
  { id: 7, x: '-95px', y: '65px', rotate: '-30deg', color: '#9EC6FA', kind: 'heart' },
  { id: 8, x: '105px', y: '70px', rotate: '28deg', color: '#C6B4FC', kind: 'star' },
  { id: 9, x: '0px', y: '-175px', rotate: '0deg', color: '#F279A2', kind: 'heart' },
  { id: 10, x: '-45px', y: '-120px', rotate: '-12deg', color: '#FCE08B', kind: 'star' },
  { id: 11, x: '48px', y: '-115px', rotate: '16deg', color: '#F7A1C4', kind: 'heart' },
];

export function ConfettiBurst({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {BURST_PARTICLES.map((p) => (
        <div
          key={p.id}
          className="absolute animate-confetti"
          style={
            {
              '--tx': p.x,
              '--ty': p.y,
              '--rot': p.rotate,
            } as React.CSSProperties
          }
        >
          {p.kind === 'heart' ? (
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill={p.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill={p.color}>
              <path d="M12 1.5 L14.6 9.4 L22.5 12 L14.6 14.6 L12 22.5 L9.4 14.6 L1.5 12 L9.4 9.4 Z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
