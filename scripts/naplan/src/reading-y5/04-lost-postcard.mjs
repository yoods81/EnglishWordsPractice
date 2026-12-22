// Reading Y5 — passage 4 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P4 = {
  id: "y5-lost-postcard", title: "The Postcard in Chapter Four", kind: "narrative", level: "y",
  text: `The book about lighthouses was the oldest one on the library shelf. Its spine was held together with yellowing tape, and the cover showed a red-and-white tower standing on a cliff. Ollie borrowed it anyway. He liked old things.

That night, as he turned to chapter four, something slipped out from between the pages and landed on his blanket. It was a postcard. On the front was the same red-and-white lighthouse. On the back, in neat, curly writing, someone had written:

Dear Nan,
Today we climbed all 112 steps to the top! I could see three islands and a pod of dolphins. Dad says I'm brave. I didn't tell him my knees were shaking.
Love, Ruthie

There was no stamp, and the date in the corner was from more than fifty years ago.

Ollie read it three times. Who was Ruthie? And why had she never posted it?

On Sunday he took the postcard to his grandmother's flat. Nana Ruth was making scones, and she wiped her floury hands on her apron before she took it from him. For a long moment she didn't say anything. Then she sat down very slowly at the kitchen table.

"Well, I never," she whispered. "I wrote this when I was ten. I used it as a bookmark, and then I took the book back to the library. I thought it was lost forever."

"So your nan never got it?" Ollie asked.

Nana shook her head. Then she smiled, found a pen, and wrote a new line at the bottom of the card: Found again by my grandson, Ollie.

"There," she said, standing it up against the sugar bowl. "Now it's finished."`,
};

export default [
  { n: 41, strand: "detail", lv: "f", passage: P4, obj: "Find a fact that is stated in a story.",
    stem: "Where did Ollie find the postcard?",
    mc: ["It fell out of the library book.", "It was in his grandmother's flat.", "It was stuck on the library shelf.", "It came in the mail with no stamp."], ans: "a",
    why: { b: "Ollie took the postcard to his grandmother's flat after he found it.", c: "The book was on the library shelf, but the postcard was inside the book.", d: "The postcard had no stamp because it was never posted. It did not come in the mail." },
    hints: ["Read paragraph 2.", "What 'slipped out from between the pages'?"],
    u: "The question asks where something was found. Find the moment Ollie first sees the postcard.",
    s: "Paragraph 2 says, 'as he turned to chapter four, something slipped out from between the pages … It was a postcard.' The pages belong to the library book.",
    c: "The title, 'The Postcard in Chapter Four', agrees. ✓" },
  { n: 42, strand: "inference", lv: "y", passage: P4, obj: "Use clues to work out who a character is.",
    stem: "Who is **Ruthie**, the writer of the postcard?",
    mc: ["Ollie's grandmother, when she was a girl", "Ollie's mother, when she was a girl", "the grandmother of Ollie's Nana", "the librarian who looks after the old books"], ans: "a",
    why: { b: "Ollie's mother is never mentioned in the story.", c: "Mixed up the writer and the reader. 'Dear Nan' is who the card was written to; Ruthie wrote it.", d: "The story does not mention a librarian." },
    hints: ["What is Ollie's grandmother's name?", "What does she say when she reads the card?"],
    u: "The story never says 'Ruthie is Nana', so we join clues together.",
    s: "Ollie's grandmother is called 'Nana Ruth' — Ruthie is a short, friendly form of Ruth. She also says, 'I wrote this when I was ten.' So Ruthie was Nana as a girl.",
    c: "The card was written more than fifty years ago, and a ten-year-old then would be a grandmother now. ✓" },
  { n: 43, strand: "vocab", lv: "y", passage: P4, obj: "Understand the meaning of a common saying.",
    stem: "Nana says, **'Well, I never.'** What does this tell you about her?",
    mc: ["She is very surprised.", "She has never seen a postcard before.", "She is cross with Ollie.", "She never writes letters."], ans: "a",
    why: { b: "Took the words literally. 'Well, I never' is a saying people use when they are amazed. Nana knows the card — she wrote it.", c: "Nana smiles and writes a kind line about Ollie, so she is not cross.", d: "Took the word 'never' literally. Nana wrote the postcard, so she did write letters." },
    hints: ["Look at what Nana does just before she says it.", "She sits down 'very slowly' and is quiet for a long moment."],
    u: "Some sayings do not mean exactly what their words say. Use the character's actions to work out the meaning.",
    s: "Before she speaks, Nana is silent 'for a long moment' and sits down 'very slowly'. Then she says she thought the card was 'lost forever'. 'Well, I never' shows she is amazed to see it again.",
    c: "Swap it for 'I can't believe it!' — the meaning still fits. ✓" },
  { n: 44, strand: "inference", lv: "y", passage: P4, obj: "Choose two clues that support an idea.",
    stem: "Which **two** clues show that the postcard was never sent?",
    multi: ["There was no stamp on it.", "The date was from more than fifty years ago.", "Ruthie used it as a bookmark and returned the book.", "It showed a red-and-white lighthouse.", "It was written in neat, curly writing."], ans: ["a", "c"],
    why: { b: "An old date shows the card is old, not that it was never posted.", d: "The picture on the front tells us nothing about whether it was posted.", e: "The handwriting tells us about the writer, not about posting." },
    hints: ["What does a postcard need before it can be posted?", "What does Nana say happened to the card?"],
    u: "We need clues that explain why the card did not reach 'Nan'.",
    s: "The text says 'There was no stamp' — a card needs a stamp to be posted. Nana says, 'I used it as a bookmark, and then I took the book back to the library.' So it stayed in the book.",
    c: "Ollie's question, 'So your nan never got it?', and Nana's shake of the head confirm it. ✓" },
  { n: 45, strand: "main-idea", lv: "a", passage: P4, obj: "Identify the central idea of a story.",
    stem: "Which sentence best describes what this story is **mostly** about?",
    mc: ["A lost postcard from long ago connects a boy with his grandmother's childhood.", "A girl is brave enough to climb all the steps of a lighthouse.", "Library books should be returned on time and kept in good condition.", "A boy learns how to make scones with his grandmother."], ans: "a",
    why: { b: "This is only what the postcard describes. The story is about Ollie finding the card many years later.", c: "The book is old, but the story never gives a lesson about returning books.", d: "Nana is making scones, but that is a small detail of the setting." },
    hints: ["Think about the beginning, the middle and the end of the story.", "What does Nana add to the card at the end, and why?"],
    u: "The main idea covers the whole story, not just one part of it.",
    s: "Ollie finds an old card, wonders who wrote it, and discovers it was his Nana's. She adds 'Found again by my grandson, Ollie' and says, 'Now it's finished.' The lost card links the past to the present and to the two of them.",
    c: "Every part of the story — finding, wondering, sharing — fits this sentence. ✓" },
];

export const examples = [
  { strand: "inference", lv: "y", title: "Working out a feeling from clues",
    stem: "Read the text.\n\nMia stared at the spelling test. She tapped her pencil on the desk, chewed her lip and kept looking at the clock.\n\nHow was Mia most likely feeling?",
    answer: "worried or nervous",
    steps: [["u", "The text does not name Mia's feeling, so we look at what she does and think about why someone might act like that."],
      ["s", "Tapping a pencil, chewing your lip and checking the clock are things people often do when they are worried. Put the clues together: Mia was most likely nervous about the test."],
      ["c", "Test another feeling: if Mia were bored, she might yawn, not chew her lip. 'Nervous' fits all three clues. ✓"]] },
];
