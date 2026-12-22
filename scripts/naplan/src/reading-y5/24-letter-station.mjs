// Reading Y5 — Test A, passage 4 (letter). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y5-letter-station", title: "A Letter from the Station", kind: "letter",
  text: `Kalinda Station
via Kununurra WA
14 February

Dear Sam,

Thank you for your letter and the drawing of your new puppy. I have stuck it on the fridge, right next to the calendar, so I see it every morning.

You asked what the wet season is like up here. Well, imagine the biggest storm you have ever seen, and then imagine it arriving almost every afternoon for three months. The sky turns the colour of a bruise, the wind picks up, and then the rain comes down so hard that you cannot hear yourself think. Afterwards, everything steams, and the frogs start up a chorus that goes on all night.

The rivers rise so high that the road to town is cut off for weeks at a time. That means we have to plan ahead. Back in November, Uncle Pete and I filled the pantry with enough flour, rice and tinned food to last until March. If we run out of something, we simply go without — or we ask the mail plane to bring it.

The best part is how the country changes. In the dry season the paddocks are brown and dusty, but now the grass is taller than your head, and the waterholes are full of ducks and brolgas. Yesterday I counted forty brolgas dancing on the flats near the creek. I wish you could have seen them.

When the roads open again in April, we will drive down to Perth to visit you. I am counting the days. Please give that puppy a pat from me, and tell your mum I will bring lots of photos.

Lots of love,
Aunty Jo`,
};

export default [
  { n: 241, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Identify the main purpose of a letter.",
    stem: "What is the main reason Aunty Jo wrote this letter?",
    mc: ["to answer Sam's question about the wet season", "to ask Sam to visit the station", "to thank Sam for a new puppy", "to complain about the road being closed"], ans: "a",
    why: { b: "Aunty Jo says she will visit Sam in Perth, not the other way round.", c: "Sam sent a drawing of the puppy; the puppy belongs to Sam.", d: "She explains the road closure calmly and plans ahead; she is not complaining." },
    hints: ["Read the first sentence of paragraph 2.", "Most of the letter describes one thing. What is it?"],
    u: "The main purpose is what most of the letter is about.",
    s: "Paragraph 2 begins 'You asked what the wet season is like up here.' The next three paragraphs describe the storms, the flooded road and how the country changes.",
    c: "The thank-you and the visit are short parts at the start and end; the wet season fills the middle. ✓" },
  { n: 242, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Understand a comparison (simile-like description) in a text.",
    stem: "\"The sky turns **the colour of a bruise**.\" What does this tell you about the sky?",
    mc: ["It becomes dark purple and grey.", "It becomes bright blue.", "It is hurt by the storm.", "It turns pink at sunset."], ans: "a",
    why: { b: "Storm clouds make the sky darker, not brighter.", c: "A sky cannot be hurt; the writer is comparing colours.", d: "A fresh bruise is dark, not pink, and this is a storm in the afternoon." },
    hints: ["Think about the colours of a bruise on your arm.", "Is this sky before a storm or on a sunny day?"],
    u: "Writers compare one thing to another to help us picture it. Here the sky is compared to a bruise.",
    s: "A bruise is dark purple, blue and grey. Just before a big storm, the clouds make the sky those dark colours.",
    c: "The next words — 'the wind picks up, and then the rain comes' — fit a dark storm sky. ✓" },
  { n: 243, strand: "inference", lv: "f", passage: P, form: "A", obj: "Work out the reason for a character's action.",
    stem: "Why did Aunty Jo and Uncle Pete fill the pantry in November?",
    mc: ["They knew the road to town would be cut off.", "The mail plane had stopped flying.", "They were having a big party.", "Food is cheaper in November."], ans: "a",
    why: { b: "The letter says they can still ask the mail plane to bring things.", c: "No party is mentioned.", d: "The letter says nothing about prices." },
    hints: ["Read the sentence before 'That means we have to plan ahead.'", "What happens to the road in the wet season?"],
    u: "Look for the problem that made them plan ahead.",
    s: "Paragraph 3 says 'the road to town is cut off for weeks at a time. That means we have to plan ahead.' They filled the pantry before the rain came so they would not run out.",
    c: "The food was planned to 'last until March', and the roads open again in April. ✓" },
  { n: 244, strand: "detail", lv: "y", passage: P, form: "A", obj: "Find two details that are stated in a letter.",
    stem: "Which **two** things does Aunty Jo say are different in the wet season?",
    multi: ["The grass is taller than your head.", "The waterholes are full of birds.", "The paddocks are brown and dusty.", "The mail plane stops coming.", "The frogs go quiet at night."], ans: ["a", "b"],
    why: { c: "Brown and dusty paddocks are how things look in the dry season.", d: "She says they can ask the mail plane for things, so it still comes.", e: "The frogs start 'a chorus that goes on all night' — they are noisy, not quiet." },
    hints: ["Read paragraph 4, which begins 'The best part…'.", "Be careful: one sentence compares the dry season with now."],
    u: "Paragraph 4 compares the dry season with the wet season ('now').",
    s: "Paragraph 4 says 'now the grass is taller than your head, and the waterholes are full of ducks and brolgas.'",
    c: "Ducks and brolgas are birds, so both choices match the letter. ✓" },
  { n: 245, strand: "inference", lv: "a", passage: P, form: "A", obj: "Work out a writer's attitude from the whole text.",
    stem: "Which sentence best describes how Aunty Jo feels about the wet season?",
    mc: ["She enjoys it, even though it brings some difficulties.", "She finds it boring and wishes she lived in town.", "She is frightened of the storms.", "She dislikes having to plan ahead."], ans: "a",
    why: { b: "She describes the season with excitement and never says she wants to move.", c: "She describes the storms vividly but never says she is scared.", d: "She explains the planning calmly as something they just do." },
    hints: ["Find the words 'The best part'.", "She mentions problems too. Does she complain about them?"],
    u: "To find a writer's feelings, look at the words they choose across the whole letter.",
    s: "She admits there are difficulties (the road is cut off, they 'go without'), but she says 'The best part is how the country changes' and 'I wish you could have seen' the dancing brolgas. She enjoys the season.",
    c: "Her lively descriptions of steam, frogs and brolgas also show she likes it. ✓" },
];
