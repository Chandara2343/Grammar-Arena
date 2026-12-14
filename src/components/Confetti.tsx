import { useMemo } from "react";
import type { CSSProperties } from "react";

const COLORS = ["#22c55e", "#3B82F6", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4"];

export default function Confetti({ n }: { n: number }) {
  const bits = useMemo(
    () => Array.from({ length: n }, (_, i) => ({
      x: Math.random() * 100, dx: (Math.random() - 0.5) * 180, r: Math.random() * 720 - 360,
      d: Math.random() * 0.25, t: 1.1 + Math.random() * 0.9, s: 6 + Math.random() * 6, c: COLORS[i % COLORS.length],
    })), [n]);
  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden" aria-hidden>
      {bits.map((b, i) => (
        <span key={i} className="confetti" style={{
          left: b.x + "%", width: b.s, height: b.s * 1.6, background: b.c,
          animationDelay: b.d + "s", animationDuration: b.t + "s", "--dx": b.dx + "px", "--r": b.r + "deg",
        } as CSSProperties} />
      ))}
    </div>
  );
}
