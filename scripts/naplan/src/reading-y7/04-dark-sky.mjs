// Reading Y7 — passage 4 (persuasive opinion piece). Written for Koala Study Mate; not from any NAPLAN or published text.
const P4 = {
  id: "y7-dark-sky", title: "Switch Off and Look Up", kind: "persuasive", level: "y",
  text: `Ask anyone over seventy in Wattle Creek what the night sky used to look like and you will hear the same story. On a clear night, they say, the Milky Way stretched from one side of the sky to the other like a river of spilt sugar. Ask a ten-year-old the same question and you will probably get a shrug. Most children in our town have never seen it. That is not because the stars have gone anywhere. It is because we have drowned them in light.

Every year, more streetlights, car-park floodlights and glowing shop signs pour light upwards, where it does nothing useful at all. Scientists call this light pollution, and it is one of the few kinds of pollution that could be fixed almost overnight. That is why the council should turn the old quarry reserve on the edge of town into an official dark-sky park.

First, consider the cost. Shielded lights that point downwards cost about the same as the ones we have now, and because they waste less light, they use less electricity. A dark-sky park would not need a single new building — just a few signs, some low path lighting and a promise to keep the reserve dark after sunset.

Second, think about the wildlife. Bright lights confuse moths, frogs and migrating birds, and they disturb the bats that eat the mosquitoes so many of us complain about every summer. Giving these animals one patch of genuine darkness is the least we can do.

Third, a dark-sky park would bring visitors. Towns that have created these parks report a steady stream of stargazers who stay overnight, eat at local cafes and buy fuel. For a small town whose main street has three empty shops, that is not a small thing.

Some people worry that a darker reserve would be unsafe. This concern deserves respect, but bright glare can actually make it harder to see, because it creates deep shadows beside the bright patches. Well-designed low lighting along the paths can keep walkers safe without blinding the sky.

We do not need to switch off the whole town. We need to set aside one place where our children can lie on the grass, look up and see what their great-grandparents saw. The stars are still there. All we have to do is let them back in.`,
};

export default [
  { n: 41, strand: "main-idea", lv: "f", passage: P4, obj: "Identify the main contention of a persuasive text.",
    stem: "What is the writer's **main argument**?",
    mc: ["The council should make the quarry reserve into a dark-sky park.", "Every streetlight in Wattle Creek should be switched off.", "Older people know more about the stars than children do.", "Bats are important because they eat mosquitoes."], ans: "a",
    why: { b: "This overstates the argument. The last paragraph says, 'We do not need to switch off the whole town.'", c: "The older people's memories are used as an example in the introduction, not as the argument itself.", d: "Bats are one piece of evidence in the 'wildlife' paragraph." },
    hints: ["Persuasive writers usually state their main argument early. Look for 'should'.", "Which sentence do all the reasons (First, Second, Third) support?"],
    u: "The main argument (contention) is the one idea the whole text is trying to convince you of.",
    s: "Paragraph 2 ends: 'That is why the council should turn the old quarry reserve … into an official dark-sky park.' Cost, wildlife and visitors are all reasons for this.",
    c: "The final paragraph returns to 'one place' — the park — not the whole town. ✓" },
  { n: 42, strand: "structure", lv: "y", passage: P4, obj: "Identify how paragraphs are organised in a persuasive text.",
    stem: "How are paragraphs 3, 4 and 5 organised?",
    mc: ["Each one gives a separate reason for the park, signalled by 'First', 'Second' and 'Third'.", "They describe events in the order they happened in the town's history.", "They compare Wattle Creek with another town.", "They give the arguments against building the park."], ans: "a",
    why: { b: "'First', 'Second' and 'Third' here number reasons, not events in time.", c: "Other towns are mentioned briefly in paragraph 5, but the paragraphs are not a comparison.", d: "The argument against (safety) comes in paragraph 6, after these three." },
    hints: ["Read the first word of each of these paragraphs.", "What does each paragraph try to convince you of?"],
    u: "Persuasive texts often give one reason per paragraph, with connecting words to guide the reader.",
    s: "Paragraph 3 begins 'First, consider the cost', paragraph 4 'Second, think about the wildlife', paragraph 5 'Third, a dark-sky park would bring visitors'. Each is a different reason supporting the park.",
    c: "Every one of the three paragraphs ends by making the park sound worthwhile. ✓" },
  { n: 43, strand: "vocab", lv: "y", passage: P4, obj: "Interpret a metaphor in a persuasive text.",
    stem: "The writer says 'we have **drowned** them in light'. What does 'drowned' suggest here?",
    mc: ["There is so much artificial light that the stars are overwhelmed and cannot be seen.", "Rain clouds now cover the sky most nights.", "The stars have actually disappeared from the sky.", "The town has been flooded many times."], ans: "a",
    why: { b: "This connects 'drowned' with water, but the text is about light, not weather.", c: "The sentence just before says 'That is not because the stars have gone anywhere.'", d: "Floods are never mentioned. 'Drowned' is used as a metaphor." },
    hints: ["What happens to something that is drowned — is it still there?", "Read the sentence just before this one."],
    u: "A metaphor describes something as if it were something else. Think about what the two things share.",
    s: "Something drowned is covered and overpowered by too much water. The writer suggests that our lights cover the sky so completely that the faint stars are swamped and hidden — though still there.",
    c: "The ending, 'The stars are still there', matches this meaning. ✓" },
  { n: 44, strand: "purpose", lv: "y", passage: P4, obj: "Explain the purpose of a rebuttal in a persuasive text.",
    stem: "Why does the writer include paragraph 6, beginning 'Some people worry that a darker reserve would be unsafe'?",
    mc: ["to answer an objection that some readers might have", "to show that the writer has changed their mind", "to admit that the park would not be safe", "to give a fourth reason in favour of the park"], ans: "a",
    why: { b: "The writer still supports the park at the end, so their mind has not changed.", c: "The writer says the concern 'deserves respect' but then argues that low lighting keeps walkers safe.", d: "It does not give a new benefit; it responds to a worry about the park." },
    hints: ["Whose idea is 'a darker reserve would be unsafe'?", "Look for the word 'but' in the paragraph. What comes after it?"],
    u: "Persuasive writers often mention an opposing view and then argue against it. This is called a rebuttal.",
    s: "The paragraph raises other people's worry, then says 'but bright glare can actually make it harder to see' and suggests low path lighting. The writer answers the objection so readers are not put off.",
    c: "Saying the worry 'deserves respect' makes the writer seem fair, which also helps persuade. ✓" },
  { n: 45, strand: "purpose", lv: "a", passage: P4, obj: "Distinguish emotional appeals from evidence in a persuasive text.",
    stem: "Which **two** sentences appeal mainly to readers' **feelings** rather than giving facts or evidence?",
    multi: ["We need to set aside one place where our children can lie on the grass, look up and see what their great-grandparents saw.", "Shielded lights that point downwards cost about the same as the ones we have now.", "Giving these animals one patch of genuine darkness is the least we can do.", "Towns that have created these parks report a steady stream of stargazers.", "Bright glare can actually make it harder to see, because it creates deep shadows."], ans: ["a", "c"],
    why: { b: "This is a claim about cost that could be checked. It is evidence, not an emotional appeal.", d: "This reports what happened in other towns — it is evidence, even though it supports the writer's side.", e: "This explains a cause and effect about glare. It gives a reason, not a feeling." },
    hints: ["Ask of each sentence: could you check this with facts or numbers?", "Look for sentences about children, family or what is fair to do."],
    u: "Writers persuade with evidence (facts, examples, reasons) and with emotional appeals (making readers feel love, guilt, hope or pride).",
    s: "The sentence about children and great-grandparents makes readers feel a connection to family and the past. 'The least we can do' makes readers feel they owe the animals something. Neither gives a fact you could test.",
    c: "The other three each make a claim that could be checked — cost, other towns' visitors, how glare affects sight. ✓" },
];
