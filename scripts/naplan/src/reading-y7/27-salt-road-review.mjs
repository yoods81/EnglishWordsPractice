// Reading Y7 — Test A, passage 7 (review of an invented novel). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-salt-road-review", title: "Book Review: The Salt Road", kind: "review",
  text: `The Salt Road by Harriet Lune · Ages 11–14 · 4 stars out of 5

Some books grab you by the collar on page one. The Salt Road takes a quieter approach: it simply sits down beside you, starts talking, and before you know it, three hours have disappeared.

The novel follows thirteen-year-old Odette Marr, who lives with her aunt in a dusty town on the edge of a dry salt lake in outback South Australia. When a battered postcard arrives, addressed to a brother Odette never knew she had, she sets off across the lake on an old bicycle to find him. What begins as a simple journey soon becomes something larger, as Odette discovers that the people she trusts most have not always told her the truth.

Lune's greatest strength is her setting. The salt lake is almost a character in its own right: blinding white at noon, pink at sunset, and eerily silent at night, when the stars seem close enough to touch. I have never visited a place like this, yet after reading the book I felt I could find my way across it.

Odette herself is a wonderful creation. She is stubborn, funny and sometimes plain wrong, which makes her far more believable than the flawless heroes of many adventure stories. Her conversations with the grumpy old mechanic who helps her fix her bike are the highlight of the book, and they had me laughing out loud.

That is not to say the novel is without faults. The middle chapters meander, with several long scenes in which Odette waits, worries and repeats thoughts the reader has already heard. Some readers may be tempted to skip ahead. The ending, by contrast, feels rushed: a mystery that took two hundred pages to build is solved in about ten, and one or two loose threads are never tied up at all.

Even so, these are small cracks in a strong piece of work. The Salt Road is a thoughtful, beautifully written story about family, honesty and the courage it takes to ask difficult questions. Readers who want non-stop action may grow restless, but anyone who enjoys a story they can sink into — and who doesn't mind a slow stretch or two — will find a great deal to love.

I finished the last page and immediately turned back to the first. I can think of no higher praise.`,
};

export default [
  { n: 271, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Identify a reviewer's overall judgement.",
    stem: "What is the reviewer's overall opinion of The Salt Road?",
    mc: ["It is a very good book, even though it has a few weaknesses.", "It is a poor book with only a few good parts.", "It is a perfect book with no faults at all.", "It is a book that only adults will enjoy."], ans: "a",
    why: { b: "The reviewer gives it 4 stars and calls the faults 'small cracks in a strong piece of work'.", c: "A whole paragraph lists faults: the slow middle and rushed ending.", d: "The review lists the book for 'Ages 11–14'." },
    hints: ["Check the star rating at the top.", "Read the first sentence of the second-last paragraph."],
    u: "A reviewer's overall opinion takes into account both praise and criticism.",
    s: "The book gets '4 stars out of 5'. The reviewer praises the setting and Odette, criticises the middle and ending, then sums up: 'these are small cracks in a strong piece of work'.",
    c: "The final line — 'I can think of no higher praise' — confirms a very positive view. ✓" },
  { n: 272, strand: "vocab", lv: "a", passage: P, form: "A", obj: "Use context to work out the meaning of an unfamiliar word.",
    stem: "\"The middle chapters **meander**.\" What does 'meander' mean here?",
    mc: ["wander slowly without a clear direction", "become very exciting", "are too short to understand", "describe a river"], ans: "a",
    why: { b: "The rest of the sentence describes Odette waiting and repeating thoughts — the opposite of exciting.", c: "The problem is that they drag on, not that they are short.", d: "'Meander' can describe how a river winds, but here it describes chapters." },
    hints: ["Read the rest of the sentence after 'meander'.", "Why might some readers be 'tempted to skip ahead'?"],
    u: "When you meet an unfamiliar word, the sentences around it often explain it.",
    s: "The reviewer says there are 'several long scenes in which Odette waits, worries and repeats thoughts'. Chapters like that drift along slowly without moving the story forward — they meander.",
    c: "This fits the next sentence: readers 'may be tempted to skip ahead'. ✓" },
  { n: 273, strand: "detail", lv: "a", passage: P, form: "A", obj: "Locate two specific criticisms in a review.",
    stem: "Which **two** criticisms of the book does the reviewer make?",
    multi: ["The ending is solved too quickly.", "The middle of the book is slow and repetitive.", "Odette is too perfect to be believable.", "The setting is hard to imagine.", "The mechanic's scenes are boring."], ans: ["a", "b"],
    why: { c: "The reviewer says the opposite: Odette is 'sometimes plain wrong', which makes her 'far more believable'.", d: "The setting is praised as Lune's 'greatest strength'.", e: "Those conversations are called 'the highlight of the book'." },
    hints: ["Find the paragraph that begins 'That is not to say…'.", "Some choices turn the reviewer's praise upside down."],
    u: "Reviews mix praise with criticism. Find the part where the reviewer turns to faults.",
    s: "The paragraph beginning 'That is not to say the novel is without faults' says 'The middle chapters meander' with repeated thoughts, and 'The ending … feels rushed', solved 'in about ten' pages.",
    c: "The other three choices reverse things the reviewer praised. ✓" },
  { n: 274, strand: "inference", lv: "a", passage: P, form: "A", obj: "Infer the intended reader of a recommendation.",
    stem: "Which reader would the reviewer be **most** likely to recommend this book to?",
    mc: ["someone who enjoys thoughtful stories with strong characters and settings", "someone who only likes fast, non-stop action", "someone looking for a true story about South Australia", "someone who wants a short book to read in ten minutes"], ans: "a",
    why: { b: "The reviewer warns that readers 'who want non-stop action may grow restless'.", c: "The book is a novel, and the main character and events are invented.", d: "The reviewer says three hours 'disappeared' while reading, and the mystery takes 'two hundred pages to build'." },
    hints: ["Re-read the second-last paragraph.", "Who 'may grow restless', and who 'will find a great deal to love'?"],
    u: "Reviews often say, directly or indirectly, who would enjoy a book.",
    s: "The reviewer says 'anyone who enjoys a story they can sink into … will find a great deal to love', and praises the characters and setting most. A reader who likes thoughtful, character-driven stories is the best match.",
    c: "The same paragraph warns off action-only readers, so the other main option is ruled out. ✓" },
  { n: 275, strand: "structure", lv: "a", passage: P, form: "A", obj: "Explain how a review's opening and closing are linked.",
    stem: "How does the final paragraph connect with the opening of the review?",
    mc: ["Both show how the book quietly draws readers in so they keep reading.", "Both describe the book's slow middle chapters.", "Both give the book's star rating.", "Both explain what happens at the end of the story."], ans: "a",
    why: { b: "The slow middle is described in the paragraph about faults, not at the start or end.", c: "The star rating is only at the very top, above the opening paragraph.", d: "The reviewer never reveals how the mystery is solved." },
    hints: ["What does the opening say happens to the reader's time?", "What did the reviewer do right after finishing the book?"],
    u: "Writers often 'bookend' a text: the ending echoes the beginning so the piece feels complete.",
    s: "The opening says the book 'sits down beside you' and 'three hours have disappeared'. The ending says the reviewer 'immediately turned back to the first' page. Both show the book's quiet power to keep you reading.",
    c: "The closing line 'I can think of no higher praise' rounds off the review where it began — with the reading experience. ✓" },
];
