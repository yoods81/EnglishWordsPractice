// Reading Y3 — passage 2 (narrative, easier). Written for Koala Study Mate; not from any NAPLAN or published text.
const P2 = {
  id: "y3-runaway-kite", title: "The Runaway Kite", kind: "narrative", level: "f",
  text: `Ruby had a new red kite. It had a long tail made of bright ribbons. On Sunday, she took it to the park with her grandpa.

The wind was strong. Ruby ran across the grass, and the kite rose into the sky. It went higher and higher until it was above the tall gum trees.

Then a big gust of wind pulled the string right out of Ruby's hands. The kite flew away and landed at the top of a tree.

Ruby's eyes filled with tears. Grandpa looked up at the tree and scratched his chin. Then he walked back to the car and came back with a long garden rake.

He reached up and gently hooked the kite's tail. Down it came, with only one small leaf stuck to it.

"Next time, I will hold on tight," Ruby said. She wrapped the string twice around her hand and ran off across the grass again.`,
};

export default [
  { n: 21, strand: "detail", lv: "f", passage: P2, obj: "Find a fact that is stated in a story.",
    stem: "Where did Ruby fly her kite?",
    mc: ["at the park", "at the beach", "in her backyard", "at school"], ans: "a",
    why: { b: "The story never mentions the beach. Check paragraph 1.", c: "Ruby went out with Grandpa — she was not at home.", d: "It was Sunday, and the story does not mention school." },
    hints: ["Read paragraph 1 again.", "Look for the word that comes after 'she took it to the …'."],
    u: "The question asks where, so look for a place in the story.",
    s: "Paragraph 1 says: 'On Sunday, she took it to the park with her grandpa.'",
    c: "Ruby runs 'across the grass' and there are tall gum trees — that fits a park. ✓" },
  { n: 22, strand: "vocab", lv: "f", passage: P2, obj: "Work out the meaning of a word from the sentence around it.",
    stem: "A big **gust** of wind pulled the string out of Ruby's hands. What is a 'gust'?",
    mc: ["a sudden, strong rush of wind", "a loud noise", "a heavy shower of rain", "a large bird"], ans: "a",
    why: { b: "A gust can be noisy, but the sentence says it is 'of wind' and it pulled the string.", c: "The story says nothing about rain.", d: "A bird is not 'of wind'. Read the words right after 'gust'." },
    hints: ["Read the words straight after 'gust'.", "What could pull a kite string out of someone's hands?"],
    u: "Look at the words around 'gust' to work out what it means.",
    s: "It is 'a big gust of wind' that 'pulled the string right out of Ruby's hands'. That means a sudden, strong push of wind.",
    c: "Try it in the sentence: 'a big, sudden rush of wind pulled the string out of Ruby's hands.' It makes sense. ✓" },
  { n: 23, strand: "inference", lv: "f", passage: P2, obj: "Work out a character's feeling from a clue in the story.",
    stem: "How did Ruby feel when her kite landed in the tree?",
    mc: ["sad", "excited", "angry with Grandpa", "sleepy"], ans: "a",
    why: { b: "She was excited when the kite was flying, but not when it got stuck.", c: "Grandpa did not lose the kite — the wind did. He helped her.", d: "Nothing in the story shows Ruby was tired." },
    hints: ["Find the sentence just after the kite lands in the tree.", "What happens to someone's eyes when they are upset?"],
    u: "The story does not say the feeling word, so we look for a clue.",
    s: "Paragraph 4 says: 'Ruby's eyes filled with tears.' People cry when they are sad.",
    c: "Losing a new kite would make most children sad. ✓" },
  { n: 24, strand: "structure", lv: "f", passage: P2, obj: "Put the events of a story in order.",
    stem: "Put these events in the order they happen in the story.",
    order: ["The kite rises above the gum trees.", "The wind pulls the string out of Ruby's hands.", "Grandpa gets a rake from the car.", "Grandpa hooks the kite's tail."],
    why: { "*": "Find each event in the story. The story tells them in the order they happen, from paragraph 2 to paragraph 5." },
    hints: ["Find each event in the story.", "The kite has to get stuck before Grandpa can get it down."],
    u: "A story usually tells events in the order they happen.",
    s: "Paragraph 2: the kite rises. Paragraph 3: the wind pulls the string. Paragraph 4: Grandpa gets the rake. Paragraph 5: he hooks the tail.",
    c: "Each event has to happen before the next one can. ✓" },
  { n: 25, strand: "inference", lv: "y", passage: P2, obj: "Explain why a character does something.",
    stem: "Why did Ruby wrap the string **twice** around her hand at the end?",
    mc: ["so the wind could not pull the kite away again", "to keep her hand warm", "because Grandpa told her to", "to make the kite fly lower"], ans: "a",
    why: { b: "The story does not say it was cold. Think about what went wrong before.", c: "Grandpa does not say anything about the string.", d: "Ruby wants the kite to fly — she just does not want to lose it." },
    hints: ["What happened to the string earlier in the story?", "Read what Ruby says just before she wraps the string."],
    u: "Link what Ruby does at the end to what went wrong earlier.",
    s: "In paragraph 3, the wind pulled the string out of her hands. At the end she says, 'Next time, I will hold on tight.' Wrapping the string around her hand helps her hold on.",
    c: "Her words and her action match: she is making sure the kite cannot get away. ✓" },
];

export const examples = [
  { lv: "y", strand: "inference", title: "Using clues to work something out",
    stem: "Read the text.\n\n\"Sam pulled on his raincoat and picked up his umbrella. He looked out the window and frowned.\"\n\nWhat is the weather probably like?",
    answer: "It is probably raining.",
    steps: [["u", "The text does not tell us the weather, so we look for clues and use what we already know."],
      ["s", "Clue 1: Sam puts on a raincoat. Clue 2: he takes an umbrella. Clue 3: he frowns when he looks outside. People need raincoats and umbrellas when it rains, and they often frown at bad weather."],
      ["c", "All three clues point the same way: it is probably raining. ✓"]] },
];
