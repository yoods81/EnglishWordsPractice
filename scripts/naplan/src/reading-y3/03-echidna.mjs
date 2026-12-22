// Reading Y3 — passage 3 (informative, easier). Written for Koala Study Mate; not from any NAPLAN or published text.
const P3 = {
  id: "y3-echidna", title: "The Spiky Echidna", kind: "informative", level: "f",
  text: `Echidnas are small Australian animals covered in sharp spines. They live in many places, from snowy mountains to hot, dry deserts.

An echidna has a long, thin snout. It does not have any teeth. Instead, it uses its long, sticky tongue to catch ants and termites. It can eat thousands of them in one day!

When an echidna feels scared, it does not run away. It curls up into a spiky ball, or it digs quickly into the soil until only its spines are showing. Most animals leave it alone after that.

Echidnas are very special because they are mammals that lay eggs. A mother echidna lays one soft egg and keeps it in a pouch on her belly. After about ten days, a tiny baby hatches. A baby echidna is called a puggle.

Only one other kind of mammal lays eggs. That animal is the platypus.`,
};

export default [
  { n: 31, strand: "detail", lv: "f", passage: P3, obj: "Find a fact that is stated in an information text.",
    stem: "What does an echidna eat?",
    mc: ["ants and termites", "leaves and grass", "small fish", "berries and seeds"], ans: "a",
    why: { b: "Many Australian animals eat leaves and grass, but the text does not say echidnas do.", c: "Fish are eaten by the platypus, not the echidna. The platypus is only named at the end.", d: "The text never mentions berries or seeds." },
    hints: ["Read paragraph 2.", "Find the words after 'to catch'."],
    u: "Find the part of the text about the echidna's food.",
    s: "Paragraph 2 says it 'uses its long, sticky tongue to catch ants and termites'.",
    c: "A sticky tongue is good for catching tiny insects like ants. ✓" },
  { n: 32, strand: "vocab", lv: "f", passage: P3, obj: "Work out the meaning of a word from the text.",
    stem: "An echidna has a long, thin **snout**. What is a 'snout'?",
    mc: ["the long nose and mouth part of an animal's face", "an animal's tail", "a sharp spine", "an animal's front paw"], ans: "a",
    why: { b: "The text does not talk about a tail. Think about which part of the body is near the tongue.", c: "The spines are in paragraph 1. The snout is a different body part.", d: "Echidnas use their paws to dig, but the snout is not a paw." },
    hints: ["Read the next sentences: they talk about teeth and a tongue.", "Which part of the face has teeth and a tongue?"],
    u: "The sentences after 'snout' give us clues.",
    s: "Paragraph 2 talks about the snout, then teeth, then the tongue. Teeth and a tongue are in the mouth, so the snout is the long nose-and-mouth part of the face.",
    c: "A pig and a dog have snouts too — the part that sticks out at the front of the face. ✓" },
  { n: 33, strand: "detail", lv: "f", passage: P3, obj: "Find a fact that is stated in an information text.",
    stem: "What does an echidna do when it feels scared?",
    mc: ["It curls up into a spiky ball.", "It runs away very fast.", "It climbs up a tree.", "It makes a loud noise."], ans: "a",
    why: { b: "Paragraph 3 says the opposite: 'it does not run away'.", c: "The text does not mention climbing. Echidnas dig down, not up.", d: "The text never says echidnas make a noise." },
    hints: ["Read paragraph 3.", "Be careful: the first sentence says what it does NOT do."],
    u: "Paragraph 3 is about what an echidna does when it is scared.",
    s: "Paragraph 3 says: 'It curls up into a spiky ball, or it digs quickly into the soil.'",
    c: "A ball of spines is hard for other animals to attack, so 'Most animals leave it alone'. ✓" },
  { n: 34, strand: "main-idea", lv: "y", passage: P3, obj: "Identify what a whole information text is mostly about.",
    stem: "What is this text **mostly** about?",
    mc: ["what echidnas are like and how they live", "how to look after a pet echidna", "why the platypus is special", "how ants and termites build their homes"], ans: "a",
    why: { b: "The text gives facts about wild echidnas. It does not give steps for looking after a pet.", c: "The platypus is only named in the last sentence. That is a small detail.", d: "Ants and termites are only mentioned as the echidna's food." },
    hints: ["Which animal is named in every paragraph?", "Look at the title too."],
    u: "The main idea is what the whole text is about, not just one part.",
    s: "Paragraph 1: where echidnas live. Paragraph 2: what they eat. Paragraph 3: how they stay safe. Paragraph 4: their eggs and babies. Every paragraph is about what echidnas are like.",
    c: "The title, 'The Spiky Echidna', agrees. ✓" },
  { n: 35, strand: "detail", lv: "f", passage: P3, obj: "Find two facts that are stated in an information text.",
    stem: "Which **two** things does the text say about echidnas?",
    multi: ["They do not have teeth.", "They live only in deserts.", "They lay eggs.", "They have short tongues.", "Their babies are called joeys."], ans: ["a", "c"],
    why: { b: "Paragraph 1 says they live in many places, 'from snowy mountains to hot, dry deserts'.", d: "Paragraph 2 says the tongue is long, not short.", e: "Joey is a word for a baby kangaroo. Paragraph 4 says a baby echidna is called a puggle." },
    hints: ["Check each choice against the words in the text.", "Paragraphs 2 and 4 will help."],
    u: "Only choose things the text actually says.",
    s: "Paragraph 2 says: 'It does not have any teeth.' Paragraph 4 says: 'they are mammals that lay eggs'.",
    c: "Both choices match words in the text. The other three are changed or are about other animals. ✓" },
];
