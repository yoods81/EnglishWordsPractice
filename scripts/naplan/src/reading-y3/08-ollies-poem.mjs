// Reading Y3 — passage 8 (narrative, advanced). Written for Koala Study Mate; not from any NAPLAN or published text.
const P8 = {
  id: "y3-ollies-poem", title: "Ollie's Turn", kind: "narrative", level: "a",
  text: `Ollie's hands were damp as he waited at the side of the stage. In two minutes, he had to stand in front of the whole school and read his poem about the ocean.

He had practised it forty times. He had read it to Mum, to his little sister and even to the cat. But now the hall seemed enormous, and the rows of faces seemed to go on forever.

"Next, Ollie from 3B," said Ms Pappas.

Ollie walked to the microphone. He opened his mouth, but the first line had slipped away from him like a wave pulling back from the sand.

Then he saw Priya in the second row. She was moving her hands slowly up and down, the way their class did when they pretended to be waves.

Ollie took a deep breath. The words rolled back in. He read the whole poem without stopping, and when he finished, the hall filled with clapping.

Afterwards, Priya grinned at him. "I knew you'd remember," she said.

Ollie grinned back. "I didn't," he said. "You remembered for me."`,
};

export default [
  { n: 81, strand: "inference", lv: "y", passage: P8, obj: "Work out a character's feeling from clues in a story.",
    stem: "How did Ollie feel while he waited at the side of the stage?",
    mc: ["nervous", "bored", "angry", "sleepy"], ans: "a",
    why: { b: "Ollie was not waiting with nothing to think about — he was worried about reading in front of everyone.", c: "Nobody had upset Ollie. The clues are about being worried, not cross.", d: "Nothing in the story shows Ollie was tired." },
    hints: ["Look at Ollie's hands in the first sentence.", "How does the hall seem to Ollie in paragraph 2?"],
    u: "The story does not use a feeling word, so look for clues.",
    s: "His hands 'were damp' (sweaty), and the hall 'seemed enormous' with faces that 'seemed to go on forever'. Sweaty hands and feeling small in a big room are signs of being nervous.",
    c: "Then he forgets his first line, which often happens when people are nervous. ✓" },
  { n: 82, strand: "vocab", lv: "a", passage: P8, obj: "Explain the meaning of a simile.",
    stem: "The first line had slipped away from him **like a wave pulling back from the sand**. What does this tell you?",
    mc: ["Ollie suddenly could not remember the first line.", "Ollie could hear the sea from the hall.", "Ollie's poem was very short.", "Ollie walked backwards away from the microphone."], ans: "a",
    why: { b: "The story happens in a school hall. The writer is comparing, not describing a real wave.", c: "The words are about the first line going away, not the length of the poem.", d: "Ollie stayed at the microphone. It was the words that went away, not Ollie." },
    hints: ["What happens to the sand when a wave pulls back?", "What 'slipped away' — Ollie or the line?"],
    u: "A simile compares two things using 'like' or 'as'. Here, losing a line of the poem is compared to a wave.",
    s: "When a wave pulls back, the water quickly goes away from the sand. In the same way, the first line quickly went out of Ollie's head — he forgot it.",
    c: "Later 'the words rolled back in', like a wave coming back. That fits: he forgot, then remembered. ✓" },
  { n: 83, strand: "inference", lv: "a", passage: P8, obj: "Explain why a character does something, using clues across a story.",
    stem: "Why was Priya moving her hands slowly up and down?",
    mc: ["to remind Ollie of the waves in his poem so he could remember it", "to wave hello to Ollie", "to tell Ollie to sit down", "because she was dancing to music"], ans: "a",
    why: { b: "Waving hello is side to side, and Priya keeps going 'slowly up and down', the way the class acted out waves.", c: "Priya wanted Ollie to read — she says, 'I knew you'd remember.'", d: "The story does not mention any music." },
    hints: ["What was Ollie's poem about?", "Read what Ollie says at the very end."],
    u: "The story does not say why. We join clues from different parts.",
    s: "Ollie's poem is 'about the ocean'. Priya moves her hands 'the way their class did when they pretended to be waves'. After that, 'the words rolled back in'. She was giving him a reminder.",
    c: "Ollie's last words, 'You remembered for me', show that Priya's hands helped him. ✓" },
  { n: 84, strand: "main-idea", lv: "a", passage: P8, obj: "Identify what a whole story is mostly about.",
    stem: "What is this story **mostly** about?",
    mc: ["a nervous boy whose friend helps him through a hard moment", "how to write a poem about the ocean", "a teacher who runs the school assembly", "a class that learns to act like waves"], ans: "a",
    why: { b: "We never see the poem or how it was written. The story is about reading it aloud.", c: "Ms Pappas only says one line.", d: "Acting like waves is a small detail that explains Priya's hands." },
    hints: ["Who are the two most important characters?", "What problem does Ollie have, and how is it solved?"],
    u: "The main idea is what the whole story is about: the main character, the problem and how it is solved.",
    s: "Ollie is nervous and forgets his first line (the problem). Priya reminds him with her hands, and he reads the whole poem (the solution). The ending, 'You remembered for me', is about her help.",
    c: "Every part of the story connects to Ollie's nerves or Priya's help. ✓" },
  { n: 85, strand: "structure", lv: "a", passage: P8, obj: "Recognise when a story goes back in time to tell an earlier event.",
    stem: "The story starts with Ollie at the side of the stage. Which of these things **happened first**, before that?",
    mc: ["Ollie read his poem to the cat.", "Ms Pappas called out Ollie's name.", "Ollie forgot the first line.", "Priya moved her hands like waves."], ans: "a",
    why: { b: "Ms Pappas calls his name after he has been waiting at the side of the stage.", c: "He forgets the first line when he reaches the microphone, after he has waited.", d: "Priya moves her hands after Ollie forgets his line." },
    hints: ["Paragraph 2 goes back in time. Which little word shows this?", "Look for 'had' in paragraph 2: 'He had practised …', 'He had read …'."],
    u: "Stories sometimes step back in time. The word 'had' (as in 'had practised', 'had read') tells us something happened earlier.",
    s: "Paragraph 2 says: 'He had read it to Mum, to his little sister and even to the cat.' 'Had read' means this happened before the assembly, at home. Everything else in the choices happens at the assembly, after he waits by the stage.",
    c: "It makes sense: you practise a poem at home before you read it to the school. ✓" },
];
