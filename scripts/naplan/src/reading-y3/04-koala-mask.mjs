// Reading Y3 — passage 4 (procedure, easier). Written for Koala Study Mate; not from any NAPLAN or published text.
const P4 = {
  id: "y3-koala-mask", title: "How to Make a Paper Plate Koala Mask", kind: "procedure", level: "f",
  text: `What you need
• two paper plates
• grey paint and a paintbrush
• cotton wool balls
• black paper
• glue
• scissors
• a piece of elastic

What to do
1. Ask an adult to cut two eye holes in the middle of one paper plate.
2. Paint the back of that plate grey. Leave it to dry.
3. Draw two big round ears on the second plate. Cut them out and paint them grey.
4. When the ears are dry, glue fluffy cotton wool balls inside each one.
5. Cut a large oval nose out of the black paper. Glue it just below the eye holes.
6. Glue the ears to the top of the mask.
7. Make a small hole at each side of the mask and tie on the elastic.

Now put on your mask and have a koala day! But remember, real koalas sleep for up to 20 hours a day, so you might need a very long nap.`,
};

export default [
  { n: 41, strand: "purpose", lv: "f", passage: P4, obj: "Identify the purpose of a procedure.",
    stem: "Why was this text written?",
    mc: ["to tell you how to make a koala mask", "to tell a story about a koala", "to make you buy a koala mask", "to give facts about where koalas live"], ans: "a",
    why: { b: "A story has characters and events. This text has a list of things and numbered steps.", c: "The text shows you how to make a mask yourself. It is not selling anything.", d: "The text has only one fact about koalas, and it is about sleep, not where they live." },
    hints: ["Look at the title and the headings.", "What does a text with numbered steps help you do?"],
    u: "Think about what kind of text this is. The headings are 'What you need' and 'What to do'.",
    s: "The title starts with 'How to Make', and the numbered steps tell you what to do. This is a procedure: it tells you how to make something.",
    c: "If you followed the steps, you would end up with a koala mask. ✓" },
  { n: 42, strand: "structure", lv: "f", passage: P4, obj: "Put the steps of a procedure in order.",
    stem: "Put these steps in the order you would do them.",
    order: ["Paint the back of the plate grey.", "Glue cotton wool balls inside the ears.", "Glue the ears to the top of the mask.", "Tie on the elastic."],
    why: { "*": "Use the step numbers in the text: steps 2, 4, 6 and 7." },
    hints: ["Find each step in the 'What to do' list.", "Look at the number in front of each step."],
    u: "A procedure gives its steps in number order.",
    s: "Painting the plate is step 2. Gluing cotton wool is step 4. Gluing the ears on is step 6. Tying on the elastic is step 7.",
    c: "The order also makes sense: you put the elastic on last, when the mask is finished. ✓" },
  { n: 43, strand: "detail", lv: "f", passage: P4, obj: "Find a detail in a procedure.",
    stem: "What are the cotton wool balls used for?",
    mc: ["to make the ears look fluffy", "to make the nose", "to cover the eye holes", "to tie on the mask"], ans: "a",
    why: { b: "Step 5 says the nose is made from black paper.", c: "The eye holes stay open so you can see out.", d: "Step 7 says elastic is used to tie on the mask." },
    hints: ["Find the step that talks about cotton wool.", "Read step 4."],
    u: "Find the step that uses the cotton wool balls.",
    s: "Step 4 says: 'glue fluffy cotton wool balls inside each one.' 'Each one' means each ear.",
    c: "Real koalas have fluffy ears, so the cotton wool makes the mask look like a koala. ✓" },
  { n: 44, strand: "inference", lv: "y", passage: P4, obj: "Work out why a step is written in a certain way.",
    stem: "Why does step 1 say to **ask an adult** to cut the eye holes?",
    mc: ["Cutting holes in the middle of a plate is tricky, and scissors can be sharp.", "Adults have better paint than children.", "The adult will wear the mask.", "Children are not allowed to touch paper plates."], ans: "a",
    why: { b: "Step 1 is about cutting, not painting.", c: "The text says 'put on your mask' — the mask is for you.", d: "You use paper plates yourself in step 3." },
    hints: ["What do you need to do in step 1?", "Why might cutting in the middle of a plate be harder than cutting around the edge?"],
    u: "The text does not give the reason, so we use what we know about the step.",
    s: "Step 1 is cutting holes in the middle of a plate. To do that you have to poke the scissors through the plate, which is tricky and could hurt you. An adult can do it safely.",
    c: "Later steps you can do yourself, like cutting out ears from the edge of a plate. Only the hard cutting needs an adult. ✓" },
  { n: 45, strand: "purpose", lv: "a", passage: P4, obj: "Explain why a writer adds a sentence at the end of a procedure.",
    stem: "Why did the writer add the last sentence about koalas sleeping for up to 20 hours a day?",
    mc: ["to finish with a fun fact and a joke", "because it is the last step for making the mask", "to warn you that the mask will make you tired", "to explain why the mask needs to dry"], ans: "a",
    why: { b: "It is not numbered and it does not tell you to do anything to the mask. The steps end at number 7.", c: "Wearing a mask does not make you sleepy — the writer is joking.", d: "Drying is in steps 2 and 4. This sentence is about real koalas." },
    hints: ["Is the last sentence one of the numbered steps?", "Do you really need a 20-hour nap after wearing a mask?"],
    u: "Think about how the last sentence is different from the steps.",
    s: "The last sentence is not a step. It gives a true fact (koalas sleep a lot) and then makes a joke ('you might need a very long nap'). This makes the ending fun.",
    c: "The word 'But remember' and the silly nap idea show the writer is being playful, not giving an instruction. ✓" },
];
