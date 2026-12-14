import { LV, LV_COLORS } from "../data/constants";
import Confetti from "./Confetti";
import type { GameState } from "../types";
import LevelBar from "./LevelBar";
import Robot from "./Robot";

interface Props {
  g: GameState; time: number;
  answer: (i: number) => void; next: () => void;
  fifty: () => void; skip: () => void; toMenu: () => void;
}

const chip = "px-3 py-1 rounded-full bg-[#132038] border border-slate-700";
const life = "px-3 py-2 rounded-lg bg-[#182844] border border-slate-700 text-slate-200 disabled:opacity-40 hover:border-blue-400";

export default function Game({ g, time, answer, next, fifty, skip, toMenu }: Props) {
  const q = g.q, done = g.picked !== null;
  const last = g.n >= g.total || g.hearts <= 0;
  const timed = g.mode === "sprint" && !g.review;
  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <LevelBar li={g.li} prog={g.prog} />
      {timed && (
        <div className="h-1.5 rounded-full bg-[#182844] mt-3 overflow-hidden">
          <div className={"h-full transition-all duration-1000 ease-linear " + (time <= 10 ? "bg-red-400" : "bg-amber-400")} style={{ width: Math.max(0, (time / 60) * 100) + "%" }} />
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2 mt-5 text-sm">
        <button onClick={toMenu} className="text-slate-400 hover:text-white">← Menu</button>
        <div className="flex gap-2 flex-wrap justify-end">
          <span className={chip + (g.streak >= 3 ? " flame" : "")}>🔥 Streak {g.streak}</span>
          <span className={chip}>⭐ {g.xp} XP</span>
          {g.mode === "survival" && <span className={chip}>{"❤️".repeat(Math.max(0, g.hearts)) || "💔"}</span>}
          {timed && (
            <span className={"px-3 py-1 rounded-full border " + (time <= 10 ? "bg-red-500/20 border-red-400 text-red-300" : "bg-[#132038] border-slate-700")}>
              ⏱ {time}s{g.streak >= 3 ? " · x" + (1 + Math.floor(g.streak / 3) * 0.5) : ""}
            </span>
          )}
          {g.review && <span className={chip}>Review {Math.min(g.n + 1, g.total)}/{g.total}</span>}
          {g.mode !== "sprint" && g.mode !== "survival" && !g.review && <span className={chip}>Q {Math.min(g.n + 1, g.total)}/{g.total}</span>}
        </div>
      </div>

      <div className="grid md:grid-cols-[280px_1fr] gap-6 mt-6 items-start">
        <div className="flex flex-col items-center">
          <Robot mood={g.mood} />
          <div className="mt-3 w-full rounded-2xl bg-[#132038] border border-slate-700/60 p-4 text-sm text-center">{g.msg}</div>
        </div>

        <div key={q.p + q.o[0].t + q.o[1].t} className="pop relative">
          {done && g.gain > 0 && <div className="xpfloat absolute right-3 -top-3 text-green-400 font-extrabold text-xl pointer-events-none z-10">+{g.gain} XP</div>}
          {done && g.mood === "happy" && <Confetti n={g.up ? 70 : g.streak >= 3 ? 28 : 12} />}
          <div className="rounded-2xl bg-[#132038] border border-slate-700/60 border-l-4 p-5 sm:p-6" style={{ borderLeftColor: LV_COLORS[q.lv] }}>
            <div className="text-xs uppercase tracking-widest text-blue-400 mb-2">{q.type === "g" ? "Grammar" : "Vocabulary"} · {LV[q.lv]}</div>
            <div className="text-xl sm:text-2xl font-bold leading-snug">{q.p}</div>
          </div>

          <div className="grid gap-3 mt-4">
            {q.o.map((o, i) => {
              if (g.hid.includes(i) && !done) return <div key={i} className="h-[68px] rounded-xl border-2 border-dashed border-slate-800" />;
              let cls = "bg-[#182844] border-slate-700 hover:border-blue-400";
              if (done) cls = o.ok ? "bg-green-500/15 border-green-400" : i === g.picked ? "bg-red-500/15 border-red-400" : "bg-[#182844]/50 border-slate-800 opacity-60";
              const badge = done && o.ok ? "bg-green-500 text-white" : done && i === g.picked ? "bg-red-500 text-white" : "bg-[#0F1A2E] text-blue-300";
              return (
                <button key={i} disabled={done} onClick={() => answer(i)} style={{ animationDelay: i * 70 + "ms" }}
                  className={"rise flex items-center gap-4 text-left p-4 rounded-xl border-2 transition " + cls + (done && o.ok ? " glow" : done && i === g.picked ? " shake" : "")}>
                  <span className={"w-9 h-9 shrink-0 rounded-lg grid place-items-center font-bold " + badge}>{"ABCD"[i]}</span>
                  <span className="font-medium text-base sm:text-lg">{o.t}</span>
                  {done && o.ok && <span className="ml-auto text-green-400">✓</span>}
                  {done && !o.ok && i === g.picked && <span className="ml-auto text-red-400">✗</span>}
                </button>
              );
            })}
          </div>

          {done && (
            <div className="mt-4 rounded-xl bg-[#0F1A2E] border border-slate-700 p-4 pop">
              <div className="text-sm text-slate-300">
                <b className={g.mood === "happy" ? "text-green-400" : "text-red-400"}>
                  {g.mood === "happy" ? "Correct" + (g.gain ? " +" + g.gain + " XP" : "") : "Answer: " + q.o.find((o) => o.ok)!.t}.
                </b>{" "}{q.ex}
              </div>
              {g.up && <div className="mt-2 text-sm font-bold text-blue-300">🎉 Level up! You reached {LV[g.li]}.</div>}
              <button autoFocus onClick={next} className="mt-3 w-full sm:w-auto px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] font-bold">
                {last ? "See summary" : "Next Question"} <span className="text-xs opacity-70">(Enter)</span>
              </button>
            </div>
          )}

          {!done && (
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <button onClick={fifty} disabled={g.fifty < 1} className={life}>✂️ 50:50 ({g.fifty})</button>
              {!g.review && <button onClick={skip} disabled={g.skips < 1} className={life}>⏭ Skip ({g.skips})</button>}
              <span>Keys: A–D / 1–4 · F = 50:50 · S = skip · Enter = next</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
