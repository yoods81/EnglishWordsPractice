// Reading Y3 — Test A, passage 2 (informative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y3-a-kookaburras", title: "The Laughing Kookaburra", kind: "informative",
  text: `Have you ever heard a bird that sounds like it is laughing? That is the call of the laughing kookaburra. Kookaburras live in the bush, in parks and even in backyards in many parts of Australia.

Kookaburras usually call early in the morning and again in the evening. One bird starts with a low chuckle, and then the rest of its family joins in. The loud call tells other kookaburras, "This place is ours!"

A kookaburra hunts by sitting very still on a branch. It watches the ground below. When it spots a worm, a beetle or a lizard, it swoops down and grabs it with its strong beak.

Kookaburras live in family groups. The parents build a nest in a hollow in an old tree. The older young birds from last year stay to help. They bring food to the new chicks and help to keep the nest safe.

So next time you hear laughing in the trees, look up. A kookaburra family might be saying good morning!`,
};

export default [
  { n: 221, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in an information text.",
    stem: "Where do kookaburras build their nests?",
    mc: ["in a hollow in an old tree", "on the ground under a bush", "on the roofs of houses", "in long grass near a creek"], ans: "a",
    why: { b: "Kookaburras hunt on the ground, but they do not nest there.", c: "The text says they live in backyards, but it does not say they nest on roofs.", d: "Long grass and creeks are not mentioned in the text." },
    hints: ["Find the word 'nest' in the text.", "Read paragraph 4."],
    u: "The answer is written in the text. Find the sentence about the nest.",
    s: "Paragraph 4 says: 'The parents build a nest in a hollow in an old tree.'",
    c: "The words 'nest' and 'hollow' are in the same sentence. ✓" },
  { n: 222, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Work out the meaning of a word from the sentence around it.",
    stem: "When the kookaburra spots a worm, it **swoops** down. What does 'swoops' mean?",
    mc: ["flies down quickly", "walks down slowly", "calls out loudly", "falls asleep"], ans: "a",
    why: { b: "The kookaburra is on a branch and needs to catch its food fast, so it does not walk slowly.", c: "Calling is in paragraph 2; here the bird is catching food.", d: "A hunting bird that 'grabs' a worm is wide awake." },
    hints: ["Where is the kookaburra sitting before it swoops?", "It has to get from the branch to the ground and grab the worm."],
    u: "Use what happens before and after the word to work out its meaning.",
    s: "Paragraph 3 says the kookaburra sits on a branch and watches the ground. Then it 'swoops down and grabs' its food. To catch a worm or lizard from a branch, it flies down quickly.",
    c: "Try it: 'it flies down quickly and grabs it with its strong beak.' It makes sense. ✓" },
  { n: 223, strand: "detail", lv: "y", passage: P, form: "A", obj: "Find two facts that are stated in an information text.",
    stem: "Which **two** foods does the text say a kookaburra eats?",
    multi: ["worms", "seeds", "lizards", "fish", "fruit"], ans: ["a", "c"],
    why: { b: "Seeds are not mentioned in the text.", d: "Some birds eat fish, but this text does not say kookaburras do.", e: "Fruit is not mentioned in the text." },
    hints: ["Read paragraph 3, which is about hunting.", "Find the words after 'When it spots…'."],
    u: "Only choose foods the text actually names.",
    s: "Paragraph 3 says: 'When it spots a worm, a beetle or a lizard, it swoops down and grabs it.' Worms and lizards are both in the list.",
    c: "Both choices are in paragraph 3; the others are not in the text. ✓" },
  { n: 224, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Choose what a paragraph is mostly about.",
    stem: "What is paragraph 4 **mostly** about?",
    mc: ["how kookaburra families work together", "how kookaburras catch their food", "when kookaburras call", "where kookaburras live in Australia"], ans: "a",
    why: { b: "Catching food is in paragraph 3.", c: "When they call is in paragraph 2.", d: "Where they live is in paragraph 1." },
    hints: ["Read only paragraph 4.", "Who builds the nest, and who helps?"],
    u: "Each paragraph in an information text has its own topic.",
    s: "Paragraph 4 says kookaburras 'live in family groups'. The parents build the nest and last year's young birds help feed the chicks and keep the nest safe. It is about the family working together.",
    c: "Every sentence in paragraph 4 is about the family. ✓" },
  { n: 225, strand: "purpose", lv: "f", passage: P, form: "A", obj: "Identify why a text was written.",
    stem: "Why did the writer **most likely** write this text?",
    mc: ["to give facts about kookaburras", "to tell a story about a kookaburra named Kooka", "to sell bird toys", "to explain how to build a bird nest"], ans: "a",
    why: { b: "No kookaburra in the text has a name, and there are no story events.", c: "Nothing in the text is for sale.", d: "The parents build the nest, but there are no steps for you to follow." },
    hints: ["Is this a story, an advertisement or an information text?", "Look at the kind of sentences: 'Kookaburras live…', 'A kookaburra hunts…'."],
    u: "Think about what kind of text this is.",
    s: "Each paragraph gives true information: the call, when they call, how they hunt and how families live. So it was written to give facts about kookaburras.",
    c: "The title and the fact-filled paragraphs match. ✓" },
];
