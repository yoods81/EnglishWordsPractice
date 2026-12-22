// Reading Y5 — passage 7 (explanation). Written for Koala Study Mate; not from any NAPLAN or published text.
const P7 = {
  id: "y5-godwit-flight", title: "The Godwit's Great Flight", kind: "informative", level: "a",
  text: `Every year, near the end of summer, a small brown shorebird called the bar-tailed godwit does something astonishing. It leaves the mudflats of New Zealand and eastern Australia and flies north to Alaska, usually stopping once on the coasts of Asia to rest and feed. A few months later it makes the return journey across the Pacific Ocean, and many godwits complete this flight without stopping at all. Scientists have tracked birds flying more than 11 000 kilometres in just over a week, without once landing for food, water or rest.

Why would a bird weighing less than half a kilogram take on such a challenge?

The answer lies in food and daylight. During the Alaskan summer, the days are very long and the tundra is crawling with insects and worms. This makes it an ideal place for godwits to raise their chicks. But when autumn arrives in the north, the food disappears and the ground begins to freeze. Meanwhile, it is spring in the Southern Hemisphere, and the warm mudflats here are full of crabs, worms and shellfish. By flying south, the godwits follow the food.

Preparing for the flight is hard work. In the weeks before they leave, godwits eat so much that about half of their body weight becomes fat, which is fuel for the journey. Remarkably, some of their inside organs, such as the stomach, shrink to make the bird lighter. They will not need to digest anything until they land.

How do they find their way? Scientists think godwits may use the position of the sun and stars, and perhaps even Earth's magnetic field, like a built-in compass. They also choose their moment carefully, often leaving when the winds will push them along.

Sadly, many of the mudflats that godwits depend on, especially the places where they stop to rest, are disappearing under new buildings and ports. Protecting these feeding grounds is the only way to make sure one of the greatest journeys in the bird world continues.`,
};

export default [
  { n: 71, strand: "detail", lv: "y", passage: P7, obj: "Find a cause that is explained in a text.",
    stem: "Why do godwits go to Alaska?",
    mc: ["The long summer days and plentiful insects make it a good place to raise chicks.", "The mudflats in Australia freeze over in summer.", "They need to see the stars to find their way.", "Their stomachs shrink and they can no longer eat in Australia."], ans: "a",
    why: { b: "Mixed up the hemispheres. The text says the ground freezes in the north, in Alaska's autumn — not in Australia.", c: "The stars help godwits find their way, but they are not the reason for going.", d: "Their stomachs shrink just before the long flight, not as the reason to leave." },
    hints: ["Find the paragraph that begins 'The answer lies in food and daylight.'", "What happens during the Alaskan summer?"],
    u: "The text asks a question, then answers it. The answer explains the reason for the journey.",
    s: "Paragraph 3 says, 'During the Alaskan summer, the days are very long and the tundra is crawling with insects and worms. This makes it an ideal place for godwits to raise their chicks.'",
    c: "When the food in Alaska disappears, the godwits fly south again — so food is the key reason. ✓" },
  { n: 72, strand: "vocab", lv: "y", passage: P7, obj: "Use context to work out the meaning of an unfamiliar word.",
    stem: "What is the **tundra**, according to the clues in the text?",
    mc: ["cold land in the far north where the ground freezes", "a muddy beach in northern Australia", "a type of insect that godwits eat", "a large lake in the middle of the ocean"], ans: "a",
    why: { b: "Mixed up the two places. The mudflats are in Australia; the tundra is in Alaska.", c: "The tundra is 'crawling with insects', so it is the place where insects live, not an insect.", d: "Nothing in the text describes the tundra as water." },
    hints: ["Which place is the tundra in?", "What happens to the ground there when autumn arrives?"],
    u: "We can work out the meaning of a new word from the facts the text gives about it.",
    s: "The tundra is in Alaska, in the far north. In summer it is 'crawling with insects and worms', and in autumn 'the ground begins to freeze'. So it is cold northern land.",
    c: "Swap the meaning into the sentence: 'the cold northern land is crawling with insects' — it fits. ✓" },
  { n: 73, strand: "purpose", lv: "a", passage: P7, obj: "Explain why a writer uses a question in an explanation.",
    stem: "Why does the writer ask, **'Why would a bird weighing less than half a kilogram take on such a challenge?'**",
    mc: ["to make the reader curious about the explanation that comes next", "because the writer does not know the answer", "to ask readers to send in their own ideas", "to show that godwits are heavy birds"], ans: "a",
    why: { b: "The very next paragraph begins, 'The answer lies in food and daylight', so the writer does know.", c: "There is no invitation to send in ideas anywhere in the text.", d: "'Less than half a kilogram' shows the bird is small and light, not heavy." },
    hints: ["What does the paragraph straight after the question do?", "How does a question at that point make you feel as a reader?"],
    u: "Writers of explanations sometimes ask a question that they then answer. This is a way to guide the reader.",
    s: "The question stands alone, right after the amazing facts about the flight. It makes the reader wonder why. Then paragraph 3 answers it: 'The answer lies in food and daylight.'",
    c: "The text asks a second question the same way — 'How do they find their way?' — and answers it straight after. ✓" },
  { n: 74, strand: "inference", lv: "a", passage: P7, obj: "Use information in a text to predict an outcome.",
    stem: "What would **most likely** happen to a godwit that set off before it had stored enough fat?",
    mc: ["It might run out of energy before it reached land.", "It could stop and eat while flying over the ocean.", "It would fly faster because it was lighter.", "It would be better at finding its way by the stars."], ans: "a",
    why: { b: "The text says the flight is 'without once landing for food, water or rest' across the ocean, and the bird's stomach has shrunk.", c: "Being lighter helps a little, but the text says fat is the fuel. Without fuel, speed does not help.", d: "The text links finding the way to the sun, stars and magnetic field — not to fat." },
    hints: ["What does the text say fat is for?", "Can the bird eat during the flight?"],
    u: "To predict, use what the text says about why godwits need to prepare.",
    s: "Paragraph 4 says fat is 'fuel for the journey', and paragraph 1 says they fly 'without once landing for food, water or rest'. A bird without enough fat would not have enough fuel to finish such a long flight.",
    c: "This explains why the writer says 'Preparing for the flight is hard work'. ✓" },
  { n: 75, strand: "structure", lv: "a", passage: P7, obj: "Explain how the final paragraph of an explanation differs from the rest.",
    stem: "How is the **last paragraph** different from the paragraphs before it?",
    mc: ["It moves from explaining the flight to warning about a danger to godwits.", "It gives more facts about how godwits find their way.", "It tells a story about one godwit's journey.", "It repeats the facts from the first paragraph."], ans: "a",
    why: { b: "Finding the way is covered in paragraph 5. The last paragraph is about losing mudflats.", c: "The text never follows one bird as a story.", d: "The first paragraph describes the flight; the last paragraph adds a new idea about danger." },
    hints: ["Find the first word of the last paragraph.", "What does the writer want people to do?"],
    u: "Explanations often end with a conclusion. Look at what kind of information the ending gives.",
    s: "Paragraphs 1–5 explain what godwits do, why and how. The last paragraph begins 'Sadly', says the mudflats 'are disappearing', and says protecting them is 'the only way' for the flight to continue. That is a warning.",
    c: "None of the earlier paragraphs talk about a problem or what people should do. ✓" },
];

export const examples = [
  { strand: "purpose", lv: "a", title: "Why a writer starts with a question",
    stem: "Read the text.\n\nHave you ever wondered why koalas sleep so much? Koalas eat gum leaves, which give them very little energy. Sleeping for up to 20 hours a day helps them save that energy.\n\nWhy does the writer begin with a question?",
    answer: "to make the reader curious, so they keep reading to find the answer",
    steps: [["u", "The question is about the writer's purpose — why they chose to write it this way — not about koalas."],
      ["s", "The opening question does not give information. It makes the reader wonder 'Why do they?' The next two sentences then answer it: gum leaves give little energy, and sleep saves energy."],
      ["c", "Check: the writer clearly knows the answer, because it is given straight away. So the question is there to hook the reader, not because the writer is unsure. ✓"]] },
];
