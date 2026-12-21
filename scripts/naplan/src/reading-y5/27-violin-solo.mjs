// Reading Y5 — Test A, passage 7 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y5-violin-solo", title: "The Sign", kind: "narrative",
  text: `Priya had practised the solo a hundred times in her bedroom, where the only audience was a row of stuffed animals and a sleepy cat. Tonight, the audience was three hundred people on plastic chairs in the school hall, and every one of them seemed to be watching the stage.

Backstage, she checked her violin for the fourth time. The strings were in tune. Her bow was ready. Her fingers, however, had turned to ice.

"You'll be fine," said Mr Okafor, the music teacher, without looking up from his clipboard. He said that to everyone.

Through a gap in the curtain, Priya could see her family in the third row: Mum with her phone already raised, Dad pretending not to be nervous, and her little brother Dev, swinging his legs and holding something on his lap. It was the cardboard sign he had been colouring all week. She had told him not to bring it. She had told him it was embarrassing.

The choir finished. The applause faded. Mr Okafor nodded at her, and suddenly the stage lights were so bright that the hall beyond them disappeared into a warm, buzzing darkness.

Priya lifted the violin to her chin. The first note came out thin and shaky, like a question nobody had asked. Her bow trembled. For one terrible second she thought about walking off.

Then she saw it, held high above the third row in the glow of the exit sign: a lopsided rainbow, a stick-figure girl with a violin, and four wobbly words in purple pencil — GO PRIYA YOU ROCK.

Something in her chest loosened. The next note was steadier, and the one after that steadier still. By the final bars, she had stopped counting and started playing.

Afterwards, in the car park, Dev asked if she was still cross about the sign.

Priya took it from him, folded it carefully and slid it into her violin case. "Ask me again tomorrow," she said, smiling.`,
};

export default [
  { n: 271, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Interpret figurative language about a character's feelings.",
    stem: "\"Her fingers, however, had **turned to ice**.\" What does this tell you?",
    mc: ["Priya's fingers felt stiff and cold because she was nervous.", "The backstage area was freezing.", "Priya had dropped her violin in cold water.", "Priya's fingers were covered in ice."], ans: "a",
    why: { b: "Nothing says the room was cold; the cold feeling comes from nerves.", c: "Her violin was 'in tune' and 'ready'; it had not been dropped.", d: "This is not meant literally; fingers cannot really turn to ice." },
    hints: ["Is the writer being literal (exactly true) or using a picture in words?", "How do your hands feel when you are very nervous?"],
    u: "Writers use pictures in words to show feelings. Fingers do not really turn to ice.",
    s: "The violin and bow were ready, 'however' her fingers were not. Nerves can make fingers feel cold and stiff, so 'turned to ice' shows how nervous Priya was.",
    c: "The word 'however' shows a contrast: everything was ready except Priya herself. ✓" },
  { n: 272, strand: "inference", lv: "a", passage: P, form: "A", obj: "Infer why an author includes a detail about a minor character.",
    stem: "The writer tells us that Mr Okafor said \"You'll be fine\" **without looking up** and that **\"He said that to everyone.\"** Why does the writer include these details?",
    mc: ["to show that his words did not really help Priya feel better", "to show that Mr Okafor was angry with Priya", "to show that Mr Okafor thought Priya would play badly", "to show that Priya was his favourite student"], ans: "a",
    why: { b: "Nothing he says or does is angry; he is just busy.", c: "He says she will be fine, so he is not expecting her to play badly.", d: "He says the same thing 'to everyone', so she is not special to him here." },
    hints: ["If someone comforts you without looking at you, how might it feel?", "Who does finally help Priya feel better later in the story?"],
    u: "Small details about how someone speaks can show whether their words matter.",
    s: "He did not look at Priya, and he says the same words to everyone. So his comfort felt automatic, and Priya was still nervous. This sets up the sign later — Dev's sign is what really helps her.",
    c: "After he speaks, Priya's nerves continue: her first note is 'thin and shaky'. ✓" },
  { n: 273, strand: "inference", lv: "a", passage: P, form: "A", obj: "Interpret a character's words and actions at the end of a story.",
    stem: "At the end, Priya folds the sign carefully, puts it in her violin case and says **\"Ask me again tomorrow\"** while smiling. What does this suggest?",
    mc: ["She is no longer cross and is glad Dev brought the sign.", "She is still very angry and wants to throw the sign away.", "She wants Dev to make a new sign tomorrow.", "She did not see the sign during the concert."], ans: "a",
    why: { b: "Someone who is angry would not fold the sign carefully and keep it.", c: "She keeps this sign; nothing suggests she wants another one.", d: "Paragraph 7 says 'she saw it' while she was playing." },
    hints: ["What does Priya do with the sign? Would you do that with something you hated?", "Is she smiling or frowning when she speaks?"],
    u: "Sometimes characters do not say their feelings directly. Their actions show us instead.",
    s: "She folds the sign 'carefully' and keeps it in her violin case — she treasures it. Her smile shows 'Ask me again tomorrow' is a playful joke, not a real answer. The sign helped her, and she is glad Dev brought it.",
    c: "This fits paragraph 8: when she saw the sign, 'something in her chest loosened'. ✓" },
  { n: 274, strand: "structure", lv: "y", passage: P, form: "A", obj: "Put the events of a story in order.",
    stem: "Put these events in the order they happen in the story.",
    order: ["Priya checks her violin backstage.", "Priya sees her family through the curtain.", "Priya plays a shaky first note.", "Priya sees Dev's sign.", "Priya slides the sign into her violin case."],
    why: { "*": "Follow the story from backstage, to the stage, to the car park. Each event is in a different paragraph." },
    hints: ["Which events happen backstage, which on stage, and which afterwards?", "She sees the sign after something goes wrong on stage."],
    u: "This story is told in time order. Places in the story (backstage, stage, car park) help you order the events.",
    s: "Paragraph 2: checks violin backstage. Paragraph 4: sees family through the curtain. Paragraph 6: shaky first note. Paragraph 7: sees the sign. Last paragraph: puts the sign in her case.",
    c: "Each event happens before the next one. ✓" },
  { n: 275, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Identify what a story is mainly about.",
    stem: "What is this story mainly about?",
    mc: ["a girl who gets through her nerves with help from her brother's support", "a music teacher who organises a school concert", "a boy who learns how to draw rainbows", "a family who argues in the car park"], ans: "a",
    why: { b: "Mr Okafor appears briefly; the story follows Priya.", c: "Dev made the sign, but the story is told from Priya's side.", d: "Dev asks a question in the car park; there is no argument." },
    hints: ["Whose feelings does the story follow from beginning to end?", "What problem does that person have, and what helps solve it?"],
    u: "The main idea is about the main character's problem and how it is solved.",
    s: "Priya is very nervous (fingers 'turned to ice', a shaky first note). Seeing Dev's sign calms her, and she plays well. So the story is about overcoming nerves with her brother's support.",
    c: "The beginning (nerves), middle (the sign) and end (keeping the sign) all fit. ✓" },
];
