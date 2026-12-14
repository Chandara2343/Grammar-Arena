import { LV, LV_COLORS, TIER } from "../data/constants";

export default function LevelBar({ li, prog }: { li: number; prog: number }) {
  const frac = Math.min(100, ((li + prog / 100) / 5) * 100);
  const c = LV_COLORS[li];
  return (
    <div className="w-full">
      <div className="flex justify-between text-xs sm:text-sm font-bold mb-2">
        {LV.map((l, i) => (
          <span key={l} style={{ color: i <= li ? LV_COLORS[i] : "#64748b" }} className={i === li ? "scale-125 transition-transform" : "transition-transform"}>{l}</span>
        ))}
      </div>
      <div className="relative h-3 rounded-full bg-[#182844] overflow-hidden">
        <div className="sheen h-full rounded-full transition-all duration-700" style={{ width: frac + "%", backgroundColor: c }} />
        {[1, 2, 3, 4].map((i) => <span key={i} className="absolute top-0 h-full w-px bg-[#081021]/70" style={{ left: i * 20 + "%" }} />)}
      </div>
      <div className="text-center mt-3 text-xs tracking-[0.25em] font-semibold transition-colors" style={{ color: c }}>{TIER[li]}</div>
    </div>
  );
}
