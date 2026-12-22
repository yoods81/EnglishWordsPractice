// Reading Y3 — passage 7 (informative, advanced). Written for Koala Study Mate; not from any NAPLAN or published text.
const P7 = {
  id: "y3-microbats", title: "Tiny Bats, Big Ears", kind: "informative", level: "a",
  text: `When the sun goes down, some of Australia's smallest animals wake up. Microbats are bats that can be lighter than a twenty-cent coin. During the day they hide in tree hollows, in caves and even under the roofs of houses.

Microbats hunt insects in the dark. To find them, they use sound instead of their eyes. As a microbat flies, it makes short, high squeaks. The sound bounces off anything in front of it, such as a moth or a branch, and comes back as an echo. The bat's large ears catch the echo. From it, the bat can tell where the moth is, how big it is and even which way it is flying. This is called echolocation.

Most people never hear these squeaks, because they are too high for human ears.

Microbats are helpful neighbours. One microbat can eat hundreds of mosquitoes in a single night. Sadly, many microbats are losing their homes when old trees are cut down. Some families help by putting up bat boxes in their gardens. A bat box is like a small wooden house where microbats can sleep safely during the day.`,
};

export default [
  { n: 71, strand: "inference", lv: "a", passage: P7, obj: "Combine information from different parts of a text to draw a conclusion.",
    stem: "Many people have microbats living near them but do not know it. Which reason is best supported by the text?",
    mc: ["Microbats come out at night, and their squeaks are too high for people to hear.", "Microbats only live in caves far away from houses.", "Microbats are bigger than most birds, so people think they are birds.", "Microbats never make any sound."], ans: "a",
    why: { b: "Paragraph 1 says they also hide 'under the roofs of houses'.", c: "Paragraph 1 says they can be lighter than a twenty-cent coin — they are tiny.", d: "Paragraph 2 says they make 'short, high squeaks'. People just cannot hear them." },
    hints: ["When are microbats awake?", "Read the short paragraph 3 again."],
    u: "No one sentence gives the answer. We need to join clues from two parts of the text.",
    s: "Paragraph 1: they wake up 'when the sun goes down', so they fly in the dark when most people are inside. Paragraph 3: their squeaks are 'too high for human ears'. So people do not see them or hear them.",
    c: "Both clues come from the text, and together they explain why people would not notice them. ✓" },
  { n: 72, strand: "vocab", lv: "a", passage: P7, obj: "Use a definition given in the text to explain a technical word.",
    stem: "What does **echolocation** mean in this text?",
    mc: ["finding things by listening to the echoes of your own sounds", "seeing in the dark with very large eyes", "sleeping in a cave during the day", "catching insects with a long tongue"], ans: "a",
    why: { b: "The text says microbats use sound 'instead of their eyes'.", c: "Hiding in caves is in paragraph 1. 'This is called echolocation' comes after the part about squeaks and echoes.", d: "The text never mentions a microbat's tongue. It says they find insects by sound." },
    hints: ["The word comes after 'This is called …'. What does 'This' point back to?", "Read the sentences just before 'echolocation'."],
    u: "Sometimes a writer explains a hard word first and then names it. 'This is called …' points back to the explanation.",
    s: "Before the word, the text explains: the bat squeaks, the sound bounces off a moth and comes back as an echo, and the bat's ears catch the echo to find the moth. That is echolocation: echo + location (finding where something is).",
    c: "The word itself has 'echo' and 'location' in it, which matches the meaning. ✓" },
  { n: 73, strand: "main-idea", lv: "a", passage: P7, obj: "Identify the main idea of one paragraph.",
    stem: "What is paragraph 2 **mostly** about?",
    mc: ["how microbats use sound to find their food", "what kinds of insects microbats eat", "where microbats sleep during the day", "why microbats are losing their homes"], ans: "a",
    why: { b: "Moths are one example, but the paragraph does not list the insects they eat.", c: "Where they sleep is in paragraph 1.", d: "Losing their homes is in paragraph 4." },
    hints: ["Read paragraph 2 and ask: what is every sentence about?", "Is moths a detail or the big idea?"],
    u: "The main idea of a paragraph is what all of its sentences are about.",
    s: "Paragraph 2 talks about squeaks, sound bouncing, echoes, big ears catching echoes, and finding the moth. Every sentence is about using sound to hunt.",
    c: "The last sentence names the idea: 'This is called echolocation.' ✓" },
  { n: 74, strand: "purpose", lv: "a", passage: P7, obj: "Explain why a writer uses a comparison.",
    stem: "Why does the writer say microbats can be **lighter than a twenty-cent coin**?",
    mc: ["to help readers picture how tiny microbats are", "to tell readers how much a microbat costs", "to show that microbats are round and flat", "to show that microbats are shiny and silver"], ans: "a",
    why: { b: "The coin is used to compare weight, not price. Microbats are wild animals, not for sale.", c: "The comparison is about being light, not about shape.", d: "The writer does not talk about colour. 'Lighter' here means weighing less." },
    hints: ["What word comes just before 'than a twenty-cent coin'?", "Have you ever held a twenty-cent coin? How heavy is it?"],
    u: "Writers compare something new to something readers already know.",
    s: "Most children have held a twenty-cent coin and know it hardly weighs anything. Saying a microbat is 'lighter' than that helps us imagine how small and light it is.",
    c: "This fits the first sentence, which calls them 'some of Australia's smallest animals'. ✓" },
  { n: 75, strand: "structure", lv: "a", passage: P7, obj: "Identify a word that signals a change in a text.",
    stem: "Paragraph 4 starts with good news about microbats, then changes to a problem. Tap the word that shows this change.",
    hot: "Sadly, many microbats are losing their homes when old trees are cut down.", ans: "Sadly",
    why: { "*": "Look for the word that tells you how the writer feels about what comes next.", "losing": "'Losing' is part of the problem itself. The word that warns you bad news is coming is at the start.", "cut": "'Cut' tells what happens to the trees, not that the text is changing." },
    hints: ["Which word tells you the writer is unhappy about what comes next?", "Look at the very start of the sentence."],
    u: "Writers use signal words to show the text is changing direction. Words like 'Sadly', 'But' and 'However' warn that a problem is coming.",
    s: "The sentence before is good news: microbats eat hundreds of mosquitoes. 'Sadly' tells us the next part is bad news — they are losing their homes.",
    c: "**Sadly**, many microbats are losing their homes. ✓" },
];
