// Reading Y3 — passage 5 (letter, year level). Written for Koala Study Mate; not from any NAPLAN or published text.
const P5 = {
  id: "y3-letter-to-nan", title: "A Letter to Nan", kind: "letter", level: "y",
  text: `Dear Nan,

Guess what? Last Friday our class went on an excursion to the museum in the city. We caught the train, and I sat next to my best friend, Ava.

The best part was the room full of giant animals that lived in Australia a very long time ago. There was an animal like a giant wombat, and it was as big as a car! It is called a diprotodon. I stood next to its skeleton, and it was much taller than me. Mr Tran took a photo, so I will show you when you visit.

We also touched a real rock from space. It felt cold and much heavier than it looked.

At lunch, a seagull tried to steal Ava's sandwich, but she shooed it away just in time. Everyone laughed, even Ava.

I was so tired on the train home that I nearly fell asleep on Ava's shoulder.

I miss you. Please come and stay soon so I can tell you everything again!

Love from,
Jonah`,
};

export default [
  { n: 51, strand: "purpose", lv: "y", passage: P5, obj: "Identify why a letter was written.",
    stem: "Why did Jonah write this letter?",
    mc: ["to tell Nan about his class excursion", "to ask Nan for a present", "to explain how to catch a train", "to make Nan go to the museum"], ans: "a",
    why: { b: "Jonah asks Nan to visit, but he never asks for a present.", c: "He mentions the train, but he does not explain how to catch one.", d: "He wants Nan to visit him so he can show her the photo, not to go to the museum herself." },
    hints: ["What does most of the letter talk about?", "Read the second paragraph: 'Guess what?'"],
    u: "Think about what most of the letter is about.",
    s: "Jonah starts with 'Guess what? Last Friday our class went on an excursion to the museum.' Then he tells Nan about the giant animals, the space rock, lunch and the train home. He is sharing news about his excursion.",
    c: "Almost every paragraph is about that one day out. ✓" },
  { n: 52, strand: "vocab", lv: "y", passage: P5, obj: "Work out the meaning of a phrase from the sentence around it.",
    stem: "Ava **shooed** the seagull **away**. What does this mean?",
    mc: ["She waved her arms to make it go away.", "She gave it some of her food.", "She threw her shoe at it.", "She took a photo of it."], ans: "a",
    why: { b: "The seagull tried to steal the sandwich, and she stopped it 'just in time', so she did not give it food.", c: "'Shooed' sounds like 'shoe', but it means to make an animal go away, usually by waving.", d: "Mr Tran took a photo of the skeleton, not the seagull." },
    hints: ["What was the seagull trying to do?", "Ava saved her sandwich 'just in time'. What did she need the seagull to do?"],
    u: "Use the sentence around 'shooed' to work out what Ava did.",
    s: "The seagull 'tried to steal Ava's sandwich, but she shooed it away just in time'. She made it leave before it got the sandwich. People often shoo a bird by waving their arms and saying 'Shoo!'",
    c: "Try it: 'she waved it away just in time.' The sentence still makes sense. ✓" },
  { n: 53, strand: "detail", lv: "f", passage: P5, obj: "Find a fact that is stated in a letter.",
    stem: "How did the class travel to the museum?",
    mc: ["by train", "by bus", "by car", "on foot"], ans: "a",
    why: { b: "Many classes go by bus, but Jonah says they caught the train.", c: "The diprotodon was as big as a car — they did not travel in one.", d: "The letter does not say they walked." },
    hints: ["Read paragraph 1 of the letter, just after 'Dear Nan'.", "Look for the word 'caught'."],
    u: "Find the sentence about how they got to the museum.",
    s: "Jonah writes: 'We caught the train.'",
    c: "Later he also writes about 'the train home', which agrees. ✓" },
  { n: 54, strand: "inference", lv: "y", passage: P5, obj: "Work out the reason for a character's feeling.",
    stem: "Why was Jonah so tired on the train home?",
    mc: ["He had a long, busy day at the museum.", "The train ride was boring.", "He had stayed up late the night before.", "Ava was singing to him."], ans: "a",
    why: { b: "Jonah does not say the train was boring. He is writing about how exciting the day was.", c: "The letter does not say anything about the night before.", d: "The letter never says Ava sang." },
    hints: ["Think about everything Jonah did that day.", "The letter does not say the reason. Use the clues."],
    u: "The letter does not give the reason, so use the clues.",
    s: "On one day Jonah caught a train to the city, looked at giant skeletons, touched a space rock, had lunch out and caught the train home. A long, busy day like that makes children tired.",
    c: "He gets tired on the way home, at the end of the day. ✓" },
  { n: 55, strand: "structure", lv: "y", passage: P5, obj: "Explain why a writer starts a new paragraph.",
    stem: "Why does Jonah start a new paragraph with the words **At lunch**?",
    mc: ["He is moving on to a different part of the day.", "He is starting a new letter.", "He is telling Nan the most important part.", "He is asking Nan a question."], ans: "a",
    why: { b: "It is the same letter — it ends with 'Love from, Jonah' after more paragraphs.", c: "Jonah says the best part was the giant animals, in an earlier paragraph.", d: "That paragraph tells what happened. There is no question in it." },
    hints: ["What is the paragraph before about? What is the 'At lunch' paragraph about?", "Writers often start a new paragraph when the time or topic changes."],
    u: "A new paragraph often shows a change of time, place or topic.",
    s: "The paragraph before is about touching the space rock in the museum. 'At lunch' tells us the time has changed, and the new paragraph tells a different event — the seagull.",
    c: "The next paragraph changes again, to the train home. Each paragraph is a new part of the day. ✓" },
];

export const examples = [
  { lv: "y", strand: "main-idea", title: "Finding the main idea",
    stem: "Read the text.\n\n\"Magpies build nests high in tall trees. In spring, the parents work hard to feed their chicks. They bring worms and beetles many times a day.\"\n\nWhat is the text mostly about?",
    answer: "How magpies look after their young.",
    steps: [["u", "The main idea is what the whole text is about, not just one sentence or one detail."],
      ["s", "Sentence 1: magpies build nests. Sentence 2: parents feed their chicks. Sentence 3: they bring food many times a day. Worms and beetles are only details. Every sentence is about how magpies care for their babies."],
      ["c", "Check: does 'How magpies look after their young' fit all three sentences? Nests, feeding, bringing food — yes. ✓"]] },
];
