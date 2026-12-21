// Reading Y9 — Test A, passage 4 (debate speech). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-portfolio-debate", title: "Debate: Portfolios Instead of Exams", kind: "persuasive",
  text: `Topic: That schools should replace end-of-year exams with portfolios of work.
First speaker, affirmative team

Thank you, Chair. Good evening, adjudicators, members of the negative team and audience.

Every year in November, thousands of Australian teenagers sit in silent halls and try to prove, in two hours, what they have learned in ten months. Tonight our team will argue that there is a better way.

Let me begin by defining the topic. By 'end-of-year exams', we mean the timed, written tests that decide most of a student's final mark in a subject. By a 'portfolio', we mean a collection of a student's best work from across the year — essays, experiments, designs, recordings and reflections — chosen with a teacher's guidance and marked against clear standards. We are not arguing for removing every test; short quizzes can still help teachers check understanding. We are arguing that a single exam should no longer carry the most weight.

I will present two arguments tonight: first, that portfolios measure learning more accurately, and second, that they build the skills students will actually need. My second speaker will explain how portfolios can be marked fairly and why they are practical for schools.

First, accuracy. An exam is a snapshot taken on one particular morning. If you slept badly, if you have a headache, if your bus was late and you arrived flustered, the snapshot is blurred, and there is no chance to retake it. Imagine judging a footballer's whole season by watching only the first ten minutes of one game. You might catch her at her best. You might catch her limping. Either way, you would not really know how good a player she is. A portfolio, by contrast, is the whole season. It shows not just where a student ended up, but how far they travelled to get there.

Second, skills. Outside school, very few people are ever asked to sit alone in silence and recall facts from memory against a clock. Architects, scientists, nurses and mechanics plan projects, draft and redraft, ask for feedback and improve their work over time. Those are exactly the habits a portfolio rewards. An exam mostly rewards the ability to cram — and anyone who has crammed knows how quickly that knowledge leaks away once the test is over.

Now, the negative team will probably tell you that portfolios are easier to cheat on, because work done at home might have been done by someone else. It is a fair concern, and we will answer it fully. But notice that the solution is not to throw out portfolios. It is to include work completed in class, interviews in which students explain their choices, and drafts that show how a piece developed. A student who cannot talk about their own portfolio will be found out very quickly.

Adjudicators, we would never accept a doctor who checked our health once a year with a single two-hour test and ignored everything else. Why do we accept it for our learning?

We are proud to propose.`,
};

export default [
  { n: 241, strand: "structure", lv: "y", passage: P, form: "A", obj: "Identify the purpose of a section in a debate speech.",
    stem: "What is the main job of the paragraph that begins 'Let me begin by defining the topic'?",
    mc: ["to explain what the key terms mean and set limits on what the team is arguing", "to present the team's first argument about accuracy", "to answer the negative team's concern about cheating", "to sum up the whole affirmative case"], ans: "a",
    why: { b: "The accuracy argument comes two paragraphs later, beginning 'First, accuracy.'", c: "Cheating is discussed near the end of the speech.", d: "A first speaker's summary would come at the end, not here." },
    hints: ["What two terms does the paragraph explain?", "Look at the sentence that begins 'We are not arguing for …'"],
    u: "First speakers in a debate usually define the topic so both teams argue about the same thing.",
    s: "The paragraph explains 'end-of-year exams' and 'portfolio', then says the team is not arguing to remove every test — only that one exam should not carry the most weight. It defines terms and narrows the argument.",
    c: "Setting limits makes the case harder for the negative to attack as extreme. ✓" },
  { n: 242, strand: "inference", lv: "y", passage: P, form: "A", obj: "Explain the point made by an analogy.",
    stem: "The speaker compares an exam to 'watching only the first ten minutes of one game'. What point does this comparison make?",
    mc: ["One short performance may not show a student's real ability across the year.", "Students should play more sport instead of sitting exams.", "Exams are as exciting to watch as football games.", "Footballers should also have to complete portfolios."], ans: "a",
    why: { b: "The footballer is only a comparison; the speech is not about sport in schools.", c: "The comparison is about how much you see, not about excitement.", d: "This takes the comparison literally; the speaker is talking about students." },
    hints: ["What can go wrong if you only see ten minutes of a season?", "Which part of the comparison stands for the exam, and which for the portfolio?"],
    u: "An analogy explains an idea by comparing it to something familiar.",
    s: "Ten minutes of one game might catch the player 'at her best' or 'limping'. Likewise, one exam on one morning might not show what a student can really do. 'A portfolio … is the whole season.'",
    c: "This supports the speaker's first argument, accuracy. ✓" },
  { n: 243, strand: "detail", lv: "y", passage: P, form: "A", obj: "Identify specific examples used to support an argument.",
    stem: "Which **two** habits does the speaker say a portfolio rewards?",
    multi: ["drafting and redrafting work", "asking for feedback", "recalling facts from memory against a clock", "working alone in silence", "cramming the night before"], ans: ["a", "b"],
    why: { c: "The speaker says very few people outside school have to do this — it describes exams.", d: "Sitting alone in silence is also how the speaker describes exams.", e: "The speaker says exams, not portfolios, reward cramming." },
    hints: ["Find the paragraph that begins 'Second, skills.'", "The speaker lists what architects, scientists, nurses and mechanics do."],
    u: "The skills paragraph contrasts what workers do with what exams reward.",
    s: "Workers 'plan projects, draft and redraft, ask for feedback and improve their work over time. Those are exactly the habits a portfolio rewards.'",
    c: "The three wrong choices are all things the speaker links to exams. ✓" },
  { n: 244, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Recognise how a speaker anticipates an opposing argument.",
    stem: "Why does the speaker raise the problem of cheating **before** the negative team has mentioned it?",
    mc: ["to weaken the argument in advance by showing the team has already thought of an answer", "to admit that the affirmative case cannot work", "to accuse the negative team of cheating", "to change the topic of the debate"], ans: "a",
    why: { b: "The speaker calls it 'a fair concern' but then gives solutions, so they are not giving up.", c: "The concern is about students cheating with portfolios, not about the other team.", d: "The topic stays the same; cheating is one possible objection to it." },
    hints: ["What does the speaker say next, after 'It is a fair concern'?", "How might the audience react when the negative team raises the same point later?"],
    u: "This technique is called pre-empting: answering an argument before the other side makes it.",
    s: "The speaker predicts the objection ('the negative team will probably tell you …') and offers solutions: in-class work, interviews and drafts. When the negative raises it, the audience has already heard a reply.",
    c: "The words 'will probably tell you' show it is a prediction, not a response. ✓" },
  { n: 245, strand: "purpose", lv: "a", passage: P, form: "A", obj: "Evaluate the strength of a persuasive technique.",
    stem: "The speech ends: 'we would never accept a doctor who checked our health once a year with a single two-hour test … Why do we accept it for our learning?'\n\nWhich statement best evaluates this ending?",
    mc: ["It is memorable and persuasive, but it is a comparison rather than evidence that portfolios work better.", "It is the strongest part of the speech because it gives new evidence that exams are unreliable.", "It is weak because it has nothing to do with the speaker's earlier arguments.", "It contradicts the speaker's earlier point that quizzes can still be useful."], ans: "a",
    why: { b: "No new facts, data or research are given — it is an imagined situation, so it cannot count as evidence.", c: "It links closely to the accuracy argument: one two-hour test, like one exam 'snapshot', shows too little.", d: "The speaker argues against a single test carrying all the weight, which is the same idea as the doctor example — there is no contradiction." },
    hints: ["Does the ending give any data or research?", "What kind of technique is a 'Why do we …?' question that the audience is not expected to answer?"],
    u: "To evaluate a technique, ask both how it persuades and what it actually proves.",
    s: "The doctor comparison and the rhetorical question are vivid and stay with the audience. But comparing learning to health checks is not proof; the negative team could argue the two situations are different.",
    c: "Strong rhetoric is not the same as strong evidence — the best answer recognises both. ✓" },
];
