// Reading Y7 — passage 5 (informative, history). Written for Koala Study Mate; not from any NAPLAN or published text.
const P5 = {
  id: "y7-keepers-of-the-light", title: "Keepers of the Light", kind: "informative", level: "y",
  text: `For most of human history, the coastline at night was a sailor's worst enemy. Rocks and reefs that were easy to avoid by day became invisible after dark, and countless ships were wrecked within sight of land. The lighthouse was invented to solve this problem, and for more than two thousand years its basic job has stayed the same: to tell sailors where they are, and where danger lies.

The earliest lights were simply fires burning on hilltops or towers. They were smoky, dim and hungry for fuel, and a strong wind could blow them out. Later, keepers burned candles or oil lamps behind glass, which helped, but most of the light still escaped in every direction except the one that mattered — out to sea.

The real breakthrough came in the nineteenth century with a new kind of lens. Instead of one thick, heavy piece of glass, it was built from rings of glass prisms arranged around the lamp like the layers of an onion. These rings bent the scattered light into a single powerful beam that could be seen more than thirty kilometres away. By turning the lens, keepers could make the beam sweep around the horizon, so that sailors saw a flash at regular intervals.

Those flashes soon became a kind of language. Each lighthouse was given its own pattern — perhaps two quick flashes every ten seconds, or one long flash every fifteen. A navigator who counted the flashes and checked a chart could tell exactly which lighthouse was ahead and work out the ship's position.

Running a lighthouse was demanding work. In remote parts of Australia, keepers and their families might live on a rocky island for years, with a supply boat calling only every few months. Each night the lamp had to be lit, the clockwork that turned the lens had to be wound by hand, and the glass had to be polished until not a single smudge dimmed the beam. A light that failed for even one night could cost lives.

During the twentieth century, electricity and automatic equipment gradually made keepers unnecessary. Today most lighthouses run themselves, and ships rely mainly on satellite navigation. Yet many lighthouses still shine, both as a backup in case electronic systems fail and as a reminder of the people who once kept watch through the longest nights.`,
};

export default [
  { n: 51, strand: "detail", lv: "f", passage: P5, obj: "Locate specific information in an information text.",
    stem: "According to the text, how could a navigator tell **which** lighthouse was ahead?",
    mc: ["by counting its flashes and checking a chart", "by looking at the colour of the tower", "by listening for a radio message from the keeper", "by working out how far away the beam could be seen"], ans: "a",
    why: { b: "Tower colours are never mentioned in the text.", c: "Radio is not mentioned; modern ships use satellite navigation, but that is a different paragraph.", d: "'Thirty kilometres' describes how strong the new beam was, not how ships identified a lighthouse." },
    hints: ["Find the paragraph that talks about patterns.", "Read the last sentence of paragraph 4."],
    u: "The question asks how a lighthouse could be identified, so look for where the text explains its pattern.",
    s: "Paragraph 4 says each lighthouse had its own pattern, and 'A navigator who counted the flashes and checked a chart could tell exactly which lighthouse was ahead.'",
    c: "This is why the flashes are called 'a kind of language' — each pattern means a particular lighthouse. ✓" },
  { n: 52, strand: "vocab", lv: "y", passage: P5, obj: "Work out the meaning of a word from context.",
    stem: "'The real **breakthrough** came in the nineteenth century with a new kind of lens.' What does 'breakthrough' mean here?",
    mc: ["an important discovery that solved a long-standing problem", "a crack that formed in the glass of the lamp", "a ship breaking through rough waves", "a tunnel cut through rock to build a lighthouse"], ans: "a",
    why: { b: "This splits the word into 'break' and takes it literally. Nothing broke — the lens made the light better.", c: "Ships are not the subject of this paragraph; the lens is.", d: "Building lighthouses is never described in the text." },
    hints: ["What problem did paragraph 2 describe?", "What did the new lens do about that problem?"],
    u: "Use the paragraphs around the word. 'The real' suggests something that finally worked after earlier attempts.",
    s: "Paragraph 2 says most light 'escaped in every direction except the one that mattered'. The new lens 'bent the scattered light into a single powerful beam'. That is a discovery that finally solved the problem — a breakthrough.",
    c: "Try it: 'The important discovery that solved the problem came in the nineteenth century' — it fits. ✓" },
  { n: 53, strand: "purpose", lv: "a", passage: P5, obj: "Infer the writer's attitude from the ending of an information text.",
    stem: "The text ends by calling lighthouses 'a reminder of the people who once kept watch through the longest nights'. What does this ending suggest about the writer's attitude?",
    mc: ["The writer admires the keepers and the hard work they did.", "The writer wants lighthouse keepers to be brought back.", "The writer thinks satellite navigation is unsafe.", "The writer believes keepers had an easy life."], ans: "a",
    why: { b: "The writer accepts that keepers became 'unnecessary' and never argues for their return.", c: "Calling lighthouses a 'backup' does not mean satellites are unsafe, only that a second system is useful.", d: "Paragraph 5 calls it 'demanding work', with years on a rocky island." },
    hints: ["What does the phrase 'kept watch through the longest nights' make you think of?", "Look back at how paragraph 5 describes the keepers' work."],
    u: "Even an information text can show the writer's attitude through word choice, especially at the end.",
    s: "'Kept watch through the longest nights' makes the keepers sound loyal and patient, and paragraph 5 stresses how 'demanding' the work was. Ending with them shows respect and admiration.",
    c: "The writer chooses to finish on the people, not the machines, which signals what they value. ✓" },
  { n: 54, strand: "structure", lv: "y", passage: P5, obj: "Identify a word that creates cohesion between paragraphs.",
    stem: "Tap the word that links this sentence back to the paragraph before it.",
    hot: "Those flashes soon became a kind of language.", ans: "Those",
    why: { "*": "Look for the word that points back to something already mentioned.", "flashes": "'Flashes' were mentioned before, but the word that makes the link clear is the pointing word in front of it.", "language": "'Language' is a new idea introduced in this sentence; it does not point back.", "soon": "'Soon' shows time passing, but it does not refer back to anything." },
    hints: ["What were the last words of paragraph 3?", "Which word means 'the ones just mentioned'?"],
    u: "Writers link paragraphs with words that refer back, such as this, these, that and those.",
    s: "Paragraph 3 ends with sailors seeing 'a flash at regular intervals'. Paragraph 4 begins '**Those** flashes' — 'Those' tells the reader these are the same flashes just described.",
    c: "Without 'Those', the reader would not know which flashes are meant. ✓" },
  { n: 55, strand: "inference", lv: "y", passage: P5, obj: "Draw an inference from a detail in an information text.",
    stem: "Paragraph 5 says a supply boat called 'only every few months'. What does this suggest about the keepers' lives?",
    mc: ["They had to manage for long periods with what they had, far from help.", "They were not allowed to leave the island.", "They needed very little food.", "They did not like having visitors."], ans: "a",
    why: { b: "The text says they lived there 'for years', but not that they were forbidden to leave.", c: "Rare supplies mean they had to store and plan food, not that they needed less.", d: "Nothing says how keepers felt about visitors." },
    hints: ["If a boat comes only every few months, what happens when you run out of something?", "Think about what 'remote' means."],
    u: "An inference uses a detail in the text to work out something that is not stated.",
    s: "With a boat only every few months, keepers on a 'remote' island had to make supplies last and fix problems themselves. They were far from shops, doctors and help.",
    c: "This fits the paragraph's opening: 'Running a lighthouse was demanding work.' ✓" },
];

export const examples = [
  { strand: "vocab", lv: "y", title: "Working out a word from context",
    stem: "Read the text.\n\nThe old footbridge was so rickety that its boards wobbled under every step, and the council closed it until repairs could be done.\n\nWhat does 'rickety' mean?",
    answer: "weak and likely to fall apart",
    steps: [["u", "If you don't know a word, look for clues in the same sentence: what happens because of it?"],
      ["s", "Two clues: the boards 'wobbled under every step', and the bridge was closed 'until repairs could be done'. Something that wobbles and needs repairs is weak and unsafe."],
      ["c", "Swap it in: 'The old footbridge was so weak and likely to fall apart that …' — it makes sense. ✓"]] },
];
