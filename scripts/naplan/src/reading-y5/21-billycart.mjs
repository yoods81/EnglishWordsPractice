// Reading Y5 — Test A, passage 1 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y5-billycart", title: "Speedy", kind: "narrative",
  text: `Mia and her grandad spent the whole school holidays building a billycart in his shed. They used an old fruit crate for the seat, four wheels from a broken pram and a length of rope for steering. Grandad drilled the holes. Mia painted the sides bright orange and wrote SPEEDY in black letters.

The Hillside Billycart Derby was held on the first Sunday of term. Twelve carts lined up at the top of Banksia Street, and every rider wore a helmet. Some carts were shiny and new, with proper brakes and padded seats. Mia's cart looked small and plain beside them.

"Don't worry about the others," Grandad said, tightening a bolt one last time. "Just keep her straight."

When the whistle blew, Mia rolled forward. At first she was slow, and two carts zoomed past her. Then the hill grew steeper. Speedy began to rattle and shake, but Mia held the rope tight and kept her eyes on the finish line.

Halfway down, one of the shiny carts wobbled and spun onto the grass. Another bumped into the hay bales and stopped. Mia sailed past them both.

She did not win. She came third, behind two teenagers from the next suburb. But when she climbed out, Grandad was waving his hat in the air and grinning from ear to ear.

"Third place in a fruit crate!" he called. "Next year, we're adding brakes."`,
};

export default [
  { n: 211, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in a story.",
    stem: "What did Mia and Grandad use for the seat of the billycart?",
    mc: ["an old fruit crate", "a broken pram", "a padded seat", "a hay bale"], ans: "a",
    why: { b: "The pram gave them the wheels, not the seat.", c: "Padded seats were on the shiny new carts, not Mia's.", d: "Hay bales lined the race track; one cart bumped into them." },
    hints: ["Read paragraph 1 again.", "Find the word 'seat' in the first paragraph."],
    u: "The question asks about one part of the cart, so find where the story lists the parts.",
    s: "Paragraph 1 says: 'They used an old fruit crate for the seat.'",
    c: "Grandad's last words also mention 'a fruit crate'. ✓" },
  { n: 212, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Work out the meaning of a word used in an unusual way.",
    stem: "\"Mia **sailed** past them both.\" What does 'sailed' mean in this sentence?",
    mc: ["moved smoothly and easily", "travelled in a boat", "flew through the air", "stopped suddenly"], ans: "a",
    why: { b: "That is the usual meaning, but there is no boat or water in the race.", c: "Mia's cart stayed on the road; it did not fly.", d: "The other carts stopped; Mia kept going past them." },
    hints: ["Is there any water in this story?", "Think about how a boat moves across calm water. How might a cart move like that?"],
    u: "Writers sometimes borrow a word from one thing to describe another. Here a boat word describes a cart.",
    s: "The other two carts had spun off or stopped, and Mia kept going without trouble. 'Sailed' means she moved past smoothly and easily, like a boat on calm water.",
    c: "Try it: 'Mia moved smoothly past them both.' The meaning still fits. ✓" },
  { n: 213, strand: "structure", lv: "y", passage: P, form: "A", obj: "Put the events of a story in order.",
    stem: "Put these events in the order they happen in the story.",
    order: ["Mia paints the cart orange.", "Grandad tightens a bolt.", "Two carts zoom past Mia.", "A shiny cart spins onto the grass.", "Grandad waves his hat."],
    why: { "*": "Use the story's time words — holidays, the first Sunday of term, when the whistle blew, halfway down, when she climbed out — to check the order." },
    hints: ["Find each event in the story and note which paragraph it is in.", "Painting happened in the holidays, before race day."],
    u: "This story is told in time order, so the paragraph each event appears in shows when it happened.",
    s: "Paragraph 1: painting. Paragraph 3: the bolt, just before the race. Paragraph 4: two carts zoom past at the start. Paragraph 5: a cart spins halfway down. Paragraph 6: Grandad waves his hat at the end.",
    c: "Each event happens before the next one. ✓" },
  { n: 214, strand: "inference", lv: "f", passage: P, form: "A", obj: "Work out a character's feeling from what they do.",
    stem: "How did Grandad feel when Mia climbed out of the cart?",
    mc: ["proud and happy", "disappointed that she did not win", "worried that she was hurt", "cross about the brakes"], ans: "a",
    why: { b: "Mia did not win, but Grandad's actions do not show disappointment.", c: "Nothing in the story says Mia was hurt.", d: "He jokes about adding brakes next year; he is not cross." },
    hints: ["What was Grandad doing with his hat?", "What does 'grinning from ear to ear' tell you about a person's face?"],
    u: "The story does not name Grandad's feeling, so we use what he does and says.",
    s: "He was 'waving his hat in the air and grinning from ear to ear', and he called out 'Third place in a fruit crate!' He is proud of what Mia did with a simple cart.",
    c: "Waving, a big grin and an excited shout all point to the same feeling. ✓" },
  { n: 215, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Identify the main message of a story.",
    stem: "What is the main message of this story?",
    mc: ["You can do well without having the fanciest things.", "Billycarts are dangerous without brakes.", "Teenagers always win races.", "It is important to paint your cart a bright colour."], ans: "a",
    why: { b: "Grandad mentions brakes, but the story is about Mia doing well, not about danger.", c: "Two teenagers won this race, but the story does not say they always win.", d: "The colour is a small detail, not the message." },
    hints: ["Compare Mia's cart with the shiny carts.", "Which carts had trouble, and how did Mia go?"],
    u: "A main message is the big idea the whole story shows, not one small detail.",
    s: "Mia's cart 'looked small and plain', yet shiny carts crashed and she came third. Grandad celebrates: 'Third place in a fruit crate!' The story shows that a simple cart and steady effort can do well.",
    c: "The beginning (a plain cart), middle (fancy carts crash) and end (Grandad's pride) all fit this message. ✓" },
];
