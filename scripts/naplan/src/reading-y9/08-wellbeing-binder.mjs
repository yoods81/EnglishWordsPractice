// Reading Y9 — passage 8 (satirical news piece). Written for Koala Study Mate; not from any NAPLAN or published text.
// The school and all people are invented.
const P8 = {
  id: "y9-wellbeing-binder", title: "School Solves Stress With More Paperwork", kind: "recount", level: "a",
  text: `BANKSIA RIDGE — In a move described by the principal as "bold, visionary and fully compliant", Banksia Ridge Secondary College has announced that student stress will be eliminated by the end of Term 2.

The plan follows a survey last year which found that 78 per cent of students felt "overwhelmed by workload". The school's Wellbeing Taskforce, which met eleven times over the holidays, responded swiftly. From next week, every student will complete a forty-page Weekly Wellbeing Questionnaire, due each Friday at 8 am sharp. Late submissions will lose marks.

"We need data," explained the Taskforce chair, holding up a laminated chart. "You can't fix what you can't measure. And now we will be measuring constantly."

To make room for the questionnaire, the school has cancelled its lunchtime clubs, including the chess club, the garden club and the junior band, which the Taskforce described as "unstructured activities with unclear outcomes". Students will instead attend a compulsory lunchtime seminar called Finding Time for Yourself.

The school's popular Mindfulness Minute, previously a quiet pause at the start of each lesson, has also been upgraded. Students will now be assessed on their calmness using a five-point rubric, and those who fail to reach Level 3 ("Visibly Serene") will be offered after-school catch-up calm sessions. A Year 8 student, who asked not to be named because he did not have time to be interviewed, said the changes had already made him "much more aware of how stressed I am".

Teachers have welcomed the reforms. "Before, I only had to mark essays," said one maths teacher, who was completing her own staff wellbeing log while being interviewed. "Now I can also mark how students feel about the essays. It's very efficient."

Parents have received a letter explaining the program, along with a short twelve-page form asking them to rate their child's stress levels on a scale of 1 to 10. A reminder about the form was sent two hours later, followed by a second reminder and a survey asking parents how they felt about the reminders.

Not everyone is convinced. A small group of Year 10 students has started meeting under the big fig tree at lunch to kick a footy, talk and do nothing in particular. The Taskforce has expressed concern about the group, which it says is "operating without clear wellbeing goals". Early reports suggest its members are the calmest students in the school.

The principal remains confident. "By the end of term, we will have a complete picture of student wellbeing," she said. "It will be in a binder. A very large binder." She paused. "We may need a bigger room."`,
};

export default [
  { n: 81, strand: "purpose", lv: "y", passage: P8, obj: "Identify the purpose of a satirical text.",
    stem: "What is the main purpose of this piece?",
    mc: ["to use humour to criticise responses to stress that add paperwork instead of real help", "to report accurately on a real school's new wellbeing program", "to persuade students to fill in wellbeing surveys on time", "to explain how schools measure student stress"], ans: "a",
    why: { b: "The details are deliberately absurd — a forty-page weekly questionnaire, 'catch-up calm sessions' — so this is not straight reporting.",
      c: "The piece makes the questionnaires look ridiculous; it is not encouraging students to complete them.",
      d: "It mentions measurement only to mock it ('now we will be measuring constantly')." },
    hints: ["Is the piece meant to be taken literally? Look for details that are exaggerated.", "Who or what is being made fun of?"],
    u: "Satire uses exaggeration and irony to criticise something. It often looks like a real news report.",
    s: "Each 'solution' makes stress worse: cancelling clubs, grading calmness, sending reminders about reminders. The writer exaggerates these to show that more forms and measuring do not help students — the relaxed group under the fig tree does better without any of it.",
    c: "The news-style opening ('BANKSIA RIDGE —') and quotes from officials are a typical satirical disguise. ✓" },
  { n: 82, strand: "inference", lv: "a", passage: P8, obj: "Explain situational irony in a satirical text.",
    stem: "A Year 8 student 'asked not to be named because he did not have time to be interviewed'. Why is this detail ironic?",
    mc: ["A program meant to reduce stress has made him too busy even to talk to a reporter.", "He is shy and does not like talking to reporters.", "He wants to keep his good results a secret.", "He is a member of the Wellbeing Taskforce."], ans: "a",
    why: { b: "Shyness is a possible real-world reason, but the text gives a different one: he 'did not have time'.",
      c: "Nothing mentions his results; the point is his lack of time.",
      d: "He is a Year 8 student, not on the Taskforce, which is run by staff." },
    hints: ["What is the program supposed to do for students?", "What does his lack of time suggest about the program?"],
    u: "Situational irony is when the result is the opposite of what was intended.",
    s: "The program aims to eliminate stress, yet one student is now so busy he cannot spare time for an interview. His comment — that he is 'much more aware of how stressed I am' — adds to the joke.",
    c: "The irony works because the program produces the very problem it claims to solve. ✓" },
  { n: 83, strand: "vocab", lv: "a", passage: P8, obj: "Analyse how jargon is used for satirical effect.",
    stem: "The Taskforce describes the chess club, garden club and junior band as '**unstructured activities with unclear outcomes**'. What does this language reveal?",
    mc: ["It uses official-sounding jargon to dismiss activities that actually help students relax.", "It shows that the clubs were badly organised and had no teachers.", "It proves the Taskforce has carefully studied the clubs.", "It explains that the clubs will start again next term."], ans: "a",
    why: { b: "The writer gives no evidence the clubs were badly run; the phrase reflects the Taskforce's narrow view, not the clubs' quality.",
      c: "The Taskforce cancels the clubs to 'make room' for a questionnaire — a sign of poor judgement, not careful study.",
      d: "Nothing says the clubs will return." },
    hints: ["Would a student describe the chess club this way?", "Why would the Taskforce dislike activities without 'outcomes' to measure?"],
    u: "Jargon is specialised language that can sound impressive while hiding what is really happening. Satirists often mock it.",
    s: "Chess, gardening and music are the kinds of things that relax students. The Taskforce cannot measure their 'outcomes', so it dismisses them in grand-sounding words. The writer is mocking an approach that values data over real wellbeing.",
    c: "The same jargon reappears for the fig-tree group, 'operating without clear wellbeing goals' — yet they are the calmest. ✓" },
  { n: 84, strand: "inference", lv: "a", passage: P8, obj: "Explain the irony created by a contradiction within a sentence.",
    stem: "'Students will instead attend a compulsory lunchtime seminar called **Finding Time for Yourself**.' Why is this sentence ironic?",
    mc: ["Students are forced to give up their own free time to attend a session about finding free time.", "The seminar is held at lunchtime, so students will be too hungry to listen.", "The seminar teaches students to ignore the Wellbeing Questionnaire.", "The seminar replaces lessons, so students will have more free time than before."], ans: "a",
    why: { b: "Hunger is never mentioned. The joke is about time, not food.",
      c: "Nothing says what the seminar teaches about the questionnaire; this is invented.",
      d: "The seminar replaces lunchtime clubs, not lessons — students actually lose free time." },
    hints: ["What is the seminar supposed to help students do?", "Look at the words 'compulsory' and 'lunchtime'. What do they take away from students?"],
    u: "Irony can come from a contradiction between two parts of the same sentence: what something claims to do and what it actually does.",
    s: "The seminar is about 'Finding Time for Yourself', yet it is 'compulsory' and held at 'lunchtime' — the very free time students already had. Forcing students to give up free time to learn about free time is the contradiction.",
    c: "It also replaces the clubs students chose for themselves, which makes the contradiction sharper. ✓" },
  { n: 85, strand: "main-idea", lv: "a", passage: P8, obj: "Interpret the point a satirist makes through a contrasting example.",
    stem: "What point does the writer make through the group of Year 10 students under the fig tree?",
    mc: ["Simple unstructured free time does more for wellbeing than the school's elaborate program.", "Students who break school rules should be punished.", "The Taskforce should create a wellbeing goal for the group.", "Year 10 students have less homework than younger students."], ans: "a",
    why: { b: "The group is not breaking rules, and the writer presents it as the healthiest part of the school.",
      c: "The Taskforce's 'concern' is part of the satire; the writer is mocking it, not agreeing.",
      d: "Homework is never mentioned in relation to the group." },
    hints: ["What does the group do at lunch?", "Read the last sentence of that paragraph."],
    u: "Satirists often include one example that shows the 'right' answer, to make the official approach look even sillier.",
    s: "The group does 'nothing in particular' — no forms, no rubrics — and they are 'the calmest students in the school'. The writer is suggesting that what students need is free time, exactly what the program takes away.",
    c: "This contrasts with the principal's 'very large binder', which measures wellbeing but does not improve it. ✓" },
];
