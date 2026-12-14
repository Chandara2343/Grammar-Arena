import type { Mode } from "../types";

export const LV = ["A1", "A2", "B1", "B2", "C1"];
export const TIER = ["BEGINNER", "ELEMENTARY", "INTERMEDIATE", "UPPER INTERMEDIATE", "ADVANCED"];

export const MODES: [Mode, string, string][] = [
  ["grammar", "Grammar Trap", "Spot common learner mistakes"],
  ["vocab", "Vocab & Phrasing", "Pick the most natural words"],
  ["sprint", "Timed Sprint", "60 seconds, combo multipliers"],
  ["survival", "Survival", "3 hearts. How high can you climb?"],
  ["mix", "Random Mix", "Every level and topic, shuffled"],
];

export const MODE_ICON: Record<Mode, string> = { grammar: "🧩", vocab: "📖", sprint: "⚡", survival: "❤️", mix: "🎲" };

/** Accent colour for each level A1…C1 */
export const LV_COLORS = ["#22c55e", "#06b6d4", "#3B82F6", "#8b5cf6", "#f59e0b"];

export const TIPS = [
  "Use since for a starting point and for for a duration.",
  "After a preposition, use the -ing form: interested in learning.",
  "Make a decision, do a favour: collocations are learned as pairs.",
  "Third person singular needs -s: he works, she lives.",
  "Read the explanation after a mistake. That is where you learn most.",
  "Missed questions are saved. Practise them in Review Mistakes.",
  "Short adjectives take -er (taller); long ones take more (more expensive).",
  "Try Random Mix to test yourself across every level.",
];

/** [id, emoji, name, description] */
export const BADGES: [string, string, string, string][] = [
  ["first", "🎯", "First Steps", "Answer a question"],
  ["s5", "🔥", "Hot Streak", "5 correct in a row"],
  ["perfect", "💎", "Flawless", "100% in a round"],
  ["b2", "🚀", "Upper Climber", "Reach B2"],
  ["c1", "👑", "Master", "Reach C1"],
  ["fix", "🛠️", "Mistake Fixer", "Clear a saved mistake"],
  ["xp500", "⭐", "XP Hunter", "Earn 500 total XP"],
];

export const PRAISE = ["Nice one!", "Spot on!", "Exactly right!", "You’re on fire!"];
export const OOPS = ["Close, but not quite.", "Tricky one! Check the rule.", "Good try. Let’s learn from it."];
