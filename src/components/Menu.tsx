import { useState } from "react";
import { BADGES, LV, MODES, MODE_ICON, TIPS } from "../data/constants";
import { rnd } from "../lib/random";
import Robot from "./Robot";
import { DEFAULT_STORE, dayString } from "../lib/storage";
import type { Config, Mode, Store } from "../types";

interface Props {
  store: Store; cfg: Config; setCfg: (c: Config) => void;
  start: (mode: Mode, level: number, review: boolean) => void;
  save: (s: Store) => void;
}

const card = "rise rounded-2xl bg-[#132038] border border-slate-700/60 p-5";

export default function Menu({ store, cfg, setCfg, start, save }: Props) {
  const [sure, setSure] = useState(false);
  const [tip] = useState(() => rnd(TIPS));
  const dayXp = store.day === dayString() ? store.dayXp : 0;
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 stag">
      <div className="flex justify-center -mb-4 scale-75 origin-bottom"><Robot mood="idle" /></div>
      <h1 className="title-shimmer text-4xl sm:text-5xl font-extrabold text-center">Grammar Arena</h1>
      <p className="text-center text-slate-400 mt-2">Climb from A1 to C1 with your robot tutor.</p>
      <div className="mt-4 mx-auto max-w-md text-center text-xs text-slate-300 bg-[#132038]/70 border border-slate-700/60 rounded-full px-4 py-2">💡 {tip}</div>

      <div className={"mt-8 " + card}>
        <div className="text-xs uppercase tracking-widest text-slate-400 mb-3">Starting level</div>
        <div className="grid grid-cols-5 gap-2">
          {LV.map((l, i) => (
            <button key={l} onClick={() => setCfg({ ...cfg, level: i })}
              className={"py-3 rounded-xl font-bold border transition " + (cfg.level === i ? "bg-[#2563EB] border-blue-400 text-white" : "bg-[#182844] border-slate-700 text-slate-300 hover:border-blue-500")}>{l}</button>
          ))}
        </div>
        <div className="text-xs uppercase tracking-widest text-slate-400 mt-6 mb-3">Mode</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {MODES.map(([k, n, d]) => (
            <button key={k} onClick={() => setCfg({ ...cfg, mode: k })}
              className={"text-left p-4 rounded-xl border transition hover:-translate-y-0.5 " + (cfg.mode === k ? "bg-[#182844] border-blue-400 ring-1 ring-blue-400" : "bg-[#182844]/60 border-slate-700 hover:border-blue-500")}>
              <div className="font-bold"><span className="mr-2">{MODE_ICON[k]}</span>{n}</div><div className="text-xs text-slate-400 mt-1">{d}</div>
            </button>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-3 mt-6">
          <button onClick={() => start(cfg.mode, cfg.level, false)} className="flex-1 py-3 rounded-xl bg-[#2563EB] hover:bg-[#3B82F6] font-bold text-white">Start playing</button>
          <button onClick={() => start(rnd(MODES)[0], Math.floor(Math.random() * 5), false)} className="flex-1 py-3 rounded-xl bg-[#182844] border border-blue-400/60 hover:bg-[#1d3158] font-semibold">🎲 Surprise me</button>
          <button disabled={!store.mistakes.length} onClick={() => start("grammar", cfg.level, true)}
            className="flex-1 py-3 rounded-xl border border-slate-600 font-semibold disabled:opacity-40 hover:border-blue-400">Review Mistakes ({store.mistakes.length})</button>
        </div>
      </div>

      <div className={"mt-4 " + card}>
        <div className="flex justify-between items-center text-sm"><span className="font-bold">🎯 Daily goal</span><span className="text-slate-400">🔥 {store.streakDays} day streak</span></div>
        <div className="h-2.5 rounded-full bg-[#182844] mt-3 overflow-hidden">
          <div className="h-full bg-green-400 rounded-full transition-all duration-500" style={{ width: Math.min(100, (dayXp / store.goal) * 100) + "%" }} />
        </div>
        <div className="flex justify-between items-center mt-2 text-xs text-slate-400">
          <span>{dayXp} / {store.goal} XP today{dayXp >= store.goal ? " ✅ Goal reached!" : ""}</span>
          <span className="flex gap-1">
            {[50, 100, 200].map((n) => (
              <button key={n} onClick={() => save({ ...store, goal: n })} className={"px-2 py-1 rounded-md border " + (store.goal === n ? "border-blue-400 text-blue-300" : "border-slate-700")}>{n}</button>
            ))}
          </span>
        </div>
      </div>

      <div className={"mt-4 " + card}>
        <div className="font-bold text-sm mb-3">🏅 Badges ({store.badges.length}/{BADGES.length})</div>
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
          {BADGES.map(([id, e, n, d]) => (
            <div key={id} title={d} className={"rounded-xl bg-[#182844] py-2 px-1 " + (store.badges.includes(id) ? "" : "opacity-30 grayscale")}>
              <div className="text-2xl">{e}</div><div className="text-[10px] mt-1 leading-tight">{n}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-2 mt-4 text-xs">
          <button onClick={() => save({ ...store, sound: !store.sound })} className="px-3 py-2 rounded-lg border border-slate-700 hover:border-blue-400">{store.sound ? "🔊 Sound on" : "🔇 Sound off"}</button>
          <button onClick={() => { if (sure) { save(DEFAULT_STORE); setSure(false); } else setSure(true); }}
            className="px-3 py-2 rounded-lg border border-slate-700 hover:border-red-400 text-slate-300">{sure ? "Tap again to erase all progress" : "Reset progress"}</button>
        </div>
      </div>

      <div className="rise grid grid-cols-3 gap-3 mt-4 text-center">
        {([["Best streak", store.bestStreak], ["Best round XP", store.bestXp], ["Total XP", store.totalXp]] as const).map(([a, b]) => (
          <div key={a} className="rounded-xl bg-[#132038] border border-slate-700/60 py-3"><div className="text-xl font-extrabold">{b}</div><div className="text-xs text-slate-400">{a}</div></div>
        ))}
      </div>
    </div>
  );
}
