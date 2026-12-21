// Reading Y7 — Test A, passage 4 (informative / explanatory). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-fungi", title: "The Network Beneath Your Feet", kind: "informative",
  text: `Walk through a eucalypt forest after autumn rain and you might spot a few mushrooms pushing up through the leaf litter. They look small and unimportant. Yet each one is only the tip of something much larger, hidden in the soil beneath your boots.

A mushroom is the fruiting body of a fungus — the part that releases spores, in the same way that an apple is the part of a tree that holds seeds. The main body of the fungus lives underground. It is made of countless thread-like strands called hyphae, each one far thinner than a human hair. Together, these threads form a tangled web called a mycelium. In a single teaspoon of healthy forest soil, the hyphae, laid end to end, could stretch for many metres.

Many of these fungi have a close partnership with plants. Their hyphae wrap around or even grow into the plant's fine roots. Because the threads are so thin and so many, they can reach water and minerals in tiny spaces that roots cannot. The fungus passes some of these on to the plant. In return, the plant shares sugars that it makes in its leaves using sunlight. Neither partner could do as well alone. Scientists believe that most land plants on Earth take part in this kind of underground trade.

Some researchers have gone further. They suggest that, because one fungus can connect to several plants at once, trees may be able to pass sugars or warning signals to one another through these links. This idea has been described as a "wood wide web". However, other scientists point out that much of the evidence comes from small experiments, and they argue that it is still too early to say how often this really happens in a natural forest.

Australian animals play a part in the story too. Some fungi produce their fruiting bodies underground, as truffles. Small marsupials such as potoroos and bettongs sniff out these truffles and dig them up to eat. The spores pass through the animal's gut unharmed and are left in its droppings, often a long way from where the truffle was found. There, they can grow into new fungi near the roots of other plants.

So the next time you step onto a forest floor, remember that you are standing on a living network — one that scientists are still only beginning to understand.`,
};

export default [
  { n: 241, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in an explanatory text.",
    stem: "According to the text, what is a mushroom?",
    mc: ["the part of a fungus that releases spores", "the whole body of a fungus", "a kind of plant root", "a thread that carries water"], ans: "a",
    why: { b: "The text says the main body lives underground; a mushroom is 'only the tip'.", c: "Fungi wrap around roots, but a mushroom is not a root.", d: "The threads are called hyphae; they are not mushrooms." },
    hints: ["Read the first sentence of paragraph 2.", "What does the writer compare a mushroom to?"],
    u: "The question asks for a definition, so look for the sentence that explains what a mushroom is.",
    s: "Paragraph 2: 'A mushroom is the fruiting body of a fungus — the part that releases spores.'",
    c: "The comparison with an apple holding seeds fits: both are the parts that spread new life. ✓" },
  { n: 242, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Explain why a writer opens an explanation in a particular way.",
    stem: "Why does the writer begin the text by describing a walk through a forest?",
    mc: ["to help readers picture something familiar before explaining what is hidden", "to tell a story about the writer's holiday", "to warn readers not to touch mushrooms", "to show that forests are only interesting in autumn"], ans: "a",
    why: { b: "The walk is addressed to 'you', the reader; it is not a story about the writer.", c: "Safety is never mentioned in the text.", d: "Autumn rain is mentioned only because that is when mushrooms appear; the text does not say forests are only interesting then." },
    hints: ["Who is the 'you' in the first paragraph?", "Look at the last sentence of paragraph 1: 'Yet each one is only the tip…'."],
    u: "Writers of explanations often start with something readers already know, then lead them to something new.",
    s: "Paragraph 1 asks the reader to imagine seeing mushrooms, which 'look small and unimportant'. Then it turns: they are 'only the tip of something much larger'. The familiar picture makes the hidden network easier to imagine.",
    c: "The last paragraph returns to the same picture — 'the next time you step onto a forest floor' — which shows the opening was planned to frame the whole text. ✓" },
  { n: 243, strand: "structure", lv: "y", passage: P, form: "A", obj: "Sequence the steps in an explained process.",
    stem: "Put these steps in the order they are explained in the paragraph about Australian animals.",
    order: ["A fungus produces a truffle underground.", "A potoroo sniffs out the truffle and digs it up.", "The spores pass through the animal's gut.", "The spores are left in the animal's droppings far away.", "New fungi grow near the roots of other plants."],
    why: { "*": "This paragraph explains a chain of cause and effect. Each step must happen before the next one is possible." },
    hints: ["Find the paragraph that mentions potoroos and bettongs.", "Can the spores be in the droppings before the animal eats the truffle?"],
    u: "Explanations often describe a process, where one step leads to the next.",
    s: "Paragraph 5: fungi make truffles underground → potoroos and bettongs 'sniff out these truffles and dig them up' → spores 'pass through the animal's gut' → they are 'left in its droppings, often a long way' away → 'they can grow into new fungi'.",
    c: "Each step causes the next, so the order cannot change. ✓" },
  { n: 244, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Identify the main idea of an explanatory text.",
    stem: "Which sentence best sums up the main idea of the whole text?",
    mc: ["Fungi form large hidden networks that work closely with plants and animals.", "Mushrooms appear in forests after autumn rain.", "Scientists have proved that trees talk to each other.", "Potoroos and bettongs eat truffles."], ans: "a",
    why: { b: "This is a detail from the opening, not the idea of the whole text.", c: "The text says the evidence is still debated, so this goes further than the text does.", d: "This is a detail from one paragraph only." },
    hints: ["A main idea should fit every paragraph, not just one.", "Read the last sentence again."],
    u: "The main idea sums up the whole text, so test each choice against all the paragraphs.",
    s: "The text explains the hidden mycelium (paragraph 2), its partnership with plants (3), possible links between trees (4) and the role of animals (5), and ends: 'you are standing on a living network'.",
    c: "Every paragraph connects to this idea; the other choices fit only one part — or overstate it. ✓" },
  { n: 245, strand: "inference", lv: "a", passage: P, form: "A", obj: "Infer a writer's stance from modal language and hedging.",
    stem: "In paragraph 4 the writer uses words such as \"suggest\", \"may\" and \"too early to say\". What does this show?",
    mc: ["The idea that trees share sugars and signals is not yet fully proven.", "The writer thinks the 'wood wide web' idea is silly.", "All scientists agree about how trees communicate.", "The experiments were carried out by children."], ans: "a",
    why: { b: "The writer reports both views fairly and does not mock the idea.", c: "The paragraph says 'other scientists point out' problems, so they do not all agree.", d: "The text calls them 'small experiments' — small in size, not done by children." },
    hints: ["Compare 'trees may be able to…' with 'trees are able to…'.", "What do the 'other scientists' say about the evidence?"],
    u: "Words like 'may', 'suggest' and 'believe' show how certain a writer is. This is called modality.",
    s: "Paragraph 3 states the root partnership confidently. Paragraph 4 changes tone: researchers 'suggest' trees 'may' share sugars, and others say it is 'too early to say how often this really happens'. The writer is signalling that this idea is still being tested.",
    c: "The last sentence agrees: scientists 'are still only beginning to understand' the network. ✓" },
];
