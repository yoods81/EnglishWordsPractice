// Reading Y9 — passage 3 (opinion / editorial). Written for Koala Study Mate; not from any NAPLAN or published text.
const P3 = {
  id: "y9-let-them-sleep", title: "Editorial: Let Them Sleep", kind: "persuasive", level: "f",
  text: `Every weekday morning, in kitchens across Australia, the same battle is fought. Alarms ring, parents call down the hallway, and teenagers who seem to have been bolted to their mattresses finally stagger out, grab a piece of toast and stumble to the bus stop. It is easy to blame laziness, late-night screens or poor habits. But the science tells a different story — and it is time our schools listened.

During adolescence, the body's internal clock shifts. Sleep researchers have found that the hormone that makes us drowsy is released around two hours later in teenagers than in younger children or adults. A fifteen-year-old who cannot fall asleep before eleven o'clock is not being difficult; they are being biologically normal. Yet most secondary schools still expect students to be seated and alert by half past eight, which means many teenagers are waking up in what is, for their bodies, the middle of the night.

The consequences are serious. Sleep-deprived students find it harder to concentrate, remember new information and manage their emotions. Studies in several countries have linked shorter sleep in teenagers with lower marks, more absences and even more car accidents among young drivers. When some schools overseas moved their start times later, attendance improved and students reported feeling less tired in class.

Critics raise practical objections. Buses would need new timetables, sport and part-time jobs would be pushed later into the afternoon, and parents who start work early might struggle with drop-offs. These concerns are real, but they are problems of convenience, not of principle. We adjust our clocks for daylight saving every year without complaint. Surely we can adjust a school timetable for our children's health.

Others argue that teenagers would simply stay up later if school started later. Yet the research suggests otherwise: in schools that made the change, students went to bed at roughly the same time but slept longer, because they could wake when their bodies were ready.

I have seen the difference myself. My nephew, who once had to be dragged out of bed, now attends a school that begins at 9.30, and he arrives at the breakfast table cheerful and talkative. That is the kind of transformation every family deserves.

No single change will fix every problem facing young people. But few reforms are as cheap, as simple or as strongly supported by evidence as this one. Our state education department should trial later start times in a group of secondary schools next year, measure the results carefully, and let the evidence decide. Our teenagers are not lazy. They are tired. It is time we stopped punishing them for it.`,
};

export default [
  { n: 31, strand: "main-idea", lv: "f", passage: P3, obj: "Identify the main contention of a persuasive text.",
    stem: "What is the writer's main argument?",
    mc: ["Secondary schools should start later because teenagers' body clocks make early starts harmful.", "Teenagers should spend less time on screens before bed.", "Parents need to be stricter about getting teenagers out of bed.", "Australia should stop using daylight saving."], ans: "a",
    why: { b: "The writer mentions screens only to dismiss them: 'the science tells a different story'.",
      c: "The writer argues the opposite — that teenagers are 'not lazy' and should not be punished for being tired.",
      d: "Daylight saving is used as a comparison to show timetables can change; the writer does not argue against it." },
    hints: ["Look at the first and last paragraphs. What does the writer want to happen?", "The last paragraph says what the education department 'should' do."],
    u: "The main argument (contention) is the position the whole editorial is trying to convince readers of.",
    s: "Paragraph 1 says 'it is time our schools listened'. Paragraph 2 explains teenagers' later body clocks. The last paragraph calls for a trial of 'later start times'. Everything supports later school starts.",
    c: "Each paragraph either gives a reason for later starts or answers an objection to them. ✓" },
  { n: 32, strand: "detail", lv: "f", passage: P3, obj: "Locate a fact used as evidence in a persuasive text.",
    stem: "According to paragraph 2, why might a fifteen-year-old be unable to fall asleep before eleven o'clock?",
    mc: ["The hormone that causes drowsiness is released later in teenagers.", "Teenagers use screens late at night.", "Teenagers are being deliberately difficult.", "Teenagers sleep in too long on weekends."], ans: "a",
    why: { b: "Screens are mentioned in paragraph 1 as something people blame — the writer says science gives a different explanation.",
      c: "The writer says the opposite: they are 'not being difficult; they are being biologically normal'.",
      d: "Weekends are not mentioned anywhere in the editorial." },
    hints: ["Find the word 'hormone' in paragraph 2.", "What happens 'two hours later' in teenagers?"],
    u: "Find the scientific explanation the writer gives in paragraph 2.",
    s: "'The hormone that makes us drowsy is released around two hours later in teenagers than in younger children or adults.'",
    c: "That is why the writer calls a late bedtime 'biologically normal'. ✓" },
  { n: 33, strand: "vocab", lv: "f", passage: P3, obj: "Interpret figurative language in a persuasive text.",
    stem: "The writer describes teenagers who 'seem to have been **bolted to their mattresses**'. What does this image suggest?",
    mc: ["They seem almost impossible to get out of bed.", "Their beds have been fixed to the floor.", "They are hiding in bed from their parents.", "They have been sent to bed as a punishment."], ans: "a",
    why: { b: "This takes the words literally. 'Seem to have been' tells us it is an exaggeration, not a real bolt.",
      c: "Nothing suggests hiding; the image is about how hard it is to move them.",
      d: "The scene is about the morning, when they need to get up, not about being sent to bed." },
    hints: ["What does a bolt do to something?", "The writer says they 'seem' to be bolted — is it real?"],
    u: "A bolt fixes something firmly in place. The writer uses it as an exaggeration (hyperbole).",
    s: "Teenagers are so hard to wake that it is as if they are fixed to the mattress. The next words — 'finally stagger out' — show how long it takes.",
    c: "This fits the 'battle' that parents fight every morning. ✓" },
  { n: 34, strand: "purpose", lv: "y", passage: P3, obj: "Evaluate the reliability of different kinds of evidence.",
    stem: "Which piece of evidence in the editorial is the **least reliable** support for the writer's argument?",
    mc: ["the story about the writer's nephew", "the research on when the sleep hormone is released", "the studies from several countries linking short sleep to lower marks", "the results from schools that moved their start times"], ans: "a",
    why: { b: "This is research by sleep scientists that applies to teenagers in general.",
      c: "Studies from several countries cover many students, which makes them stronger evidence.",
      d: "These results come from whole schools, measured by attendance — stronger than one person's story." },
    hints: ["Think about how many people each piece of evidence is based on.", "Which evidence comes from the writer's own family?"],
    u: "Evidence is more reliable when it is based on many people and measured carefully, not on one person's experience.",
    s: "The nephew story (paragraph 6) is about one boy, told by his own relative, with no measurement. He might be cheerful for many other reasons. All the other choices are research or results from many students.",
    c: "A personal story (anecdote) can make an argument feel real, but it is the weakest proof. ✓" },
  { n: 35, strand: "vocab", lv: "y", passage: P3, obj: "Identify language that a writer uses to dismiss an opposing view.",
    stem: "Tap the word the writer uses to make the critics' concerns seem **less important**.",
    hot: "These concerns are real, but they are problems of convenience, not of principle.", ans: "convenience",
    why: { "*": "Look for the word that labels the critics' concerns as small or minor.",
      real: "Saying the concerns are 'real' is a concession — the writer admits they exist before dismissing them.",
      principle: "'Principle' is what the writer says the concerns are NOT. The dismissive label is the other word.",
      problems: "'Problems' is a neutral word; it is the kind of problem that the writer belittles." },
    hints: ["The writer first agrees the concerns exist, then says what sort of problem they are.", "Is a problem of 'convenience' big or small?"],
    u: "Persuasive writers often admit a point (concession) and then dismiss it (rebuttal).",
    s: "'Convenience' suggests the problems are just about making life easier — buses and drop-offs — not about anything that really matters, like health.",
    c: "The next sentences compare them to changing clocks for daylight saving, which we do 'without complaint'. ✓" },
];
