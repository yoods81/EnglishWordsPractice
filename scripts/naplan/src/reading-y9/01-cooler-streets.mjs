// Reading Y9 — passage 1 (expository, environment). Written for Koala Study Mate; not from any NAPLAN or published text.
const P1 = {
  id: "y9-cooler-streets", title: "Cooler Streets: Fighting the Urban Heat Island", kind: "informative", level: "f",
  text: `On a still summer afternoon in western Sydney, the air above a shopping-centre car park can be several degrees hotter than the air above a park only a few streets away. Scientists call this the urban heat island effect, and as Australian cities grow, it is becoming one of the quietest threats to people's health.

The cause is not mysterious. Dark surfaces such as asphalt roads and roofs absorb most of the sunlight that strikes them and release that energy slowly as heat, long after sunset. Concrete and brick behave in a similar way. Meanwhile, the things that once cooled the land — trees, grass and open soil — have been paved over. A single large tree can release hundreds of litres of water into the air on a hot day through its leaves, a process called transpiration, which works rather like sweat cooling skin. Remove the tree, and that natural air-conditioner disappears.

Heat also builds up because of how cities are shaped. Tall buildings packed close together trap warm air in narrow streets and block breezes that might otherwise carry it away. Cars, air-conditioning units and factories add their own waste heat. The result is a city that warms quickly during the day and refuses to cool down at night.

Those warm nights matter more than many people think. The human body recovers from a hot day by cooling off overnight. When temperatures stay high after dark, elderly people, young children and anyone with heart or lung conditions are placed under extra strain. Hospitals in several Australian cities report more admissions during heatwaves, and researchers believe hot nights are an important part of the reason.

Fortunately, the problem can be reduced. Some councils now paint roads and roofs in pale colours that reflect sunlight instead of absorbing it. In trials, a light-grey road coating lowered the surface temperature by around ten degrees, though the air just above it changed far less. Other councils are planting street trees, building "green roofs" covered in plants, and replacing concrete playgrounds with shaded grass. Water features, from fountains to wetlands, can also help.

None of these solutions is perfect. Pale surfaces can create glare, trees take years to grow and need water during droughts, and green roofs are expensive to build. For this reason, experts argue that cities should combine several approaches rather than relying on one. A street with reflective paving, a row of mature trees and buildings set slightly apart will stay far cooler than a street with only one of these features.

Perhaps the most important change, however, is in planning. Once a suburb is built, its streets and buildings may stay the same for a century. Decisions made today about how much shade, space and greenery to include will shape how liveable our cities are for generations — and on a 45-degree day, that could be the difference between discomfort and danger.`,
};

export default [
  { n: 11, strand: "main-idea", lv: "f", passage: P1, obj: "Identify the main idea of an expository text.",
    stem: "Which statement best sums up the main idea of the text?",
    mc: ["Cities trap heat for both natural and human-made reasons, but a mix of solutions and careful planning can reduce it.",
      "Planting trees is the only reliable way to cool an Australian city.",
      "Hospitals in Australian cities are struggling to cope with patients during heatwaves.",
      "Painting roads a pale colour is the best way to solve the urban heat island effect."], ans: "a",
    why: { b: "Trees are one solution, but paragraph 6 says cities should combine several approaches rather than relying on one.",
      c: "Hospital admissions are one detail in paragraph 4 that shows why the problem matters; it is not what the whole text is about.",
      d: "Pale roads are mentioned, but paragraph 6 points out they can create glare and are not perfect on their own." },
    hints: ["A main idea must cover the whole text, not one paragraph.", "Look at what the text explains (causes) and what it suggests (solutions)."],
    u: "The main idea is the point the whole text is built around. Each paragraph should fit inside it.",
    s: "Paragraphs 2–3 explain the causes (dark surfaces, lost trees, the shape of cities). Paragraph 4 explains why it matters. Paragraphs 5–7 give solutions, say that several should be combined, and stress planning. Only the right option covers both causes and solutions.",
    c: "The other options each match only one paragraph — or, in the case of 'the only way' and 'the best way', go against paragraph 6. ✓" },
  { n: 12, strand: "detail", lv: "f", passage: P1, obj: "Locate a directly stated detail in an expository text.",
    stem: "According to paragraph 2, how does a large tree help to cool the air?",
    mc: ["It releases water into the air through its leaves.", "It reflects sunlight off its shiny leaves.", "It blocks the breezes that bring hot air into streets.", "It absorbs heat during the day and releases it at night."], ans: "a",
    why: { b: "Reflecting sunlight is what pale roads and roofs do (paragraph 5), not trees.",
      c: "Blocking breezes is something tall buildings do in paragraph 3 — and it makes streets hotter, not cooler.",
      d: "This is how asphalt and concrete behave, which is why they make cities hotter." },
    hints: ["Find the word 'transpiration' in paragraph 2.", "What does the tree release 'through its leaves'?"],
    u: "The question points you to paragraph 2 and to trees. Find the sentence about 'a single large tree'.",
    s: "Paragraph 2 says a tree 'can release hundreds of litres of water into the air on a hot day through its leaves, a process called transpiration'.",
    c: "The text compares this to 'sweat cooling skin' — water leaving a surface cools it down. ✓" },
  { n: 13, strand: "vocab", lv: "f", passage: P1, obj: "Work out the meaning of a word from its context.",
    stem: "'Hospitals in several Australian cities report more **admissions** during heatwaves.' What does **admissions** mean here?",
    mc: ["people being taken into hospital as patients", "statements in which someone confesses to a mistake", "tickets that let people enter an event", "doctors who join the hospital staff"], ans: "a",
    why: { b: "'Admission' can mean confessing something, but that meaning does not fit a sentence about hospitals during heatwaves.",
      c: "An 'admission' price lets you into a show or museum — again, the wrong meaning for this context.",
      d: "The paragraph is about people placed under strain by heat (the elderly, young children), not about staff." },
    hints: ["The word has more than one meaning. Which one fits a hospital?", "Read the sentence before: who is 'placed under extra strain'?"],
    u: "Many words have several meanings. The sentence around the word tells you which one the writer means.",
    s: "Paragraph 4 says heat puts elderly people, young children and people with heart or lung conditions under strain. When more of them become sick, more are taken in as patients — more admissions.",
    c: "Replace the word: 'Hospitals report more people being taken in as patients during heatwaves.' It makes sense. ✓" },
  { n: 14, strand: "detail", lv: "f", passage: P1, obj: "Identify the causes of a problem that a text describes.",
    stem: "Which **two** things does the text give as reasons cities stay hot after dark?",
    multi: ["Dark roads and roofs release stored heat slowly after sunset.", "Pale roofs reflect sunlight back into the sky.", "Tall buildings trap warm air and block cooling breezes.", "Trees release water into the air through their leaves.", "Hospitals admit more patients during heatwaves."], ans: ["a", "c"],
    why: { b: "Reflecting sunlight is a solution from paragraph 5 — it keeps surfaces cooler.",
      d: "Transpiration cools the air; the problem is that trees have been removed.",
      e: "More hospital admissions are a result of hot nights, not a cause of them." },
    hints: ["Causes are in paragraphs 2 and 3.", "Ask of each option: does this make the city hotter, cooler, or is it a result?"],
    u: "A cause makes something happen. We need two things that make cities hot at night, not solutions or effects.",
    s: "Paragraph 2: dark surfaces 'release that energy slowly as heat, long after sunset'. Paragraph 3: tall buildings 'trap warm air in narrow streets and block breezes'.",
    c: "The other three are a solution (pale roofs), a cooling process (trees) and an effect (hospitals). ✓" },
  { n: 15, strand: "inference", lv: "y", passage: P1, obj: "Evaluate how a writer qualifies a piece of evidence.",
    stem: "'In trials, a light-grey road coating lowered the surface temperature by around ten degrees, **though the air just above it changed far less**.'\n\nWhat does the part in bold suggest?",
    mc: ["The ten-degree result may sound more impressive than its real effect on how hot people feel.", "The road coating did not work at all and should be abandoned.", "The trials were badly run, so the ten-degree figure is false.", "Air temperature matters less to people than road temperature."], ans: "a",
    why: { b: "The writer still lists pale surfaces as a useful solution; 'far less' does not mean 'not at all'.",
      c: "Nothing suggests the trials were badly run — the writer accepts the figure but adds a limit to it.",
      d: "People feel the air, not the road surface, so the opposite is true." },
    hints: ["'Though' introduces a limit or contrast.", "Which do people actually feel: the road surface or the air?"],
    u: "Writers sometimes give a striking number and then add a qualification — a limit on how much it proves.",
    s: "The road surface cooled by about ten degrees, but 'the air just above it changed far less'. Since people feel air temperature, the real benefit to people is smaller than the headline number suggests.",
    c: "This fits paragraph 6, which says no single solution is perfect and several should be combined. ✓" },
];

export const examples = [
  { strand: "purpose", lv: "y", title: "Why a writer uses a comparison",
    stem: "Read the text.\n\nA bee's waggle dance works like a map drawn in the air. The angle of the dance shows the direction of the flowers, and the length of the waggle shows how far away they are.\n\nWhy does the writer compare the waggle dance to 'a map drawn in the air'?",
    answer: "to help readers quickly understand that the dance gives directions, using something familiar",
    steps: [["u", "A purpose question asks why the writer made a choice, not what the bees do. Here the choice is a comparison."],
      ["s", "Most readers have never seen a waggle dance, but everyone knows what a map does: it shows direction and distance. The next sentence confirms this — the dance shows 'the direction' and 'how far away'. The comparison turns something unfamiliar into something familiar."],
      ["c", "Check: the writer is explaining, not persuading or entertaining, so a comparison that makes the idea clearer fits the text's purpose. ✓"]] },
];
