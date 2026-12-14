import type { Question } from "../types";
import { rnd, shuffle } from "./random";

/**
 * Endless random questions built from templates.
 * They get negative ids so they are never saved to “Review Mistakes”.
 * To add a generator: write a function returning mk(...) and add it to GENS.
 */
let counter = 0;
const mk = (lv: number, p: string, correct: string, wrongs: string[], ex: string): Question => {
  const uniq = [...new Set(wrongs)].filter((w) => w !== correct).slice(0, 3);
  return { id: -(++counter), lv, type: "g", p, ex, o: shuffle([{ t: correct, ok: true }, ...uniq.map((t) => ({ t, ok: false }))]) };
};

const SUBJ: [string, boolean][] = [["She", true], ["He", true], ["My brother", true], ["The dog", true], ["Our teacher", true], ["They", false], ["We", false], ["My parents", false], ["The children", false], ["You", false]];
const VERB: [string, string, string, string][] = [
  ["live", "lives", "living", "in London"], ["work", "works", "working", "at a bank"], ["play", "plays", "playing", "football on Sundays"],
  ["study", "studies", "studying", "English every night"], ["watch", "watches", "watching", "TV after dinner"], ["need", "needs", "needing", "a new phone"],
];
function agreement() {
  const [s, singular] = rnd(SUBJ), [base, third, ing, tail] = rnd(VERB);
  const ok = singular ? third : base;
  return mk(0, `${s} ___ ${tail}.`, ok, [singular ? base : third, ing, "is " + ing],
    singular ? "He/she/it and singular nouns add -s or -es in the present simple." : "I/you/we/they and plural nouns use the base verb.");
}

const IRR: [string, string, string][] = [["go", "went", "gone"], ["see", "saw", "seen"], ["eat", "ate", "eaten"], ["buy", "bought", "bought"], ["take", "took", "taken"], ["write", "wrote", "written"], ["drink", "drank", "drunk"], ["begin", "began", "begun"], ["swim", "swam", "swum"], ["break", "broke", "broken"]];
function irregular() {
  const [b, p, pp] = rnd(IRR), perfect = Math.random() < 0.5, ok = perfect ? pp : p;
  return mk(perfect ? 2 : 1, perfect ? `She has already ___ (${b}).` : `Last night she ___ (${b}).`, ok,
    shuffle([p, pp, b, b + "ed", b + "ing"]), perfect ? `The past participle of ${b} is “${pp}”.` : `The past simple of ${b} is “${p}”.`);
}

const PREP: [string, string, number][] = [
  ["I’m afraid ___ spiders.", "of", 1], ["He is good ___ maths.", "at", 1], ["We listen ___ music every day.", "to", 1], ["I’m waiting ___ the bus.", "for", 1],
  ["It depends ___ the weather.", "on", 2], ["She is married ___ a doctor.", "to", 2], ["They’re proud ___ their team.", "of", 2], ["She’s responsible ___ the project.", "for", 2],
  ["He’s keen ___ football.", "on", 3], ["She apologised ___ being late.", "for", 3], ["He’s excellent ___ chess.", "at", 2],
];
const PP = ["in", "on", "at", "of", "for", "to", "with", "from", "by", "about"];
function prepositions() {
  const [p, ok, lv] = rnd(PREP);
  return mk(lv, p, ok, shuffle(PP.filter((x) => x !== ok)), `The natural pattern here uses “${ok}”.`);
}

// [adjective, comparative, superlative, wrong comparatives, wrong superlatives]
const COMP: [string, string, string, string[], string[]][] = [
  ["tall", "taller", "tallest", ["more tall", "tallest", "most tall"], ["most tall", "taller", "more tallest"]],
  ["big", "bigger", "biggest", ["more big", "biger", "biggest"], ["most big", "bigger", "biggist"]],
  ["happy", "happier", "happiest", ["more happy", "happyer", "happiest"], ["most happy", "happier", "happyest"]],
  ["good", "better", "best", ["gooder", "more good", "best"], ["goodest", "most good", "better"]],
  ["bad", "worse", "worst", ["badder", "more bad", "worst"], ["baddest", "most bad", "worse"]],
  ["expensive", "more expensive", "most expensive", ["expensiver", "most expensive", "more expensiver"], ["expensivest", "more expensive", "most expensivest"]],
];
function comparatives() {
  const [a, c, s, wc, ws] = rnd(COMP), sup = Math.random() < 0.5;
  return sup
    ? mk(1, `It’s the ___ (${a}) one in the shop.`, s, ws, `The superlative of ${a} is “${s}”.`)
    : mk(1, `My bag is ___ (${a}) than yours.`, c, wc, `The comparative of ${a} is “${c}”.`);
}

const GENS: { f: () => Question; lv: number }[] = [
  { f: agreement, lv: 0 }, { f: irregular, lv: 1 }, { f: comparatives, lv: 1 }, { f: prepositions, lv: 2 },
];

/** Returns a random generated question near level `li` (or any level if li < 0), or null if none fit. */
export function generate(li: number): Question | null {
  const ok = GENS.filter((g) => li < 0 || Math.abs(g.lv - li) <= 1);
  return ok.length ? rnd(ok).f() : null;
}
