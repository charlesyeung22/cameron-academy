import { useMemo, type CSSProperties } from 'react';

const COLORS = ['var(--accent)', 'var(--math)', 'var(--reading)', 'var(--science)', 'var(--star)'];

/** One short burst on lesson completion. Hidden entirely when reduced motion is on. */
export function Confetti({ pieces = 70 }: { pieces?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: pieces }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: 2.2 + Math.random() * 1.6,
        dx: `${(Math.random() - 0.5) * 30}vw`,
        rot: `${Math.random() * 720 - 360}deg`,
        color: COLORS[i % COLORS.length],
        w: 6 + Math.random() * 6,
        round: Math.random() > 0.6,
      })),
    [pieces],
  );
  return (
    <div className="no-reduced-motion pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <span
          key={i}
          className="absolute top-0"
          style={
            {
              left: `${b.left}%`,
              width: b.w,
              height: b.round ? b.w : b.w * 1.6,
              borderRadius: b.round ? 999 : 2,
              background: b.color,
              '--dx': b.dx,
              '--rot': b.rot,
              animation: `confetti ${b.duration}s cubic-bezier(.25,.6,.4,1) ${b.delay}s both`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
