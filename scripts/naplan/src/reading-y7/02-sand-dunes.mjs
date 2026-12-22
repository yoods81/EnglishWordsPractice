// Reading Y7 — passage 2 (informative / explanatory, science). Written for Koala Study Mate; not from any NAPLAN or published text.
const P2 = {
  id: "y7-sand-dunes", title: "Built by the Wind: How Sand Dunes Form", kind: "informative", level: "f",
  text: `Stand on almost any surf beach in Australia and turn your back to the sea. Behind the sand you will probably see dunes — soft hills that look as if they have always been there. In fact, dunes are constantly on the move, and they exist only because wind, sand and plants work together.

How a dune begins
When waves wash sand up the beach, the sun dries it. Once dry, the lightest grains can be lifted by the wind and bounced along the surface in short hops, a movement scientists call saltation. The grains keep travelling until something slows the wind: a piece of driftwood, a clump of seaweed, even a footprint. Sand drops in the still air behind the obstacle, and a tiny mound forms. That mound slows the wind even more, so it catches more sand. Over months, a ripple can grow into a hill.

The plants that hold it together
A pile of loose sand would simply blow away again if nothing anchored it. This is where pioneer plants come in. Hardy grasses such as spinifex send long runners across the sand and down into it, knitting the grains together like a net. Their leaves trap more blowing sand, so the dune grows taller around them. Once the front dune is stable, it shelters the area behind it from salt spray, allowing shrubs and eventually small trees to take root.

Why dunes matter
Dunes act as the coast's shock absorbers. During big storms, waves eat into the front of the dune and carry sand out to sea, where it settles on sandbars. These sandbars then make later waves break further offshore, before they reach the beach. In calmer weather, the sand gradually returns and the dunes rebuild. Without this store of sand, storm waves would strike roads and houses directly.

A fragile system
Because dune plants grow in such harsh conditions, they are easily damaged. A single path trampled through the grass can let the wind scoop out a hollow called a blowout, which may widen year after year. That is why many beaches have fenced walkways and signs asking visitors to keep off the dunes. Staying on the track may seem like a small thing, but it helps protect one of the coast's most important defences.`,
};

export default [
  { n: 21, strand: "main-idea", lv: "f", passage: P2, obj: "Identify the main idea of an explanatory text.",
    stem: "Which statement best sums up the **main idea** of the whole text?",
    mc: ["Dunes form and survive because wind, sand and plants work together, and they help protect the coast.", "Spinifex is the most important plant on Australian beaches.", "Storms carry sand out to sea, where it forms sandbars.", "Visitors should always use fenced walkways at the beach."], ans: "a",
    why: { b: "Spinifex is only one example in one section. A main idea must cover the whole text.", c: "This is a true detail from 'Why dunes matter', but it is only one step in one section.", d: "The walkways are mentioned in the final section as a result of the main idea, not as the main idea itself." },
    hints: ["Read the last sentence of the first paragraph.", "Which choice covers how dunes form, what holds them together, why they matter and why they are fragile?"],
    u: "The main idea is what the whole text is about. The headings show the parts it must cover.",
    s: "The introduction ends: 'they exist only because wind, sand and plants work together.' The sections then explain how dunes begin (wind and sand), how plants hold them, and how they protect the coast.",
    c: "Each heading fits under the right choice; each other choice fits under only one heading. ✓" },
  { n: 22, strand: "vocab", lv: "f", passage: P2, obj: "Interpret figurative language in an information text.",
    stem: "The grasses send runners into the sand, '**knitting the grains together like a net**'. What does this mean?",
    mc: ["The roots hold the loose grains of sand firmly in place.", "The grass makes the sand feel soft and woolly.", "The grass catches small sea creatures in its runners.", "The roots pull the sand down towards the sea."], ans: "a",
    why: { b: "This takes 'knitting' too literally, as if the plants made wool. The comparison is about joining things together.", c: "A net catches fish, but here the net is a comparison for how roots hold sand.", d: "The section says plants stop sand blowing away; they do not move it to the sea." },
    hints: ["Read the sentence before: what would happen to loose sand with nothing to anchor it?", "When you knit, you join separate strands into one piece."],
    u: "Writers of information texts sometimes use comparisons to help readers picture a process.",
    s: "The section begins: 'A pile of loose sand would simply blow away again if nothing anchored it.' The runners act like a net, linking the grains so the wind cannot carry them off.",
    c: "The next sentence says the dune then 'grows taller', which only happens if the sand stays put. ✓" },
  { n: 23, strand: "structure", lv: "f", passage: P2, obj: "Order the steps in an explained process.",
    stem: "Put these steps in the order the text says a dune begins.",
    order: ["Waves wash sand up the beach.", "The sun dries the sand.", "The wind bounces dry grains along the surface.", "Grains drop behind an obstacle such as driftwood.", "The small mound slows the wind and catches more sand."],
    why: { "*": "The section 'How a dune begins' explains the process step by step. Words such as 'When', 'Once dry' and 'until' show the order." },
    hints: ["Read only the section 'How a dune begins'.", "Sand must be dry before the wind can lift it."],
    u: "An explanation often describes a process as a chain: each step causes the next.",
    s: "Waves bring sand up → the sun dries it → 'Once dry' the wind bounces it → it travels 'until something slows the wind' and drops → the mound 'catches more sand'.",
    c: "Each step needs the one before it — wet sand cannot be blown, and there is no mound before sand drops. ✓" },
  { n: 24, strand: "inference", lv: "y", passage: P2, obj: "Infer how one idea in a text leads to another.",
    stem: "The text says sandbars 'make later waves break further offshore'. Why does this help protect the land?",
    mc: ["The waves lose much of their energy before they reach the shore.", "Surfers can catch bigger waves further out.", "The sand from the storm is lost at sea for ever.", "The beach immediately becomes much wider."], ans: "a",
    why: { b: "Surfing is never mentioned. This brings in outside knowledge instead of using the text.", c: "The text says the opposite: 'In calmer weather, the sand gradually returns'.", d: "The beach rebuilds 'gradually', not immediately, and width is not what slows the waves." },
    hints: ["What happens to a wave once it breaks?", "Read the last sentence of 'Why dunes matter'. What would happen without the sand?"],
    u: "The text does not say why breaking further out helps, so connect it to other sentences in the section.",
    s: "The section calls dunes 'shock absorbers' and says that without them 'storm waves would strike roads and houses directly'. If waves break on a sandbar first, they have spent much of their force before reaching land.",
    c: "'Shock absorber' means something that takes the force of a blow — which fits waves weakening early. ✓" },
  { n: 25, strand: "purpose", lv: "y", passage: P2, obj: "Explain why a writer includes particular information.",
    stem: "Why does the writer mention **fenced walkways and signs** in the final section?",
    mc: ["to explain the reason behind a rule that readers may have seen at the beach", "to complain that beaches now have too many signs", "to tell readers exactly where to find walkways on their local beach", "to show that blowouts help dunes grow taller"], ans: "a",
    why: { b: "The writer supports the walkways ('it helps protect one of the coast's most important defences'), so this is not a complaint.", c: "No particular beach or map is given; the walkways are an example, not directions.", d: "Blowouts are damage — a hollow that 'may widen year after year'." },
    hints: ["What does a single trampled path cause?", "Notice the words 'That is why' at the start of the sentence."],
    u: "'That is why' tells you the writer is linking a cause to a result.",
    s: "The writer first explains the cause — trampling can create a blowout — then says 'That is why many beaches have fenced walkways and signs'. So the walkways are mentioned to explain the reason for the rule.",
    c: "The final sentence encourages readers to stay on the track, which fits a writer explaining the rule, not complaining about it. ✓" },
];
