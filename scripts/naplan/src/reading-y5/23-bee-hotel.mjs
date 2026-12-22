// Reading Y5 — Test A, passage 3 (procedure). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y5-bee-hotel", title: "How to Build a Native Bee Hotel", kind: "procedure",
  text: `Australia has more than 1500 kinds of native bees. Most of them live alone rather than in hives, and many lay their eggs in narrow tunnels in wood or hollow stems. A bee hotel gives these busy pollinators a safe place to nest, and it is easy to build.

**You will need**
• a clean, unpainted wooden box about 15 centimetres deep, with one open side
• bamboo canes or hollow plant stems
• a small saw (ask an adult to help)
• sandpaper
• a short length of wire for hanging

**Steps**
1. Ask an adult to cut the bamboo into pieces a little shorter than the depth of the box. Cut each piece so it has a solid joint at one end. Bees like tunnels that are closed at the back.
2. Rub the cut ends with sandpaper until they are smooth. Rough edges can tear a bee's delicate wings.
3. Pack the pieces into the box with the open ends facing out. They should fit so firmly that none slide out when the box is tipped.
4. Twist the wire around the box to make a hanger.
5. Hang the hotel about one metre off the ground, facing north-east so that it catches the morning sun. Bees need warmth to get moving each day.
6. Make sure there are plenty of flowers nearby, so your guests have food.

**Caring for your hotel**
Do not hang your bee hotel close to a bird feeder, because some birds eat bees. Check the hotel every few weeks. When you see a tunnel blocked with mud or chewed leaves, a bee has laid an egg inside and sealed the door. Leave it alone; a new bee will chew its way out in a few weeks or months.

A bee hotel will not make honey, but it will help the plants in your garden and your whole neighbourhood.`,
};

export default [
  { n: 231, strand: "structure", lv: "y", passage: P, form: "A", obj: "Put the steps of a procedure in order.",
    stem: "Put these steps in the order the text gives them.",
    order: ["Cut the bamboo into pieces.", "Sand the cut ends until they are smooth.", "Pack the pieces into the box.", "Make a hanger with the wire.", "Hang the hotel where it gets the morning sun."],
    why: { "*": "A procedure numbers its steps. Match each step to its number in the text: 1, 2, 3, 4 and 5." },
    hints: ["Each of these is one numbered step.", "You cannot sand the ends until the bamboo has been cut."],
    u: "In a procedure, the steps must be done in order, and the numbers show that order.",
    s: "Step 1: cut the bamboo. Step 2: sand the ends. Step 3: pack the box. Step 4: wire hanger. Step 5: hang it facing the morning sun.",
    c: "It makes sense: you prepare the pieces, fill the box, then hang it up last. ✓" },
  { n: 232, strand: "inference", lv: "y", passage: P, form: "A", obj: "Use information in a text to predict what would happen.",
    stem: "What would most likely happen if the bee hotel was hung in a cold, dark spot that never got any sun?",
    mc: ["Bees would find it hard to warm up, so they might not use it.", "Bees would start making honey there.", "The bamboo pieces would slide out of the box.", "Birds would be less likely to eat the bees."], ans: "a",
    why: { b: "The text says a bee hotel will not make honey.", c: "Pieces slide out only if they are packed loosely; sunlight has nothing to do with it.", d: "The text links birds to bird feeders, not to sunlight." },
    hints: ["Read Step 5 again.", "Why does the text say the hotel should catch the morning sun?"],
    u: "The text does not describe a dark spot, so use what it says about bees and sunshine.",
    s: "Step 5 says to face the hotel towards the morning sun because 'Bees need warmth to get moving each day.' In a cold, dark spot the bees could not warm up, so they would probably not nest there.",
    c: "The writer gives a reason for the sunny spot, and this answer follows from that reason. ✓" },
  { n: 233, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Work out the meaning of a word from the sentence around it.",
    stem: "\"Rough edges can tear a bee's **delicate** wings.\" What does 'delicate' mean?",
    mc: ["easily damaged", "very strong", "brightly coloured", "very noisy"], ans: "a",
    why: { b: "If the wings were strong, rough edges would not tear them.", c: "The sentence is about the wings tearing, not their colour.", d: "The sentence is about damage, not sound." },
    hints: ["What can rough edges do to the wings?", "Would something strong tear easily?"],
    u: "Use the rest of the sentence to work out the meaning.",
    s: "Rough edges 'can tear' the wings, so the wings must be thin and easily hurt. 'Delicate' means easily damaged.",
    c: "Try it: 'Rough edges can tear a bee's easily damaged wings.' The meaning fits. ✓" },
  { n: 234, strand: "purpose", lv: "a", passage: P, form: "A", obj: "Explain why a writer includes a particular sentence in a procedure.",
    stem: "Why does the writer include the sentence **\"Rough edges can tear a bee's delicate wings\"**?",
    mc: ["to explain why the sanding step is important", "to warn readers that bees might sting them", "to describe what native bees look like", "to explain why bees need flowers"], ans: "a",
    why: { b: "Stinging is not mentioned anywhere in the steps.", c: "The sentence is about damage to wings, not a description of the bee.", d: "Flowers are in Step 6, a different part of the text." },
    hints: ["Which step is this sentence part of?", "What does that step ask you to do to the cut ends?"],
    u: "Procedures sometimes give a reason after a step so the reader knows why it matters.",
    s: "The sentence comes straight after 'Rub the cut ends with sandpaper until they are smooth.' It tells the reader why smooth ends matter: bees crawl in and out, and rough edges could hurt them.",
    c: "If you skipped sanding, the danger in this sentence is what could happen. ✓" },
  { n: 235, strand: "detail", lv: "y", passage: P, form: "A", obj: "Find information that explains something a reader might see.",
    stem: "Mei checks her bee hotel and sees that one tunnel is blocked with mud. According to the text, what does this mean?",
    mc: ["A bee has laid an egg inside and sealed it.", "The tunnel is broken and needs to be replaced.", "A bird has filled the tunnel to catch bees.", "Rain has washed dirt into the tunnel."], ans: "a",
    why: { b: "The text says to leave it alone, not to replace it.", c: "Birds are mentioned only near bird feeders, not blocking tunnels.", d: "The text gives a different reason for the mud." },
    hints: ["Read the section 'Caring for your hotel'.", "Find the words 'blocked with mud'."],
    u: "The question asks you to use the text to explain what Mei sees.",
    s: "The text says: 'When you see a tunnel blocked with mud or chewed leaves, a bee has laid an egg inside and sealed the door.'",
    c: "The text then says a new bee will chew its way out later — so Mei should leave it alone. ✓" },
];
