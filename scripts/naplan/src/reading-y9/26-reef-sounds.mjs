// Reading Y9 — Test A, passage 6 (expository). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-reef-sounds", title: "Listening to Reefs", kind: "informative",
  text: `A healthy coral reef is not a quiet place. Put an underwater microphone, called a hydrophone, beside one and you will hear a crackling chorus: the snap of shrimp claws, the grunts and pops of fish, the scrape of parrotfish teeth on coral. To human ears it sounds rather like bacon sizzling in a pan. To a young fish, it may sound like home.

Most reef fish begin life drifting in the open ocean as tiny larvae. After days or weeks at sea, they must find a reef on which to settle, often swimming against currents to reach it. How they choose where to go has long puzzled marine scientists. Experiments over the past two decades suggest that sound is one of the important clues. In tests, young fish swam towards speakers playing recordings of healthy reefs, and away from recordings of open water.

This discovery has a troubling side. When reefs are damaged — by marine heatwaves that bleach coral, for example, or by powerful cyclones — they become much quieter. Fewer fish means fewer grunts and pops; fewer living corals means fewer shelters for snapping shrimp. One study compared recordings of the same reefs before and after severe bleaching and found that the soundscape had become noticeably fainter and less varied. A damaged reef, in other words, may struggle to call in new fish at exactly the time it most needs them.

Could the process be reversed? In one field experiment, scientists built small patches of coral rubble on damaged sections of reef. On some patches they placed underwater speakers that played recordings of a healthy reef. Other patches had speakers that played nothing, and some had no speakers at all. Over several weeks, the patches with healthy-reef sounds attracted roughly twice as many young fish as the silent ones, and a greater variety of species.

The results caught the public imagination, and headlines soon announced that 'music' could save the world's reefs. The researchers themselves were more cautious. More fish arriving does not automatically mean a reef will recover. Fish need food and shelter to survive once they arrive, and coral cannot regrow while the water stays too warm. Playing sounds across a whole reef system would also be enormously expensive, and nobody yet knows whether artificial sounds could confuse fish or other animals over the long term.

What this technique, known as acoustic enrichment, may offer, then, is not a cure but a tool — one that might help small damaged areas recover faster when it is combined with other work, such as replanting coral and improving water quality. Perhaps its greatest value is the reminder it provides. A reef is not just a collection of colourful objects to be photographed. It is a living community, and like any community, it can be heard as well as seen.

Listening, it turns out, may be one of the most useful things we can do for it.`,
};

export default [
  { n: 261, strand: "detail", lv: "f", passage: P, form: "A", obj: "Locate the result of an experiment described in a text.",
    stem: "According to paragraph 2, what did young fish do in tests?",
    mc: ["They swam towards recordings of healthy reefs.", "They swam towards recordings of open water.", "They ignored all the recordings.", "They swam away from all the speakers."], ans: "a",
    why: { b: "The fish swam away from open-water recordings, not towards them.", c: "The fish clearly reacted, so they did not ignore the sounds.", d: "They moved towards the speakers playing healthy-reef sounds." },
    hints: ["Find the last sentence of paragraph 2.", "Two kinds of recordings were played. Which one did the fish move towards?"],
    u: "Paragraph 2 describes tests with two kinds of recordings.",
    s: "It says young fish 'swam towards speakers playing recordings of healthy reefs, and away from recordings of open water'.",
    c: "This supports the idea that fish use sound to find a reef. ✓" },
  { n: 262, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Work out the meaning of a compound word from its parts and context.",
    stem: "After bleaching, 'the **soundscape** had become noticeably fainter and less varied'. What does 'soundscape' mean here?",
    mc: ["all the sounds that together make up the reef's environment", "a single loud noise made by one fish", "a map showing where the speakers were placed", "the shape of the coral after bleaching"], ans: "a",
    why: { b: "It is described as 'less varied', so it must contain many different sounds.", c: "No map is mentioned; the word describes something heard.", d: "'Fainter' describes sound, not shape." },
    hints: ["Think of the word 'landscape'. What does it describe?", "What does 'less varied' tell you about how many sounds there are?"],
    u: "'Soundscape' is built like 'landscape': a whole scene, but made of sound.",
    s: "Paragraph 1 lists many reef sounds — shrimp, fish, parrotfish. Together these form the soundscape. After bleaching it is 'fainter' (quieter) and 'less varied' (fewer kinds of sound).",
    c: "Replace it: 'the reef's mix of sounds had become fainter and less varied.' It makes sense. ✓" },
  { n: 263, strand: "inference", lv: "y", passage: P, form: "A", obj: "Explain a cause-and-effect problem across paragraphs.",
    stem: "Why does the writer call the discovery in paragraph 2 'troubling'?",
    mc: ["Damaged reefs become quieter, so they attract fewer young fish just when they most need them.", "Scientists found that reef sounds frighten young fish away.", "Underwater microphones damage coral.", "Young fish can no longer hear because of bleaching."], ans: "a",
    why: { b: "Paragraph 2 says the opposite: healthy-reef sounds attract young fish.", c: "Nothing suggests hydrophones harm coral.", d: "The problem is that damaged reefs make less sound, not that fish lose their hearing." },
    hints: ["Paragraph 2 says fish follow reef sounds. What does paragraph 3 say about damaged reefs?", "Put the two facts together."],
    u: "Combine the idea in paragraph 2 with the facts in paragraph 3.",
    s: "Fish find reefs partly by sound (paragraph 2). Damaged reefs are quieter (paragraph 3). So a damaged reef 'may struggle to call in new fish at exactly the time it most needs them'.",
    c: "The last sentence of paragraph 3 states this problem directly. ✓" },
  { n: 264, strand: "structure", lv: "y", passage: P, form: "A", obj: "Identify the sequence of ideas in an informative text.",
    stem: "Put these ideas in the order the writer presents them.",
    order: ["Healthy reefs are full of sound.", "Young fish use sound to find a reef.", "Damaged reefs become quieter.", "Speakers on rubble patches attracted more fish.", "More fish does not guarantee a reef will recover.", "Acoustic enrichment is a tool, not a cure."],
    why: { "*": "Each paragraph has one main idea; use the order of the paragraphs." },
    hints: ["Match each idea to a paragraph.", "The cautions come after the experiment's results."],
    u: "In an informative text, ideas are often arranged so each one builds on the last.",
    s: "Paragraph 1: reef sounds. Paragraph 2: fish follow sound. Paragraph 3: damaged reefs go quiet. Paragraph 4: the speaker experiment. Paragraph 5: cautions. Paragraph 6: a tool, not a cure.",
    c: "The text moves from a discovery, to a problem, to a possible solution, to its limits. ✓" },
  { n: 265, strand: "purpose", lv: "a", passage: P, form: "A", obj: "Analyse how a writer signals distance from an exaggerated claim.",
    stem: "In paragraph 5, the writer reports that headlines said 'music' could save the world's reefs, then says 'The researchers themselves were more cautious.' What is the writer suggesting?",
    mc: ["The headlines exaggerated and oversimplified what the research showed.", "The researchers were wrong to test reef sounds.", "Playing music to reefs is the best way to save them.", "The headlines were more accurate than the scientists."], ans: "a",
    why: { b: "The writer describes the experiment positively; the caution is about how far its results go.", c: "The writer calls the technique 'not a cure but a tool'.", d: "The writer sides with the cautious researchers and lists reasons for their caution." },
    hints: ["Were the recordings actually music?", "What reasons does the writer give for being cautious?"],
    u: "Quotation marks can show that a word is someone else's, and that the writer does not fully accept it.",
    s: "The recordings were of a healthy reef, not 'music', and they were tested on small patches, not 'the world's reefs'. By contrasting the headlines with the 'more cautious' researchers and listing problems, the writer shows the headlines went too far.",
    c: "Paragraph 6's 'not a cure but a tool' confirms the writer's careful view. ✓" },
];
