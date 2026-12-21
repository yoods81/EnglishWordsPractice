// Reading Y5 — passage 5 (persuasive). Written for Koala Study Mate; not from any NAPLAN or published text.
const P5 = {
  id: "y5-bush-tucker-garden", title: "Why Our School Needs a Bush Tucker Garden", kind: "persuasive",
  text: `by Ana, Year 5 Student Representative

The empty patch of ground behind the canteen is the most boring place at our school. It is dusty in summer, muddy in winter and full of weeds all year round. I believe we should turn it into a bush tucker garden, and here is why.

First, a bush tucker garden would help us learn. Plants such as lemon myrtle, warrigal greens and finger limes have been used as food by Aboriginal and Torres Strait Islander peoples for thousands of years. Instead of only reading about these plants, we could grow them, smell them and, with the help of local Elders, learn how they are used.

Second, native plants suit our hot, dry summers. They need much less water than a lawn or a bed of roses. That means less work for our groundskeeper and a smaller water bill for the school.

Third, the garden would bring wildlife back. Last term our class counted birds in the playground for a science project. We saw only four kinds, and most of them were noisy miners. Native flowers would attract honeyeaters, butterflies and native bees.

Some people say a garden would cost too much. However, the Parents and Friends group has offered to run a sausage sizzle to raise money, and the local plant nursery has promised to donate twenty seedlings. All we need is permission and a few volunteers.

Imagine walking past the canteen and smelling lemon myrtle instead of dust. Please vote yes at the next school council meeting. Let's turn our most boring corner into our most interesting one.`,
};

export default [
  { n: 51, strand: "purpose", lv: "f", passage: P5, obj: "Identify the main purpose of a persuasive text.",
    stem: "What is Ana's **main purpose** for writing this text?",
    mc: ["to convince the school council to approve a bush tucker garden", "to explain how to grow lemon myrtle", "to tell a story about a bird count", "to complain about the food at the canteen"], ans: "a",
    why: { b: "Lemon myrtle is mentioned, but Ana never gives growing instructions.", c: "The bird count is one piece of evidence, not the reason for the whole text.", d: "The canteen is only mentioned to say where the empty patch is. Ana does not talk about its food." },
    hints: ["Read the first paragraph and the last paragraph.", "What does Ana ask people to do at the end?"],
    u: "A persuasive text tries to make the reader agree or act. The opening and closing usually show its purpose.",
    s: "Paragraph 1 says, 'I believe we should turn it into a bush tucker garden.' The last paragraph says, 'Please vote yes at the next school council meeting.' Ana wants the council to say yes to her idea.",
    c: "Every middle paragraph gives a reason for the garden, which supports this purpose. ✓" },
  { n: 52, strand: "structure", lv: "y", passage: P5, obj: "Identify a connective that introduces a counter-argument.",
    stem: "In this sentence, Ana answers people who disagree with her. Tap the word that shows she is about to **argue against** their point.",
    hot: "However, the Parents and Friends group has offered to run a sausage sizzle to raise money.", ans: "However",
    why: { "*": "Look for a joining word that signals 'but on the other hand'.", offered: "'offered' tells us what the group did, not that Ana is answering an argument.", raise: "'raise' is part of what the money plan is, not the signal word." },
    hints: ["The sentence before it says, 'Some people say a garden would cost too much.'", "Which word means 'but'?"],
    u: "Persuasive writers often state the other side's argument and then answer it. A connective such as 'however' signals the turn.",
    s: "Ana first writes what some people say: the garden would cost too much. 'However' then signals that she disagrees, and she explains how the money will be found.",
    c: "Swap 'However' for 'But' — the sentence still shows Ana answering the argument. ✓" },
  { n: 53, strand: "detail", lv: "y", passage: P5, obj: "Find a supporting reason in a persuasive text.",
    stem: "According to Ana, how would native plants save the school money?",
    mc: ["They need much less water than a lawn or roses.", "The plant nursery will donate twenty seedlings.", "The sausage sizzle will raise money for the garden.", "The groundskeeper would be paid less."], ans: "a",
    why: { b: "The donated seedlings help with setting up the garden, but this is not about native plants saving money over time.", c: "The sausage sizzle raises money; it does not save it, and it is not about native plants.", d: "Ana says there would be less work for the groundskeeper, not that anyone would be paid less." },
    hints: ["Find the paragraph that starts with 'Second'.", "What does Ana say about water?"],
    u: "The question is about native plants and money, so find the paragraph that links them.",
    s: "Paragraph 3 says native plants 'need much less water than a lawn or a bed of roses. That means … a smaller water bill for the school.'",
    c: "Less water used → smaller water bill → money saved. ✓" },
  { n: 54, strand: "vocab", lv: "y", passage: P5, obj: "Use context to work out the meaning of a phrase.",
    stem: "What does **bush tucker** mean in this text?",
    mc: ["food that comes from native Australian plants and animals", "a picnic eaten out in the bush", "a tool used for clearing weeds", "a type of native bird"], ans: "a",
    why: { b: "Guessed from the word 'bush'. The text is about growing plants that are food, not about eating outdoors.", c: "Weeds are mentioned, but a tool is never mentioned.", d: "Birds are in paragraph 4, but 'bush tucker' describes the garden's plants." },
    hints: ["Read paragraph 2 closely.", "What have lemon myrtle and finger limes been used as?"],
    u: "The writer gives clues to the meaning in the paragraph after the phrase is first used.",
    s: "Paragraph 2 says these plants 'have been used as food by Aboriginal and Torres Strait Islander peoples for thousands of years'. So bush tucker is native Australian food.",
    c: "A 'bush tucker garden' would be a garden of native food plants — that matches the whole text. ✓" },
  { n: 55, strand: "purpose", lv: "a", passage: P5, obj: "Explain why a writer includes a piece of evidence.",
    stem: "Why does Ana mention the **bird count** her class did last term?",
    mc: ["to give evidence that there is not much wildlife in the playground now", "to show that her class is good at science", "to explain what noisy miners like to eat", "to warn the council that the birds are too noisy"], ans: "a",
    why: { b: "Ana mentions the science project, but she is not trying to praise her class.", c: "The text never says what noisy miners eat.", d: "'Noisy' is part of the bird's name. Ana is not complaining about noise." },
    hints: ["Which reason is the bird count part of?", "Read the first sentence of paragraph 4."],
    u: "In persuasive writing, facts and examples are used as evidence to support a reason.",
    s: "Paragraph 4 starts, 'Third, the garden would bring wildlife back.' To show wildlife needs to come back, Ana gives a fact: her class 'saw only four kinds' of birds. This proves there is not much wildlife now.",
    c: "The next sentence says native flowers would attract more animals — the count sets up this point. ✓" },
];
