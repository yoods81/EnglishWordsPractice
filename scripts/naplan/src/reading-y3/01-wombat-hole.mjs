// Reading Y3 — passage 1 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P1 = {
  id: "y3-wombat-hole", title: "The Hole Under the Fence", kind: "narrative", level: "y",
  text: `Every morning, Lena found a new pile of dirt beside the back fence. Her dad thought it was the neighbour's dog. Her brother Kai said it was a monster.

Lena was not so sure. On Saturday she got up before the sun and waited on the back step with a torch and a blanket.

Just as the sky turned pink, a round, furry shape waddled out from the bush. It had short legs, tiny ears and a nose like a soft brown button. It squeezed under the fence and began to dig, throwing dirt behind it with its strong front paws.

"A wombat!" Lena whispered. She did not move a muscle.

At breakfast, Lena told her family what she had seen. Dad smiled and put down his toast. "Then we'd better leave that part of the garden alone," he said. Kai looked a little disappointed. He had really wanted a monster.`,
};

export default [
  { n: 11, strand: "detail", lv: "f", passage: P1, obj: "Find a fact that is stated in a story.",
    stem: "When did Lena see the animal?",
    mc: ["just as the sun was coming up", "late at night", "after breakfast", "in the afternoon"], ans: "a",
    why: { b: "Lena waited in the dark, but she saw the animal when the sky turned pink — that is sunrise.", c: "She told her family at breakfast, after she had seen it.", d: "The story never mentions the afternoon." },
    hints: ["Find the part where the animal comes out.", "Look at the words just before 'a round, furry shape'."],
    u: "The question asks when Lena saw the animal, so find the sentence where it first appears.",
    s: "Paragraph 3 begins: 'Just as the sky turned pink, a round, furry shape waddled out.' The sky turns pink when the sun is coming up.",
    c: "She got up 'before the sun', so seeing it at sunrise fits. ✓" },
  { n: 12, strand: "inference", lv: "y", passage: P1, obj: "Work out a character's feeling from what they do.",
    stem: "Why did Lena 'not move a muscle'?",
    mc: ["She did not want to scare the wombat away.", "She was too cold to move.", "She had fallen asleep.", "She was angry with Kai."], ans: "a",
    why: { b: "She had a blanket, and the story does not say she was cold.", c: "She whispered, so she was awake.", d: "Kai is not with her in this part of the story." },
    hints: ["What had Lena been waiting to see?", "Animals often run away when people move suddenly."],
    u: "The story does not tell us why, so we use clues to work it out.",
    s: "Lena had waited a long time to find out what was digging. When she finally saw the wombat she whispered and stayed still — so it would keep digging and not run off.",
    c: "Whispering and keeping still are both ways to avoid scaring an animal. ✓" },
  { n: 13, strand: "vocab", lv: "y", passage: P1, obj: "Work out the meaning of a word from the sentence around it.",
    stem: "The wombat **waddled** out from the bush. What does 'waddled' mean here?",
    mc: ["walked with short steps, rocking from side to side", "ran very fast", "jumped high", "crawled on its tummy"], ans: "a",
    why: { b: "Short legs and a round body do not make a fast runner.", c: "Nothing in the story says it jumped.", d: "It walked on its legs; it was not on its tummy." },
    hints: ["Think about the wombat's body: round with short legs.", "How would an animal shaped like that walk?"],
    u: "Use clues near the word to work out its meaning.",
    s: "The wombat is 'round' with 'short legs'. An animal like that walks slowly, rocking from side to side — that is a waddle.",
    c: "Try it in the sentence: 'a round, furry shape walked with short rocking steps out from the bush.' It makes sense. ✓" },
  { n: 14, strand: "structure", lv: "y", passage: P1, obj: "Put the events of a story in order.",
    stem: "Put these events in the order they happen in the story.",
    order: ["Lena finds dirt beside the fence.", "Lena waits on the back step.", "The wombat digs under the fence.", "Dad says to leave that part of the garden alone."],
    why: { "*": "Use the story's time words — every morning, on Saturday, just as the sky turned pink, at breakfast — to check the order." },
    hints: ["Find each event in the story.", "The story goes from the morning piles of dirt, to Saturday morning, to breakfast."],
    u: "A story usually tells events in the order they happen. Time words help.",
    s: "Paragraph 1: the dirt. Paragraph 2: Lena waits. Paragraph 3: the wombat digs. Last paragraph: Dad speaks at breakfast.",
    c: "Each event happens before the next one in the story. ✓" },
  { n: 15, strand: "inference", lv: "a", passage: P1, obj: "Explain why a character feels a certain way.",
    stem: "Why did Kai look **a little disappointed** at the end?",
    mc: ["He had hoped the digger was a monster.", "He wanted to see the wombat too.", "Dad ate his toast.", "He was scared of wombats."], ans: "a",
    why: { b: "That might be true in real life, but the story gives a different reason in the last sentence.", c: "Dad put down his own toast; nothing happened to Kai's.", d: "The story does not say Kai is scared." },
    hints: ["Read the very last sentence.", "What did Kai say the digger was at the start?"],
    u: "The last sentence explains Kai's feeling.",
    s: "At the start Kai said it was a monster. The last sentence says he 'had really wanted a monster'. A wombat is not a monster, so he was a little disappointed.",
    c: "The start and the end of the story match this reason. ✓" },
  { n: 16, strand: "vocab", lv: "f", passage: P1, obj: "Find the word that shows how a character speaks.",
    stem: "Tap the word that tells you **how** Lena spoke.",
    hot: "\"A wombat!\" Lena whispered.", ans: "whispered",
    why: { "*": "Look for the word that describes the voice Lena used.", "Lena": "'Lena' tells us who spoke, not how." },
    hints: ["Who is speaking? Now find the word right after her name.", "Some speaking words are said, shouted and whispered."],
    u: "Writers use speaking words like 'said', 'shouted' or 'whispered' to show how someone talks.",
    s: "'Whispered' means Lena spoke very softly — she did not want to scare the wombat.",
    c: "\"A wombat!\" Lena **whispered**. ✓" },
  { n: 17, strand: "detail", lv: "a", passage: P1, obj: "Find two facts that are stated in a story.",
    stem: "Which **two** things does the story say about the wombat?",
    multi: ["It had tiny ears.", "It was very noisy.", "It dug with its front paws.", "It ate Dad's toast.", "It lived in the house."], ans: ["a", "c"],
    why: { b: "Lena whispered so she would not scare it; the story never says the wombat was noisy.", d: "Dad put down his toast — the wombat was not at breakfast.", e: "It came out from the bush, not the house." },
    hints: ["Read paragraph 3 again slowly.", "Check each choice against the words in the story."],
    u: "Only choose things the story actually says.",
    s: "Paragraph 3 says it had 'tiny ears' and was 'throwing dirt behind it with its strong front paws'.",
    c: "Both choices match words in paragraph 3. ✓" },
];
