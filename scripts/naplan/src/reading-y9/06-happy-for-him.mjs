// Reading Y9 — passage 6 (literary narrative, unreliable first-person narrator). Written for Koala Study Mate; not from any NAPLAN or published text.
const P6 = {
  id: "y9-happy-for-him", title: "Happy for Him", kind: "narrative", level: "a",
  text: `Let me be clear from the start: I am genuinely happy for Dev. Anyone who says otherwise doesn't know me.

When the regional squad list went up on the noticeboard outside the pool office, I saw his name before he did. Dev Sharma, 200 metres freestyle. My name wasn't there, which was fine, because I'd mostly entered the trials to keep him company. I'd had a cold that week anyway. Probably. I was the first person to congratulate him, too — I definitely said "Nice one" before anyone else, even if Coach Ellis says I said it to the noticeboard.

Dev was so excited he couldn't stop talking about it on the bus home. The training camp in Bendigo, the new squad shirt, the coach who'd once swum at the Commonwealth Games. I listened to all of it. I even laughed in the right places, mostly. At one point he asked if I was okay and I said, "Why wouldn't I be?" which I think proves my point.

The next week, he had to miss our usual Saturday session of the online building game we play, because of squad training. I didn't mind. I played on my own and built an enormous castle with a moat, and I didn't invite anyone else because I wanted to see how fast I could finish it solo. When Dev messaged to ask how it went, I left him on read for a while, but only because I was busy. Then I sent a thumbs-up, which is a perfectly friendly emoji.

Mum keeps asking if I want to "talk about it". She says boys my age bottle things up. There is nothing to talk about. I have simply decided swimming isn't really my thing anymore. I've quit squad training — the local one, I mean, the one Dev and I used to go to together at six in the morning. It's a much better use of my time to sleep in. Nobody needs to read anything into that.

Last night Dev knocked on our front door. He'd brought back the goggles I lent him in Year 6, the blue ones with the cracked strap. He said he'd found them in his kit and thought I might want them for summer. He stood on the step for a long time, like he was waiting for me to say something.

I said thanks. I said the camp sounded great. I said he should probably go because it was getting dark.

After he left, I put the goggles in my drawer, right at the back, under the old trial results I've been meaning to throw out. Then I went to my room and didn't do anything in particular for a while. My eyes were a bit itchy, but that's the chlorine. It stays in your system for weeks.`,
};

export default [
  { n: 61, strand: "inference", lv: "y", passage: P6, obj: "Interpret how a narrator's own words cast doubt on what they say.",
    stem: "'I'd had a cold that week anyway. **Probably.**' What does the single word 'Probably' suggest?",
    mc: ["The narrator is not sure the cold is the real reason he missed out, and is looking for an excuse.", "The narrator is still sick and may need to see a doctor.", "The narrator thinks Dev also had a cold.", "The narrator is certain the cold made him swim badly."], ans: "a",
    why: { b: "The cold was 'that week' — in the past. The story never suggests he is still unwell.",
      c: "Dev is not mentioned in this part; the narrator is explaining his own result.",
      d: "'Probably' shows doubt, not certainty. If he were certain, he would not need to add it." },
    hints: ["Does 'Probably' make the cold sound more or less certain?", "Why might someone reach for a reason after missing out?"],
    u: "A first-person narrator can reveal more than they mean to. Small words can undercut what they have just said.",
    s: "The narrator gives two excuses — he only entered 'to keep him company', and he had a cold. Then 'Probably' quietly admits he is not sure about the cold. He seems to be searching for a reason that does not hurt.",
    c: "This fits the rest of the story, where he keeps insisting he is fine while his actions say otherwise. ✓" },
  { n: 62, strand: "main-idea", lv: "a", passage: P6, obj: "Evaluate the reliability of a first-person narrator.",
    stem: "Which statement best describes the narrator?",
    mc: ["He insists he is not upset, but his actions show he is hurt and jealous.", "He is honestly happy for Dev and has simply lost interest in swimming.", "He is angry with Coach Ellis for not choosing him.", "He wants Dev to quit the squad so they can train together again."], ans: "a",
    why: { b: "This takes the narrator at his word. His actions — ignoring messages, quitting training, hiding the goggles — tell a different story.",
      c: "Coach Ellis is mentioned only once, about the 'Nice one'; there is no sign of anger at him.",
      d: "Nothing suggests he wants Dev to quit; he avoids Dev rather than trying to change Dev's plans." },
    hints: ["Compare what the narrator says with what he does.", "Look at paragraphs 4, 5 and the ending."],
    u: "An unreliable narrator tells the story in a way we cannot fully trust. Readers must compare their words with their actions.",
    s: "He says 'I am genuinely happy for Dev' and 'There is nothing to talk about'. But he leaves Dev 'on read', quits the training they shared, gives short answers at the door, and hides the goggles. These are the actions of someone who is hurt and jealous.",
    c: "Even his mum notices, asking if he wants to 'talk about it'. ✓" },
  { n: 63, strand: "detail", lv: "a", passage: P6, obj: "Select evidence from a narrative that undercuts a narrator's claims.",
    stem: "Which **two** things that the narrator **does** best suggest he is not as happy as he claims?",
    multi: ["He leaves Dev's message unanswered for a while.", "He reads the squad list on the noticeboard.", "He quits the early-morning training he used to do with Dev.", "He lent Dev his blue goggles back in Year 6.", "He catches the bus home with Dev."], ans: ["a", "c"],
    why: { b: "Anyone would read the list after the trials. Reading it does not show how he feels — it is what he does next that matters.",
      d: "This happened years earlier, before the trials. It shows they were once close friends, not that he is unhappy now.",
      e: "Riding the bus together is normal for friends. On the bus he listens and even laughs, so this action does not undercut his claim." },
    hints: ["Some of the narrator's actions are just ordinary things anyone would do.", "Which actions push Dev away or end things they shared?"],
    u: "We need two actions by the narrator that go against his claim to be 'genuinely happy'.",
    s: "Paragraph 4: he 'left him on read for a while'. Paragraph 5: he quits 'the one Dev and I used to go to together'. Both put distance between him and Dev, even though he gives innocent-sounding reasons.",
    c: "His explanations — 'only because I was busy', 'better use of my time' — are exactly the excuses an unreliable narrator would make. ✓" },
  { n: 64, strand: "inference", lv: "a", passage: P6, obj: "Recognise irony created by an unreliable narrator at the end of a story.",
    stem: "'My eyes were a bit itchy, but that's the chlorine. It stays in your system for weeks.' Why is this explanation **ironic**?",
    mc: ["He has quit training, so chlorine is unlikely — the reader can tell he has been crying.", "Chlorine really does stay in the body for weeks, so he is telling the truth.", "He is allergic to chlorine, which is why he quit swimming.", "He is joking so that Dev will laugh."], ans: "a",
    why: { b: "Whether or not chlorine lingers, the story has given strong clues that the real cause is sadness.",
      c: "The story never mentions an allergy; he gives a different reason for quitting.",
      d: "Dev has already left, and the narrator is alone in his room." },
    hints: ["What did the narrator say about squad training in paragraph 5?", "What has just happened before his eyes get 'itchy'?"],
    u: "Irony here means the reader understands something the narrator will not admit.",
    s: "He quit training in paragraph 5, so he has not been near a pool. He has just hidden the goggles under his old trial results and sat alone 'for a while'. The itchy eyes are tears, and the chlorine is one last excuse.",
    c: "The gap between his explanation and what we can see is the irony. ✓" },
  { n: 65, strand: "structure", lv: "a", passage: P6, obj: "Analyse how a narrative's opening shapes the reader's response.",
    stem: "The story begins: 'Let me be clear from the start: I am genuinely happy for Dev.' What is the effect of opening this way?",
    mc: ["It sets up a claim that the rest of the story gradually undermines, so the reader begins to doubt the narrator.", "It tells the reader the story will be about how happy the narrator is.", "It shows that Dev has done something wrong.", "It explains why the narrator was not chosen for the squad."], ans: "a",
    why: { b: "This trusts the opening completely. By the end, the evidence suggests the opposite.",
      c: "Dev is kind throughout — he checks on the narrator and returns the goggles.",
      d: "The opening says nothing about the trials; the reasons come later and are doubtful." },
    hints: ["Why would someone need to insist so strongly that they are happy?", "Does the ending support the first line?"],
    u: "Openings guide how we read everything after them. A narrator who protests too strongly makes us suspicious.",
    s: "'Let me be clear' and 'genuinely' are very insistent, and the second sentence warns off anyone 'who says otherwise'. Each later paragraph adds evidence against the claim, until the ending shows the narrator's sadness.",
    c: "Reread the first line after the ending: it now sounds like a cover, not the truth. ✓" },
];

export const examples = [
  { strand: "inference", lv: "a", title: "Reading between a narrator's lines",
    stem: "Read the text.\n\nI wasn't nervous about the speech at all. I just read my cards fourteen times on the bus, and I wasn't hungry at lunch, which happens to everyone.\n\nHow does the narrator most likely feel about the speech?",
    answer: "nervous, even though he says he is not",
    steps: [["u", "This narrator tells us how he feels, but we should check that against what he does. When the two do not match, trust the actions."],
      ["s", "He says he 'wasn't nervous at all'. But reading cards fourteen times and losing his appetite are classic signs of nerves. The excuse 'which happens to everyone' sounds like he is explaining it away."],
      ["c", "Test the other reading: if he were truly calm, he would have no reason to reread his cards so often. The clues point to nerves. ✓"]] },
];
