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
    { prompt: 'The root "DICT" (as in predict, verdict, dictionary) means:', answer: "To say / speak", wrong: ["To write", "To build", "To carry"], hint: "Predict literally means to SAY before!" },
    { prompt: 'The Greek root "BIO" (as in biology, biography) means:', answer: "Life", wrong: ["Earth", "Star", "Heat"], hint: "Biology is the study of living things!" },
    { prompt: 'The Latin root "PORT" (as in portable, transport, export) means:', answer: "To carry", wrong: ["To break", "To shine", "To sleep"], hint: "A portable speaker is easy to CARRY!" },
    { prompt: 'In context: "The desert traveler was PARCHED after walking six miles without water." Parched means:', answer: "Extremely dry / thirsty", wrong: ["Freezing cold", "Very cheerful", "Confused"], hint: "Walking in a desert without water leaves you very thirsty!" },
    { prompt: 'The Greek root "TELE" (as in telescope, telephone, television) means:', answer: "Far / Distant", wrong: ["Small", "Fast", "Heavy"], hint: "A telescope lets you see FAR away!" },
    { prompt: 'In context: "After the storm, neighbors showed RESILIENCE by rebuilding together." Resilience means:', answer: "Ability to bounce back from hardship", wrong: ["Refusal to help", "Extreme anger", "Total silence"], hint: "Rebuilding after a storm shows strength and recovery!" },
    { prompt: 'The Greek root "GEO" (as in geography, geology, geothermal) means:', answer: "Earth", wrong: ["Air", "Fire", "Time"], hint: "Geology is the study of Earth's rocks and structure!" },
    { prompt: 'The Latin root "SCRIB / SCRIPT" (as in describe, manuscript, prescription) means:', answer: "To write", wrong: ["To listen", "To run", "To build"], hint: "A manuscript is literally something written by hand!" },
    { prompt: 'In context: "The hikers were CAUTIOUS on the icy ridge, testing every foothold." Cautious means:', answer: "Careful / Avoiding danger", wrong: ["Reckless", "Impatient", "Exhausted"], hint: "Testing every foothold on ice shows carefulness!" },
    { prompt: 'The Greek root "AUTO" (as in autobiography, autopilot, autograph) means:', answer: "Self", wrong: ["Other", "Many", "Small"], hint: "An autobiography is a life story written by yourSELF!" },
    { prompt: 'In context: "Although the new rules were CONTROVERSIAL, the committee voted to pass them." Controversial means:', answer: "Causing strong disagreement or debate", wrong: ["Universally ignored", "Easy to forget", "Completely harmless"], hint: "Notice the word 'Although' signaling a contrast with passing the vote!" }
  ],
  punctuation: [
    { prompt: 'Fix the comma splice: "The storm ended, the hikers resumed their climb."', answer: "The storm ended; the hikers resumed their climb.", wrong: ["The storm ended: the hikers, resumed.", "The storm ended the hikers resumed.", "The storm, ended; the hikers resumed."], hint: "A semicolon (;) cleanly joins two complete sentences!" },
    { prompt: 'Choose the correct apostrophe: "The robot lost ___ battery pack."', answer: "its", wrong: ["it's", "its'", "it is"], hint: '"Its" = belonging to it. "It\'s" ALWAYS means "it is"!' },
    { prompt: 'Which sentence uses a COLON (:) correctly?', answer: "She packed three essentials: water, a map, and snacks.", wrong: ["She packed: water, a map, and snacks.", "She: packed three essentials, water.", "She packed three: essentials water."], hint: "The part BEFORE a colon must be a complete sentence!" },
    { prompt: 'Choose the best punctuation: "After the bell rang ___ students hurried to the gym."', answer: "rang, students", wrong: ["rang; students", "rang: students", "rang. students"], hint: "Use a comma after an introductory dependent clause!" },
    { prompt: 'Choose the correct word: "___ going to present the science project first?"', answer: "Who's", wrong: ["Whose", "Whos'", "Whom's"], hint: '"Who\'s" = "Who is". "Whose" shows ownership!' },
    { prompt: 'Which sentence correctly sets off a nonessential phrase?', answer: "My uncle, a retired pilot, taught me to read maps.", wrong: ["My uncle a retired pilot, taught me to read maps.", "My uncle, a retired pilot taught me to read maps.", "My uncle; a retired pilot; taught me to read maps."], hint: "Use a pair of commas around extra info that could be lifted out!" },
    { prompt: 'Choose the correct plural possessive: "All three ___ uniforms were freshly washed."', answer: "players'", wrong: ["player's", "players", "player's'"], hint: "Plural nouns ending in -s take the apostrophe AFTER the s!" },
    { prompt: 'Fix the run-on: "We finished the lab early we cleaned every beaker."', answer: "We finished the lab early, so we cleaned every beaker.", wrong: ["We finished the lab early, we cleaned every beaker.", "We finished, the lab early we cleaned every beaker.", "We finished the lab early: and cleaned every beaker."], hint: "Join two independent clauses with comma + FANBOYS (for, and, nor, but, or, yet, so)!" },
    { prompt: 'Choose the right homophone: "The new policy will positively ___ local parks."', answer: "affect", wrong: ["effect", "affects'", "effecting"], hint: "Affect is usually the Action verb; Effect is usually the End result!" },
    { prompt: 'Which sentence uses quotation marks correctly?', answer: '"Watch out for the wet paint," warned Coach Diaz.', wrong: ['"Watch out for the wet paint", warned Coach Diaz.', 'Watch out for the wet paint," warned Coach Diaz.', '"Watch out for the wet paint" warned, Coach Diaz.'], hint: "In U.S. English, commas and periods go INSIDE closing quotation marks!" },
    { prompt: 'Choose the right homophone: "The campers forgot ___ flashlights back at the trailhead."', answer: "their", wrong: ["there", "they're", "theirs'"], hint: '"Their" shows ownership; "there" is a place; "they\'re" means "they are"!' },
    { prompt: 'Choose the best punctuation: "We visited three states on our trip___ Utah, Colorado, and Wyoming."', answer: "trip: Utah", wrong: ["trip; Utah", "trip, Utah", "trip. Utah"], hint: "A complete sentence introducing a list takes a colon (:)!" },
    { prompt: 'Choose the right word: "___ going to be a sunny afternoon for the track meet."', answer: "It's", wrong: ["Its", "Its'", "It"], hint: 'Test by expanding it: "It is going to be..." → use "It\'s"!' },
    { prompt: 'Fix the comma splice: "The movie started late, we still stayed until the credits."', answer: "The movie started late, yet we still stayed until the credits.", wrong: ["The movie started late we still stayed until the credits.", "The movie, started late, we still stayed until the credits.", "The movie started late: and we still stayed until the credits."], hint: "Join two complete sentences with a comma + FANBOYS conjunction (yet, but, so)!" },
    { prompt: 'Choose the correct singular possessive: "The ___ lab coat was hanging by the door."', answer: "scientist's", wrong: ["scientists'", "scientists", "scientist"], hint: "One scientist owns the lab coat → add 's!" }
  ],
  agreement: [
    { prompt: 'Pick the correct verb: "The box of vintage comic books ___ sitting on the shelf."', answer: "is", wrong: ["are", "were", "have been"], hint: 'Ignore the prepositional phrase ("of vintage comic books") — the singular subject is "box"!' },
    { prompt: 'Pick the parallel sentence: "Maya loves hiking, swimming, and ___."', answer: "painting", wrong: ["to paint pictures", "she paints", "painted"], hint: "Parallel structure matches forms: hiking (-ing), swimming (-ing), painting (-ing)!" },
    { prompt: 'Fix the pronoun: "Neither Carlos nor his brothers forgot ___ tickets."', answer: "their", wrong: ["his", "its", "them"], hint: 'With "neither...nor", match the noun CLOSEST to the verb ("brothers" = plural → their)!' },
    { prompt: 'Fix the modifier: "Running down the stairs, ___."', answer: "Jake dropped his backpack", wrong: ["the backpack fell off Jake", "the floor felt slippery", "his shoes untied themselves"], hint: "Who was running down the stairs? Put Jake right after the comma!" },
    { prompt: 'Pick the correct verb: "Each of the violinists ___ practicing for the concert."', answer: "is", wrong: ["are", "were", "have"], hint: '"Each", "everyone", and "everybody" are always SINGULAR!' },
    { prompt: 'Pick the parallel sentence: "The coach told us to stretch, hydrate, and ___."', answer: "focus", wrong: ["focusing", "focused", "we should focus"], hint: "Match the base verbs: stretch, hydrate, and focus!" },
    { prompt: 'Fix the tense shift: "Yesterday I walked to the park and ___ my friend."', answer: "met", wrong: ["meet", "will meet", "am meeting"], hint: "Keep past tense consistent: walked → met!" },
    { prompt: 'Pick the correct verb: "The teacher, along with her students, ___ visiting the museum."', answer: "is", wrong: ["are", "were", "have been"], hint: 'Phrases like "along with..." do not make a singular subject plural!' },
    { prompt: 'Fix the dangling modifier: "Covered in melted cheese, ___."', answer: "the nachos smelled irresistible", wrong: ["Leo devoured the nachos", "the kitchen table was crowded", "everyone grabbed a plate"], hint: "What was covered in melted cheese? The nachos—put them right after the comma!" },
    { prompt: 'Choose the right pronoun: "Between you and ___, that puzzle was tricky."', answer: "me", wrong: ["I", "myself", "we"], hint: 'After a preposition ("between"), use the object pronoun "me"!' },
    { prompt: 'Pick the correct verb: "Neither the captain nor the coach ___ ready to forfeit the match."', answer: "is", wrong: ["are", "were", "have been"], hint: 'With "neither...nor", match the closer noun ("coach" = singular → is)!' },
    { prompt: 'Pick the correct verb: "There ___ three new murals painted on Main Street."', answer: "are", wrong: ["is", "was", "has been"], hint: 'After "There...", look ahead for the true subject ("three new murals" = plural → are)!' },
    { prompt: 'Pick the parallel sentence: "Good leaders listen carefully, speak clearly, and ___."', answer: "act fairly", wrong: ["acting fairly", "to act fairly", "fairness in action"], hint: "Match the verb + adverb pattern: listen carefully, speak clearly, act fairly!" },
    { prompt: 'Fix the dangling modifier: "Walking through the botanical garden, ___."', answer: "we admired the rare orchids", wrong: ["the rare orchids smelled sweet", "the glass roof gleamed overhead", "the stone path wound past a pond"], hint: "Who was walking? Put the people ('we') right after the comma!" },
    { prompt: 'Fix the tense shift: "She opened the envelope, read the letter, and ___ with relief."', answer: "smiled", wrong: ["smiles", "will smile", "is smiling"], hint: "Keep all three verbs in past tense: opened, read, and smiled!" }
  ],
  tone: [
    { prompt: 'Choose the MOST CONCISE edit: "In my personal opinion, I think the museum is great."', answer: "The museum is great.", wrong: ["In my own personal opinion, I think it is great.", "Personally, in my opinion, the museum is great.", "I personally think in my opinion it is great."], hint: "ACT/SAT rule: shortest grammatically complete option usually wins!" },
    { prompt: 'Passage: "Solar panel costs fell 80% in ten years, making clean energy affordable for millions." The author\'s tone is:', answer: "Informative and optimistic", wrong: ["Sarcastic and bitter", "Frightened", "Nostalgic"], hint: "Notice the factual statistic + positive outcome!" },
    { prompt: 'Passage: "Libraries aren\'t just quiet rooms for books; they offer free Wi-Fi, 3D printers, and job classes." Main idea:', answer: "Modern libraries provide many free community resources beyond books", wrong: ["Libraries are always silent", "Books are disappearing", "3D printers are expensive"], hint: "Look for the big umbrella idea that covers all details!" },
    { prompt: 'Eliminate redundancy: "The twins both have the exact same identical backpack."', answer: "The twins have identical backpacks.", wrong: ["Both twins both have the exact same identical backpack.", "The twins have the exact same identical backpack.", "Identically, the twins both have the same exact backpack."], hint: '"Exact", "same", and "identical" all repeat the same idea!' },
    { prompt: 'Choose the most formal word for a college essay: "The experiment was ___."', answer: "unsuccessful", wrong: ["a total bust", "super lame", "totally wrecked"], hint: "Academic writing prefers precise, formal vocabulary over slang!" },
    { prompt: 'Passage: "Oh wonderful—another pop quiz on a Friday afternoon!" The speaker\'s tone is:', answer: "Sarcastic", wrong: ["Enthusiastic", "Sympathetic", "Scientific"], hint: 'Saying "wonderful" about something unwelcome signals sarcasm!' },
    { prompt: 'Choose the most concise phrasing: "Due to the fact that it rained, the game stopped."', answer: "Because it rained, the game stopped.", wrong: ["Due to the fact of the rain happening, the game stopped.", "On account of the fact that it rained, the game stopped.", "In light of the fact that rain fell, the game stopped."], hint: 'Replace wordy "due to the fact that" with a single crisp word: "Because"!' },
    { prompt: 'Passage: "I still remember the warm cinnamon smell of Grandma\'s kitchen every autumn." Tone:', answer: "Nostalgic and affectionate", wrong: ["Angry and accusatory", "Detached and clinical", "Humorous and mocking"], hint: "Fond memories of the past create a nostalgic tone!" },
    { prompt: 'Convert passive voice to punchy active voice: "The winning goal was scored by Ava."', answer: "Ava scored the winning goal.", wrong: ["The winning goal had been scored by Ava.", "By Ava, the winning goal was being scored.", "Scoring of the winning goal was done by Ava."], hint: "Put the doer (Ava) first followed by a strong active verb!" },
    { prompt: 'Passage: "City trees cool hot streets by up to 9°F and filter dust from the air." Author\'s purpose:', answer: "To inform readers about the benefits of urban trees", wrong: ["To entertain with a fictional fable", "To argue against building sidewalks", "To sell lawnmowers"], hint: "Notice the clear, factual benefits presented objectively!" },
    { prompt: 'Choose the MOST CONCISE edit: "At this point in time, we are currently unable to attend."', answer: "Right now, we cannot attend.", wrong: ["At this current point in time, we cannot attend right now.", "Currently, at this point in time, we are unable to attend.", "At the present point in time, we are unable to attend."], hint: '"At this point in time" and "currently" say the exact same thing—cut the clutter!' },
    { prompt: 'Eliminate redundancy: "Please return the borrowed library books back by Friday."', answer: "Please return the library books by Friday.", wrong: ["Please return back the borrowed library books by Friday.", "Please return the library books back again by Friday.", "Please bring and return the borrowed library books back by Friday."], hint: '"Return" already means "give back"!' },
    { prompt: 'Passage: "If we do not repair the leaking bridge this year, commuters will face dangerous closures." Tone:', answer: "Urgent and persuasive", wrong: ["Playful and silly", "Nostalgic", "Indifferent"], hint: "Warning of immediate consequences signals an urgent, persuasive tone!" },
    { prompt: 'Choose the most formal verb for a research report: "The lab data ___ our original hypothesis."', answer: "supports", wrong: ["totally backs up", "vibes with", "high-fives"], hint: "Formal academic prose uses precise verbs like 'supports' or 'corroborates'!" },
    { prompt: 'Convert passive voice to active voice: "The ancient pottery was discovered by archaeologists."', answer: "Archaeologists discovered the ancient pottery.", wrong: ["The ancient pottery had been discovered by archaeologists.", "By archaeologists, the ancient pottery was discovered.", "Discovery of the ancient pottery was done by archaeologists."], hint: "Put the subject doing the action (Archaeologists) first!" }
  ],
  evidence: [
    { prompt: 'Claim: "Bees are vital to human food." Which quote BEST supports this claim?', answer: '"Roughly one-third of the crops people eat rely on insect pollination."', wrong: ['"Honeybees build hexagonal wax combs."', '"Some bees live in hollow trees."', '"Bumblebees have fuzzy stripes."'], hint: "Match the claim directly: look for the quote about HUMAN FOOD!" },
    { prompt: 'Passage: "Every morning at 6 AM, Elena laced her running shoes—rain or shine—for six months before the marathon." We can INFER Elena is:', answer: "Disciplined and determined", wrong: ["Afraid of rain", "A professional coach", "Unprepared"], hint: "Inference = reading between the lines using text clues!" },
    { prompt: 'Claim: "Sleeping 8 hours boosts memory." Strongest scientific evidence:', answer: '"Students who slept 8 hours scored 22% higher on recall tests than peers who slept 5."', wrong: ['"Many mattresses come with foam pillows."', '"Alarm clocks were invented in 1787."', '"My cousin likes taking naps."'], hint: "Controlled data beats anecdotes every time!" },
    { prompt: 'Claim: "School gardens improve student nutrition." Best supporting evidence:', answer: '"Students who grew vegetables at school ate 40% more produce at lunch."', wrong: ['"Garden trowels are made of steel."', '"Tomatoes originated in South America."', '"Our principal owns a watering can."'], hint: "Look for measurable evidence linking school gardens to healthier eating!" },
    { prompt: 'Passage: "Sam kept glancing at the clock and tapping his pencil while his untied shoelace dangled." We can INFER Sam feels:', answer: "Anxious or impatient", wrong: ["Fast asleep", "Deeply relaxed", "Furious at his shoes"], hint: "Clock-watching and pencil-tapping are classic clues for restlessness!" },
    { prompt: 'Which source is MOST credible for a research paper on ocean coral reefs?', answer: "A peer-reviewed marine biology journal study", wrong: ["An anonymous social media post", "A vacation hotel brochure", "A fictional pirate novel"], hint: "Peer-reviewed scientific studies undergo expert fact-checking!" },
    { prompt: 'Claim: "Public transit reduces city traffic." Strongest evidence:', answer: '"A single full commuter train replaces roughly 400 cars during rush hour."', wrong: ['"Subway seats are often blue."', '"Trains run on steel rails."', '"Some riders listen to podcasts."'], hint: "Look for quantitative proof that directly shows fewer cars on the road!" },
    { prompt: 'Passage: "Even after losing the first two sets, Priya smiled, adjusted her grip, and won the match." Theme:', answer: "Perseverance and adaptability can overcome setbacks", wrong: ["Sports are unfair", "Equipment never matters", "Quitting saves energy"], hint: "Focus on how Priya responded to adversity!" },
    { prompt: 'Why should an author cite statistics from a named study rather than saying "studies show"?', answer: "Named citations let readers verify the data and trust its accuracy", wrong: ["To make paragraphs longer", "Because vague claims are illegal", "To avoid writing a thesis"], hint: "Specific, traceable sources build credibility (ethos)!" },
    { prompt: 'Claim: "Reading fiction builds empathy." Best supporting quote:', answer: '"Experiments found readers of literary fiction scored higher on emotion-recognition tests."', wrong: ['"Bookstores sell bookmarks near the register."', '"Paper is made from wood pulp."', '"Hardcover books cost more than paperbacks."'], hint: "Connect fiction reading directly to understanding others' feelings!" },
    { prompt: 'Claim: "Urban bike lanes improve rider safety." Strongest evidence:', answer: '"Cities that built protected bike lanes saw cycling injuries drop by 35%."', wrong: ['"Bicycles have two wheels and handlebars."', '"Helmets come in bright neon colors."', '"Some cyclists ride on weekends."'], hint: "Choose measurable data that directly proves fewer injuries!" },
    { prompt: 'Passage: "Before stepping onstage, Marcus took three slow breaths, checked his cue cards twice, and smiled." We can INFER Marcus is:', answer: "Carefully prepared and managing his nerves", wrong: ["Forgetting his speech", "Refusing to perform", "Completely bored"], hint: "Checking cue cards and calming his breathing show preparation and poise!" },
    { prompt: 'Claim: "Composting cuts landfill waste." Best supporting quote:', answer: '"Food scraps and yard trimmings make up nearly 30% of household trash sent to landfills."', wrong: ['"Compost bins are often dark green."', '"Earthworms live in damp soil."', '"Backyard gardens grow zucchini."'], hint: "Look for data showing how much landfill trash is compostable!" },
    { prompt: 'Which finding would WEAKEN the claim that "longer recess lowers test scores"?', answer: '"Schools that added 20 minutes of recess saw math scores rise by 8%."', wrong: ['"Playgrounds often have swing sets."', '"Recess usually happens around noon."', '"Students enjoy playing basketball."'], hint: "Counterevidence directly contradicts the claim with real results!" },
    { prompt: 'Passage: "Dr. Patel tested her water filter in 12 different villages before publishing her findings." This detail shows:', answer: "She gathered broad real-world evidence before drawing conclusions", wrong: ["Her filter failed in the first village", "She disliked laboratory equipment", "She wanted to travel on vacation"], hint: "Testing across 12 sites demonstrates thorough, reliable research!" }
  ],
  fallacies: [
    { prompt: '"Everyone at school is buying TurboSneakers, so they must be the best shoes!" Which fallacy is this?', answer: "Bandwagon", wrong: ["Ad Hominem", "Straw Man", "Circular Reasoning"], hint: '"Everyone is doing it" = jumping on the Bandwagon!' },
    { prompt: '"Don\'t listen to Jordan\'s recycling plan—he wears goofy socks!" Which fallacy is this?', answer: "Ad Hominem", wrong: ["Bandwagon", "Slippery Slope", "False Cause"], hint: "Attacking the person instead of their argument = Ad Hominem!" },
    { prompt: '"I wore my lucky green hat and our team won, so my hat caused the victory!" Which fallacy is this?', answer: "False Cause (Post Hoc)", wrong: ["Straw Man", "Ad Hominem", "Appeal to Authority"], hint: "Just because A happened before B doesn't mean A caused B!" },
    { prompt: '"You want shorter homework? So you want kids to never learn anything!" Which fallacy is this?', answer: "Straw Man", wrong: ["Bandwagon", "False Cause", "Hasty Generalization"], hint: "Twisting someone's point into an extreme cartoon version = Straw Man!" },
    { prompt: '"If we let students wear hats in class, soon nobody will follow any rules and society will collapse!" Fallacy:', answer: "Slippery Slope", wrong: ["Bandwagon", "Ad Hominem", "Red Herring"], hint: "Claiming one small step inevitably triggers a chain of disasters = Slippery Slope!" },
    { prompt: '"Either you buy this $900 phone or you hate staying in touch with your family!" Fallacy:', answer: "False Dilemma (Either/Or)", wrong: ["Straw Man", "False Cause", "Circular Reasoning"], hint: "Pretending only two extreme options exist when many exist = False Dilemma!" },
    { prompt: '"I met two rude tourists from that city, so everyone who lives there must be rude!" Fallacy:', answer: "Hasty Generalization", wrong: ["Bandwagon", "Slippery Slope", "Ad Hominem"], hint: "Jumping to a sweeping conclusion from a tiny sample = Hasty Generalization!" },
    { prompt: '"This energy drink is healthy because it\'s good for your body!" Fallacy:', answer: "Circular Reasoning", wrong: ["False Cause", "Straw Man", "Bandwagon"], hint: "Restating the claim as its own proof = Circular Reasoning!" },
    { prompt: '"Why worry about our budget deficit when the cafeteria changed the pizza recipe?!" Fallacy:', answer: "Red Herring", wrong: ["Slippery Slope", "Bandwagon", "False Dilemma"], hint: "Introducing an irrelevant distraction to change the subject = Red Herring!" },
    { prompt: 'In rhetoric, appealing to logic, statistics, and clear reasoning is called:', answer: "Logos", wrong: ["Pathos", "Ethos", "Irony"], hint: "Logos = Logic, Ethos = Credibility/Ethics, Pathos = Emotion!" },
    { prompt: '"A famous movie star drinks GlowJuice, so it must cure colds!" Which fallacy is this?', answer: "Appeal to False Authority", wrong: ["Straw Man", "Slippery Slope", "Circular Reasoning"], hint: "A movie star isn't a medical expert—that's an Appeal to False Authority!" },
    { prompt: '"You can\'t trust Maya\'s opinion on school lunches because she\'s only in ninth grade!" Fallacy:', answer: "Ad Hominem", wrong: ["Bandwagon", "False Cause", "Red Herring"], hint: "Dismissing an argument by attacking the speaker instead of the idea = Ad Hominem!" },
    { prompt: 'In rhetoric, appealing to the speaker\'s credibility, expertise, and trustworthiness is called:', answer: "Ethos", wrong: ["Pathos", "Logos", "Hyperbole"], hint: "Ethos = Ethics & Credibility (why the audience should trust the speaker)!" },
    { prompt: 'In rhetoric, appealing to the audience\'s emotions (empathy, fear, or pride) is called:', answer: "Pathos", wrong: ["Logos", "Ethos", "Allusion"], hint: "Pathos = Passion / Emotion (think of 'sympathy' and 'empathy')!" },
    { prompt: '"Nobody has proven that unicorns don\'t live on Mars, so they must exist!" Fallacy:', answer: "Appeal to Ignorance", wrong: ["Bandwagon", "Straw Man", "Ad Hominem"], hint: "Claiming something is true just because it hasn't been disproven = Appeal to Ignorance!" }
  ],
  essays: [
    { prompt: "In a GED / College persuasive essay, what belongs in the INTRODUCTION?", answer: "Hook + background + clear Thesis Statement", wrong: ["Bibliography only", "A brand-new unrelated topic", "Only a counterclaim"], hint: "Your thesis is the roadmap of your entire essay!" },
    { prompt: "Why do top-scoring GED/SAT essays include a COUNTERCLAIM?", answer: "To acknowledge the other side and respectfully explain why your evidence is stronger", wrong: ["To confuse the reader", "To make the essay shorter", "To prove your own thesis wrong"], hint: "Addressing counterarguments shows fair, mature critical thinking!" },
    { prompt: "Which transition word BEST introduces a contrasting idea?", answer: "However,", wrong: ["Furthermore,", "Similarly,", "For example,"], hint: '"However" signals a turn in the opposite direction!' },
    { prompt: "What is the strongest order for a body paragraph?", answer: "Topic Sentence → Specific Evidence → Explanation/Analysis", wrong: ["Random quote → No explanation", "Conclusion → Hook → Quote", "Evidence only with no claim"], hint: "Claim → Proof → Explain how the proof backs the claim!" },
    { prompt: "Which transition word BEST adds another supporting point?", answer: "Furthermore,", wrong: ["Nevertheless,", "On the contrary,", "Instead,"], hint: '"Furthermore" and "Moreover" add extra supporting evidence!' },
    { prompt: "What makes a THESIS STATEMENT strong for an argumentative essay?", answer: "It takes a specific, debatable stand and previews key reasons", wrong: ["It asks a vague question", "It states an obvious undisputed fact", "It announces 'This essay is about...'"], hint: "A strong thesis makes a clear claim someone could reasonably debate!" },
    { prompt: "What should a strong CONCLUSION paragraph do?", answer: "Restate the thesis in fresh words, synthesize main points, and leave a lasting insight", wrong: ["Introduce brand-new unrelated statistics", "Copy the intro word-for-word", "End mid-thought"], hint: "Wrap up your argument cleanly without introducing new evidence!" },
    { prompt: "Which transition word BEST signals a cause-and-effect result?", answer: "Consequently,", wrong: ["Meanwhile,", "Similarly,", "Although,"], hint: '"Consequently" and "Therefore" show an effect or outcome!' },
    { prompt: "Why should you explain a quote in your own words right after inserting it?", answer: "To show the reader exactly how the quote proves your paragraph's claim", wrong: ["To hide the author's name", "Quotes never need explanation", "To fill space with random thoughts"], hint: "Never leave a 'dropped quote'—always connect evidence back to your argument!" },
    { prompt: "When revising a draft for the GED/ACT essay, which check improves clarity MOST?", answer: "Cutting repetitive filler and verifying every paragraph supports the thesis", wrong: ["Replacing every simple word with a huge obscure word", "Removing all transition words", "Combining everything into one giant paragraph"], hint: "Clear structure and tight focus always earn top rubric scores!" },
    { prompt: "Which transition phrase BEST introduces a specific illustration of a point?", answer: "For example,", wrong: ["However,", "In contrast,", "Consequently,"], hint: '"For example," and "For instance," signal a concrete illustration!' },
    { prompt: "Which sentence is the STRONGEST topic sentence for a paragraph about renewable energy?", answer: "Solar and wind power lower long-term electricity costs while cutting air pollution.", wrong: ["Energy is a thing people use every day.", "This paragraph is going to be about solar panels.", "Wind turbines are tall and white."], hint: "A strong topic sentence states a clear, specific claim that guides the whole paragraph!" },
    { prompt: "What is a REFUTATION (rebuttal) in an argumentative essay?", answer: "Your evidence-based response showing why a counterclaim is weak or incomplete", wrong: ["A list of vocabulary definitions", "An apology for disagreeing", "The title of the essay"], hint: "After stating a counterclaim fairly, refute it with stronger evidence!" },
    { prompt: "Which transition word BEST signals a final summary or wrap-up?", answer: "Ultimately,", wrong: ["Meanwhile,", "On the other hand,", "For instance,"], hint: '"Ultimately," and "In conclusion," signal your closing takeaway!' },
    { prompt: "Why should an essay avoid introducing brand-new major arguments in the CONCLUSION?", answer: "A conclusion should synthesize existing points rather than leave new claims unproven", wrong: ["Conclusions can only be one word long", "Readers never read conclusions", "Teachers ban statistics everywhere"], hint: "Save new arguments for body paragraphs where you have room to prove them!" }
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

export const LEVEL_LESSONS = {
  roots: [
    {
      icon: "🏛️",
      title: "Power Greek & Latin Roots",
      bullets: [
        "CHRON = time (chronological), BIO = life (biology), GEO = earth (geology), TELE = far (telescope), AUTO = self (autobiography).",
        "BENE = good/well (benefit), DICT = say/speak (predict), PORT = carry (transport), SCRIB/SCRIPT = write (manuscript).",
        "Knowing just 10 core roots unlocks hundreds of unfamiliar SAT & ACT vocabulary words!"
      ],
      spoken: "Power Greek and Latin roots! Chron means time, bio means life, geo means earth, tele means far, and auto means self. Bene means good, dict means speak, port means carry, and scrib means write."
    },
    {
      icon: "🔎",
      title: "Context Clues Are Your Secret Weapon",
      bullets: [
        "Read the whole sentence for clue words — contrast words like 'although' or 'until' reveal opposite meanings!",
        "Look for built-in examples or cause-and-effect clues (e.g., walking in a desert without water → parched = thirsty).",
        "Plug your chosen definition back into the sentence to make sure it sounds natural!"
      ],
      spoken: "Context clues! Always read the full sentence for hints like contrast words or cause and effect, then test your answer right inside the sentence."
    },
    {
      icon: "✂️",
      title: "Precision & Conciseness Vocabulary",
      bullets: [
        "SKEPTICAL = doubtful or questioning until shown proof; RESILIENCE = bouncing back from hardship.",
        "CONCISE = short and clear with zero wasted words; CAUTIOUS = careful to avoid danger.",
        "CONTROVERSIAL = sparking strong disagreement or debate."
      ],
      spoken: "High-frequency exam words! Skeptical means doubtful, concise means short and clear, resilience means bouncing back, cautious means careful, and controversial means sparking debate."
    }
  ],
  punctuation: [
    {
      icon: "🚦",
      title: "Fixing Comma Splices & Run-Ons",
      bullets: [
        "Never join two complete sentences with JUST a comma — that's a comma splice!",
        "Fix it with: (1) a Semicolon (;), (2) a Period (.), or (3) a Comma + FANBOYS (for, and, nor, but, or, yet, so).",
        "Example: 'The storm ended; the hikers resumed their climb.'"
      ],
      spoken: "Fixing comma splices and run-ons! Never glue two complete sentences with only a comma. Use a semicolon, a period, or a comma plus a FANBOYS conjunction."
    },
    {
      icon: "📌",
      title: "Colons (:), Commas & Quotes",
      bullets: [
        "COLON (:): The part BEFORE a colon must be a complete sentence, followed by a list or explanation.",
        "Use a comma after an introductory clause ('After the bell rang, students...') and a PAIR of commas around nonessential phrases.",
        "In U.S. English, commas and periods go INSIDE closing quotation marks!"
      ],
      spoken: "Colons, commas, and quotation marks! Put a complete sentence before a colon, use commas after introductory clauses and around extra phrases, and keep commas inside closing quotes."
    },
    {
      icon: "✨",
      title: "Apostrophes & Tricky Homophones",
      bullets: [
        "It's = 'it is'; Its = ownership. Who's = 'who is'; Whose = ownership. They're = 'they are'; Their = ownership.",
        "Singular possessive: add 's (scientist's). Plural ending in -s: add apostrophe AFTER the s (players').",
        "AFFECT is usually the Action verb; EFFECT is usually the End result!"
      ],
      spoken: "Apostrophes and homophones! It's means it is, while its shows ownership. Singular possessives add apostrophe s, plural nouns ending in s put the apostrophe after the s, and affect is the action verb."
    }
  ],
  agreement: [
    {
      icon: "🤝",
      title: "Subject-Verb Agreement Traps",
      bullets: [
        "Cross out prepositional phrases ('of comic books') and 'along with...' phrases to find the TRUE subject!",
        "'Each', 'everyone', and 'everybody' are ALWAYS singular (takes 'is', not 'are').",
        "With 'neither...nor', match the verb or pronoun to the noun CLOSEST to the verb; after 'There...', look ahead at the real subject!"
      ],
      spoken: "Subject-verb agreement! Ignore prepositional phrases to spot the true subject. Each and everyone are always singular, and with neither nor, match the noun closest to the verb."
    },
    {
      icon: "🛤️",
      title: "Parallel Structure & Tense Consistency",
      bullets: [
        "Items in a list MUST match grammatical form: 'hiking, swimming, and painting' — or 'stretch, hydrate, and focus'.",
        "Keep verb tenses consistent inside a sentence unless the time actually changes ('opened, read, and smiled').",
        "After a preposition like 'between' or 'to', use the object pronoun 'me' (never 'I')!"
      ],
      spoken: "Parallel structure and tense consistency! Keep list items in the exact same form, keep verb tenses consistent, and use me after prepositions like between."
    },
    {
      icon: "🎯",
      title: "Fixing Dangling Modifiers",
      bullets: [
        "An opening descriptive phrase MUST describe the very next noun right after the comma!",
        "Wrong: 'Running down the stairs, the backpack fell.' (Backpacks don't run!)",
        "Right: 'Running down the stairs, Jake dropped his backpack.'"
      ],
      spoken: "Fixing dangling modifiers! Make sure the person or thing doing the action in the opening phrase appears immediately after the comma."
    }
  ],
  tone: [
    {
      icon: "✂️",
      title: "Conciseness: Shorter & Clearer Wins",
      bullets: [
        "ACT & SAT rule: cut redundant words! Never write 'in my personal opinion, I think', 'exact same identical', or 'return back'.",
        "Replace wordy filler like 'due to the fact that' with 'because', and 'at this point in time' with 'right now'.",
        "Active voice ('Ava scored the winning goal') beats clunky passive voice ('was scored by Ava')!"
      ],
      spoken: "Conciseness! Cut redundant filler words, swap wordy phrases for crisp ones, and prefer active voice where the doer comes first."
    },
    {
      icon: "🎭",
      title: "Identifying Author's Tone",
      bullets: [
        "Tone is the author's attitude — check word choices! Factual stats + positive results = informative and optimistic.",
        "Saying 'wonderful' about something unwelcome = sarcastic; warm childhood memories = nostalgic.",
        "Warning of immediate consequences = urgent and persuasive; academic essays require formal vocabulary (no slang)!"
      ],
      spoken: "Author's tone! Watch word choices for clues: sarcasm says the opposite of what it means, nostalgia looks back fondly, and academic writing uses formal vocabulary."
    },
    {
      icon: "💡",
      title: "Main Idea & Author's Purpose",
      bullets: [
        "The Main Idea is the big umbrella statement that covers ALL details in the passage (not just one tiny detail!).",
        "Ask: why did the author write this — to inform, persuade, or entertain?",
        "Tap the Style Guide anytime during a chase for a quick reminder!"
      ],
      spoken: "Main idea and purpose! Pick the big umbrella idea that covers the whole passage, and ask whether the author is informing, persuading, or entertaining."
    }
  ],
  evidence: [
    {
      icon: "🕵️",
      title: "Command of Evidence",
      bullets: [
        "Strong evidence directly proves the EXACT claim — watch out for true-sounding facts that are off-topic!",
        "Quantitative data and controlled studies ('scored 22% higher', 'injuries dropped 35%') beat personal anecdotes.",
        "Counterevidence weakens a claim by showing the opposite outcome in real data."
      ],
      spoken: "Command of evidence! Pick the quote or statistic that directly proves the exact claim, and remember that controlled data beats personal stories."
    },
    {
      icon: "🔍",
      title: "Reading Between the Lines (Inference)",
      bullets: [
        "An Inference is a logical conclusion backed by specific clues in the text (not a wild guess!).",
        "Action clues reveal character: training at 6 AM rain or shine = disciplined; checking cue cards & deep breaths = prepared.",
        "Themes capture the bigger life lesson shown through how a character responds to challenges."
      ],
      spoken: "Making inferences! Use specific clues in a character's actions to draw logical conclusions without inventing facts outside the passage."
    },
    {
      icon: "📚",
      title: "Credible Sources & Citations",
      bullets: [
        "Peer-reviewed scientific journals are far more credible than anonymous posts or ads.",
        "Testing across many real-world sites makes conclusions much more reliable.",
        "Named citations let readers verify the data and trust the author's accuracy!"
      ],
      spoken: "Credible sources! Prefer peer-reviewed studies and named citations so readers can verify data and trust your argument."
    }
  ],
  fallacies: [
    {
      icon: "🏛️",
      title: "The Rhetorical Triangle: Ethos, Pathos, Logos",
      bullets: [
        "LOGOS = appeal to logic, facts, and statistics.",
        "ETHOS = appeal to credibility, expertise, and trustworthiness.",
        "PATHOS = appeal to emotions like empathy, pride, or fear."
      ],
      spoken: "The rhetorical triangle! Logos appeals to logic and data, ethos appeals to credibility and trust, and pathos appeals to emotion."
    },
    {
      icon: "🚩",
      title: "Classic Logical Fallacies (Part 1)",
      bullets: [
        "Ad Hominem: attacking the person instead of their argument. Bandwagon: 'everyone is doing it!'",
        "Straw Man: twisting someone's point into an extreme cartoon version to knock it down.",
        "False Cause (Post Hoc): assuming A caused B just because A happened first."
      ],
      spoken: "Logical fallacies part one! Ad hominem attacks the person, bandwagon says everyone is doing it, straw man distorts an opponent's point, and false cause confuses timing with causation."
    },
    {
      icon: "⚠️",
      title: "Classic Logical Fallacies (Part 2)",
      bullets: [
        "Slippery Slope: claiming one small step inevitably causes disaster. False Dilemma: pretending only 2 extreme choices exist.",
        "Hasty Generalization: judging a whole group from a tiny sample. Red Herring: irrelevant distraction.",
        "Circular Reasoning restates the claim as proof; Appeal to False Authority uses a non-expert; Appeal to Ignorance claims 'not disproven = true'!"
      ],
      spoken: "Logical fallacies part two! Watch for slippery slopes, false dilemmas, hasty generalizations, red herrings, circular reasoning, false authorities, and appeals to ignorance."
    }
  ],
  essays: [
    {
      icon: "📝",
      title: "Introduction & Strong Thesis Statement",
      bullets: [
        "An effective introduction has three parts: a Hook, brief Background, and a clear Thesis Statement.",
        "A strong thesis takes a specific, DEBATABLE stand and previews your key reasons — never write 'This essay is about...'.",
        "Every body paragraph should begin with a focused Topic Sentence that connects directly back to your thesis!"
      ],
      spoken: "Introduction and thesis! Start with a hook, background, and a specific debatable thesis statement that acts as a roadmap for your whole essay."
    },
    {
      icon: "🧱",
      title: "Body Paragraphs, Evidence & Counterclaims",
      bullets: [
        "Follow the winning body-paragraph flow: Topic Sentence → Specific Evidence → Explanation/Analysis in your own words!",
        "Never drop a quote without explaining how it proves your claim.",
        "Top GED & SAT essays include a Counterclaim (the other side) plus a Refutation proving why your evidence is stronger!"
      ],
      spoken: "Body paragraphs and counterclaims! State your topic sentence, give specific evidence, and explain how it proves your point. Address a counterclaim and refute it with stronger evidence."
    },
    {
      icon: "🔗",
      title: "Transitions, Conclusions & Revision",
      bullets: [
        "Contrast: 'However,' | Add support: 'Furthermore,' | Cause/Effect: 'Consequently,' | Example: 'For example,' | Wrap-up: 'Ultimately,'.",
        "A strong Conclusion restates the thesis in fresh words, synthesizes main points, and NEVER introduces brand-new major arguments!",
        "When revising, cut repetitive filler and check that every paragraph proves your thesis!"
      ],
      spoken: "Transitions and conclusions! Pick exact transitions like however for contrast, furthermore to add support, and consequently for results. Wrap up in fresh words without adding brand-new arguments."
    }
  ]
};

export function getLevel(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}
