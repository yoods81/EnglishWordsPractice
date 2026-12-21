// Reading Y7 — Test A, passage 5 (discussion). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-camp-phones", title: "Phones at School Camp: Yes or No?", kind: "discussion",
  text: `Every year, as the Year 7 camp draws near, the same question comes up in classrooms and kitchens: should students be allowed to bring their mobile phones? Some schools ban phones completely, while others let students keep them. Both sides have reasonable points to make.

**The case for phones**
Many parents feel more comfortable when they can contact their child directly. A short message at the end of the day — "Arrived safely, having fun" — can ease the worries of a family whose child is away from home for the first time.

Supporters also point out that phones are useful tools. Students can take photos of the bush walk, record the night sky through an astronomy app, or check a map. Some say that learning to use a phone sensibly in a new place is itself an important life skill.

**The case against phones**
On the other hand, many teachers argue that camp is a rare chance for students to switch off. Without screens, students talk to classmates they might not usually sit with, notice the bush around them and join in activities with their full attention.

There are practical problems, too. Phones can be lost, broken or dropped in the creek, and many campsites have weak reception or few places to charge. Teachers also worry that a homesick student who messages home at night may feel worse, not better, and that worried parents may then ring the camp at midnight.

Finally, some students say phones can make camp less kind. Photos taken without permission can be shared, and students who are left out of group chats may feel lonely even when surrounded by people.

**Finding a middle path**
In the end, a phone at camp is something of a double-edged sword. It can bring comfort and convenience, but it can also distract and divide. For this reason, a number of schools now choose a middle path: phones are packed in a labelled box when students arrive, teachers post daily photos for families on the school's website, and students can call home in an emergency through the camp staff. Each school community has to weigh up these arguments and decide what will work best for its own students.`,
};

export default [
  { n: 251, strand: "structure", lv: "y", passage: P, form: "A", obj: "Recognise how a discussion text is organised.",
    stem: "How is this text organised?",
    mc: ["It introduces a question, gives arguments for and against, then ends with a possible compromise.", "It tells the story of one student's camp from start to finish.", "It gives only reasons why phones should be banned.", "It lists the steps for packing for camp."], ans: "a",
    why: { b: "No single student's story is told; the text presents arguments.", c: "There is a whole section called 'The case for phones'.", d: "Packing is mentioned only briefly in the last paragraph; it is not a set of steps." },
    hints: ["Look at the headings.", "What happens in the first paragraph and in the last section?"],
    u: "The headings and the opening and closing paragraphs show how a text is organised.",
    s: "Paragraph 1 asks the question. 'The case for phones' and 'The case against phones' give both sides. 'Finding a middle path' ends with an approach some schools use.",
    c: "This is the typical structure of a discussion text: issue, two sides, conclusion. ✓" },
  { n: 252, strand: "detail", lv: "y", passage: P, form: "A", obj: "Locate two arguments for one side of a discussion.",
    stem: "Which **two** reasons are given **for** allowing phones at camp?",
    multi: ["Parents can feel less worried if they hear from their child.", "Students can use phones as tools, such as for photos or maps.", "Students talk more to classmates they don't usually sit with.", "Campsites often have weak reception.", "Teachers post daily photos online."], ans: ["a", "b"],
    why: { c: "This is an argument against phones: it happens 'without screens'.", d: "Weak reception is listed as a practical problem with phones.", e: "Daily photos are part of the middle path, which replaces students' own phones." },
    hints: ["Look only under the heading 'The case for phones'.", "Two paragraphs are in that section — one reason in each."],
    u: "A discussion text groups the arguments for each side. Find the right section first.",
    s: "Under 'The case for phones': parents 'feel more comfortable when they can contact their child', and 'phones are useful tools' for photos, the night sky or a map.",
    c: "Both choices come from the 'for' section; the others come from the 'against' or 'middle path' sections. ✓" },
  { n: 253, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Interpret an idiom from context.",
    stem: "The writer says a phone at camp is \"something of a **double-edged sword**\". What does this mean?",
    mc: ["It has both good and bad effects.", "It is dangerous and should be kept away from students.", "It can be used for two different games.", "It is twice as useful as other things students bring."], ans: "a",
    why: { b: "This reads 'sword' too literally; the writer is not saying phones are dangerous weapons.", c: "Games are not mentioned anywhere in the text.", d: "'Double' here refers to two sides, one good and one bad, not to being twice as useful." },
    hints: ["Read the sentence that comes straight after.", "A sword with two sharp edges can cut the enemy — and also the person holding it."],
    u: "An idiom is a saying whose meaning is not the same as its separate words.",
    s: "The next sentence explains: 'It can bring comfort and convenience, but it can also distract and divide.' A double-edged sword is something that helps and harms at the same time.",
    c: "This also sums up the two sections before it — the case for and the case against. ✓" },
  { n: 254, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Identify the purpose of the concluding section of a discussion.",
    stem: "What is the main purpose of the final section, **Finding a middle path**?",
    mc: ["to weigh up both sides and describe an approach that uses parts of each", "to prove that phones should be banned at every camp", "to tell students how to hide their phones from teachers", "to add a new argument for allowing phones"], ans: "a",
    why: { b: "The section says each school community has to 'decide what will work best'; it does not demand a ban everywhere.", c: "The text describes phones being collected in a box — the opposite of hiding them.", d: "It sums up the arguments already made rather than adding a new one." },
    hints: ["Read the first two sentences of the section.", "Does the middle path keep anything from the 'for' side? From the 'against' side?"],
    u: "The ending of a discussion usually draws the two sides together.",
    s: "It sums up — 'comfort and convenience' versus 'distract and divide' — and then describes schools that box phones (from the 'against' side) but post photos and allow emergency calls (meeting the 'for' side's worries).",
    c: "The final sentence leaves the decision to each school community, which fits a balanced ending. ✓" },
  { n: 255, strand: "inference", lv: "a", passage: P, form: "A", obj: "Infer a writer's position in a balanced text.",
    stem: "Which statement best describes the writer's own position?",
    mc: ["The writer presents both sides fairly and does not strongly argue for one.", "The writer strongly believes phones should always be allowed.", "The writer is a teacher who wants phones banned.", "The writer thinks parents worry too much."], ans: "a",
    why: { b: "The text gives just as much space to arguments against phones.", c: "The text reports what 'many teachers argue' but never says the writer is a teacher or demands a ban.", d: "Parents' worries are described with sympathy, not criticised." },
    hints: ["Does the writer ever say 'I think' or 'I believe'?", "Look at the first paragraph: 'Both sides have reasonable points to make.'"],
    u: "In a discussion text the writer usually stays balanced. Look for words that show — or don't show — a personal opinion.",
    s: "The writer says 'Both sides have reasonable points', gives a section to each side, and ends: 'Each school community has to weigh up these arguments'. There is no 'I believe' and no call to act.",
    c: "This is different from a persuasive text, which argues for one side. ✓" },
];
