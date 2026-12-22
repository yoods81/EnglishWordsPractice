// Reading Y7 — passage 3 (narrative, two viewpoints). Written for Koala Study Mate; not from any NAPLAN or published text.
const P3 = {
  id: "y7-over-the-fence", title: "Over the Fence", kind: "narrative", level: "f",
  text: `JASPER
The new family moved in on the hottest day of January. From my bedroom window I watched a girl about my age carry a cage covered with a towel up the driveway, holding it as carefully as if it were full of eggs. I decided straight away that she was stuck-up. Who brings home a pet and won't even let anyone see it?

For a week I kicked my footy against our side of the fence, much louder than I needed to. Every time it thudded against the palings, I imagined her jumping. Mum said I was being 'a pest with a purpose'. I told her I was just practising.

On Saturday the ball sailed right over the fence. I waited for it to come flying back. It didn't. Ten minutes later the doorbell rang, and there she was, holding my footy in one hand and a folded sheet of paper in the other.

PRIYA
I hadn't meant to keep the ball. When it landed in our yard, it bounced right beside Pepper's cage, and Pepper went completely silent, the way he does when he's terrified. A panicking cockatiel can hurt itself flapping against the bars. I sat with him for ten minutes, talking quietly, until he started chirping again.

Then I wrote the note. I tore up the first two versions because they sounded angry, and I didn't want to start off at war with the only other kid on the street. The third one said: Hi, I'm Priya. Pepper (my bird) gets scared by loud thumps. Could you kick on the other side of your yard? You can come and meet him if you like.

When the boy opened the door, his face went red, then pale, then red again, like a traffic light that couldn't make up its mind. He read the note twice. Then he said, 'I thought you were hiding a snake or something.'

'He's way louder than a snake,' I said. 'Wait till he hears you whistle.'

JASPER
Pepper can now whistle the first line of our footy club song. I taught him. Priya says it is the most annoying thing that has ever happened to her, but she's always smiling when she says it.`,
};

export default [
  { n: 31, strand: "structure", lv: "f", passage: P3, obj: "Recognise how a narrative is organised around two narrators.",
    stem: "Why has the author used the headings **JASPER** and **PRIYA** in this story?",
    mc: ["to show that the story is told by two different characters, each from their own point of view", "to show which character is the villain of the story", "to list the characters at the start, like the script of a play", "to show that the story takes place on two different days"], ans: "a",
    why: { b: "Neither character is a villain — by the end they are friends. The headings show who is speaking, not who is good or bad.", c: "A play script names the speaker before every line. Here each name begins a long section told with 'I'.", d: "The sections overlap in time: both describe the same Saturday." },
    hints: ["Look at the word 'I' in each section. Who is 'I'?", "Do the two sections describe the same events?"],
    u: "A heading with a character's name often tells you who is narrating the next part.",
    s: "In the first section 'I' kicks the footy, so 'I' is Jasper. In the second, 'I' writes the note to the boy, so 'I' is Priya. The headings switch the narrator.",
    c: "Both narrators describe the doorbell moment, seen from opposite sides of the door. ✓" },
  { n: 32, strand: "inference", lv: "f", passage: P3, obj: "Infer a character's real motive when it differs from what they say.",
    stem: "Why did Jasper kick his footy against the fence so loudly for a week?",
    mc: ["He wanted to annoy the new girl next door.", "He was practising for an important game.", "He hoped the ball would go over so he could meet her.", "He was angry with his mum."], ans: "a",
    why: { b: "That is what Jasper told his mum, but it was an excuse. He admits he kicked 'much louder than I needed to' and 'imagined her jumping'.", c: "He was surprised when the ball didn't come back; nothing suggests he planned for it to go over.", d: "Mum only teases him; he is not angry with her." },
    hints: ["Read what Jasper imagined each time the ball hit the fence.", "Is 'I told her I was just practising' the whole truth?"],
    u: "A narrator can tell us one thing while showing us another. Look for clues to the real reason.",
    s: "Jasper had decided the girl was 'stuck-up'. He kicked louder than he needed to and 'imagined her jumping'. Mum calls him 'a pest with a purpose' — his purpose was to annoy her.",
    c: "Mum's phrase and Jasper's imagining both point the same way. ✓" },
  { n: 33, strand: "detail", lv: "y", passage: P3, obj: "Select details that reveal a character's attitude.",
    stem: "Which **two** things that Priya does show she wants to stay on good terms with Jasper?",
    multi: ["She tears up two notes because they sounded angry.", "She invites Jasper to come and meet Pepper.", "She keeps the footy in her yard for ten minutes.", "She covers Pepper's cage with a towel.", "She tells Jasper's mum about the noisy kicking."], ans: ["a", "b"],
    why: { c: "She kept the ball because she was calming Pepper, not as a friendly act — and she 'hadn't meant to'.", d: "Jasper describes the towel on moving day. It is about the bird, not about Jasper.", e: "Priya never speaks to Jasper's mum in the story." },
    hints: ["Read the paragraph that begins 'Then I wrote the note.'", "Look for actions that are about how Jasper will feel."],
    u: "Look for actions that are aimed at Jasper and that show care for the friendship.",
    s: "Priya tears up the first two versions because 'they sounded angry' and she 'didn't want to start off at war'. Her final note ends: 'You can come and meet him if you like.'",
    c: "Both details come from Priya's own section and are directed at Jasper. ✓" },
  { n: 34, strand: "vocab", lv: "f", passage: P3, obj: "Interpret a simile that shows a character's feelings.",
    stem: "Jasper's face went 'red, then pale, then red again, **like a traffic light that couldn't make up its mind**'. What does this suggest?",
    mc: ["He felt a confused mix of embarrassment and surprise.", "He had been hurt by the ball.", "He was furious with Priya.", "He was sunburnt from the hot day."], ans: "a",
    why: { b: "The ball never hit him; it landed in Priya's yard.", c: "If he were only angry, his face would stay red. The changing colours show mixed feelings.", d: "Sunburn would not keep changing colour. The comparison is about emotions." },
    hints: ["What has Jasper just found out about why the cage was covered?", "A traffic light that 'couldn't make up its mind' keeps changing."],
    u: "A simile compares two things. Ask what the traffic light and Jasper's face have in common.",
    s: "His face keeps changing colour, like a light flicking back and forth. Jasper has just realised that his noise frightened a bird and that the girl is friendly — he is embarrassed and unsure how to react.",
    c: "His reply ('I thought you were hiding a snake') shows he is surprised and caught out. ✓" },
  { n: 35, strand: "inference", lv: "y", passage: P3, obj: "Combine information from two viewpoints to make an inference.",
    stem: "Jasper thought Priya covered the cage because she was 'stuck-up'. What does Priya's section suggest is the more likely reason?",
    mc: ["to keep her easily frightened bird calm during the move", "to stop Jasper from seeing her pet", "because she was really hiding a snake", "to keep her bird warm on a cold day"], ans: "a",
    why: { b: "This is Jasper's mistaken view. Priya's section shows she had no problem with him seeing Pepper — she invites him over.", c: "Jasper only guessed this; Priya says Pepper is a cockatiel.", d: "The family moved in 'on the hottest day of January'." },
    hints: ["What does Priya tell us about how Pepper reacts to frightening things?", "Moving house is noisy and busy."],
    u: "Neither narrator explains the towel directly, so combine clues from both sections.",
    s: "Jasper tells us about the covered cage. Priya tells us Pepper goes silent 'when he's terrified' and that a panicking cockatiel 'can hurt itself'. A towel over a cage keeps a nervous bird calm during a noisy move.",
    c: "Priya also calms Pepper carefully after the ball lands, which fits a girl protecting a nervous bird. ✓" },
];
