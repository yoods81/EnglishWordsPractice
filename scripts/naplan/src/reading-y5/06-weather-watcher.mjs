// Reading Y5 — passage 6 (biography of an invented person). Written for Koala Study Mate; not from any NAPLAN or published text.
const P6 = {
  id: "y5-weather-watcher", title: "Marlee Quinn: The Weather Watcher", kind: "recount", level: "y",
  text: `When Marlee Quinn was eight years old, her family's sheep station went eighteen months without proper rain. Every afternoon she watched her father stand at the gate, staring at the sky as if he could pull the clouds closer just by looking hard enough. Marlee decided that if she could not make it rain, she could at least find out why it didn't.

She began with an old jam jar, a ruler and a notebook. Each morning before school she emptied the jar, measured what was inside and wrote down the number, even when that number was zero. By the time she was twelve, she had filled six notebooks. Her teacher, amazed at how carefully the records had been kept, sent copies to the weather bureau in Adelaide.

That was the beginning of a long career. Marlee went on to study science at university, where she was often the only woman in her classes. Some of her lecturers doubted that she belonged there. She answered them the only way she knew: with careful work and accurate numbers.

Over the next forty years, Marlee helped set up hundreds of small weather stations across outback South Australia. Many were run by volunteers — farmers, teachers and even schoolchildren — who sent in their readings every day. Their records helped scientists understand how droughts begin and end, and helped farmers decide when to plant their crops.

When Marlee retired, a reporter asked her what she was proudest of. She did not mention her awards or her research. Instead, she talked about a letter she had received from a Year 4 student in a tiny town, who had started measuring rain in a jam jar.

"Somebody has to write down the zeros," Marlee said. "That's how you find out when things change."`,
};

export default [
  { n: 61, strand: "detail", lv: "f", passage: P6, obj: "Find a fact that is stated in a biography.",
    stem: "What did Marlee use to **collect** the rain when she first started?",
    mc: ["an old jam jar", "a ruler", "a notebook", "a weather station"], ans: "a",
    why: { b: "The ruler was used to measure the rain, not to collect it.", c: "The notebook was used to write down the numbers.", d: "Weather stations came many years later, in her career." },
    hints: ["Read the first sentence of paragraph 2.", "Which object could hold water?"],
    u: "Paragraph 2 lists three things. Work out which one held the rain.",
    s: "Each morning Marlee 'emptied the jar, measured what was inside and wrote down the number'. The jar held the rain; the ruler measured it; the notebook recorded it.",
    c: "The Year 4 student at the end also measures rain 'in a jam jar'. ✓" },
  { n: 62, strand: "vocab", lv: "y", passage: P6, obj: "Work out the meaning of a word from context.",
    stem: "'That was the beginning of a long **career**.' What does **career** mean?",
    mc: ["the work a person does for much of their life", "a long trip in a car", "a course at university", "a collection of notebooks"], ans: "a",
    why: { b: "Confused 'career' with a word about cars. The paragraphs after it describe Marlee's work, not a journey.", c: "University is one part of her career, not the whole of it.", d: "The notebooks came before her career began." },
    hints: ["Read what Marlee does in the next two paragraphs.", "How long does it last?"],
    u: "The sentences after a word often explain it.",
    s: "After this sentence, the text describes her studying science and then setting up weather stations 'over the next forty years'. A career is the work someone does for a long part of their life.",
    c: "Try it: 'That was the beginning of a long working life.' It makes sense. ✓" },
  { n: 63, strand: "inference", lv: "a", passage: P6, obj: "Explain why a character does something, using evidence from the whole text.",
    stem: "Why did young Marlee write down the number **even when it was zero**?",
    mc: ["Days with no rain were an important part of the record.", "Her teacher told her to fill six notebooks.", "She wanted to fill her notebooks more quickly.", "She forgot to empty the jar on those days."], ans: "a",
    why: { b: "Her teacher only saw the records later; the text does not say the teacher gave her rules.", c: "Nothing suggests she was trying to fill notebooks fast — she was careful.", d: "The text says she emptied the jar each morning." },
    hints: ["What problem did Marlee want to understand?", "Read her words in the last paragraph."],
    u: "The text does not answer this question directly, so we link the beginning and the end.",
    s: "Marlee wanted to understand why it didn't rain during the drought. Dry days are exactly what a drought is, so a zero is useful information. At the end she says, 'Somebody has to write down the zeros. That's how you find out when things change.'",
    c: "The records later helped scientists understand 'how droughts begin and end' — which needs the dry days too. ✓" },
  { n: 64, strand: "structure", lv: "y", passage: P6, obj: "Sequence the main events in a biography.",
    stem: "Put these events from Marlee's life in the order they happened.",
    order: ["Her family's station has no proper rain for eighteen months.", "She starts measuring rain each morning before school.", "Her teacher sends her records to the weather bureau.", "She studies science at university.", "She helps set up weather stations across the outback.", "She tells a reporter about a letter from a Year 4 student."],
    why: { "*": "A biography usually follows a person's life in time order. Check clue words such as 'when she was eight', 'by the time she was twelve', 'over the next forty years' and 'when Marlee retired'." },
    hints: ["Start with Marlee at eight years old.", "The teacher sends the records when Marlee is twelve, before university."],
    u: "Biographies tell the events of a real or imagined person's life, usually from childhood to later life.",
    s: "Age 8: the drought. Then the jam jar records. Age 12: the teacher sends them away. Then university. Then forty years setting up weather stations. Last, 'When Marlee retired', the reporter's question.",
    c: "Each event happens in a later paragraph or later in the same paragraph. ✓" },
  { n: 65, strand: "main-idea", lv: "a", passage: P6, obj: "Identify the main message of a biography.",
    stem: "Which idea does the text show **most strongly** through Marlee's life?",
    mc: ["Small, careful records kept over a long time can lead to big discoveries.", "Winning awards is the best reward for hard work.", "Only scientists at universities can study the weather.", "Farmers should not plant crops during a drought."], ans: "a",
    why: { b: "The text says Marlee did not mention her awards when asked what she was proudest of.", c: "The text shows the opposite: volunteers, including schoolchildren, helped collect weather records.", d: "The records helped farmers decide when to plant; the text does not tell farmers not to plant." },
    hints: ["Think about how Marlee started and what that led to.", "Who helped collect weather records in paragraph 4?"],
    u: "The main message of a biography is the big idea that the person's life shows, not a single event.",
    s: "Marlee started with a jam jar and careful daily numbers. Those records led to a career, hundreds of weather stations and a better understanding of drought. At the end she is proudest of a child who started the same small habit.",
    c: "Her last words, about writing down the zeros, repeat this message. ✓" },
];
