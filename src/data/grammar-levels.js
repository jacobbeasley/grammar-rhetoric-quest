/**
 * Grammar & Rhetoric Quest — 7 GED RLA / ACT English / SAT Reading & Writing Worlds (Ages 11-18)
 */

function makeQuips(name, extra) {
  return [
    ...extra,
    "I like hamburgers, I ate seven! Haha—spot my comma splice?!",
    `Stop the presses! ${name} scrambled the front-page headline!`,
    "Hehehe! Its vs. It's—I swapped every single apostrophe!",
    "Wait up! Can you spot a straw-man fallacy under pressure?!",
    "Hold still! My semicolon shield is unbreakable!",
    "Need a quick rule? Tap the Style Guide or Hint Scroll anytime!",
    "Bet you can't edit these ACT/SAT sentences before I catch up!"
  ];
}

function makeDefeatQuips(name) {
  return [
    `Whoa! You're an elite copy-editor—way too sharp for ${name}!`,
    "Hmph! Every semicolon and thesis statement was spotless!",
    "No fair! You crushed my comma splices AND my logical fallacies!",
    `${name} is handing you the Golden Red Pen!`
  ];
}

function shuffle(arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const BANKS = {
  roots: [
    { prompt: 'The Greek root "CHRON" (as in chronological, synchronize) means:', answer: "Time", wrong: ["Water", "Light", "Sound"], hint: "Think of a chronometer (a precise watch)!" },
    { prompt: 'The Latin root "BENE" (as in benefit, benevolent) means:', answer: "Good / Well", wrong: ["Bad / Evil", "Fast", "Far away"], hint: "Benevolent people wish you WELL!" },
    { prompt: 'In context: "The scientist remained SKEPTICAL until she saw the test data." Skeptical means:', answer: "Doubtful / Questioning", wrong: ["Overjoyed", "Exhausted", "Careless"], hint: "She waited for proof before believing!" },
    { prompt: 'In context: "His speech was BRIEF and CONCISE, lasting only three minutes." Concise means:', answer: "Short and clear", wrong: ["Loud and angry", "Confusing", "Repetitive"], hint: "ACT/SAT loves concise writing—no wasted words!" },
    { prompt: 'The root "DICT" (as in predict, verdict, dictionary) means:', answer: "To say / speak", wrong: ["To write", "To build", "To carry"], hint: "Predict literally means to SAY before!" }
  ],
  punctuation: [
    { prompt: 'Fix the comma splice: "The storm ended, the hikers resumed their climb."', answer: "The storm ended; the hikers resumed their climb.", wrong: ["The storm ended: the hikers, resumed.", "The storm ended the hikers resumed.", "The storm, ended; the hikers resumed."], hint: "A semicolon (;) cleanly joins two complete sentences!" },
    { prompt: 'Choose the correct apostrophe: "The robot lost ___ battery pack."', answer: "its", wrong: ["it's", "its'", "it is"], hint: '"Its" = belonging to it. "It\'s" ALWAYS means "it is"!' },
    { prompt: 'Which sentence uses a COLON (:) correctly?', answer: "She packed three essentials: water, a map, and snacks.", wrong: ["She packed: water, a map, and snacks.", "She: packed three essentials, water.", "She packed three: essentials water."], hint: "The part BEFORE a colon must be a complete sentence!" },
    { prompt: 'Choose the best punctuation: "After the bell rang ___ students hurried to the gym."', answer: "rang, students", wrong: ["rang; students", "rang: students", "rang. students"], hint: "Use a comma after an introductory dependent clause!" }
  ],
  agreement: [
    { prompt: 'Pick the correct verb: "The box of vintage comic books ___ sitting on the shelf."', answer: "is", wrong: ["are", "were", "have been"], hint: 'Ignore the prepositional phrase ("of vintage comic books") — the singular subject is "box"!' },
    { prompt: 'Pick the parallel sentence: "Maya loves hiking, swimming, and ___."', answer: "painting", wrong: ["to paint pictures", "she paints", "painted"], hint: "Parallel structure matches forms: hiking (-ing), swimming (-ing), painting (-ing)!" },
    { prompt: 'Fix the pronoun: "Neither Carlos nor his brothers forgot ___ tickets."', answer: "their", wrong: ["his", "its", "them"], hint: 'With "neither...nor", match the noun CLOSEST to the verb ("brothers" = plural → their)!' },
    { prompt: 'Fix the modifier: "Running down the stairs, ___."', answer: "Jake dropped his backpack", wrong: ["the backpack fell off Jake", "the floor felt slippery", "his shoes untied themselves"], hint: "Who was running down the stairs? Put Jake right after the comma!" }
  ],
  tone: [
    { prompt: 'Choose the MOST CONCISE edit: "In my personal opinion, I think the museum is great."', answer: "The museum is great.", wrong: ["In my own personal opinion, I think it is great.", "Personally, in my opinion, the museum is great.", "I personally think in my opinion it is great."], hint: "ACT/SAT rule: shortest grammatically complete option usually wins!" },
    { prompt: 'Passage: "Solar panel costs fell 80% in ten years, making clean energy affordable for millions." The author\'s tone is:', answer: "Informative and optimistic", wrong: ["Sarcastic and bitter", "Frightened", "Nostalgic"], hint: "Notice the factual statistic + positive outcome!" },
    { prompt: 'Passage: "Libraries aren\'t just quiet rooms for books; they offer free Wi-Fi, 3D printers, and job classes." Main idea:', answer: "Modern libraries provide many free community resources beyond books", wrong: ["Libraries are always silent", "Books are disappearing", "3D printers are expensive"], hint: "Look for the big umbrella idea that covers all details!" }
  ],
  evidence: [
    { prompt: 'Claim: "Bees are vital to human food." Which quote BEST supports this claim?', answer: '"Roughly one-third of the crops people eat rely on insect pollination."', wrong: ['"Honeybees build hexagonal wax combs."', '"Some bees live in hollow trees."', '"Bumblebees have fuzzy stripes."'], hint: "Match the claim directly: look for the quote about HUMAN FOOD!" },
    { prompt: 'Passage: "Every morning at 6 AM, Elena laced her running shoes—rain or shine—for six months before the marathon." We can INFER Elena is:', answer: "Disciplined and determined", wrong: ["Afraid of rain", "A professional coach", "Unprepared"], hint: "Inference = reading between the lines using text clues!" },
    { prompt: 'Claim: "Sleeping 8 hours boosts memory." Strongest scientific evidence:', answer: '"Students who slept 8 hours scored 22% higher on recall tests than peers who slept 5."', wrong: ['"Many mattresses come with foam pillows."', '"Alarm clocks were invented in 1787."', '"My cousin likes taking naps."'], hint: "Controlled data beats anecdotes every time!" }
  ],
  fallacies: [
    { prompt: '"Everyone at school is buying TurboSneakers, so they must be the best shoes!" Which fallacy is this?', answer: "Bandwagon", wrong: ["Ad Hominem", "Straw Man", "Circular Reasoning"], hint: '"Everyone is doing it" = jumping on the Bandwagon!' },
    { prompt: '"Don\'t listen to Jordan\'s recycling plan—he wears goofy socks!" Which fallacy is this?', answer: "Ad Hominem", wrong: ["Bandwagon", "Slippery Slope", "False Cause"], hint: "Attacking the person instead of their argument = Ad Hominem!" },
    { prompt: '"I wore my lucky green hat and our team won, so my hat caused the victory!" Which fallacy is this?', answer: "False Cause (Post Hoc)", wrong: ["Straw Man", "Ad Hominem", "Appeal to Authority"], hint: "Just because A happened before B doesn't mean A caused B!" },
    { prompt: '"You want shorter homework? So you want kids to never learn anything!" Which fallacy is this?', answer: "Straw Man", wrong: ["Bandwagon", "False Cause", "Hasty Generalization"], hint: "Twisting someone's point into an extreme cartoon version = Straw Man!" }
  ],
  essays: [
    { prompt: "In a GED / College persuasive essay, what belongs in the INTRODUCTION?", answer: "Hook + background + clear Thesis Statement", wrong: ["Bibliography only", "A brand-new unrelated topic", "Only a counterclaim"], hint: "Your thesis is the roadmap of your entire essay!" },
    { prompt: "Why do top-scoring GED/SAT essays include a COUNTERCLAIM?", answer: "To acknowledge the other side and respectfully explain why your evidence is stronger", wrong: ["To confuse the reader", "To make the essay shorter", "To prove your own thesis wrong"], hint: "Addressing counterarguments shows fair, mature critical thinking!" },
    { prompt: "Which transition word BEST introduces a contrasting idea?", answer: "However,", wrong: ["Furthermore,", "Similarly,", "For example,"], hint: '"However" signals a turn in the opposite direction!' },
    { prompt: "What is the strongest order for a body paragraph?", answer: "Topic Sentence → Specific Evidence → Explanation/Analysis", wrong: ["Random quote → No explanation", "Conclusion → Hook → Quote", "Evidence only with no claim"], hint: "Claim → Proof → Explain how the proof backs the claim!" }
  ]
};

const _bags = new Map();
const _lastPrompt = new Map();
function drawFromBank(levelId, bank) {
  let bag = _bags.get(levelId);
  if (!bag || bag.length === 0) {
    bag = shuffle([...bank]);
    const prev = _lastPrompt.get(levelId);
    if (bag.length > 1 && bag[bag.length - 1].prompt === prev) {
      [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
    }
    _bags.set(levelId, bag);
  }
  const item = bag.pop();
  _lastPrompt.set(levelId, item.prompt);
  return item;
}

export function generateGrammarQuestion(levelId) {
  const bank = BANKS[levelId] || BANKS.roots;
  const item = drawFromBank(levelId, bank);
  return {
    prompt: item.prompt,
    hint: item.hint,
    answer: item.answer,
    choices: shuffle([item.answer, ...item.wrong])
  };
}

export const LEVELS = [
  {
    id: "roots", index: 0, number: 1, name: "Word-Root Workshop", subtitle: "Greek/Latin roots & vocab!", badge: "CCSS L.8–11",
    focus: "Greek/Latin Roots & Vocabulary in Context", mazeW: 15, mazeH: 11, monsterCount: 3, questionsNeeded: 5, paceSec: 36,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/nursery_tiles.png",
    palette: { floorA: "#fff6e8", floorB: "#fbead4", wallFill: "#89b7e5", wallTop: "#b8d9f8", wallStroke: "#3e6494", accent: "#f59e0b", badgeBg: "#fef3c7" },
    monsters: [{ id: "teddy", name: "Vocab Teddy", sprite: "./assets/sprites/monsters/sleepy-teddy.png", quips: makeQuips("Vocab Teddy", ["Decode CHRON and BENE before I catch you!", "Context clues are your secret weapon!", "Word-Root Workshop duel!"]), defeatQuips: makeDefeatQuips("Vocab Teddy") }],
    boss: { id: "owl", name: "Lexicon Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Lexicon Owl", ["HOO! Master SAT vocabulary in context!", "Decode every root to unlock the exit!", "Workshop Boss!"]), defeatQuips: makeDefeatQuips("Lexicon Owl") }
  },
  {
    id: "punctuation", index: 1, number: 2, name: "Punctuation Precinct", subtitle: "Commas, semicolons & colons!", badge: "ACT English",
    focus: "Semicolons, Colons, Apostrophes & Comma Splices", mazeW: 17, mazeH: 11, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/elementary_tiles.png",
    palette: { floorA: "#f4f6fb", floorB: "#e5ecf7", wallFill: "#4d78b8", wallTop: "#75a1de", wallStroke: "#243b63", accent: "#3b82f6", badgeBg: "#dbeafe" },
    monsters: [{ id: "goblin", name: "Comma-Splice Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Comma-Splice Goblin", ["I glued two sentences with a weak comma—fix it!", "Its vs. It's! Don't get tricked!", "Punctuation Precinct chase!"]), defeatQuips: makeDefeatQuips("Comma-Splice Goblin") }],
    boss: { id: "mimic", name: "Semicolon Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Semicolon Mimic", ["CLACK! Join two complete clauses cleanly!", "Check the Style Guide if you need a tip!", "Punctuation Boss!"]), defeatQuips: makeDefeatQuips("Semicolon Mimic") }
  },
  {
    id: "agreement", index: 2, number: 3, name: "Agreement Alley", subtitle: "Verbs, pronouns & modifiers!", badge: "SAT Writing",
    focus: "Subject-Verb Agreement, Parallelism & Modifiers", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 38,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/highschool_tiles.png",
    palette: { floorA: "#f3f4f6", floorB: "#e5e7eb", wallFill: "#4f6d9a", wallTop: "#7393c2", wallStroke: "#25344d", accent: "#10b981", badgeBg: "#d1fae5" },
    monsters: [{ id: "imp", name: "Modifier Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Modifier Imp", ["Watch out for dangling modifiers!", "Match your singular subjects to singular verbs!", "Agreement Alley sprint!"]), defeatQuips: makeDefeatQuips("Modifier Imp") }],
    boss: { id: "dragon", name: "Parallel Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Parallel Dragon", ["Hiking, swimming, and... PAINTING!", "Keep every clause parallel to pass!", "Agreement Boss!"]), defeatQuips: makeDefeatQuips("Parallel Dragon") }
  },
  {
    id: "tone", index: 3, number: 4, name: "Main Idea & Tone Theater", subtitle: "Concise edits & central claims!", badge: "GED RLA",
    focus: "Conciseness, Main Idea & Author's Tone", mazeW: 19, mazeH: 13, monsterCount: 4, questionsNeeded: 5, paceSec: 40,
    bgm: "./assets/music/nursery.mp3", tileset: "./assets/tiles/college_tiles.png",
    palette: { floorA: "#faf5eb", floorB: "#efe4d1", wallFill: "#8b5a3c", wallTop: "#b57c58", wallStroke: "#4a2c1a", accent: "#d97706", badgeBg: "#fef3c7" },
    monsters: [{ id: "owl2", name: "Dramatic Owl", sprite: "./assets/sprites/monsters/pop-quiz-owl.png", quips: makeQuips("Dramatic Owl", ["Cut the wordiness—shorter and clearer wins!", "What is the author's tone in this passage?!", "Curtain up on Tone Theater!"]), defeatQuips: makeDefeatQuips("Dramatic Owl") }],
    boss: { id: "count", name: "Count Redundant", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Count Redundant", ["In my own personal opinion, I personally think—FIX ME!", "Spot the main idea to escape!", "Theater Boss!"]), defeatQuips: makeDefeatQuips("Count Redundant") }
  },
  {
    id: "evidence", index: 4, number: 5, name: "Evidence Detective", subtitle: "Prove claims with quotes!", badge: "SAT Reading",
    focus: "Command of Evidence & Reading Inference", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 42,
    bgm: "./assets/music/elementary.mp3", tileset: "./assets/tiles/workplace_tiles.png",
    palette: { floorA: "#eef2f6", floorB: "#dfe7ef", wallFill: "#5c6f82", wallTop: "#8399ae", wallStroke: "#2c3844", accent: "#0ea5e9", badgeBg: "#e0f2fe" },
    monsters: [{ id: "mimic2", name: "Sherlock Mimic", sprite: "./assets/sprites/monsters/backpack-mimic.png", quips: makeQuips("Sherlock Mimic", ["Pick the exact quote that proves the claim!", "Inference is reading between the lines!", "Case open—let's go!"]), defeatQuips: makeDefeatQuips("Sherlock Mimic") }],
    boss: { id: "dragon2", name: "Detective Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Detective Dragon", ["No guessing—bring hard textual evidence!", "Solve my reading mysteries to escape!", "Evidence Boss!"]), defeatQuips: makeDefeatQuips("Detective Dragon") }
  },
  {
    id: "fallacies", index: 5, number: 6, name: "Fallacy Fortress", subtitle: "Spot sneaky bad arguments!", badge: "Critical Logic",
    focus: "Logical Fallacies (Straw Man, Ad Hominem, Bandwagon)", mazeW: 21, mazeH: 15, monsterCount: 4, questionsNeeded: 5, paceSec: 40,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/dungeon_tiles.png",
    palette: { floorA: "#e6e2ec", floorB: "#d6d0e0", wallFill: "#5e5478", wallTop: "#7f73a1", wallStroke: "#2e2740", accent: "#f97316", badgeBg: "#ffedd5" },
    monsters: [{ id: "goblin2", name: "Straw-Man Goblin", sprite: "./assets/sprites/monsters/printer-goblin.png", quips: makeQuips("Straw-Man Goblin", ["Everyone else is doing it—so it MUST be true! Wait...", "Call out my logical fallacy to shatter my shield!", "Fallacy Fortress showdown!"]), defeatQuips: makeDefeatQuips("Straw-Man Goblin") }],
    boss: { id: "dragon3", name: "Debate Dragon", sprite: "./assets/sprites/monsters/chubby-dragon.png", quips: makeQuips("Debate Dragon", ["Ad Hominem, False Cause, Straw Man—spot them all!", "Critical thinking beats sneaky tricks!", "Fallacy Boss!"]), defeatQuips: makeDefeatQuips("Debate Dragon") }
  },
  {
    id: "essays", index: 6, number: 7, name: "Essay Spell-Builder", subtitle: "Thesis, evidence & counterclaims!", badge: "GED Essay",
    focus: "Persuasive Essay Structure & Transitions", mazeW: 23, mazeH: 17, monsterCount: 5, questionsNeeded: 5, paceSec: 42,
    bgm: "./assets/music/boss.mp3", tileset: "./assets/tiles/vampire_tiles.png",
    palette: { floorA: "#f2e7ee", floorB: "#e5d5df", wallFill: "#742a4a", wallTop: "#9b3d66", wallStroke: "#3b1124", accent: "#a855f7", badgeBg: "#f3e8ff" },
    monsters: [{ id: "imp2", name: "Thesis Imp", sprite: "./assets/sprites/monsters/espresso-imp.png", quips: makeQuips("Thesis Imp", ["Thesis, Evidence, Counterclaim—assemble the winning essay!", "Pick the sharpest transition word!", "Final Newsroom sprint!"]), defeatQuips: makeDefeatQuips("Thesis Imp") }],
    boss: { id: "count2", name: "Grand Editor Count", sprite: "./assets/sprites/monsters/count-snackula.png", quips: makeQuips("Grand Editor Count", ["Final Boss! Prove you're ready for GED RLA, ACT & SAT!", "Master every essay building block!", "Grand Victory awaits!"]), defeatQuips: makeDefeatQuips("Grand Editor Count") }
  }
];

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
