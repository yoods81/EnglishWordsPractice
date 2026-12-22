// Reading Y5 — passage 3 (procedure). Written for Koala Study Mate; not from any NAPLAN or published text.
const P3 = {
  id: "y5-worm-farm", title: "How to Set Up a Worm Farm", kind: "procedure", level: "f",
  text: `A worm farm turns kitchen scraps into rich food for your garden. Compost worms do most of the work, and they are easy to look after if you follow these steps.

You will need:
• two plastic tubs that stack, with a lid (the top tub needs small holes drilled in its base)
• shredded newspaper
• a bucket of water
• a handful of garden soil
• about 500 compost worms from a garden centre (ordinary garden earthworms will not survive in a worm farm)
• fruit and vegetable scraps

Steps
1. Choose a shady spot. Worms do not like heat or bright light, so keep the farm out of the afternoon sun.
2. Stand the tub with holes on top of the other tub. The bottom tub will catch the liquid that drips through.
3. Soak the shredded newspaper in the bucket, then squeeze it until it feels like a damp sponge. Spread it in the top tub to make bedding about ten centimetres deep.
4. Sprinkle the soil over the bedding and gently add the worms. Put the lid on and leave them alone for a few days to settle in.
5. Feed the worms a small amount of chopped scraps. Bury the food under the bedding so it does not attract flies.
6. Check the farm once a week. If food from last week is still there, you are feeding the worms too much.

Tips
• Do not feed worms meat, dairy food, onions or citrus peel.
• After a few months, the bottom tub will hold a dark liquid. Mix one cup of it with ten cups of water and pour it on your plants.`,
};

export default [
  { n: 31, strand: "detail", lv: "f", passage: P3, obj: "Find a reason that is stated in a procedure.",
    stem: "Why should the worm farm be kept in a shady spot?",
    mc: ["Worms do not like heat or bright light.", "Flies cannot find a farm in the shade.", "The liquid drips through faster in the shade.", "Garden earthworms live in shady places."], ans: "a",
    why: { b: "The text keeps flies away by burying the food (step 5), not by choosing shade.", c: "The text does not link shade with the liquid.", d: "The text says garden earthworms will not survive in a worm farm, and it does not mention where they live." },
    hints: ["Find the step that talks about a shady spot.", "Read the whole of step 1."],
    u: "Procedures often give a reason after an instruction. Look for the word 'so' or 'because'.",
    s: "Step 1 says, 'Choose a shady spot. Worms do not like heat or bright light, so keep the farm out of the afternoon sun.'",
    c: "The reason comes straight after the instruction in step 1. ✓" },
  { n: 32, strand: "purpose", lv: "f", passage: P3, obj: "Explain why a procedure uses a numbered list.",
    stem: "Why are the steps written as a **numbered list**?",
    mc: ["so the reader does each step in the right order", "to show how many worms you need", "to make the text look longer", "to tell the story of one worm farm"], ans: "a",
    why: { b: "The number of worms is in the 'You will need' list, not shown by the step numbers.", c: "Writers use lists to make instructions clearer, not longer.", d: "A procedure tells you how to do something. It is not a story." },
    hints: ["What would happen if you added the worms before the bedding?", "Numbers 1, 2, 3 … tell you what comes first and next."],
    u: "A procedure is a text that tells you how to do something. Its layout helps the reader follow it.",
    s: "Some steps must happen before others — you need bedding (step 3) before you add the worms (step 4). Numbering the steps shows the order to follow.",
    c: "Following steps 1 to 6 in order sets up the farm correctly. ✓" },
  { n: 33, strand: "structure", lv: "f", passage: P3, obj: "Identify a command verb in a procedure.",
    stem: "Procedures use 'bossy' verbs that tell you what to do. Tap the **bossy verb** in this sentence from step 5.",
    hot: "Bury the food under the bedding so it does not attract flies.", ans: "Bury",
    why: { "*": "Look for the word at the start of the sentence that tells the reader what to do.", food: "'food' is a noun — it names a thing, not an action.", attract: "'attract' is an action, but it is what the food might do, not what the reader is told to do.", bedding: "'bedding' is a noun — it names the newspaper layer." },
    hints: ["Bossy verbs usually come at the start of an instruction.", "Which word tells you the action to do with the food?"],
    u: "Instructions start with a command (bossy) verb, such as mix, spread or choose.",
    s: "The sentence tells the reader to 'Bury' the food. That is the action you must do.",
    c: "Other steps begin the same way: 'Choose', 'Stand', 'Soak', 'Feed', 'Check'. ✓" },
  { n: 34, strand: "inference", lv: "y", passage: P3, obj: "Apply information from a procedure to a new situation.",
    stem: "Jai checks his worm farm and finds that last week's scraps are still there. What should he do?",
    mc: ["Give the worms smaller amounts of food.", "Add more worms to eat the food.", "Move the worm farm into the sun.", "Feed the worms some meat instead."], ans: "a",
    why: { b: "This sounds sensible, but the text does not say to add worms. It says leftover food means you are feeding too much.", c: "Step 1 says worms do not like heat or bright light.", d: "The tips say not to feed worms meat." },
    hints: ["Read step 6 again.", "If there is too much food, what should change?"],
    u: "The text does not mention Jai, so match his problem to a step that describes it.",
    s: "Step 6 says, 'If food from last week is still there, you are feeding the worms too much.' Jai's scraps are still there, so he should feed them less.",
    c: "Step 5 also says to feed 'a small amount' of scraps. ✓" },
  { n: 35, strand: "inference", lv: "a", passage: P3, obj: "Link two parts of a procedure to explain a reason that is not stated.",
    stem: "Why does the top tub need **small holes** in its base?",
    mc: ["so liquid can drip through into the bottom tub", "so sunlight can reach the worms", "so the worms can crawl out into the garden", "so you can see how many worms there are"], ans: "a",
    why: { b: "Step 1 says worms do not like bright light, so letting light in would not help.", c: "The bottom tub is under the top tub, not the garden, so the worms cannot crawl into the garden.", d: "The text never asks you to count the worms through the base." },
    hints: ["The holes are mentioned in the 'You will need' list. What does step 2 say happens below the top tub?", "What does the bottom tub catch?"],
    u: "The text does not say why the holes are needed. We put two parts of it together.",
    s: "The list says the top tub 'needs small holes drilled in its base'. Step 2 says, 'The bottom tub will catch the liquid that drips through.' Liquid can only drip through the top tub if it has holes.",
    c: "The tips say the bottom tub later holds a dark liquid — it got there through the holes. ✓" },
];
