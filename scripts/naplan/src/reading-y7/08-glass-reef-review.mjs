// Reading Y7 — passage 8 (review of an invented film). Written for Koala Study Mate; not from any NAPLAN or published text.
const P8 = {
  id: "y7-glass-reef-review", title: "Review: The Glass Reef", kind: "review", level: "a",
  text: `Rated PG · 98 minutes · 3½ stars out of 5

There is a moment about twenty minutes into The Glass Reef when the screen goes almost completely dark. A young diver named Wren has lost her torch inside an underwater cave, and for nearly a full minute we hear nothing but her breathing and the soft clicking of a creature we cannot see. It is the bravest minute of animation I have watched this year, and it tells you exactly what kind of film this is: one that trusts its audience to sit with silence.

The story itself is simple, perhaps too simple. Wren lives in a fishing town on an imaginary stretch of the Queensland coast, where the reef has begun to turn pale. When she discovers that a rare glowing coral is still thriving deep inside the cave, she must decide whether to tell the adults — who may protect it, or may strip it bare for profit. You will probably guess how it ends well before it does.

Where the film truly shines is in its look. The animators have clearly studied real reefs: the coral sways with the current, fish scatter in nervous clouds, and sunlight ripples across the sand in shifting nets of gold. In the cave scenes, the glowing coral pulses like a slow heartbeat, and the effect is genuinely beautiful.

The voice cast is mostly strong. Wren is played with real warmth, and her grandmother, a retired boat builder with a dry sense of humour, gets all the best lines. Less successful is the villain, a property developer who twirls his sunglasses and practically announces his plans to the audience. He belongs in a much sillier film.

Some parents may wonder whether The Glass Reef is too dark for younger children. Apart from one tense scene during a storm, there is nothing frightening here, though the long cave sequence may make very young viewers restless. The film's message about caring for the ocean is clear without being preachy, which is harder to achieve than it looks.

In the end, The Glass Reef is a film with a beautiful body and a slightly thin skeleton. The plot will not surprise anyone over the age of eight, but the images will stay with you long after the credits. Take the family, sit near the front, and let the darkness do its work.`,
};

export default [
  { n: 81, strand: "main-idea", lv: "y", passage: P8, obj: "Identify a reviewer's overall judgement.",
    stem: "Which statement best describes the reviewer's **overall** opinion of the film?",
    mc: ["Mostly positive: the visuals are excellent, but the plot is predictable.", "Completely positive: the film has no weaknesses.", "Mostly negative: the film is too dark and too slow for families.", "Mixed: the villain is the best part, but the animation is weak."], ans: "a",
    why: { b: "The reviewer criticises the 'too simple' story and the villain, so the review is not completely positive.", c: "The reviewer says there is 'nothing frightening here' and ends by telling readers to 'Take the family'.", d: "This reverses the review: the villain is called 'Less successful', and the animation is where 'the film truly shines'." },
    hints: ["Look at the star rating at the top.", "Read the final paragraph: what is praised and what is criticised?"],
    u: "A review's overall opinion combines its praise and its criticism. The rating and the conclusion are good guides.",
    s: "The film gets 3½ stars out of 5. The final paragraph says the plot 'will not surprise anyone over the age of eight, but the images will stay with you' and recommends it for families. So: mostly positive, with a weak plot.",
    c: "Praise (look, cast, message) outweighs criticism (plot, villain) across the paragraphs. ✓" },
  { n: 82, strand: "vocab", lv: "a", passage: P8, obj: "Interpret an extended metaphor in a review.",
    stem: "The reviewer calls the film 'a film with **a beautiful body and a slightly thin skeleton**'. What does this mean?",
    mc: ["The film looks wonderful, but the story underneath is weak.", "The characters in the film are drawn too thin.", "The film is mainly about the skeletons of sea creatures.", "The film is beautiful but far too short."], ans: "a",
    why: { b: "This takes 'thin' literally, as if it described how characters are drawn.", c: "No skeletons appear in the film; the metaphor describes the film itself.", d: "Length is not criticised — the film is 98 minutes, and the 'thin' part is the structure, not the running time." },
    hints: ["A skeleton is the frame that holds a body together. What holds a film together?", "Which part of the film did the reviewer call 'too simple'?"],
    u: "A metaphor compares the film to a body. Work out which part of a film matches each part of a body.",
    s: "The 'body' is what you see — the beautiful animation. The 'skeleton' is the structure underneath — the plot, which paragraph 3 calls 'simple, perhaps too simple'. The film looks lovely but its story is a bit weak.",
    c: "The next sentence repeats the idea in plain words: the plot will not surprise, but the images will stay with you. ✓" },
  { n: 83, strand: "structure", lv: "a", passage: P8, obj: "Recognise the organisation of a review.",
    stem: "Put the topics of the review in the order they appear, starting after the rating line.",
    order: ["a memorable scene from the film", "the plot", "the animation", "the voice cast", "whether it suits young children", "the reviewer's final verdict"],
    why: { "*": "Each paragraph of the review focuses on one topic. Read the first sentence of each paragraph to find its topic." },
    hints: ["The first sentence of each paragraph usually tells you its topic.", "The review opens with a scene and closes with 'In the end'."],
    u: "Reviews are often organised so that each paragraph judges one part of the work, before a final verdict.",
    s: "Paragraph 2: the dark cave moment. 3: 'The story itself'. 4: 'its look' (animation). 5: 'The voice cast'. 6: 'too dark for younger children'. 7: 'In the end' — the verdict.",
    c: "Starting with a vivid scene hooks the reader; ending with a verdict tells them what to do. ✓" },
  { n: 84, strand: "purpose", lv: "a", passage: P8, obj: "Explain why a reviewer makes a particular criticism.",
    stem: "Why does the reviewer say the villain 'belongs in a much sillier film'?",
    mc: ["His over-the-top behaviour does not match the quiet, serious tone of the rest of the film.", "The reviewer thinks the villain is the funniest and best character.", "The reviewer thinks the whole film should have been a comedy.", "The villain's voice actor was too young for the part."], ans: "a",
    why: { b: "The sentence starts 'Less successful is the villain', so it is a criticism, not praise.", c: "The reviewer praises the film for trusting its audience 'to sit with silence' — they do not want it sillier.", d: "Nothing is said about the actor's age." },
    hints: ["What does the paragraph about the dark cave scene say about the kind of film this is?", "Is twirling sunglasses and announcing your plans a subtle way to act?"],
    u: "A criticism often compares one part of a work with the rest. Ask what the villain does not fit with.",
    s: "The review praises a film that 'trusts its audience to sit with silence'. A villain who 'twirls his sunglasses and practically announces his plans' is exaggerated and obvious, so he clashes with that careful, quiet style.",
    c: "'Less successful' and 'sillier' both show it is a criticism about fitting the film's tone. ✓" },
  { n: 85, strand: "inference", lv: "a", passage: P8, obj: "Infer the meaning of a reviewer's word choice.",
    stem: "The reviewer calls the dark cave scene 'the **bravest** minute of animation I have watched this year'. Why 'bravest'?",
    mc: ["The filmmakers took a risk by showing almost nothing on screen and trusting viewers to stay interested.", "Wren shows great courage when she loses her torch.", "The animators dived into real caves to film the scene.", "The scene is the most frightening one in the film."], ans: "a",
    why: { b: "Wren may be brave, but the reviewer is describing the 'minute of animation' — the filmmaking, not the character.", c: "It is an animated film; nothing suggests the animators filmed real caves.", d: "Paragraph 6 says the most tense scene is 'during a storm', and that the cave may only make young viewers 'restless'." },
    hints: ["Who made the 'minute of animation' — Wren, or the filmmakers?", "Read the rest of that sentence after the colon."],
    u: "Here 'brave' describes a choice made by the filmmakers. Ask: what was risky about this minute?",
    s: "For nearly a minute the screen is almost dark and silent. Many films avoid this because audiences might get bored. The reviewer says the film 'trusts its audience to sit with silence' — that trust is the brave choice.",
    c: "The final line, 'let the darkness do its work', shows the reviewer values this risky choice. ✓" },
];
