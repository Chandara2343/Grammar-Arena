import { useEffect, useState } from "react";
import { BADGES, LV, OOPS, PRAISE } from "../data/constants";
import { beep, drawQuestion, rnd, shuffle, xpFor } from "../lib/game";
import { dayString, loadStore, persistStore } from "../lib/storage";
import type { Config, GameState, Mode, Screen, Store, Toast } from "../types";

export function useGame() {
  const [store, setStore] = useState<Store>(loadStore);
  const [screen, setScreen] = useState<Screen>("menu");
  const [cfg, setCfg] = useState<Config>({ level: 0, mode: "grammar" });
  const [g, setG] = useState<GameState | null>(null);
  const [time, setTime] = useState(60);
  const [toast, setToast] = useState<Toast | null>(null);

  const save = (s: Store) => { setStore(s); persistStore(s); };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const showBadge = (id: string) => {
    const b = BADGES.find((x) => x[0] === id);
    if (b) setToast({ e: b[1], t: "Badge unlocked: " + b[2] });
  };

  const start = (mode: Mode, level: number, review: boolean) => {
    const queue = review ? shuffle(store.mistakes) : [];
    const base = {
      li: level, prog: 0, streak: 0, best: 0, xp: 0, right: 0, n: 0, seen: [] as number[],
      queue, review, mode, picked: null, mood: "idle" as const,
      msg: review ? "Let’s fix those tricky ones!" : "Ready when you are!",
      hearts: 3, fifty: 2, skips: 1, hid: [] as number[], up: false, gain: 0,
      total: review ? queue.length : mode === "sprint" || mode === "survival" ? 9999 : 10,
    };
    setG({ ...base, q: drawQuestion(base) });
    setTime(60);
    setScreen("play");
  };

  const finish = (gs: GameState) => {
    const have = new Set(store.badges);
    if (gs.n >= 5 && gs.right === gs.n && !have.has("perfect")) { have.add("perfect"); showBadge("perfect"); }
    save({
      ...store, badges: [...have],
      bestStreak: Math.max(store.bestStreak, gs.best), bestXp: Math.max(store.bestXp, gs.xp),
    });
    setScreen("summary");
  };

  const answer = (i: number) => {
    if (!g || g.picked !== null) return;
    const ok = g.q.o[i].ok;
    const st = ok ? g.streak + 1 : 0;
    const gain = ok ? xpFor(g.li, st, g.mode) : 0;
    let prog = ok ? g.prog + 34 : Math.max(0, g.prog - 20);
    let li = g.li, up = false;
    if (prog >= 100) { if (li < 4) { li++; prog = 0; up = true; } else prog = 100; }

    const t = dayString(), sameDay = store.day === t;
    const rest = store.mistakes.filter((x) => x !== g.q.id);
    const ns: Store = {
      ...store,
      mistakes: ok || g.q.id < 0 ? rest : [...rest, g.q.id],
      totalXp: store.totalXp + gain,
      day: t, lastDay: t,
      dayXp: (sameDay ? store.dayXp : 0) + gain,
      streakDays: sameDay ? store.streakDays : store.lastDay === dayString(-1) ? store.streakDays + 1 : 1,
    };
    const have = new Set(store.badges), added: string[] = [];
    const check = (id: string, cond: boolean) => { if (cond && !have.has(id)) { have.add(id); added.push(id); } };
    check("first", true); check("s5", st >= 5); check("b2", li >= 3); check("c1", li >= 4);
    check("fix", ok && store.mistakes.includes(g.q.id)); check("xp500", ns.totalXp >= 500);
    ns.badges = [...have];
    save(ns);

    if (store.sound) beep(ok);
    if (up) setToast({ e: "🎉", t: "Level up! Welcome to " + LV[li] });
    else if (added.length) showBadge(added[0]);

    setG({
      ...g, picked: i, streak: st, best: Math.max(g.best, st), xp: g.xp + gain,
      right: g.right + (ok ? 1 : 0), n: g.n + 1, li, prog, up, gain,
      hearts: ok || g.mode !== "survival" ? g.hearts : g.hearts - 1,
      seen: [...g.seen, g.q.id], mood: ok ? "happy" : "sad", msg: ok ? rnd(PRAISE) : rnd(OOPS),
    });
  };

  const next = () => {
    if (!g || g.picked === null) return;
    if (g.n >= g.total || g.hearts <= 0) { finish(g); return; }
    setG({ ...g, q: drawQuestion(g), picked: null, up: false, hid: [], mood: "idle", msg: "Think it through…" });
  };

  const fifty = () => {
    if (!g || g.picked !== null || g.fifty < 1) return;
    const wrong = g.q.o.map((_, i) => i).filter((i) => !g.q.o[i].ok);
    setG({ ...g, fifty: g.fifty - 1, hid: shuffle(wrong).slice(0, 2), msg: "Two wrong answers removed!" });
  };

  const skip = () => {
    if (!g || g.picked !== null || g.skips < 1 || g.review) return;
    const s2 = { ...g, seen: [...g.seen, g.q.id] };
    setG({ ...s2, q: drawQuestion(s2), skips: g.skips - 1, hid: [], msg: "Skipped. Fresh question!" });
  };

  // Sprint countdown
  const sprint = !!g && g.mode === "sprint" && !g.review;
  useEffect(() => {
    if (screen !== "play" || !sprint) return;
    const t = setInterval(() => setTime((x) => x - 1), 1000);
    return () => clearInterval(t);
  }, [screen, sprint]);
  useEffect(() => {
    if (screen === "play" && sprint && time <= 0 && g) finish(g);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [time]);

  // Keyboard: A–D / 1–4 answer, F = 50:50, S = skip, Enter/Space = next
  useEffect(() => {
    if (screen !== "play") return;
    const h = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const idx = "abcd".indexOf(k) >= 0 ? "abcd".indexOf(k) : "1234".indexOf(k);
      if (k.length === 1 && idx >= 0) answer(idx);
      else if (k === "f") fifty();
      else if (k === "s") skip();
      else if (k === "enter" || k === " ") { e.preventDefault(); next(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  });

  return { store, save, screen, setScreen, cfg, setCfg, g, time, toast, start, answer, next, fifty, skip };
}
