import { QUESTIONS } from "../data/questions";
import type { GameState, Mode, Question, RawQuestion } from "../types";
import { generate } from "./generators";
import { rnd, shuffle } from "./random";

export { rnd, shuffle };

export const makeQuestion = (r: RawQuestion): Question => ({
  id: r[0], lv: r[1], type: r[2], p: r[3], ex: r[5],
  o: shuffle(r[4].map((t, i) => ({ t, ok: i === 0 }))),
});

type DrawInput = Pick<GameState, "review" | "queue" | "n" | "li" | "seen" | "mode">;

/** Picks the next question: review queue, a random generated one (~35%), or from the bank. */
export function drawQuestion(s: DrawInput): Question {
  if (s.review) return makeQuestion(QUESTIONS.find((x) => x[0] === s.queue[s.n]) ?? rnd(QUESTIONS));
  const typ = s.mode === "grammar" ? "g" : s.mode === "vocab" ? "v" : null;
  if (typ !== "v" && Math.random() < 0.35) {
    const q = generate(s.mode === "mix" ? -1 : s.li);
    if (q) return q;
  }
  const free = (x: RawQuestion) => !s.seen.includes(x[0]);
  if (s.mode === "mix") {
    const f = QUESTIONS.filter(free);
    return makeQuestion(rnd(f.length ? f : QUESTIONS));
  }
  let pool = QUESTIONS.filter((x) => free(x) && x[1] === s.li && (!typ || x[2] === typ));
  if (!pool.length) pool = QUESTIONS.filter((x) => free(x) && x[1] === s.li);
  if (!pool.length) {
    const near = QUESTIONS.filter(free).sort((a, b) => Math.abs(a[1] - s.li) - Math.abs(b[1] - s.li));
    pool = near.length ? near.slice(0, 3) : QUESTIONS.filter((x) => x[1] === s.li);
  }
  return makeQuestion(rnd(pool));
}

/** XP for a correct answer. Sprint mode adds a combo multiplier every 3 in a row. */
export function xpFor(li: number, streak: number, mode: Mode): number {
  const mult = mode === "sprint" ? 1 + Math.floor(streak / 3) * 0.5 : 1;
  return Math.round((10 + li * 3 + Math.min(streak, 10) * 2) * mult);
}

export function beep(ok: boolean) {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const c = new AC(), o = c.createOscillator(), g = c.createGain();
    o.connect(g); g.connect(c.destination);
    o.type = "sine"; o.frequency.value = ok ? 660 : 200;
    if (ok) o.frequency.setValueAtTime(880, c.currentTime + 0.1);
    g.gain.setValueAtTime(0.08, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.3);
    o.start(); o.stop(c.currentTime + 0.3);
  } catch { /* audio not available */ }
}
