// Reading Y5 — passage 1 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P1 = {
  id: "y5-relay-anchor", title: "The Black Line", kind: "narrative", level: "f",
  text: `Priya had never liked the deep end of the pool. At swimming lessons she always chose the lane closest to the wall, where she could grab the edge if she needed a rest.

So when Ms Haddad read out the names for the Year 5 relay team, Priya nearly dropped her drink bottle. Her name was third on the list.

For two weeks the team trained every lunchtime. Josh swam first because he was the fastest starter. Mai swam second, then Priya, then Lachlan, who could glide half the length of the pool after a single push.

On the morning of the carnival, Lachlan was home in bed with a sore throat. Ms Haddad looked at the team sheet and then at Priya. "You'll swim last today," she said. "The last swimmer in a relay is called the anchor."

Priya's stomach flipped. The anchor had to finish the race, with the whole school watching.

"Don't look at the other lanes," Ms Haddad said quietly. "Follow the black line on the bottom of the pool. It will take you all the way home."

When Mai touched the wall, Priya dived in. The water roared in her ears. She could hear cheering somewhere far away, but she kept her eyes on the black line, kick after kick, until her fingers hit the tiles.

The team came third. Priya climbed out, shivering, and looked up at the scoreboard. Beside her name was a time four seconds faster than her personal best.

That afternoon she pinned the green ribbon above her desk. Next to it she stuck a strip of black tape, as straight as she could make it.`,
};

export default [
  { n: 11, strand: "detail", lv: "f", passage: P1, obj: "Find a fact that is stated in a story.",
    stem: "Why did Priya have to swim last at the carnival?",
    mc: ["Lachlan was home sick with a sore throat.", "Priya was the fastest swimmer in the team.", "Josh was home sick with a sore throat.", "Priya asked Ms Haddad if she could swim last."], ans: "a",
    why: { b: "Josh was the fastest starter. The story never says Priya was the fastest — she was nervous about the deep end.", c: "Mixed up the names. Josh swam first; it was Lachlan who was sick.", d: "Ms Haddad told Priya she would swim last. Priya did not ask." },
    hints: ["Who usually swam last in the team?", "Read paragraph 4: what happened to that person on carnival morning?"],
    u: "The question asks for a reason that the story states. Find the part where the team changes.",
    s: "Paragraph 3 says Lachlan usually swam last. Paragraph 4 says, 'On the morning of the carnival, Lachlan was home in bed with a sore throat.' So Priya had to take his place.",
    c: "Straight after that sentence, Ms Haddad tells Priya, 'You'll swim last today.' ✓" },
  { n: 12, strand: "vocab", lv: "f", passage: P1, obj: "Use the text to work out the meaning of a word with more than one meaning.",
    stem: "In this story, what is an **anchor**?",
    mc: ["the person who swims the last part of a relay", "a heavy metal hook that stops a boat from drifting", "the teacher who chooses the relay team", "the swimmer who starts the race"], ans: "a",
    why: { b: "That is another meaning of 'anchor', but this story is about a swimming race, not a boat.", c: "Ms Haddad chooses the team, but she does not swim.", d: "Josh starts the race. The anchor finishes it." },
    hints: ["The story explains this word for you.", "Look at what Ms Haddad says in paragraph 4."],
    u: "Some words have more than one meaning. Choose the meaning that fits this story.",
    s: "Ms Haddad says, 'The last swimmer in a relay is called the anchor.' Paragraph 5 adds that 'the anchor had to finish the race'.",
    c: "Priya swims last and finishes the race, so she is the anchor. ✓" },
  { n: 13, strand: "structure", lv: "f", passage: P1, obj: "Put the events of a story in order.",
    stem: "Put these events in the order they happen in the story.",
    order: ["Ms Haddad reads out the names for the relay team.", "The team trains every lunchtime.", "Lachlan stays home with a sore throat.", "Priya follows the black line to the wall.", "Priya pins the ribbon above her desk."],
    why: { "*": "Use the time words in the story — 'for two weeks', 'on the morning of the carnival', 'that afternoon' — to check the order." },
    hints: ["Find each event in the story.", "The story moves from choosing the team, to training, to carnival day, to that afternoon."],
    u: "This story tells events in the order they happened. Time words help us follow it.",
    s: "Paragraph 2: names are read out. Paragraph 3: two weeks of training. Paragraph 4: Lachlan is sick on carnival morning. Paragraph 7: Priya swims along the black line. Last paragraph: 'That afternoon' she pins up the ribbon.",
    c: "Each event happens before the next one. ✓" },
  { n: 14, strand: "inference", lv: "y", passage: P1, obj: "Work out a character's feeling from what they do.",
    stem: "Why did Priya **nearly drop her drink bottle** when the names were read out?",
    mc: ["She was surprised to be chosen for the team.", "Her drink bottle was wet and slippery.", "She was angry that she was third on the list.", "She was cold after a swimming lesson."], ans: "a",
    why: { b: "This reads the words only literally. The story does not say the bottle was slippery — the reaction shows a feeling.", c: "Nothing in the story shows she was angry. Being third simply tells us her place in the team.", d: "The names were read out at school, not straight after a swim. The cold comes later, when she climbs out of the pool." },
    hints: ["Paragraph 1 tells you how Priya feels about deep water.", "Would someone like that expect to be picked for a relay team?"],
    u: "The writer does not say how Priya felt. We use clues to work it out.",
    s: "Paragraph 1 says Priya 'never liked the deep end' and always swam near the wall. She did not expect to be chosen, so hearing her name was a shock. Nearly dropping something is what people do when they are surprised.",
    c: "The word 'So' at the start of paragraph 2 links her reaction to how she felt about swimming. ✓" },
  { n: 15, strand: "inference", lv: "a", passage: P1, obj: "Explain the meaning of a symbol at the end of a story.",
    stem: "Why did Priya stick a strip of **black tape** next to her ribbon?",
    mc: ["to remind her of the advice that helped her swim well", "to hold the ribbon on the wall", "because black was the colour of her team", "to mark how long the pool was"], ans: "a",
    why: { b: "The ribbon was already pinned up, so it did not need tape to hold it.", c: "The story never mentions team colours, and the ribbon is green.", d: "The tape is a short strip next to a ribbon; nothing in the story connects it with measuring the pool." },
    hints: ["What was black in the pool?", "What did Ms Haddad tell Priya to do with it?"],
    u: "At the end of a story, an object can stand for an important moment. Link the tape to something earlier in the story.",
    s: "Ms Haddad told Priya to 'follow the black line on the bottom of the pool'. Priya did, and swam her best time ever. A straight strip of black tape looks like that line, so it reminds her of the advice that helped her.",
    c: "The writer says she made it 'as straight as she could' — just like the line in the pool. ✓" },
];

export const examples = [
  { strand: "detail", lv: "f", title: "Finding a fact in the text",
    stem: "Read the text.\n\nOn Friday the class went on an excursion to the museum. Ben's favourite part was the dinosaur room, but Asha liked the old trains best.\n\nWhat did Asha like best?",
    answer: "the old trains",
    steps: [["u", "The question asks about Asha, so find her name in the text. The answer will be close by."],
      ["s", "The second sentence says 'Asha liked the old trains best.' The dinosaur room was Ben's favourite, not Asha's."],
      ["c", "Check the name: the sentence with 'Asha' and 'best' says the old trains. ✓"]] },
];
