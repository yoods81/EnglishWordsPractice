// Reading Y9 — Test A, passage 2 (expository). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-fire-signal", title: "Fire as a Signal", kind: "informative",
  text: `Walk through a patch of Western Australian heath a year after a bushfire and you may be surprised. Instead of a blackened wasteland, you are likely to find a carpet of green shoots, some belonging to plants that had not been seen in that spot for decades. For a large number of Australian plants, fire is not simply a disaster. It is a signal.

Over millions of years, much of the Australian landscape has burned again and again. Plants that could not cope with fire disappeared from fire-prone areas, while those that could survive it, or even take advantage of it, spread. Today, scientists group these survival strategies into two broad types: resprouters and reseeders.

Resprouters survive the fire itself. Many eucalypts, for example, have buds hidden beneath their thick bark. After a fire has passed, these buds burst into life, and within weeks the charred trunks are covered in fuzzy red and green leaves. Other resprouters hide their buds where the heat cannot reach. Grass trees protect their growing point deep inside a tightly packed trunk of old leaf bases, while many mallee eucalypts keep buds underground in a swollen woody root called a lignotuber.

Reseeders take a different approach. The adult plants are often killed by fire, but their seeds are not. Some banksias and hakeas keep their seeds locked inside woody capsules on the plant for years. The capsules are sealed with a kind of resin that only melts in intense heat. When a fire sweeps through, the capsules split open and drop their seeds onto freshly cleared ground, where there is plenty of light, little competition from other plants and a layer of nutrient-rich ash.

Other seeds wait in the soil. They can lie dormant for many years, refusing to germinate even when conditions seem perfect. In the 1990s, researchers, including a team in Western Australia, showed that chemicals in smoke act as a trigger for many of these seeds. Even seeds that have never been near a flame will sprout if they are soaked in water that has had smoke bubbled through it. Nurseries and land managers now use this 'smoke water' to grow native species that were once almost impossible to raise.

None of this means that every fire is good for the bush. Timing matters. If fires come too often, reseeding plants may burn before they are old enough to produce seed, and a species can vanish from an area in just a few fire seasons. If fire is kept away for too long, some plants that depend on it may also decline. A fire that is too hot can kill even hardy resprouters.

This is why many land managers, including Aboriginal rangers who draw on knowledge passed down over thousands of years, use carefully planned burns. Small, cooler fires lit at the right time of year create a patchwork of areas that have burned at different times. Such a patchwork gives plants the chance to complete their life cycles and gives animals somewhere to shelter.

The relationship between fire and the Australian bush is complicated. Understanding it is not only a matter of curiosity; it is essential for protecting the plants and animals that have adapted to live with flame.`,
};

export default [
  { n: 221, strand: "main-idea", lv: "f", passage: P, form: "A", obj: "Identify the main idea of an informative text.",
    stem: "Which statement best sums up the main idea of the text?",
    mc: ["Many Australian plants depend on fire, but how often and how hot fires are makes a big difference.", "Bushfires always destroy Australian plants and should be stopped.", "Smoke water is the best way to grow native plants in nurseries.", "Eucalypts survive fire better than any other Australian plant."], ans: "a",
    why: { b: "The text says fire is often 'a signal' for growth, so 'always destroy' is the opposite of its message.", c: "Smoke water is one detail in paragraph 5, not the idea of the whole text.", d: "Eucalypts are one example of resprouters; the text never ranks them above other plants." },
    hints: ["A main idea covers the whole text, not just one paragraph.", "Read the first and last paragraphs together."],
    u: "The main idea should fit every part of the text: the plants that use fire and the warning about timing.",
    s: "Paragraphs 1–5 show how plants use fire. Paragraphs 6–7 explain that the timing and heat of fires matter. Only the first option covers both parts.",
    c: "The last paragraph calls the relationship 'complicated' — helpful, but only when managed well. ✓" },
  { n: 222, strand: "detail", lv: "f", passage: P, form: "A", obj: "Locate a specific process described in the text.",
    stem: "According to the text, what makes the woody capsules of some banksias open?",
    mc: ["Intense heat melts the resin that seals them.", "Smoke water soaks into the capsules.", "The capsules split when the plant grows old.", "Rain washes the resin away after a fire."], ans: "a",
    why: { b: "Smoke water is described for seeds in the soil, not for capsules on the plant.", c: "The text says seeds stay locked inside 'for years' until a fire, not until the plant is old.", d: "Rain is not mentioned; the resin 'only melts in intense heat'." },
    hints: ["Look in the paragraph about reseeders.", "What is the capsule sealed with, and what makes that material change?"],
    u: "The capsules are described in paragraph 4.",
    s: "Paragraph 4 says the capsules 'are sealed with a kind of resin that only melts in intense heat', so a fire's heat opens them.",
    c: "The next sentence confirms it: 'When a fire sweeps through, the capsules split open'. ✓" },
  { n: 223, strand: "detail", lv: "y", passage: P, form: "A", obj: "Identify two reasons given in the text.",
    stem: "According to paragraph 4, which **two** things make freshly burnt ground a good place for released seeds?",
    multi: ["There is plenty of light.", "There is little competition from other plants.", "The soil stays cooler after a fire.", "Smoke water covers the ground.", "Animals have left the area."], ans: ["a", "b"],
    why: { c: "The text never says the soil is cooler.", d: "Smoke water is made by people in nurseries (paragraph 5); it does not cover burnt ground.", e: "Animals are mentioned in paragraph 7, about shelter, not as a reason the ground suits seeds." },
    hints: ["Find the end of paragraph 4.", "Check each choice against the words in the paragraph. Is it actually stated?"],
    u: "Paragraph 4 ends with a list of what the seeds find on freshly cleared ground.",
    s: "It lists 'plenty of light, little competition from other plants and a layer of nutrient-rich ash'. Light and little competition are both choices.",
    c: "The other choices do not appear in paragraph 4. ✓" },
  { n: 224, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Work out the meaning of a technical word from context.",
    stem: "Seeds 'can lie **dormant** for many years, refusing to germinate'. What does 'dormant' mean here?",
    mc: ["alive but inactive", "dead and decaying", "growing slowly", "buried by animals"], ans: "a",
    why: { b: "The seeds later sprout, so they cannot be dead.", c: "They are 'refusing to germinate', so they are not growing at all.", d: "The text does not say animals bury them." },
    hints: ["What do these seeds do when smoke arrives?", "What are they doing before that?"],
    u: "Look at what the seeds do before and after the trigger.",
    s: "Before smoke, they refuse to germinate; after smoke, they sprout. So they were alive the whole time but resting — dormant.",
    c: "'alive but inactive' fits both halves of the paragraph. ✓" },
  { n: 225, strand: "structure", lv: "y", passage: P, form: "A", obj: "Explain how a paragraph changes the direction of a text.",
    stem: "What is the main job of paragraph 6, which begins 'None of this means that every fire is good for the bush'?",
    mc: ["It adds a limit to the positive picture of fire in the paragraphs before it.", "It introduces a new type of fire-adapted plant.", "It repeats the examples of resprouters and reseeders.", "It argues that people should stop all bushfires."], ans: "a",
    why: { b: "No new plant type is introduced; the paragraph discusses timing and heat.", c: "It refers back to those plant types but adds a new idea rather than repeating examples.", d: "It warns about fires that come too often or too rarely, which is not the same as stopping all fires." },
    hints: ["What were paragraphs 1–5 mostly saying about fire?", "Does paragraph 6 agree completely, or add a 'but'?"],
    u: "A paragraph can continue the argument or turn it in a new direction.",
    s: "Paragraphs 1–5 show how plants benefit from fire. Paragraph 6 qualifies this: fires that are too frequent, too rare or too hot can harm plants. This prepares for paragraph 7 about planned burns.",
    c: "The words 'None of this means' signal a limit on what came before. ✓" },
];
