// Reading Y9 — passage 2 (literary narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P2 = {
  id: "y9-last-loaf", title: "The Last Loaf", kind: "narrative", level: "y",
  text: `The bell above the door of Doukas Bakery had a crack in it, so instead of ringing it made a small, apologetic clunk. Mira had heard that clunk every Saturday morning for two years, ever since she had started working the front counter at fourteen. Today she would hear it for the last time.

The sign in the window had gone up a month earlier, written in Mr Doukas's careful capitals: CLOSING 30 NOVEMBER. THANK YOU FOR FORTY-ONE YEARS. Underneath, someone had stuck a note that said WHY?? in purple pen. Mira knew why. Everyone did. The new supermarket on the highway sold bread for a third of the price, and it was open until midnight.

The morning was busier than any she could remember. Old Mrs Tran bought six loaves and said she would freeze them, though she lived alone. A man in a high-vis shirt asked for "whatever's left of the custard tarts" and then stood outside eating them in the rain. Children who had once been lifted up to see the cakes now towered over the counter, their parents behind them pointing and saying, "You used to love the pink ones."

Mr Doukas worked the ovens as he always had, flour to his elbows, humming something old and Greek. He did not come to the front once. Mira wondered if he could not bear to.

By two o'clock the shelves were bare except for a single round loaf, slightly lopsided, its crust split down the middle. No one bought it. Mira turned the sign to CLOSED, swept the floor and wiped down the glass for the final time, catching her own reflection and looking away.

When she went out the back to say goodbye, Mr Doukas was standing at the bench with a glass jar in his hands. Inside was a pale, bubbling paste.

"The starter," he said. "My father brought it from Kalamata in 1968. Every loaf I ever sold began with a spoonful of this." He held it out. "Feed it flour and water every day. Don't let it go cold."

"I don't know how to bake," Mira said.

"Neither did I, once." He pressed the jar into her hands. It was warm, and she could feel it working, alive, under the lid.

She walked home the long way, past the supermarket with its bright, humming lights, cradling the jar against her jacket as though it were something that might wake. That night, she looked up a recipe, measured the flour twice, and set her alarm for five.`,
};

export default [
  { n: 21, strand: "detail", lv: "f", passage: P2, obj: "Locate the stated reason for an event in a narrative.",
    stem: "Why is Doukas Bakery closing?",
    mc: ["A new supermarket sells cheaper bread and stays open much later.", "Mr Doukas has become too ill to keep working.", "The building is falling apart, starting with the cracked bell.", "Customers stopped coming because of the rainy weather."], ans: "a",
    why: { b: "The story never says Mr Doukas is ill — he is still working the ovens on the last day.",
      c: "The cracked bell is a small detail that gives the shop character; it is not the reason for closing.",
      d: "It rains on the last day, but the shop is 'busier than any she could remember'." },
    hints: ["Read the end of paragraph 2.", "Find the sentence straight after 'Mira knew why.'"],
    u: "The question asks for a reason the story actually states, so look for where the narrator explains 'why'.",
    s: "Paragraph 2: 'The new supermarket on the highway sold bread for a third of the price, and it was open until midnight.'",
    c: "'Everyone did' know why — so this is the reason shared by the whole town. ✓" },
  { n: 22, strand: "inference", lv: "y", passage: P2, obj: "Infer a minor character's motive from their actions.",
    stem: "Mrs Tran 'bought six loaves and said she would freeze them, though she lived alone.' What does this most likely suggest?",
    mc: ["She is sad the bakery is closing and wants to keep some of its bread.", "She is planning a large party for her family.", "She wants to sell the loaves to other people later.", "She did not know the bakery was closing."], ans: "a",
    why: { b: "'She lived alone' and nothing mentions a party — the writer includes this detail to show six loaves is far more than she needs.",
      c: "Nothing in the story suggests she wants to make money from the bread.",
      d: "The sign had been up for a month, and buying so much on the last day shows she did know." },
    hints: ["Why does the writer add 'though she lived alone'?", "Look at what the other customers do on the last day. What do they have in common?"],
    u: "The story does not say why, so we use clues — especially the word 'though', which signals something surprising.",
    s: "Six loaves is far too many for one person. Like the man eating tarts in the rain and the parents remembering 'the pink ones', Mrs Tran is holding on to something she is about to lose.",
    c: "Freezing the bread lets her keep a little of the bakery after it is gone. ✓" },
  { n: 23, strand: "inference", lv: "f", passage: P2, obj: "Infer a character's feelings from what they avoid doing.",
    stem: "'He did not come to the front once. Mira wondered if he could not bear to.' What does this suggest about Mr Doukas?",
    mc: ["Facing his customers on the last day would be too painful for him.", "He was too busy baking to care about the closing.", "He was angry with Mira for something she had done.", "He did not like talking to customers."], ans: "a",
    why: { b: "He gives Mira his father's starter at the end, which shows he cares deeply about the bakery.",
      c: "Nothing suggests anger — he gives Mira a precious gift.",
      d: "We are not told this, and 'could not bear to' points to sadness, not dislike." },
    hints: ["What does 'could not bear to' mean?", "Think about how he must feel after forty-one years."],
    u: "'Could not bear' something means it would be too upsetting to face.",
    s: "After forty-one years, saying goodbye to customers who grew up with his bread would be very emotional. Staying at the ovens lets him avoid those goodbyes.",
    c: "Later he talks about his father and every loaf he ever sold — clearly the bakery means a lot to him. ✓" },
  { n: 24, strand: "main-idea", lv: "y", passage: P2, obj: "Interpret the symbolic meaning of an object in a narrative.",
    stem: "What does the jar of starter most likely **symbolise** in the story?",
    mc: ["the bakery's tradition being passed on to a new generation", "the success of the new supermarket", "Mira's fear that she will never learn to bake", "the end of everything Mr Doukas has worked for"], ans: "a",
    why: { b: "The supermarket is the opposite of the starter: bright and new, while the starter is old and handed down.",
      c: "Mira does say she cannot bake, but she sets her alarm for five to start — the jar leads her towards baking, not away from it.",
      d: "The bakery closes, but the starter is described as 'alive' and 'working' — it continues rather than ends." },
    hints: ["Where did the starter come from, and where is it going?", "Look at the words used to describe the jar: warm, working, alive."],
    u: "A symbol is an object that stands for a bigger idea. Look at the starter's history and how it is described.",
    s: "The starter came from Mr Doukas's father in 1968 and began 'every loaf' he sold. Now it passes to Mira, and it is 'alive, under the lid'. It stands for the bakery's tradition continuing in someone new.",
    c: "The last sentence — Mira measuring flour and setting her alarm for five — shows the tradition starting again. ✓" },
  { n: 25, strand: "structure", lv: "y", passage: P2, obj: "Sequence events in a narrative when some are revealed out of time order.",
    stem: "Put these events in the order they **happened** (not the order they are first mentioned in the story).",
    order: ["Mr Doukas's father brings the starter from Kalamata.", "Mira starts working the front counter.", "Mr Doukas puts the closing sign in the window.", "Mira turns the sign to CLOSED.", "Mira sets her alarm for five."],
    why: { "*": "Some events are only mentioned later than they happened. Use the time clues: 'in 1968', 'two years', 'a month earlier', 'By two o'clock' and 'That night'." },
    hints: ["The starter is not mentioned until near the end, but look at the year Mr Doukas gives.", "Mira has worked there 'for two years'; the sign went up 'a month earlier'."],
    u: "Most of the story happens on one day, but the narrator also mentions things from long before — the year 1968, two years ago and a month earlier.",
    s: "1968: the father brings the starter from Kalamata (paragraph 7). Two years ago: Mira starts at the counter, aged fourteen (paragraph 1). A month earlier: the sign goes up (paragraph 2). Two o'clock on the last day: the sign turns to CLOSED (paragraph 5). That night: the alarm (last paragraph).",
    c: "The starter comes first even though we only learn about it near the end — the order of telling is not the order of events. ✓" },
];
