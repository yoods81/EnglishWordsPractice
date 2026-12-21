// Reading Y5 — Test A, passage 5 (persuasive). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y5-loose-parts", title: "Every School Needs Loose Parts Play", kind: "persuasive",
  text: `by Ari, Year 5

Picture this: the lunch bell rings, and instead of standing around the edge of the oval, a group of students is dragging old tyres, milk crates and lengths of rope into the middle of the playground. Ten minutes later they have built a pirate ship. I believe every primary school in Australia should have a loose parts play area, and here is why.

First, loose parts help students think. A tyre and a plank do not come with instructions. Students have to plan, test their ideas and try again when the ship tips over. These are the same skills they need to solve problems in maths and science.

Second, loose parts help children include each other. A game of footy has only so many places on each team, but a cubby can always use another builder. At my school, students who used to spend lunchtime alone now join in, because there is a job for everyone, from carrying crates to designing the flag.

Third, loose parts play teaches responsibility and teamwork. Each class takes a turn on the pack-up roster, and if one group forgets, everyone can see the mess at the start of the next lunchtime. Nobody wants to let their classmates down.

Some people argue that a pile of old junk is unsafe and that lunchtime should be for 'proper' games like sport. However, teachers check every item before it goes into the play area, and there are simple rules, such as never stacking crates higher than your shoulders. As for proper games, what could be more proper than a game you have invented yourself?

Loose parts give students new ideas, new friends and a sense of pride. It is time every school opened its storeroom and let students start building.`,
};

export default [
  { n: 251, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Identify the main point of a persuasive text.",
    stem: "What is the writer's main point?",
    mc: ["Every primary school should have a loose parts play area.", "Pirate ships are the best thing to build at lunchtime.", "Students should stop playing sport at lunchtime.", "Old tyres and crates are unsafe for children."], ans: "a",
    why: { b: "The pirate ship is one example in the opening, not the main point.", c: "The writer compares loose parts with sport but never says sport should stop.", d: "This is what some other people argue; the writer disagrees." },
    hints: ["Find the sentence that begins 'I believe…'.", "Writers of persuasive texts often state their main point in the first paragraph and again at the end."],
    u: "In a persuasive text, the main point is the opinion the writer wants you to agree with.",
    s: "Paragraph 1 says 'I believe every primary school in Australia should have a loose parts play area'. The last paragraph repeats it: 'It is time every school opened its storeroom and let students start building.'",
    c: "Every reason in the middle paragraphs supports this one point. ✓" },
  { n: 252, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Explain why a writer begins a text in a particular way.",
    stem: "Why does the writer begin with **\"Picture this\"**?",
    mc: ["to help readers imagine the scene so they become interested", "to tell readers to draw a picture of a pirate ship", "to show that the text is a true story about one day", "to explain how to build a pirate ship"], ans: "a",
    why: { b: "'Picture this' means 'imagine this', not 'draw this'.", c: "The writer is giving an opinion, not telling the story of one day.", d: "The text never gives steps for building anything." },
    hints: ["What does 'picture' mean when someone says 'Picture this'?", "How might a reader feel after imagining students building a pirate ship?"],
    u: "The opening of a persuasive text is meant to grab the reader's attention.",
    s: "'Picture this' asks readers to imagine students busily building a pirate ship out of tyres, crates and rope. Seeing it in their minds makes readers interested before the writer gives reasons.",
    c: "Right after the scene, the writer says 'here is why' — the picture was the hook. ✓" },
  { n: 253, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find the evidence a writer uses to support a reason.",
    stem: "What example does the writer give to show that loose parts help children **include each other**?",
    mc: ["Students who used to spend lunchtime alone now join in.", "Students have to plan and test their ideas.", "Teachers check every item before it is used.", "Everyone can see the mess if a group forgets to pack up."], ans: "a",
    why: { b: "That example supports the reason about thinking, not including others.", c: "That example answers the worry about safety.", d: "That example supports the reason about responsibility." },
    hints: ["Find the paragraph that begins 'Second'.", "Which students does the writer say have changed?"],
    u: "Each reason in a persuasive text has its own paragraph with its own example.",
    s: "Paragraph 3 (beginning 'Second') is about including each other. Its example is from the writer's school: 'students who used to spend lunchtime alone now join in'.",
    c: "The example matches the reason: there is 'a job for everyone', so nobody is left out. ✓" },
  { n: 254, strand: "structure", lv: "y", passage: P, form: "A", obj: "Identify the job of a paragraph in a persuasive text.",
    stem: "What does the writer do in the paragraph that begins **\"Some people argue\"**?",
    mc: ["answers the views of people who disagree", "gives a brand-new reason for loose parts play", "sums up all the reasons", "tells a story about building a cubby"], ans: "a",
    why: { b: "This paragraph does not add a new benefit; it replies to objections.", c: "The summing up comes in the final paragraph.", d: "There is no story in this paragraph." },
    hints: ["Who are the 'some people'? Do they agree with the writer?", "Look at the word 'However' in this paragraph."],
    u: "Strong persuasive texts often mention what the other side thinks, then reply to it.",
    s: "The paragraph gives other people's view (old junk is 'unsafe', and lunchtime should be for 'proper' games). Then, after 'However', the writer argues back: items are checked, there are simple rules, and an invented game is a proper game.",
    c: "'However' signals a reply to the opposite view. ✓" },
  { n: 255, strand: "inference", lv: "a", passage: P, form: "A", obj: "Explain why a writer uses quotation marks around a word.",
    stem: "Why does the writer put the word **'proper'** in quotation marks in paragraph 5?",
    mc: ["to show they disagree that only games like sport are proper games", "because someone is speaking out loud", "because it is the name of a game", "to show that the word is spelt in an unusual way"], ans: "a",
    why: { b: "No character is speaking; the writer is reporting an opinion.", c: "'Proper' is not the name of a game; sport is given as an example.", d: "'Proper' is spelt the normal way." },
    hints: ["Who thinks loose parts are not 'proper' games — the writer or other people?", "Read the last sentence of the paragraph."],
    u: "Quotation marks around one word can show that the writer is repeating someone else's idea and does not agree with it.",
    s: "Other people say lunchtime should be for 'proper' games like sport. The writer uses quotation marks to show doubt about that idea, then argues: 'what could be more proper than a game you have invented yourself?'",
    c: "The writer's own use of 'proper' at the end has no quotation marks — that is the writer's meaning. ✓" },
];
