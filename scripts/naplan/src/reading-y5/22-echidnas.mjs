// Reading Y5 — Test A, passage 2 (informative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y5-echidnas", title: "Echidnas: Spiky Survivors", kind: "informative",
  text: `The short-beaked echidna is one of Australia's most unusual animals. It lives in almost every part of the country, from snowy mountains to dry deserts, and it is also found in New Guinea.

**A Body Built for Digging**
An echidna is covered in sharp spines, which are actually a special kind of hair. Between the spines is a layer of softer fur that helps to keep it warm. Its legs are short and strong, and its long claws are perfect for digging. When an echidna is frightened, it can quickly dig straight down into the soil until only its spines are showing. If the ground is too hard, it curls up into a prickly ball instead.

**Long Tongue, No Teeth**
Echidnas have no teeth. Instead, they have a long, sticky tongue that flicks in and out of their snout to catch ants and termites. They crush their food between hard pads at the back of the tongue and the roof of the mouth.

**A Mammal That Lays Eggs**
Echidnas are mammals, but they are very different from most mammals because they lay eggs. The female lays a single soft egg and keeps it in a pouch on her belly. After about ten days, a tiny baby called a puggle hatches. The puggle stays in the pouch, drinking its mother's milk, until its spines begin to grow. Then its mother leaves it safely in a burrow and returns every few days to feed it.

Echidnas and the platypus are the only mammals in the world that lay eggs.`,
};

export default [
  { n: 221, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in an information text.",
    stem: "What do echidnas eat?",
    mc: ["ants and termites", "grass and leaves", "small fish", "seeds and nuts"], ans: "a",
    why: { b: "The text never mentions plants as food.", c: "The platypus is mentioned at the end, but fish are not.", d: "Hard food like nuts would need teeth, and echidnas have none." },
    hints: ["Look under the heading about the tongue.", "What does the sticky tongue catch?"],
    u: "The question is about food, so look for the section that talks about eating.",
    s: "Under 'Long Tongue, No Teeth' the text says the tongue flicks out 'to catch ants and termites'.",
    c: "A sticky tongue is a good tool for catching tiny insects. ✓" },
  { n: 222, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Find the meaning of a word that is explained in the text.",
    stem: "What is a **puggle**?",
    mc: ["a baby echidna", "an echidna's burrow", "an echidna's pouch", "a young platypus"], ans: "a",
    why: { b: "The puggle is left in a burrow, but the burrow is not the puggle.", c: "The puggle lives in the pouch for a while; it is not the pouch itself.", d: "The platypus is only mentioned in the last sentence; the puggle comes from an echidna egg." },
    hints: ["Find the word 'puggle' in the last section.", "Read the words just before it: 'a tiny baby called…'"],
    u: "Information texts often explain a new word right where it is used.",
    s: "The text says 'a tiny baby called a puggle hatches' from the echidna's egg.",
    c: "The rest of the paragraph talks about the puggle drinking its mother's milk, which fits a baby. ✓" },
  { n: 223, strand: "detail", lv: "y", passage: P, form: "A", obj: "Find two facts that are stated in an information text.",
    stem: "Which **two** things can an echidna do when it is frightened?",
    multi: ["dig straight down into the soil", "curl up into a prickly ball", "bite with its sharp teeth", "run away very fast", "hide its baby in a burrow"], ans: ["a", "b"],
    why: { c: "Echidnas have no teeth at all.", d: "Its legs are short and built for digging, not running.", e: "The mother leaves the puggle in a burrow to grow, not because she is frightened." },
    hints: ["Find the word 'frightened' in the text.", "Read that sentence and the one after it."],
    u: "Only choose things the text actually says an echidna does when it is frightened.",
    s: "Paragraph 2 says it can 'dig straight down into the soil', and 'if the ground is too hard, it curls up into a prickly ball instead'.",
    c: "Both answers come from the same part of the text about being frightened. ✓" },
  { n: 224, strand: "structure", lv: "f", passage: P, form: "A", obj: "Use headings to find information.",
    stem: "Under which heading would you find out how an echidna eats its food?",
    mc: ["Long Tongue, No Teeth", "A Body Built for Digging", "A Mammal That Lays Eggs", "Echidnas: Spiky Survivors"], ans: "a",
    why: { b: "This section is about spines, fur, legs and claws.", c: "This section is about eggs and babies.", d: "That is the title of the whole text, not a section heading." },
    hints: ["Which body parts do animals use for eating?", "Look for a heading that names a mouth part."],
    u: "Headings tell you what each section is about, so you can find information quickly.",
    s: "Tongues and teeth are used for eating. The section 'Long Tongue, No Teeth' explains how echidnas catch and crush food.",
    c: "That section mentions ants, termites and crushing food. ✓" },
  { n: 225, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Choose the sentence that best sums up an information text.",
    stem: "Which sentence best sums up the whole text?",
    mc: ["The echidna is an unusual Australian animal with special ways of protecting itself, eating and having babies.", "Echidnas are covered in sharp spines that are really a kind of hair.", "Echidnas and the platypus are the only mammals that lay eggs.", "Echidnas live in snowy mountains and dry deserts."], ans: "a",
    why: { b: "This is true, but it is only one detail from one section.", c: "This is in the last sentence, but it is only part of the text.", d: "This is a detail from the first paragraph, not the whole text." },
    hints: ["A summary must cover every section, not just one.", "Think about what all three headings are about."],
    u: "A good summary covers the big idea of the whole text, not one fact.",
    s: "The text has three sections: digging and protection, eating, and laying eggs. Only the first choice mentions all three, plus the idea that echidnas are unusual.",
    c: "Each of the other choices fits only one paragraph. ✓" },
];
