// Reading Y7 — Test A, passage 3 (persuasive). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-repair-cafe", title: "Fix It, Don't Bin It", kind: "persuasive",
  text: `Last month my family's toaster stopped working. It was only four years old, but the shop told us it would cost more to repair than to replace, so it went into the bin. A week later my uncle opened it up out of curiosity. The problem? One loose wire. Five minutes with a screwdriver would have fixed it.

Stories like this happen in every household, and they add up to mountains of waste. That is why I believe our town should start a monthly repair café at the community hall.

A repair café is simple. Once a month, volunteers who are good at fixing things — sewing, wiring, woodwork, bikes — set up tables. Anyone can bring along a broken item and sit beside a volunteer while it is repaired. There is no charge, although people can leave a donation for tea and biscuits.

The first reason we need one is the environment. Every kettle, lamp and pair of jeans that is fixed is one less item in landfill, and one less new product that has to be made, packed and shipped across the world. Throwing away a toaster because of one loose wire is simply wasteful.

Second, a repair café saves families money. New appliances are expensive, and when budgets are tight, being able to fix the old one for free makes a real difference.

Third, and perhaps most importantly, a repair café passes on skills. Many older people in our town grew up mending their own clothes and tools. Many young people have never held a soldering iron. A repair café brings these two groups together at the same table. My grandfather has offered to run the bike table, and he says he has been waiting forty years for someone to ask.

Some people argue that nobody has time for this, and that cheap products are not worth saving. But a repair café only needs a few hours once a month, and the volunteers enjoy it. As for cheap products, the cheaper they are, the faster they pile up in our tip.

The community hall sits empty on most Saturday mornings. Our council has a fantastic opportunity to change this. I urge every councillor to support a trial of six repair cafés next year. Let's stop asking "Is it broken?" and start asking "Can we fix it?"

— Ana, Year 7`,
};

export default [
  { n: 231, strand: "main-idea", lv: "f", passage: P, form: "A", obj: "Identify the main contention of a persuasive text.",
    stem: "What is the writer's main argument?",
    mc: ["The town should hold a regular repair café at the community hall.", "Toasters should be built so that they never break.", "Shops should charge less for repairs.", "Older people should teach at the local school."], ans: "a",
    why: { b: "The toaster is an example used to start the text, not the main argument.", c: "The shop's repair price is mentioned in the story, but the writer does not argue about it.", d: "Older people sharing skills is one reason, and it happens at the repair café, not at a school." },
    hints: ["Look for the sentence that begins 'That is why I believe…'.", "Which idea do all the reasons support?"],
    u: "The main argument (contention) is the big idea the whole text tries to convince you of.",
    s: "Paragraph 2: 'I believe our town should start a monthly repair café at the community hall.' Every later paragraph gives a reason for this.",
    c: "The ending asks councillors to 'support a trial of six repair cafés', which matches. ✓" },
  { n: 232, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Interpret figurative language (hyperbole) in context.",
    stem: "The writer says these stories \"add up to **mountains of waste**\". What does the writer mean?",
    mc: ["a very large amount of rubbish", "piles of rubbish dumped in the hills", "waste that is hard to climb over", "rubbish that turns into soil over time"], ans: "a",
    why: { b: "This reads the words literally; the writer is not talking about real mountains or hills.", c: "No one is climbing over anything; 'mountains' describes how much waste there is.", d: "Nothing in the text says the waste turns into soil." },
    hints: ["Is the writer talking about real mountains?", "What is big about a mountain?"],
    u: "Writers sometimes exaggerate to make a point. This is called hyperbole.",
    s: "Mountains are huge. By calling the waste 'mountains', the writer means a very large amount of rubbish built up from many small stories like the toaster.",
    c: "Try it: 'they add up to a huge amount of waste.' The meaning fits. ✓" },
  { n: 233, strand: "structure", lv: "y", passage: P, form: "A", obj: "Explain the function of a rebuttal paragraph in a persuasive text.",
    stem: "Why does the writer include the paragraph that begins \"Some people argue…\"?",
    mc: ["to answer objections that readers might have", "to show that the writer has changed her mind", "to give the strongest reason for a repair café", "to describe how a repair café works"], ans: "a",
    why: { b: "She answers each objection with 'But…' and keeps her argument; she has not changed her mind.", c: "This paragraph replies to other people's ideas; her reasons come in the 'first', 'second' and 'third' paragraphs.", d: "How it works is explained in paragraph 3." },
    hints: ["Whose ideas does this paragraph start with?", "What does the writer do straight after the word 'But'?"],
    u: "In persuasive writing, a writer sometimes mentions what the other side thinks.",
    s: "The paragraph states two objections — 'nobody has time' and 'cheap products are not worth saving' — and then answers each one. This is called a rebuttal: it deals with doubts before readers can use them against her.",
    c: "After this paragraph, she moves straight to her call to action, as if the objections are now settled. ✓" },
  { n: 234, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Identify a word that shows the writer's opinion (evaluative language).",
    stem: "Tap the word in this sentence that most clearly shows the writer's **opinion**.",
    hot: "Our council has a fantastic opportunity to change this.", ans: "fantastic",
    why: { "*": "Look for the word that tells you how the writer judges the opportunity, not a word that simply names something.", "opportunity": "'Opportunity' names the chance; the word in front of it tells you what she thinks of it.", "council": "'Council' is just who the sentence is about — it is a fact, not an opinion." },
    hints: ["Which word could someone else disagree with?", "Look for a describing word (adjective)."],
    u: "Persuasive writers choose positive or negative words to show how they feel. These are opinion (evaluative) words.",
    s: "'Fantastic' is the writer's own judgement. Someone else might think the opportunity is small or unimportant, so it is an opinion.",
    c: "Without 'fantastic', the sentence becomes a plain statement: 'Our council has an opportunity.' ✓" },
  { n: 235, strand: "purpose", lv: "a", passage: P, form: "A", obj: "Identify the intended audience of a persuasive text from evidence.",
    stem: "Who is the writer **mainly** trying to persuade?",
    mc: ["the town's councillors, who can approve the repair café", "shop owners who sell toasters", "her uncle and grandfather", "people who live in other countries"], ans: "a",
    why: { b: "Shops are mentioned once in the opening story; she does not speak to them or ask them to act.", c: "They already support the idea — her grandfather has 'offered to run the bike table'.", d: "Shipping across the world is mentioned as part of a reason; her request is to her own town." },
    hints: ["Read the last paragraph before Ana's name closely.", "Who does the writer 'urge' to do something?"],
    u: "The audience is the group the writer wants to act. Look at who she asks to do something.",
    s: "Near the end she writes, 'I urge every councillor to support a trial of six repair cafés.' She also says 'Our council has a fantastic opportunity'. The councillors have the power to use the hall, so they are her main audience.",
    c: "Her uncle and grandfather appear as examples that support her case, not as the people she needs to convince. ✓" },
];
