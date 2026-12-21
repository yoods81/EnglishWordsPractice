// Reading Y3 — Test A, passage 5 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y3-a-drummer", title: "The Quiet Drummer", kind: "narrative",
  text: `Ruby had played the drums in her bedroom for a whole year, but no one at school knew. When Mr Tan said the school band needed a drummer for the end-of-year concert, Ruby's heart thumped harder than any drum.

"Anyone interested can try out at lunchtime on Friday," he said.

All week, Ruby practised after school until her arms ached. But on Friday, when she reached the music room, she saw three older kids waiting at the door. One of them was twirling drumsticks between his fingers like a magician. Ruby's feet stopped as if they were stuck in mud. She turned around and walked back to the playground.

That afternoon, her best friend Jai found her sitting alone under the big gum tree. "Mr Tan said only two people tried out," he told her. "He still hasn't found anyone who can keep the beat."

Ruby looked down at her hands. Then she stood up, brushed the leaves off her shorts and headed straight for the music room.

On the night of the concert, the hall was packed. When the band played its final song, the loudest cheer of all was for the drummer at the back.`,
};

export default [
  { n: 251, strand: "inference", lv: "y", passage: P, form: "A", obj: "Work out a character's feelings from a description.",
    stem: "'Ruby's heart thumped harder than any drum.' This shows that Ruby felt",
    mc: ["excited and nervous.", "bored and sleepy.", "angry with Mr Tan.", "sad about the concert."], ans: "a",
    why: { b: "A thumping heart is the opposite of bored or sleepy.", c: "Mr Tan just gave news; nothing shows Ruby was angry with him.", d: "Ruby wanted to be in the concert, so the news was not sad for her." },
    hints: ["When does your heart thump hard?", "Ruby loves drums, and now the band needs a drummer."],
    u: "Writers sometimes show a feeling through what happens in a character's body.",
    s: "Ruby has played drums for a year, so the news is exciting. A heart thumping very hard also happens when you are nervous. So she felt excited and nervous.",
    c: "Later she practises hard (excited) but stops at the door (nervous) — both feelings fit. ✓" },
  { n: 252, strand: "vocab", lv: "a", passage: P, form: "A", obj: "Understand a comparison (simile) in a story.",
    stem: "'Ruby's feet stopped **as if they were stuck in mud**.' What does this tell us?",
    mc: ["Ruby suddenly felt too nervous to keep going.", "The path to the music room was muddy.", "Ruby had hurt her feet.", "Ruby's shoes were too heavy."], ans: "a",
    why: { b: "This reads the words as real. The mud is only a comparison — the story never says it had rained.", c: "Nothing in the story says Ruby was hurt.", d: "Her shoes are not mentioned; the comparison is about how she felt." },
    hints: ["Is there really mud? 'As if' tells you it is a comparison.", "What did Ruby just see at the door?"],
    u: "'As if' compares two things. The writer is showing a feeling, not real mud.",
    s: "Ruby has just seen three older kids, one twirling drumsticks 'like a magician'. Feet stuck in mud cannot move. Ruby was so nervous she could not make herself go on — then she 'turned around'.",
    c: "The next sentence, 'She turned around and walked back', matches this meaning. ✓" },
  { n: 253, strand: "inference", lv: "a", passage: P, form: "A", obj: "Explain why a character changes what they do.",
    stem: "Why did Ruby head straight for the music room after talking to Jai?",
    mc: ["She found out the band still needed a good drummer.", "Mr Tan had asked Jai to bring her to the music room.", "She had left her drumsticks in the music room.", "The older kids had gone home."], ans: "a",
    why: { b: "Jai only passed on news; the story does not say Mr Tan sent for Ruby.", c: "Ruby's drums are at home; the story never says she left anything there.", d: "The story does not say where the older kids went." },
    hints: ["What news did Jai give Ruby?", "Read Jai's words again: 'He still hasn't found anyone…'"],
    u: "Something Jai said changed Ruby's mind. Find it.",
    s: "Jai said only two people tried out and Mr Tan 'still hasn't found anyone who can keep the beat'. Ruby had practised all week, so she knew she still had a chance — and she went straight to try out.",
    c: "Before Jai's news she sat alone; after it she stood up and went. ✓" },
  { n: 254, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Choose the sentence that best tells what a story is about.",
    stem: "Which sentence **best** tells what this story is about?",
    mc: ["A shy girl finds the courage to try out for the band.", "Some older kids are mean to Ruby at school.", "Jai teaches Ruby how to play the drums.", "Mr Tan plans a concert for the end of the year."], ans: "a",
    why: { b: "The older kids only wait at the door; they never speak to Ruby.", c: "Ruby already played the drums for a year. Jai only brings news.", d: "The concert is part of the story, but the story is about Ruby, not Mr Tan's planning." },
    hints: ["Who is the story mostly about?", "What is hard for Ruby, and what does she do in the end?"],
    u: "The main idea should fit the beginning, middle and end.",
    s: "At the start nobody knows Ruby plays. In the middle she is too nervous to try out. After Jai's news she goes back, and at the end she plays in the concert. It is about Ruby finding courage.",
    c: "This choice covers the whole story, not just one part. ✓" },
  { n: 255, strand: "inference", lv: "a", passage: P, form: "A", obj: "Use clues to work out something the story does not say.",
    stem: "The story does not say who 'the drummer at the back' was. Who was it **most likely**?",
    mc: ["Ruby", "the boy twirling drumsticks", "Jai", "Mr Tan"], ans: "a",
    why: { b: "He tried out, but afterwards Mr Tan 'still hasn't found anyone who can keep the beat' — so he did not get the job.", c: "Jai brings news about the try-outs, but he never tries out himself.", d: "Mr Tan was looking for a drummer for the band, so he is not the drummer." },
    hints: ["Who went to the music room near the end of the story?", "Why would the story end with the loudest cheer for this person?"],
    u: "Writers sometimes leave a clue instead of saying something directly.",
    s: "Ruby headed 'straight for the music room' to try out, and Mr Tan needed someone who could keep the beat. The story ends with a big cheer for the drummer, so it is most likely Ruby.",
    c: "The title 'The Quiet Drummer' also points to Ruby, who kept her drumming quiet. ✓" },
];
