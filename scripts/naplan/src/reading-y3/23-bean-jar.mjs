// Reading Y3 — Test A, passage 3 (procedure). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y3-a-bean-jar", title: "Grow a Bean in a Jar", kind: "procedure",
  text: `Watch a bean seed turn into a plant right before your eyes!

You will need:
• a clean glass jar
• a paper towel
• water
• two or three dried beans

What to do:
1. Fold the paper towel and push it into the jar so it lines the inside.
2. Slide the beans down between the paper towel and the glass, so you can see them.
3. Pour a little water into the bottom of the jar. The paper towel will soak it up. It should feel damp, not dripping.
4. Put the jar in a warm, bright spot, such as a windowsill.
5. Check your beans every day. Add a few drops of water if the paper towel starts to dry out.

What will happen?
After two or three days, a small root will poke out of each bean and grow down. A few days later, a green shoot will push up towards the light. When your plant has two or three leaves, ask an adult to help you plant it in a pot of soil.`,
};

export default [
  { n: 231, strand: "purpose", lv: "f", passage: P, form: "A", obj: "Identify the purpose of a procedure.",
    stem: "What is this text for?",
    mc: ["to tell you how to grow a bean in a jar", "to tell a story about a magic bean", "to explain why beans are good to eat", "to sell glass jars"], ans: "a",
    why: { b: "There are no characters or story events — just steps.", c: "The text never talks about eating beans.", d: "The jar is something you need, but nothing is for sale." },
    hints: ["Look at the headings: 'You will need' and 'What to do'.", "What does the title tell you?"],
    u: "The headings and numbered steps show what kind of text this is.",
    s: "It has a list of things you need and numbered steps to follow. That is a procedure — it tells you how to do something: grow a bean in a jar.",
    c: "The title says the same thing: 'Grow a Bean in a Jar'. ✓" },
  { n: 232, strand: "detail", lv: "y", passage: P, form: "A", obj: "Find the reason given for a step.",
    stem: "Why do the beans go between the paper towel and the glass?",
    mc: ["so you can see them", "so they stay dry", "so they get more sun", "so they do not fall out"], ans: "a",
    why: { b: "The paper towel is wet, so the beans will not stay dry.", c: "Sunlight comes from putting the jar in a bright spot (step 4), not from step 2.", d: "Step 2 does not say anything about the beans falling out." },
    hints: ["Read step 2 to the very end.", "Look for the word 'so'."],
    u: "The word 'so' often gives a reason.",
    s: "Step 2 says: 'Slide the beans down between the paper towel and the glass, so you can see them.'",
    c: "Through the glass you can watch the roots and shoots grow. ✓" },
  { n: 233, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Work out the meaning of a word from a clue nearby.",
    stem: "The paper towel 'should feel **damp**, not dripping.' What does 'damp' mean?",
    mc: ["a little bit wet", "very hot", "completely dry", "full of holes"], ans: "a",
    why: { b: "Step 3 is about water, not heat.", c: "You have just poured water in, so it cannot be completely dry.", d: "Nothing in step 3 is about holes." },
    hints: ["The step is about pouring water in.", "'Not dripping' means not too wet. So damp is wet, but how wet?"],
    u: "The words 'not dripping' are a clue: damp is wet, but less wet than dripping.",
    s: "Step 3 says to pour in 'a little water'. The towel soaks it up and feels damp — a little bit wet — but not so wet that water drips.",
    c: "Try it: 'It should feel a little bit wet, not dripping.' It makes sense. ✓" },
  { n: 234, strand: "structure", lv: "y", passage: P, form: "A", obj: "Put the steps of a procedure in order.",
    stem: "Put these steps in the order you do them.",
    order: ["Line the jar with the paper towel.", "Slide the beans in beside the glass.", "Pour a little water into the jar.", "Put the jar on a bright windowsill."],
    why: { "*": "Check the step numbers 1 to 4 in 'What to do'." },
    hints: ["Use the numbers in 'What to do'.", "You cannot slide the beans next to the paper towel until the towel is in the jar."],
    u: "In a procedure, the numbers tell you the order.",
    s: "Step 1: line the jar. Step 2: slide the beans in. Step 3: pour the water. Step 4: put the jar in a warm, bright spot.",
    c: "Each step gets the jar ready for the next one. ✓" },
  { n: 235, strand: "inference", lv: "a", passage: P, form: "A", obj: "Predict what would happen if a step was missed.",
    stem: "What would **most likely** happen if you skipped step 5 and the paper towel dried out completely?",
    mc: ["The beans would dry out and stop growing.", "The beans would grow faster.", "The roots would grow up instead of down.", "The leaves would come out first."], ans: "a",
    why: { b: "The text keeps telling you to keep the towel wet, so drying out would not help.", c: "Roots grow down; nothing in the text says water changes their direction.", d: "The text says the root comes first, then the shoot; it does not say dryness changes that." },
    hints: ["Why does step 5 tell you to add water if the towel dries out?", "What do seeds and plants need to grow?"],
    u: "The text does not say this directly. Use the steps as clues.",
    s: "Steps 3 and 5 both make sure the beans have water, and step 5 says to add more 'if the paper towel starts to dry out'. The beans need water to grow, so if the towel dried out completely they would most likely dry out and stop growing.",
    c: "This matches what plants need: water, warmth and light. ✓" },
];
