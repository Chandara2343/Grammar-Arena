import type { RawQuestion } from "../types";
import { EXTRA } from "./questionsExtra";

// To add a question: copy a line, give it a NEW id. The correct answer goes FIRST (options are shuffled at runtime).
const BASE: RawQuestion[] = [
  // A1
  [1, 0, "g", "He ___ coffee every morning.", ["drinks", "drink", "drinking", "is drink"], "In the present simple, he/she/it verbs take -s."],
  [2, 0, "g", "Which sentence is correct?", ["I am 20 years old.", "I have 20 years.", "I am 20 years.", "I have 20 years old."], "English uses be (not have) to talk about age."],
  [3, 0, "v", "You meet a friend at 8 pm. What do you say?", ["Good evening!", "Good night!", "Good morning!", "Good lunch!"], "Good night is for saying goodbye or going to bed."],
  [4, 0, "g", "There ___ two books on the table.", ["are", "is", "be", "am"], "Plural nouns (two books) need are."],
  [5, 0, "v", "I’m hungry. I want to ___ lunch.", ["have", "do", "make", "play"], "We say have lunch, have breakfast, have dinner."],
  [26, 0, "g", "This is ___ apple.", ["an", "a", "one a", "any"], "Use an before a vowel sound."],
  [27, 0, "v", "The opposite of “cheap” is:", ["expensive", "small", "slow", "heavy"], "Cheap and expensive both describe price."],
  // A2
  [6, 1, "g", "Which sentence is correct?", ["I agree with you.", "I am agree with you.", "I’m agreed with you.", "I agree to you."], "Agree is a verb, so no am/is/are. It pairs with the preposition with."],
  [7, 1, "g", "She is interested ___ music.", ["in", "on", "at", "for"], "The fixed pattern is interested in something."],
  [8, 1, "g", "Yesterday I ___ to the market.", ["went", "go", "have gone", "was go"], "A finished time (yesterday) needs the past simple: went."],
  [9, 1, "v", "I need to ___ a decision before Friday.", ["make", "do", "give", "put"], "The collocation is make a decision."],
  [10, 1, "v", "Can you ___ me a favour?", ["do", "make", "give", "take"], "We say do someone a favour."],
  [28, 1, "g", "I ___ TV when you called.", ["was watching", "watched", "am watching", "have watched"], "Past continuous describes an action in progress when something else happened."],
  [29, 1, "v", "At a restaurant: “Can I have the ___, please?”", ["bill", "paper", "invoice", "count"], "You ask for the bill (UK) or the check (US)."],
  // B1
  [11, 2, "g", "If it rains tomorrow, we ___ at home.", ["will stay", "would stay", "stayed", "had stayed"], "First conditional: if + present simple, will + verb."],
  [12, 2, "g", "I’ve lived here ___ 2019.", ["since", "for", "from", "during"], "Since marks a starting point; for marks a duration."],
  [13, 2, "g", "She suggested ___ a taxi.", ["taking", "to take", "take", "for taking"], "Suggest is followed by the -ing form."],
  [14, 2, "v", "Someone says “Thanks a lot!” A casual, natural reply is:", ["No worries!", "You are thanked.", "It is my obligation.", "I accept."], "No worries, no problem and you’re welcome all sound natural."],
  [15, 2, "v", "Sorry I’m late. I got ___ in traffic.", ["stuck", "held", "tied", "fixed"], "The natural collocation is stuck in traffic."],
  [30, 2, "g", "He is the man ___ car was stolen.", ["whose", "who", "which", "that"], "Whose shows possession."],
  [31, 2, "g", "I’m looking forward ___ you.", ["to seeing", "to see", "for see", "at seeing"], "In look forward to, the word to is a preposition, so -ing follows."],
  [32, 2, "v", "“Break the ice” means to:", ["start a conversation", "end a meeting", "cool a drink", "make a mistake"], "Break the ice means to ease the first awkwardness."],
  // B2
  [16, 3, "g", "By the time we arrived, the film ___.", ["had already started", "already started", "has already started", "was already start"], "Past perfect shows an action completed before another past moment."],
  [17, 3, "g", "I wish I ___ more time yesterday.", ["had had", "had", "have had", "would have"], "Wishes about the past use the past perfect: had had."],
  [18, 3, "g", "Hardly ___ the office when it started to rain.", ["had she left", "she had left", "did she left", "she left"], "After hardly, the auxiliary comes first: had she left."],
  [19, 3, "v", "The company decided to ___ the launch until next quarter.", ["postpone", "prolong", "proceed", "prevent"], "Postpone means to move something to a later time."],
  [20, 3, "v", "A formal alternative to “look into” a problem is:", ["investigate", "look after", "put up with", "get over"], "Investigate is the formal equivalent of look into."],
  [33, 3, "g", "She denied ___ the money.", ["taking", "to take", "to have took", "take"], "Deny is followed by the -ing form."],
  [34, 3, "v", "His excuse didn’t ___ with me. I knew he was lying.", ["wash", "cook", "wear", "carry"], "Not wash with someone means they didn’t believe it."],
  // C1
  [21, 4, "g", "Not only ___ late, but he also forgot the documents.", ["was he", "he was", "did he", "he did be"], "Negative adverbials at the start trigger inversion: was he."],
  [22, 4, "g", "Had I known about the delay, I ___ earlier.", ["would have left", "would leave", "had left", "will have left"], "Inverted third conditional: Had I known = If I had known."],
  [23, 4, "v", "The new policy has had a ___ impact on small businesses.", ["profound", "tall", "heavy-handed", "thick"], "Profound impact is a strong, natural collocation."],
  [24, 4, "v", "The results fell ___ of our expectations.", ["short", "low", "under", "away"], "The idiom is fall short of."],
  [25, 4, "g", "Which sentence is most natural?", ["She’s not much of a cook.", "She’s no much cook.", "She isn’t much cooking.", "She not much of cook."], "Not much of a + noun is a natural way to say someone is not very good at something."],
  [35, 4, "g", "The report, ___ findings surprised everyone, was released today.", ["whose", "which", "who", "that"], "Whose links a noun to the thing or person it belongs to."],
  [36, 4, "v", "Which idiom means to stop a problem early?", ["nip it in the bud", "cut corners", "bite the bullet", "spill the beans"], "Nip it in the bud means to stop something before it grows."],
];

export const QUESTIONS: RawQuestion[] = [...BASE, ...EXTRA];
