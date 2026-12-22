// Reading Y3 — passage 6 (persuasive, year level). Written for Koala Study Mate; not from any NAPLAN or published text.
const P6 = {
  id: "y3-veggie-garden", title: "Our School Needs a Veggie Garden", kind: "persuasive", level: "y",
  text: `Our school should have a vegetable garden, and here is why.

First, a garden helps us learn. When we plant seeds, we can measure how tall the plants grow and count how many beans we pick. That is maths and science outside the classroom!

Second, children who grow vegetables are more likely to eat them. My cousin's school has a garden, and now he loves snow peas. He used to say no to anything green on his plate.

Third, a garden is good for the planet. Food from our own garden does not need to travel to us in a truck. We could also put our fruit scraps from recess into a compost bin instead of the rubbish bin. The scraps would turn into rich soil for the garden.

Some people say a garden is too much work. But if every class looked after one garden bed, the jobs would be shared and nobody would have too much to do.

Let's ask the principal for a sunny corner of the playground. Our school will be healthier, greener and a lot more fun!`,
};

export default [
  { n: 61, strand: "purpose", lv: "y", passage: P6, obj: "Identify the purpose of a persuasive text.",
    stem: "What does the writer want readers to do?",
    mc: ["agree that the school should have a vegetable garden", "learn how to plant beans", "eat more snow peas", "visit the cousin's school"], ans: "a",
    why: { b: "Planting beans is one example of learning. The text does not give steps for planting.", c: "Snow peas are part of one reason. The whole text is about getting a garden.", d: "The cousin's school is only used as an example." },
    hints: ["Read the first sentence and the last paragraph.", "What is the writer asking for?"],
    u: "A persuasive text tries to make readers agree with an idea.",
    s: "The first sentence says: 'Our school should have a vegetable garden, and here is why.' The last paragraph asks readers to help get one: 'Let's ask the principal'.",
    c: "Every paragraph gives a reason for, or answers a worry about, the garden. ✓" },
  { n: 62, strand: "detail", lv: "y", passage: P6, obj: "Find reasons that a writer gives in a persuasive text.",
    stem: "Which **two** reasons does the writer give for having a garden?",
    multi: ["It helps children learn.", "Vegetables are cheaper than lunch from the canteen.", "Children are more likely to eat vegetables they grow.", "It would make the playground bigger.", "The principal has asked for one."], ans: ["a", "c"],
    why: { b: "This might be true, but the writer never talks about the canteen or prices.", d: "The garden would use part of the playground, not make it bigger.", e: "The writer wants to ask the principal — the principal has not asked for a garden." },
    hints: ["Look for the words First, Second and Third.", "Check each choice against the text."],
    u: "The writer uses First, Second and Third to start each reason.",
    s: "'First, a garden helps us learn.' 'Second, children who grow vegetables are more likely to eat them.' (The third reason, about the planet, is not one of the choices.)",
    c: "Both answers match the first sentence of paragraphs 2 and 3. ✓" },
  { n: 63, strand: "main-idea", lv: "y", passage: P6, obj: "Identify the main idea of a persuasive text.",
    stem: "Which sentence from the text best tells the writer's main idea?",
    mc: ["Our school should have a vegetable garden, and here is why.", "That is maths and science outside the classroom!", "My cousin's school has a garden, and now he loves snow peas.", "Some people say a garden is too much work."], ans: "a",
    why: { b: "This sentence is about one reason — learning — not the whole text.", c: "This is an example that supports the second reason.", d: "This is what other people think. The writer disagrees with it." },
    hints: ["Which sentence could be a title for the whole text?", "In a persuasive text, the main idea is often stated at the start."],
    u: "The main idea is the big point the whole text is trying to make.",
    s: "The first sentence tells us the writer's opinion: the school should have a garden. All the other paragraphs give reasons for it.",
    c: "The other three sentences each come from only one paragraph. ✓" },
  { n: 64, strand: "vocab", lv: "y", passage: P6, obj: "Work out the meaning of a word from the text.",
    stem: "What is a **compost bin**?",
    mc: ["a bin where food scraps slowly turn into soil", "a bin for plastic bottles", "a box for carrying lunch", "a truck that takes food to shops"], ans: "a",
    why: { b: "A recycling bin is for bottles. The text says fruit scraps go in the compost bin.", c: "Lunch boxes hold food you eat, not scraps you throw out.", d: "The truck is in the sentence before. It is not the compost bin." },
    hints: ["What goes into the compost bin?", "Read the sentence after 'compost bin'."],
    u: "The sentences around the word give clues.",
    s: "Paragraph 4 says we could 'put our fruit scraps … into a compost bin instead of the rubbish bin'. The next sentence says: 'The scraps would turn into rich soil.' So a compost bin is where scraps turn into soil.",
    c: "That is why a compost bin would help a garden: it makes soil. ✓" },
  { n: 65, strand: "structure", lv: "a", passage: P6, obj: "Explain why a persuasive writer includes another point of view.",
    stem: "Why does the writer include the sentence **Some people say a garden is too much work**?",
    mc: ["to show a worry some people have, and then answer it", "to agree that the school should not have a garden", "to give a fourth reason for having a garden", "to tell a story about people working"], ans: "a",
    why: { b: "The next sentence starts with 'But', and the writer still wants the garden.", c: "This is a reason against a garden, not for one. The writer's reasons are First, Second and Third.", d: "There is no story in this paragraph — it is about an idea." },
    hints: ["Read the very next sentence. What word does it start with?", "Is 'too much work' a good thing or a bad thing about a garden?"],
    u: "Persuasive writers sometimes mention what the other side thinks.",
    s: "'Too much work' is a reason someone might say no. The writer then says, 'But if every class looked after one garden bed, the jobs would be shared.' The writer brings up the worry so they can show it is not a big problem.",
    c: "Answering a worry makes the argument stronger, and the writer still asks for the garden in the last paragraph. ✓" },
];
