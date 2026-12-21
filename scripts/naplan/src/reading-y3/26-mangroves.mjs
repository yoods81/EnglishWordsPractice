// Reading Y3 — Test A, passage 6 (informative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y3-a-mangroves", title: "Mangroves: Trees with Wet Feet", kind: "informative",
  text: `Most trees would die if salty sea water covered their roots every day. Mangroves are different. These tough trees grow along muddy shores around Australia, especially in the warm north, where the tide comes in and goes out every day.

Living in mud is hard for a tree. Mud has very little air in it, and roots need air. To solve this problem, many mangroves grow special roots that poke straight up out of the mud like pencils. These roots take in air when the tide is out.

Salt is another problem. Some mangroves stop most of the salt from getting in through their roots. Others push extra salt out through their leaves. If you lick one of these leaves, it tastes salty!

Mangroves are important for sea creatures. Their tangled roots make a safe place where baby fish, crabs and prawns can hide from bigger animals while they grow.

Mangroves also protect the land. Their roots slow down waves and hold the mud in place, so the shore does not wash away in big storms. That is why many towns now look after their mangroves instead of clearing them.`,
};

export default [
  { n: 261, strand: "structure", lv: "y", passage: P, form: "A", obj: "Recognise how a text is organised into problems and solutions.",
    stem: "Paragraphs 2 and 3 are organised in the same way. How?",
    mc: ["Each one tells a problem and then how mangroves solve it.", "Each one tells a story about a person in the mangroves.", "Each one gives steps for planting a mangrove.", "Each one lists animals that live in mangroves."], ans: "a",
    why: { b: "There are no people or story events in these paragraphs.", c: "Nothing in the text tells you how to plant a mangrove.", d: "The animals are in paragraph 4, not paragraphs 2 and 3." },
    hints: ["Paragraph 2 starts 'Living in mud is hard'. Paragraph 3 starts 'Salt is another problem'.", "What do the mangroves do about each problem?"],
    u: "Look at how each paragraph starts and what comes after it.",
    s: "Paragraph 2: the problem is that mud has little air; the solution is roots that poke up to take in air. Paragraph 3: the problem is salt; the solution is keeping it out or pushing it out through the leaves.",
    c: "The word 'another problem' in paragraph 3 shows paragraph 2 was about a problem too. ✓" },
  { n: 262, strand: "main-idea", lv: "a", passage: P, form: "A", obj: "Identify the main idea of a whole text.",
    stem: "Which sentence **best** tells the main idea of the whole text?",
    mc: ["Mangroves are tough trees that live in a hard place and help sea creatures and the land.", "Mangrove leaves can taste salty.", "Baby fish, crabs and prawns hide from bigger animals.", "The tide comes in and goes out every day."], ans: "a",
    why: { b: "This is one small fact from paragraph 3, not the main idea.", c: "This is a detail from paragraph 4.", d: "This is a detail from paragraph 1 that explains where mangroves grow." },
    hints: ["The main idea should fit every paragraph, not just one.", "Paragraphs 1–3 are about how mangroves survive. Paragraphs 4–5 are about how they help."],
    u: "A main idea covers the whole text. Details only cover one part.",
    s: "Paragraph 1 says mangroves are tough. Paragraphs 2 and 3 show how they live in mud and salt. Paragraphs 4 and 5 show how they help sea creatures and protect the land. Only the first choice covers all of this.",
    c: "The other three choices are each true but come from just one paragraph. ✓" },
  { n: 263, strand: "purpose", lv: "a", passage: P, form: "A", obj: "Identify why a writer included the final paragraph.",
    stem: "Why did the writer **most likely** include the last paragraph?",
    mc: ["to show why it is a good idea to look after mangroves", "to explain how mangroves get air", "to warn readers not to lick mangrove leaves", "to describe what mangrove roots look like"], ans: "a",
    why: { b: "How mangroves get air is in paragraph 2.", c: "Licking the leaves is in paragraph 3, and the writer is not giving a warning.", d: "What the roots look like ('like pencils') is in paragraph 2." },
    hints: ["Read the last sentence of the text.", "What does it say many towns now do?"],
    u: "The last paragraph of an information text often leaves the reader with an important message.",
    s: "The last paragraph says mangroves stop the shore from washing away 'in big storms'. Then: 'That is why many towns now look after their mangroves instead of clearing them.' It shows why looking after mangroves is a good idea.",
    c: "The words 'That is why' join the reason (protecting the land) to the message (look after them). ✓" },
  { n: 264, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Find a describing word (adjective) in a sentence.",
    stem: "Tap the word that describes what the mangrove **roots** are like.",
    hot: "Their tangled roots make a safe place where baby fish, crabs and prawns can hide from bigger animals while they grow.", ans: "tangled",
    why: { "*": "Look for the word just before 'roots' that tells what kind of roots they are.", "safe": "'Safe' describes the place, not the roots.", "baby": "'Baby' describes the fish.", "bigger": "'Bigger' describes the animals." },
    hints: ["Find the word 'roots'.", "Which word right before it describes the roots?"],
    u: "A describing word (adjective) often comes just before the thing it describes.",
    s: "'Tangled' comes before 'roots' and tells us the roots are twisted and mixed up together — good for hiding in.",
    c: "'Their **tangled** roots' — tangled describes the roots. ✓" },
  { n: 265, strand: "inference", lv: "a", passage: P, form: "A", obj: "Use information in a text to work out the effects of a change.",
    stem: "If a town cleared away all its mangroves, which **two** things would **most likely** happen?",
    multi: ["There would be fewer safe places for baby fish and crabs.", "The shore could wash away more in big storms.", "The sea water would stop being salty.", "The tide would stop coming in.", "Other trees would grow better roots."], ans: ["a", "b"],
    why: { c: "Mangroves deal with the salt; they do not make the sea salty, so the sea would stay salty.", d: "The tide comes in and goes out whether mangroves are there or not.", e: "Nothing in the text says other trees would change; most trees cannot live in salty water." },
    hints: ["What do mangroves do for sea creatures? Look at paragraph 4.", "What do mangroves do for the land? Look at paragraph 5."],
    u: "The text does not say this directly. Think about what mangroves do, and what would be lost without them.",
    s: "Paragraph 4: roots make 'a safe place' for baby fish, crabs and prawns. Paragraph 5: roots 'hold the mud in place, so the shore does not wash away in big storms'. Without mangroves, both of these would be lost.",
    c: "Both choices come from jobs the text says mangroves do. ✓" },
];
