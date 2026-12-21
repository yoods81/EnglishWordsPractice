// Reading Y3 — Test A, passage 4 (poster). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y3-a-walk-poster", title: "Walk to School Wednesday", kind: "ad/poster",
  text: `[A bright yellow poster. At the top is a drawing of children walking along a footpath with their school bags.]

WALK TO SCHOOL WEDNESDAY!
Every Wednesday in Term 1
Wattle Creek Primary School

Leave the car at home and put your best foot forward!

Why walk?
• Walking wakes up your body and your brain, so you are ready to learn.
• Fewer cars at the school gate means less traffic and cleaner air.
• It is a great time to chat with your friends and family.

Live too far away? No problem! Ask your family to park at Banksia Park and walk the last few blocks with you.

Every walker gets a stamp on their Walking Card. Collect ten stamps and win a free icy pole from the canteen!

Remember: always walk with an adult and cross at the crossing.`,
};

export default [
  { n: 241, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Identify the main purpose of a poster.",
    stem: "What is the **main** purpose of this poster?",
    mc: ["to get students to walk to school on Wednesdays", "to tell families where to park every day", "to sell icy poles at the canteen", "to teach students how to cross the road"], ans: "a",
    why: { b: "Banksia Park is only for families who live too far away, and only on Walk to School days.", c: "The icy pole is a prize for walking; the poster is not selling them.", d: "Crossing safely is a reminder at the end, not the main message." },
    hints: ["Read the big heading at the top.", "Which choice do all the parts of the poster help with?"],
    u: "The main purpose is the one big job the whole poster is doing.",
    s: "The heading is 'WALK TO SCHOOL WEDNESDAY!', the poster lists reasons to walk, and it offers a prize for walkers. All of it is trying to get students to walk to school on Wednesdays.",
    c: "The other choices are small parts that support this main message. ✓" },
  { n: 242, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in a poster.",
    stem: "What do you win when you collect **ten** stamps?",
    mc: ["a free icy pole", "a new school bag", "a Walking Card", "a ride to school"], ans: "a",
    why: { b: "A school bag is in the drawing, but it is not the prize.", c: "You get the Walking Card first; the stamps go on it.", d: "The poster is about walking, so a ride would not be a prize." },
    hints: ["Find the word 'stamps' on the poster.", "Read the sentence that starts 'Collect ten stamps'."],
    u: "The answer is written on the poster.",
    s: "The poster says: 'Collect ten stamps and win a free icy pole from the canteen!'",
    c: "The words 'ten stamps' and 'win' are in the same sentence. ✓" },
  { n: 243, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Understand a common saying in a text.",
    stem: "The poster says 'put your best foot forward'. What does this mean here?",
    mc: ["get going and give it your best try", "walk on only one foot", "wear your best shoes", "be first in the line"], ans: "a",
    why: { b: "This reads the words one by one. A saying means something different from its single words.", c: "Shoes are not mentioned on the poster.", d: "The poster is not about lines or being first." },
    hints: ["This is a saying. It does not mean exactly what the words say.", "What does the poster want you to do instead of taking the car?"],
    u: "A saying (an idiom) has a meaning that is different from the words on their own.",
    s: "'Put your best foot forward' means to start something and try your best. The poster uses it because it is about walking — your feet really do go forward!",
    c: "'Leave the car at home and give it your best try' fits the poster. ✓" },
  { n: 244, strand: "inference", lv: "a", passage: P, form: "A", obj: "Explain why a writer included a part of a persuasive text.",
    stem: "Why does the poster say 'Live too far away? No problem!'?",
    mc: ["to show that students who live far away can still join in", "to tell students who live far away to stay home", "because Banksia Park is next to the canteen", "to say that walking is a problem"], ans: "a",
    why: { b: "The poster wants everyone to join in, not stay home.", c: "The poster never says where Banksia Park is compared with the canteen.", d: "'No problem' means there is no problem — the poster says walking is good." },
    hints: ["Who might think they cannot walk to school?", "Read the sentence after 'No problem!'."],
    u: "Persuasive writers try to answer the reasons people might say no.",
    s: "Some families might think 'We live too far away to walk.' The poster answers this: park at Banksia Park and 'walk the last few blocks'. So even students who live far away can join in.",
    c: "This helps more students take part, which is what the poster wants. ✓" },
  { n: 245, strand: "detail", lv: "y", passage: P, form: "A", obj: "Find two reasons that are given in a persuasive text.",
    stem: "Which **two** reasons for walking are on the poster?",
    multi: ["Walking helps you get ready to learn.", "Walking is faster than going by car.", "Fewer cars means cleaner air.", "The canteen is closed on Wednesdays.", "You do not need to carry a school bag."], ans: ["a", "c"],
    why: { b: "The poster never says walking is faster.", d: "The canteen gives the icy pole prize, so it is not closed.", e: "The drawing shows children carrying their school bags." },
    hints: ["Look under the heading 'Why walk?'.", "Check each choice against the dot points."],
    u: "The reasons are listed under 'Why walk?'.",
    s: "Dot point 1: walking makes you 'ready to learn'. Dot point 2: fewer cars means 'less traffic and cleaner air'.",
    c: "Both choices match the dot points; the others are not on the poster. ✓" },
];
