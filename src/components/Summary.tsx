import { LV } from "../data/constants";
import type { Config, GameState, Mode, Store } from "../types";
import Robot from "./Robot";

interface Props {
  g: GameState; store: Store; cfg: Config;
  start: (mode: Mode, level: number, review: boolean) => void;
  toMenu: () => void;
}

export default function Summary({ g, store, cfg, start, toMenu }: Props) {
  const acc = g.n ? Math.round((g.right / g.n) * 100) : 0;
  const stats: [string, string | number][] = [["Accuracy", acc + "%"], ["Best streak", g.best], ["XP earned", g.xp], ["Level reached", LV[g.li]]];
  return (
    <div className="max-w-xl mx-auto px-4 py-12 pop text-center">
      <div className="flex justify-center"><Robot mood={acc >= 60 ? "happy" : "idle"} /></div>
      <h2 className="text-3xl font-extrabold mt-2">Round complete!</h2>
      <p className="text-slate-400 mt-1">{acc >= 80 ? "Fantastic work." : acc >= 50 ? "Solid progress. Keep going." : "Every mistake is a lesson saved for review."}</p>
      <div className="grid grid-cols-2 gap-3 mt-6">
        {stats.map(([a, b]) => (
          <div key={a} className="rounded-xl bg-[#132038] border border-slate-700/60 py-4">
            <div className="text-2xl font-extrabold text-blue-400">{b}</div>
            <div className="text-xs uppercase tracking-widest text-slate-400">{a}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <button onClick={() => start(g.review ? "grammar" : g.mode, cfg.level, false)} className="flex-1 py-3 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] font-bold">Play Again</button>
        <button disabled={!store.mistakes.length} onClick={() => start("grammar", cfg.level, true)}
          className="flex-1 py-3 rounded-xl border border-slate-600 font-semibold disabled:opacity-40 hover:border-blue-400">Practice Mistakes ({store.mistakes.length})</button>
      </div>
      <button onClick={toMenu} className="mt-4 text-sm text-slate-400 hover:text-white underline">Back to menu</button>
    </div>
  );
}
