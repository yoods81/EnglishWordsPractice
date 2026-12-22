// Reading Y5 — passage 2 (informative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P2 = {
  id: "y5-mangroves", title: "Forests Between the Tides", kind: "informative", level: "f",
  text: `Most trees would die if their roots sat in salty water. Mangroves are different. These tough trees grow along muddy coasts and river mouths in the warmer parts of the world, including much of northern and eastern Australia. In most of these places the tide rises around them twice a day, and twice a day it drains away again.

Living in the mud
Mud near the sea holds very little air, and roots need air to stay alive. Many mangroves solve this problem with special roots that poke straight up out of the mud like rows of pencils. When the tide is out, these roots take in air through tiny holes.

Dealing with salt
Salt can harm a plant, so mangroves have ways to deal with it. Some kinds stop most of the salt from getting into their roots. Others take in salty water and then push the extra salt out through their leaves. On a hot day you can sometimes see tiny white salt crystals on a mangrove leaf.

A nursery for sea creatures
The tangle of roots under the water makes a safe hiding place. Young fish, prawns and crabs shelter there from bigger animals until they are large enough to swim out to sea. Many of the fish that people catch began their lives among mangrove roots.

Guarding the coast
Mangroves also protect the land. Their roots hold the mud in place, and their thick branches slow down waves during storms. Without them, the shore would wash away much faster.

In the past, many mangrove forests were cleared to build harbours and houses. Today people understand how important these trees are, and in many places it is against the law to damage them.`,
};

export default [
  { n: 21, strand: "detail", lv: "f", passage: P2, obj: "Find a fact that is stated in an information text.",
    stem: "How do the pencil-like roots help a mangrove?",
    mc: ["They take in air when the tide is out.", "They push salt out of the tree.", "They catch small fish for the tree.", "They soak up fresh rainwater."], ans: "a",
    why: { b: "Mixed up two sections. Pushing salt out happens through the leaves, in 'Dealing with salt'.", c: "Young fish hide among the roots, but the roots do not catch them.", d: "The text never mentions rainwater." },
    hints: ["Find the section that talks about roots like pencils.", "Read the last sentence of 'Living in the mud'."],
    u: "The question is about one kind of root, so find where the text describes it.",
    s: "In 'Living in the mud' the text says the roots 'poke straight up out of the mud like rows of pencils. When the tide is out, these roots take in air through tiny holes.'",
    c: "This solves the problem in the first sentence of that section: mud 'holds very little air'. ✓" },
  { n: 22, strand: "main-idea", lv: "f", passage: P2, obj: "Identify the main idea of an information text.",
    stem: "What is this text **mainly** about?",
    mc: ["how mangroves survive in salty mud and why they are important", "how people catch fish near the coast", "why harbours and houses are built near the sea", "how the tide rises and falls twice a day"], ans: "a",
    why: { b: "Fishing is mentioned in only one sentence. It is a small detail, not the main idea.", c: "Harbours are mentioned once, in the last paragraph, as a reason mangroves were cleared.", d: "The tide is a detail in the first paragraph. The text is about the trees that live with it." },
    hints: ["Look at the title and the headings together.", "Which choice covers every section, not just one?"],
    u: "The main idea is what the whole text is about. A detail is only in one part.",
    s: "The headings are 'Living in the mud', 'Dealing with salt', 'A nursery for sea creatures' and 'Guarding the coast'. The first two explain how mangroves survive; the last two explain why they matter.",
    c: "The headings and the opening are all about the trees themselves. Fishing, harbours and tides are only small parts. ✓" },
  { n: 23, strand: "structure", lv: "f", passage: P2, obj: "Use headings to find information in a text.",
    stem: "Under which heading would you find out where **young prawns** hide?",
    mc: ["A nursery for sea creatures", "Living in the mud", "Dealing with salt", "Guarding the coast"], ans: "a",
    why: { b: "This section is about roots in the mud and air, not about animals.", c: "This section is about how mangroves handle salt.", d: "This section is about protecting the land from waves." },
    hints: ["Headings tell you what each section is about.", "Prawns are sea creatures."],
    u: "Headings help readers find information quickly without reading everything.",
    s: "'A nursery for sea creatures' says 'Young fish, prawns and crabs shelter there from bigger animals'.",
    c: "Prawns are sea creatures, and the heading names sea creatures. ✓" },
  { n: 24, strand: "vocab", lv: "y", passage: P2, obj: "Work out the meaning of a word used in a special way in a text.",
    stem: "In this text, what does the word **nursery** mean?",
    mc: ["a safe place where young animals can grow", "a shop that sells young plants", "a room in a house for a baby", "a school for very young children"], ans: "a",
    why: { b: "That is a real meaning of 'nursery', but this section is about animals hiding under water, not a shop.", c: "Chose the everyday meaning of the word instead of using the clues in this text — there are no babies or houses here.", d: "A nursery school is for young children, but this section is about sea animals, not children." },
    hints: ["Read the sentences under the heading with 'nursery'.", "Who shelters there, and until when?"],
    u: "A word can have several meanings. The sentences around it show which one the writer means.",
    s: "The section says young fish, prawns and crabs 'shelter there from bigger animals until they are large enough to swim out to sea'. So the nursery is a safe place for young animals to grow.",
    c: "Swap it into the heading: 'A safe place for young sea creatures to grow' — it fits. ✓" },
  { n: 25, strand: "detail", lv: "a", passage: P2, obj: "Find two facts from one section of a text.",
    stem: "Which **two** are ways that mangroves deal with salt?",
    multi: ["Some kinds stop most salt from getting into their roots.", "Some kinds store the salt in their pencil-like roots.", "Some kinds push extra salt out through their leaves.", "Some kinds only grow where the water is fresh.", "Some kinds slow down the waves so salt cannot reach them."], ans: ["a", "c"],
    why: { b: "Mixed up two sections. The pencil-like roots take in air; they do not store salt.", d: "The text says mangroves grow in salty water.", e: "Slowing waves is how mangroves protect the land, in 'Guarding the coast'." },
    hints: ["Read only the section 'Dealing with salt'.", "It describes 'some kinds' and 'others'."],
    u: "All the choices sound possible, so check each one against the section about salt.",
    s: "'Dealing with salt' says, 'Some kinds stop most of the salt from getting into their roots. Others take in salty water and then push the extra salt out through their leaves.'",
    c: "The salt crystals seen on leaves match the second way. The other choices come from other sections or are not in the text. ✓" },
];
