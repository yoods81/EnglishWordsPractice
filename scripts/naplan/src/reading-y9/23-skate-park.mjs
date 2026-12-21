// Reading Y9 — Test A, passage 3 (editorial). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-skate-park", title: "Editorial: A Car Park Is Not a Community", kind: "persuasive",
  text: `Last Tuesday, Wattle Creek Shire Council quietly released a plan to demolish the Marsh Road skate park and replace it with forty-two parking bays for the new shopping centre. The plan was buried on page nineteen of a seventy-page report. If you blinked, you missed it. This newspaper believes residents deserve better than to have a much-loved public space disappear without a proper conversation.

Let us be fair to the council. Parking near the shopping centre is genuinely difficult on weekends, and some older residents have complained that they cannot find a space close to the entrance. These concerns are real, and nobody wants a grandparent struggling across a busy road with heavy bags.

But the solution the council has chosen is lazy. A multi-level car park already sits less than three hundred metres away, and on an ordinary Saturday it is rarely more than half full. Better signs, a free shuttle or a few extra accessible bays near the entrance would solve most of the problem for a fraction of the cost.

The skate park, meanwhile, is one of the few places in the shire built for young people. On any afternoon you will find dozens of teenagers there, practising tricks, coaching younger children and, yes, occasionally making more noise than their neighbours would like. Shut it down, and where will they go? The shopping centre itself, perhaps — the same shopping centre whose managers regularly complain about young people 'loitering'.

Supporters of the plan say the skate park is 'hardly used'. Yet the only evidence offered for that claim is the council's own count, made on a single Tuesday morning in the middle of a school term. Counting skaters at ten o'clock on a school day is like measuring a beach's popularity during a hailstorm.

There is a deeper issue here, too. Communities are not built from parking bays. They are built from places where people of different ages and backgrounds meet, share and look out for one another. Every town needs somewhere its teenagers can call their own — somewhere they are welcomed rather than merely tolerated.

The council will accept public submissions until 15 March. We urge every reader, whether or not you have ever set foot on a skateboard, to write in. Ask the council to publish proper usage figures. Ask what alternatives were considered. And ask why a decision this important was tucked away where so few would find it.

A car park can be built anywhere. A community, once lost, is much harder to rebuild.`,
};

export default [
  { n: 231, strand: "purpose", lv: "y", passage: P, form: "A", obj: "Explain why a persuasive writer includes a concession.",
    stem: "Why does the writer include paragraph 2, which begins 'Let us be fair to the council'?",
    mc: ["to appear reasonable by admitting the other side has a point before arguing against its solution", "to show that the newspaper now supports the council's plan", "to give evidence that the skate park is hardly used", "to describe the problems older residents have at the skate park"], ans: "a",
    why: { b: "Paragraph 3 begins 'But the solution … is lazy', so the writer still opposes the plan.", c: "The 'hardly used' claim comes in paragraph 5, and the writer attacks it.", d: "The older residents' problem is parking at the shopping centre, not the skate park." },
    hints: ["What word begins paragraph 3?", "Why might a reader trust a writer more after they admit something?"],
    u: "Persuasive writers sometimes admit part of the opposing view. This is called a concession.",
    s: "Paragraph 2 agrees that parking is 'genuinely difficult'. Then paragraph 3 says 'But the solution … is lazy'. Admitting the problem makes the writer seem fair, which makes the attack on the solution more convincing.",
    c: "Concession (paragraph 2) followed by 'But' (paragraph 3) is a common persuasive pattern. ✓" },
  { n: 232, strand: "inference", lv: "y", passage: P, form: "A", obj: "Evaluate how a writer challenges an opponent's evidence.",
    stem: "The writer says counting skaters on a school morning 'is like measuring a beach's popularity during a hailstorm'. What point does this comparison make?",
    mc: ["The count was made at a time when few people would be there, so it is not reliable evidence.", "The skate park is dangerous to use in bad weather.", "The skate park is as popular as the beach.", "The council should build a skate park at the beach instead."], ans: "a",
    why: { b: "The hailstorm is an imaginary comparison; the writer is not talking about real weather at the skate park.", c: "The comparison is about when the counting was done, not which place is more popular.", d: "No new skate park location is suggested anywhere in the text." },
    hints: ["When was the council's count made?", "Would a beach be busy during a hailstorm? Would a skate park be busy on a school morning?"],
    u: "The comparison links two situations that share one feature.",
    s: "A beach is empty in a hailstorm, and a skate park is empty when teenagers are at school. In both cases, counting at that moment would give a misleadingly low number. The writer is saying the council's evidence is unreliable.",
    c: "The writer later asks the council to 'publish proper usage figures', which fits this criticism. ✓" },
  { n: 233, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Interpret the connotation of a word chosen for contrast.",
    stem: "Teenagers should be 'welcomed rather than merely **tolerated**'. What does 'merely tolerated' suggest?",
    mc: ["only put up with, without being truly wanted", "warmly invited and included", "punished for making noise", "ignored completely"], ans: "a",
    why: { b: "That describes 'welcomed', the word the writer contrasts with 'tolerated'.", c: "To tolerate means to allow something, not to punish it.", d: "Being tolerated means people are aware of you but accept you unwillingly; it is not the same as being ignored." },
    hints: ["The sentence sets 'welcomed' against 'tolerated'.", "If you tolerate a noise, do you enjoy it?"],
    u: "The writer contrasts two words, so their meanings must be different.",
    s: "To tolerate something is to put up with it even though you do not like it. 'Merely' adds 'only'. The writer means teens are allowed in some places but not wanted there.",
    c: "This fits the earlier complaint about managers calling teenagers 'loitering'. ✓" },
  { n: 234, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Identify a word that expresses a writer's judgement.",
    stem: "Tap the word in this sentence that shows the writer's **judgement** of the council's plan.",
    hot: "But the solution the council has chosen is lazy.", ans: "lazy",
    why: { "*": "Look for the word that gives an opinion, not a fact.", "chosen": "'chosen' simply states that the council made a choice; it does not judge it.", "solution": "'solution' is a neutral word for the plan." },
    hints: ["Most words in this sentence just tell you what happened.", "Which word could someone disagree with?"],
    u: "A judgement is an opinion about whether something is good or bad.",
    s: "'Lazy' tells us the writer thinks the council did not try hard enough to find a better answer. It is an opinion, and a negative one.",
    c: "The next sentences give alternatives to support the claim that the plan is lazy. ✓" },
  { n: 235, strand: "inference", lv: "a", passage: P, form: "A", obj: "Recognise how a writer exposes a contradiction in an opposing position.",
    stem: "Why does the writer point out that the shopping centre managers 'regularly complain about young people loitering'?",
    mc: ["to show that closing the skate park would push teenagers into the very place that does not want them", "to prove that the skate park is too noisy for the neighbours", "to suggest the shopping centre should build its own skate park", "to explain why the council wants more parking bays"], ans: "a",
    why: { b: "Noise is admitted with 'yes', but the shopping centre comment is about where teens will go next.", c: "The writer never suggests the shopping centre build anything.", d: "The parking reason is explained in paragraph 2; this comment is about the effect on teenagers." },
    hints: ["Read the question just before this comment: 'Shut it down, and where will they go?'", "What would happen if teenagers went to a place whose managers dislike them being there?"],
    u: "The comment answers the writer's own question, 'where will they go?'",
    s: "The likely answer is the shopping centre — but its managers already complain about teens 'loitering'. The writer shows the plan creates a new problem for the same centre it is meant to help.",
    c: "The phrase 'the same shopping centre' highlights the contradiction. ✓" },
];
