// Reading Y9 — passage 4 (debate speech). Written for Koala Study Mate; not from any NAPLAN or published text.
const P4 = {
  id: "y9-service-debate", title: "First Negative Speaker: Compulsory Community Service", kind: "persuasive", level: "y",
  text: `Topic: That community service should be compulsory for all Year 9 students.

Good evening, adjudicator, members of the affirmative team, and audience.

Our opponents have painted a lovely picture tonight. They have shown us students planting trees, visiting aged-care homes and serving meals at the local shelter, all with smiles on their faces. We on the negative agree that these are wonderful things to do. Our disagreement is not about whether helping others is good. It is about whether forcing it makes it better.

Before I present our case, let me address two claims from the first affirmative speaker. First, she told us that most students would never volunteer unless they were made to. She offered no evidence for this. In fact, at our own school, more than a third of Year 9 students already volunteer in some way — coaching junior teams, helping at the canteen, caring for younger siblings or grandparents. These students are already giving their time; a compulsory scheme would simply ignore what they do because it does not fit on an official form.

Second, she claimed that compulsory service "builds character". Perhaps. But character is built by choices, not by orders. A student who chooses to spend Saturday at the animal shelter learns something about who they are. A student who is marched there to tick a box learns something about rules.

Now to our case. Our team will make three arguments. I will deal with the first two; our second speaker will deal with the third.

Our first argument is that compulsion changes the meaning of service. When something becomes a requirement, people tend to do the minimum. Ask any teacher what happens to a project once it is worth marks: students stop asking "What could I do?" and start asking "How long does it have to be?" We fear the same thing would happen to community service — the hours would be counted, but the care would be missing.

Our second argument is about fairness. Not every Year 9 student has the same free time. Some work part-time to help their families. Some travel an hour each way to school. Some are already carers at home. A scheme that demands twenty hours from everyone falls hardest on the students with the least time to give — and those are the very students whose existing responsibilities are least likely to be recognised.

Our second speaker will show you the third problem: the organisations that would have to host hundreds of reluctant teenagers, many of which have told us they are already stretched.

Adjudicator, we are not against service. We are against pretending that a requirement is the same as generosity. Encourage it, celebrate it, make it easy — but leave the choice where it belongs: with the students themselves.

I am proud to oppose.`,
};

export default [
  { n: 41, strand: "detail", lv: "f", passage: P4, obj: "Identify the evidence a speaker uses in a rebuttal.",
    stem: "What evidence does the speaker give against the claim that most students would never volunteer unless they were made to?",
    mc: ["More than a third of Year 9 students at their school already volunteer.", "Many organisations say they are already stretched.", "Teachers notice students doing the minimum on marked projects.", "Some students travel an hour each way to school."], ans: "a",
    why: { b: "This is the team's third argument, which the second speaker will present — it is not about whether students volunteer.",
      c: "This supports the first argument (compulsion changes service), not the rebuttal about volunteering.",
      d: "This is part of the fairness argument about free time." },
    hints: ["The rebuttal of this claim is in paragraph 4.", "Look for the words 'In fact'."],
    u: "A rebuttal answers the other team's claim. Find where the speaker answers 'most students would never volunteer'.",
    s: "Paragraph 4: 'In fact, at our own school, more than a third of Year 9 students already volunteer in some way.'",
    c: "If many students already volunteer, the claim that they 'never' would is weakened. ✓" },
  { n: 42, strand: "purpose", lv: "y", passage: P4, obj: "Explain why a speaker makes a concession at the start of an argument.",
    stem: "Why does the speaker begin by agreeing that the affirmative team's examples are 'wonderful things to do'?",
    mc: ["to make clear that the debate is about forcing students, not about whether helping is good", "to admit that the negative team has already lost the debate", "to praise the affirmative team so the adjudicator will like the negative", "to show that the negative team also wants community service to be compulsory"], ans: "a",
    why: { b: "The speaker goes on to rebut and argue strongly — agreeing on one point is not giving up.",
      c: "The paragraph quickly moves to 'Our disagreement is …' — the aim is to narrow the argument, not to flatter.",
      d: "The negative team opposes compulsory service; the speaker ends 'I am proud to oppose'." },
    hints: ["Read the two sentences after 'We on the negative agree …'.", "What does the speaker say the disagreement is really about?"],
    u: "A concession admits part of the other side's point. Speakers use it to show exactly where the real disagreement lies.",
    s: "Straight after agreeing, the speaker says: 'Our disagreement is not about whether helping others is good. It is about whether forcing it makes it better.' The concession moves the debate onto the negative's strongest ground.",
    c: "The conclusion repeats this: 'we are not against service. We are against pretending that a requirement is the same as generosity.' ✓" },
  { n: 43, strand: "structure", lv: "y", passage: P4, obj: "Recognise the structure of a formal debate speech.",
    stem: "Put these parts of the speech in the order they appear.",
    order: ["rebutting the claim that students would never volunteer", "rebutting the claim that compulsory service builds character", "outlining the team's three arguments", "arguing that compulsory schemes are unfair to busy students", "previewing the second speaker's argument"],
    why: { "*": "Debate speeches usually rebut first, then outline the team's case, then argue each point and preview the next speaker. Signposts like 'First', 'Second', 'Now to our case' and 'Our second argument' mark each part." },
    hints: ["The speaker says 'Before I present our case' — so what comes first?", "Look for signposts: 'First', 'Second', 'Now to our case', 'Our second argument'."],
    u: "Formal debate speeches follow a clear structure, and speakers use signposts so the audience can follow.",
    s: "Paragraph 4 rebuts the volunteering claim; paragraph 5 rebuts 'builds character'. Paragraph 6 outlines three arguments. Paragraph 8 is fairness. Paragraph 9 previews the second speaker.",
    c: "Each part's signpost appears in that order in the speech. ✓" },
  { n: 44, strand: "vocab", lv: "y", passage: P4, obj: "Analyse the effect of a word choice in persuasive speech.",
    stem: "'A student who is **marched** there to tick a box learns something about rules.' Why does the speaker choose the word **marched**?",
    mc: ["It suggests being forced to go, like a soldier following orders.", "It shows that students would walk to the shelter rather than take a bus.", "It suggests that students would enjoy the activity.", "It shows that service would only happen in March."], ans: "a",
    why: { b: "This reads the word literally. The point is not how students travel but whether they choose to go.",
      c: "'Marched … to tick a box' sounds unwilling — the opposite of enjoyment.",
      d: "Confuses 'marched' with the month 'March'." },
    hints: ["Who usually marches?", "Compare it with the student in the sentence before, who 'chooses' to go."],
    u: "Word choice can carry feelings and associations (connotations) as well as a plain meaning.",
    s: "Soldiers march because they are ordered to. The previous sentence describes a student who 'chooses' to go. 'Marched' sets up the contrast the speaker wants: 'character is built by choices, not by orders'.",
    c: "'Orders' in the sentence before connects directly to the image of marching. ✓" },
  { n: 45, strand: "inference", lv: "a", passage: P4, obj: "Evaluate an argument by identifying a counter-argument that answers it.",
    stem: "Which response would most directly **weaken** the speaker's fairness argument?",
    mc: ["Caring for family members or working to support the family could count towards the twenty hours.", "Students who travel an hour to school could simply leave home earlier.", "Most local organisations would welcome more volunteers.", "Community service has been shown to build character in teenagers."], ans: "a",
    why: { b: "This does not answer the fairness problem — it would give busy students even less time.",
      c: "This answers the third argument (organisations are stretched), not the fairness argument.",
      d: "This repeats the affirmative's 'builds character' claim; it says nothing about students with little free time." },
    hints: ["First, sum up the fairness argument in your own words.", "Which option removes the extra burden on students who are already busy?"],
    u: "To weaken an argument, you must answer its actual reasoning, not a different point.",
    s: "The fairness argument (paragraph 8) says twenty hours 'falls hardest' on students who work or care for family, and that their 'existing responsibilities' would not be recognised. If that work counted towards the hours, the burden — and the argument — largely disappears.",
    c: "Each other option either ignores busy students or answers a different argument. ✓" },
];
