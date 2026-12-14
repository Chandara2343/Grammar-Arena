export type QType = "g" | "v";
export type Mode = "grammar" | "vocab" | "sprint" | "survival" | "mix";
export type Mood = "idle" | "happy" | "sad";
export type Screen = "menu" | "play" | "summary";

/** [id, levelIndex (0=A1 … 4=C1), type, prompt, [correct, wrong, wrong, wrong], explanation] */
export type RawQuestion = [number, number, QType, string, [string, string, string, string], string];

export interface Option { t: string; ok: boolean }
export interface Question { id: number; lv: number; type: QType; p: string; ex: string; o: Option[] }

export interface Store {
  mistakes: number[];
  bestStreak: number;
  bestXp: number;
  totalXp: number;
  badges: string[];
  sound: boolean;
  goal: number;
  dayXp: number;
  day: string;
  streakDays: number;
  lastDay: string;
}

export interface GameState {
  q: Question;
  li: number; prog: number;
  streak: number; best: number; xp: number;
  right: number; n: number; total: number;
  seen: number[]; queue: number[]; review: boolean;
  mode: Mode; picked: number | null; mood: Mood; msg: string;
  hearts: number; fifty: number; skips: number; hid: number[];
  up: boolean; gain: number;
}

export interface Toast { e: string; t: string }
export interface Config { level: number; mode: Mode }
