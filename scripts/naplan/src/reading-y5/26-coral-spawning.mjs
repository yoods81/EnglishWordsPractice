// Reading Y5 — Test A, passage 6 (informative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y5-coral-spawning", title: "The Night the Reef Comes Alive", kind: "informative",
  text: `For most of the year, the corals of the Great Barrier Reef seem to do very little. They sit in the warm, clear water, growing only a few centimetres each year. But on a handful of nights in late spring, something remarkable happens: millions of corals release their eggs into the sea at almost exactly the same moment. Scientists call this event mass spawning.

**What sets it off?**
Corals have no eyes or brains, so how do they know when to spawn? Researchers believe they respond to a combination of signals. First, the water must have warmed to the right temperature after winter. Second, the corals seem to sense the light of the moon, and spawning usually begins a few nights after a full moon. Finally, they respond to the darkness that follows sunset. When all three signals line up, the corals act together.

**A blizzard in reverse**
Each coral releases tiny round bundles, coloured pink, orange or white, which drift slowly upwards. Divers who have seen spawning often describe it as an underwater snowstorm — except that the 'snow' falls up. At the surface, the bundles break apart and mix with those from other corals of the same kind, making tiny new coral babies called larvae.

**Why all at once?**
Releasing eggs at the same time gives corals a better chance of success. Fish and other sea creatures feast on the bundles, but there are far too many for them to eat. Enough survive to drift away, settle on the sea floor and begin new coral colonies.

**Watching for change**
Scientists study spawning closely because it shows how healthy the reef is. Warmer oceans can stress corals and may affect how often and how successfully they spawn. By understanding this extraordinary night, researchers hope to find ways to help the reef recover and keep growing for future generations.`,
};

export default [
  { n: 261, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Explain the meaning of a figurative heading.",
    stem: "Why does the writer use the heading **\"A blizzard in reverse\"**?",
    mc: ["The bundles look like snow, but they float upwards instead of falling.", "Spawning only happens when it snows at the reef.", "The water becomes very cold during spawning.", "Strong winds blow the bundles backwards."], ans: "a",
    why: { b: "It never snows on the Great Barrier Reef; the 'snow' is a comparison.", c: "The text says the water must be warm for spawning.", d: "Wind is not mentioned; the bundles drift up through the water." },
    hints: ["A blizzard is a heavy snowstorm. Which way does snow usually go?", "Read what divers say in that section."],
    u: "A blizzard is a heavy snowstorm. 'In reverse' means going the opposite way.",
    s: "The section says divers describe spawning as 'an underwater snowstorm — except that the \"snow\" falls up'. The bundles look like snowflakes but drift upwards, so it is a snowstorm going the opposite way.",
    c: "The heading and the divers' description say the same thing in different words. ✓" },
  { n: 262, strand: "detail", lv: "y", passage: P, form: "A", obj: "Find details that are stated in an information text.",
    stem: "Which **two** of these are signals that help corals know when to spawn?",
    multi: ["warm water", "the light of the moon", "strong winds", "the sound of fish", "high tides"], ans: ["a", "b"],
    why: { c: "Wind is not one of the signals in the text.", d: "Fish are mentioned later, eating the bundles, not as a signal.", e: "Tides are not mentioned in the text." },
    hints: ["Read the section 'What sets it off?'.", "The text lists the signals using First, Second and Finally."],
    u: "The section 'What sets it off?' lists three signals. Two of them are in the choices.",
    s: "'First, the water must have warmed…' (warm water). 'Second, the corals seem to sense the light of the moon.' The third signal, darkness after sunset, is not a choice.",
    c: "Both answers come from the list of signals. ✓" },
  { n: 263, strand: "inference", lv: "a", passage: P, form: "A", obj: "Use information in a text to draw a conclusion about a new case.",
    stem: "Imagine one coral spawned on a night when no other corals did. What would most likely happen to its bundles?",
    mc: ["Most of them would be eaten by fish.", "They would grow faster than usual.", "They would stay on the sea floor.", "They would turn into snow."], ans: "a",
    why: { b: "Nothing in the text says spawning alone helps growth.", c: "The bundles float up; the text says they drift upwards.", d: "The 'snow' is only a comparison." },
    hints: ["Read the section 'Why all at once?'.", "Why can't fish eat all the bundles on the normal night?"],
    u: "The text explains why spawning together helps. Think about what happens without that help.",
    s: "Fish 'feast on the bundles, but there are far too many for them to eat' when corals spawn together. A coral spawning alone would not have that crowd to hide in, so fish could eat most of its bundles.",
    c: "This matches the text's point that spawning at the same time 'gives corals a better chance'. ✓" },
  { n: 264, strand: "structure", lv: "a", passage: P, form: "A", obj: "Explain how a writer uses contrast at the start of a text.",
    stem: "Why does the writer begin by saying the corals **\"seem to do very little\"**?",
    mc: ["to make the spawning event seem even more surprising", "to show that corals are lazy animals", "to explain why corals have no brains", "to warn readers that the reef is dying"], ans: "a",
    why: { b: "The writer says corals 'seem' to do little — that is how they look, not a judgement.", c: "Brains are mentioned later and have nothing to do with the opening.", d: "Reef health is discussed at the end, not at the start." },
    hints: ["Read the sentence that begins 'But…'.", "What is the difference between 'very little' and 'something remarkable'?"],
    u: "Writers sometimes describe something quiet first so that the exciting part stands out.",
    s: "The first two sentences describe still corals growing slowly. Then 'But… something remarkable happens'. The calm start makes the sudden spawning feel more amazing.",
    c: "The word 'But' marks the switch from quiet to remarkable. ✓" },
  { n: 265, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Identify the main idea of a section of a text.",
    stem: "What is the main idea of the last section, **\"Watching for change\"**?",
    mc: ["Studying spawning helps scientists understand and protect the reef.", "The reef grows only a few centimetres each year.", "Divers enjoy watching spawning at night.", "Corals can sense the light of the moon."], ans: "a",
    why: { b: "That detail is in the first paragraph.", c: "Divers are mentioned in a different section.", d: "That is in 'What sets it off?', not the last section." },
    hints: ["Read only the last section.", "Why do scientists study spawning closely?"],
    u: "The main idea of a section is what the whole section is about.",
    s: "The section says scientists study spawning 'because it shows how healthy the reef is', and hope 'to help the reef recover'.",
    c: "Every sentence in that section is about scientists, reef health or helping the reef. ✓" },
];
