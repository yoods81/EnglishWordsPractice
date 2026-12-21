// Reading Y3 — Test A, passage 1 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y3-a-sandcastle", title: "The Moat", kind: "narrative",
  text: `On Sunday, Theo and his grandpa went to the beach. Theo brought his red bucket and a little spade.

"Let's build the biggest sandcastle on the beach," said Grandpa.

They dug wet sand near the water and packed it into the bucket. Theo turned the bucket over and tapped it. When he lifted it up, a perfect tower stood on the sand. They made four towers and a wall to join them. Grandpa found shells for the windows.

Then Theo had an idea. He dug a deep ditch all the way around the castle.

"What's that for?" asked Grandpa.

"It's a moat," said Theo. "It will keep the castle safe."

Soon the tide came in. Water rushed into the moat and swirled around the walls. The castle stood strong, and Theo grinned from ear to ear.`,
};

export default [
  { n: 211, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in a story.",
    stem: "What did Grandpa use for the castle's windows?",
    mc: ["shells", "wet sand", "the red bucket", "the little spade"], ans: "a",
    why: { b: "The towers were made from wet sand, but the windows were something else.", c: "The bucket was used to shape the towers.", d: "The spade was used for digging." },
    hints: ["Find the word 'windows' in the story.", "Read the last sentence of paragraph 3."],
    u: "The answer is written in the story. Find the sentence that talks about the windows.",
    s: "Paragraph 3 ends: 'Grandpa found shells for the windows.'",
    c: "The sentence names Grandpa and the windows together. ✓" },
  { n: 212, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Use clues in a story to work out what a word means.",
    stem: "What is a **moat**?",
    mc: ["a ditch around a castle that fills with water", "a tall tower on a castle", "a wall that joins two towers", "a window made of shells"], ans: "a",
    why: { b: "The towers were made with the bucket before Theo had his idea.", c: "The wall was built before the moat.", d: "The shells were for the windows, not the moat." },
    hints: ["Theo says 'It's a moat' about something he has just dug.", "What did Theo dig all the way around the castle?"],
    u: "Theo names the moat right after he digs something. That tells us what a moat is.",
    s: "Paragraph 4 says Theo 'dug a deep ditch all the way around the castle'. Then he says, 'It's a moat.' Later, 'Water rushed into the moat.' So a moat is a ditch around a castle that fills with water.",
    c: "A ditch around the castle could fill with water when the tide came in. ✓" },
  { n: 213, strand: "structure", lv: "f", passage: P, form: "A", obj: "Put the events of a story in order.",
    stem: "Put these events in the order they happen in the story.",
    order: ["Theo and Grandpa pack wet sand into the bucket.", "They make four towers and a wall.", "Theo digs a ditch around the castle.", "Water rushes into the moat."],
    why: { "*": "Find each event in the story. The story tells them from the start of building to when the tide comes in." },
    hints: ["The castle has to be built before Theo can dig around it.", "The tide comes in near the end of the story."],
    u: "Stories usually tell events in the order they happen.",
    s: "Paragraph 3: they pack sand into the bucket, then make four towers and a wall. Paragraph 4: Theo digs the ditch. Last paragraph: the tide comes in and fills the moat.",
    c: "Each event must happen before the next one can. ✓" },
  { n: 214, strand: "inference", lv: "y", passage: P, form: "A", obj: "Work out how a character feels from a clue in the story.",
    stem: "How did Theo feel at the end of the story?",
    mc: ["proud and happy", "worried and upset", "tired and bored", "cross with Grandpa"], ans: "a",
    why: { b: "The castle 'stood strong', so there was nothing to worry about.", c: "Nothing in the story says Theo was tired or bored.", d: "Theo and Grandpa worked together happily; Theo was never cross." },
    hints: ["Read the very last sentence.", "What does it mean if someone 'grinned from ear to ear'?"],
    u: "The story does not say 'Theo was proud', so look for a clue.",
    s: "The last sentence says 'Theo grinned from ear to ear'. That means a very big smile. His moat had worked and the castle stood strong, so he was proud and happy.",
    c: "A huge smile after his idea worked fits 'proud and happy'. ✓" },
  { n: 215, strand: "main-idea", lv: "f", passage: P, form: "A", obj: "Choose what a story is mostly about.",
    stem: "What is this story **mostly** about?",
    mc: ["Theo and Grandpa build a sandcastle, and Theo's moat keeps it safe.", "Theo loses his red bucket at the beach.", "Grandpa teaches Theo how to swim.", "The tide knocks down Theo's sandcastle."], ans: "a",
    why: { b: "Theo brought his bucket and used it; it was never lost.", c: "Nobody swims in this story.", d: "The castle 'stood strong' — the tide did not knock it down." },
    hints: ["What do Theo and Grandpa spend the whole story doing?", "Check what happens to the castle at the end."],
    u: "The main idea covers the whole story, not just one small part.",
    s: "From paragraph 2 to the end, Theo and Grandpa build a castle. Theo adds a moat, and when the tide comes in the castle stays standing.",
    c: "This choice tells the beginning, middle and end of the story. ✓" },
];
