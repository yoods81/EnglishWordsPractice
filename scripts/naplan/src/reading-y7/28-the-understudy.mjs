// Reading Y7 — Test A, passage 8 (narrative, opens in the middle then flashback). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-the-understudy", title: "The Understudy", kind: "narrative",
  text: `Four minutes before curtain, Mr Okafor found me in the props room and held out the crown.

"Jess has lost her voice completely," he said. "You're on, Mai."

I had imagined this moment a hundred times. In my imagination I always felt triumphant. Instead, my hands went cold and the crown felt as heavy as a brick.

For six weeks I had been Jess's understudy in the school musical. Understudy is a polite word for "the person who learns every line and every song and then stands in the wings, watching". At the auditions we had both sung for the part of the queen. Jess got it. I got a clipboard and a note that said Learn everything, just in case.

I told everyone I didn't mind. That wasn't true. Every rehearsal I mouthed her lines along with her, and every time she forgot one I felt a small, sharp flicker of something I didn't want to name. Once, when she tripped over the hem of her costume, I laughed a little too loudly. She looked across at me, and I pretended to be laughing at something else.

Now Jess was sitting on a bench backstage with a scarf wrapped around her throat. When she saw me holding the crown, her face lit up. She grabbed a pen and wrote on the back of a program, pressing so hard the paper tore: I TOLD HIM YOU'D BE BETTER THAN ME ANYWAY.

I stared at the words. "You told him?"

She nodded, then scribbled again. Who do you think asked for you to be my understudy?

The house lights dimmed. Someone hissed my name. I put the crown on, and it was lighter than I expected.

I don't remember much of the first act. I remember the heat of the lights and the moment in the second song when my voice cracked and I kept going anyway. I remember catching sight of Jess in the wings, mouthing every word along with me, the way I had mouthed hers for six weeks.

At the curtain call, the cast stepped forward to bow. I stepped back instead, walked into the wings and pulled Jess, scarf and all, out onto the stage beside me. The audience didn't know why the queen had brought a girl in a tracksuit out to bow. They clapped anyway.

Later, as we packed up the costumes, I finally said what I should have said weeks before.

"Sorry," I told her. "For laughing."

She shrugged, and then she wrote one more note and stuffed it into my hand: You're still not having my crown next year.`,
};

export default [
  { n: 281, strand: "inference", lv: "y", passage: P, form: "A", obj: "Infer a character's feelings when they differ from what was expected.",
    stem: "When Mr Okafor tells Mai she is going on stage, how does she feel?",
    mc: ["nervous, even though she had dreamed of this chance", "proud and completely calm", "angry with Jess for losing her voice", "disappointed that she has to wear the crown"], ans: "a",
    why: { b: "Her 'hands went cold' — she is not calm.", c: "Nothing shows anger with Jess at this point; Jess is ill.", d: "The crown feels heavy because she is nervous, not because she doesn't want to wear it." },
    hints: ["Compare what Mai imagined with what actually happens.", "What do her hands do?"],
    u: "Sometimes a character's feelings are different from what they expected. Look for the word 'Instead'.",
    s: "Paragraph 3: 'In my imagination I always felt triumphant. Instead, my hands went cold and the crown felt as heavy as a brick.' Cold hands and a heavy crown show nerves.",
    c: "Later the crown is 'lighter than I expected', which shows her nerves easing — so earlier she was nervous. ✓" },
  { n: 282, strand: "vocab", lv: "a", passage: P, form: "A", obj: "Interpret a character's indirect description of an emotion.",
    stem: "Mai describes \"a small, sharp flicker of something I didn't want to name\". What feeling is she describing?",
    mc: ["jealousy of Jess", "worry that Jess was ill", "pride in her own singing", "fear of Mr Okafor"], ans: "a",
    why: { b: "Jess is not ill until opening night; this happens at every rehearsal.", c: "The flicker comes when Jess forgets a line, not when Mai sings well.", d: "Mr Okafor is not part of this paragraph." },
    hints: ["When does the flicker happen?", "How had Mai felt about Jess getting the part?"],
    u: "Writers sometimes hint at a feeling instead of naming it. The character's situation helps us name it.",
    s: "Paragraph 5 begins 'I told everyone I didn't mind. That wasn't true.' Jess won the part Mai wanted, and the flicker comes 'every time she forgot one' of her lines. Feeling a little glad when a rival slips is jealousy — something Mai is ashamed to admit.",
    c: "Her too-loud laugh when Jess trips fits the same feeling, and she later apologises for it. ✓" },
  { n: 283, strand: "structure", lv: "a", passage: P, form: "A", obj: "Explain the effect of opening a narrative in the middle of the action.",
    stem: "The story begins four minutes before the show, then goes back to the six weeks of rehearsals. Why has the writer organised it this way?",
    mc: ["to grab the reader's interest at a tense moment, then explain the background that makes it matter", "to show that the rehearsals happened after the show", "because the story is told by two different narrators", "to list the events in the order they happened"], ans: "a",
    why: { b: "The rehearsals clearly happened first — 'For six weeks I had been Jess's understudy'.", c: "Mai tells the whole story; there is only one narrator.", d: "The story is not in time order — it starts near the end and then goes back." },
    hints: ["Which paragraph uses 'had been' to go back in time?", "Would the opening be as exciting if it started with the auditions?"],
    u: "Starting 'in the middle of things' and then flashing back is a common way to build interest.",
    s: "The opening drops us into a crisis: 'You're on, Mai.' Then paragraphs 4–5 go back to explain the auditions and Mai's secret jealousy. Knowing this makes Jess's notes and Mai's apology much more powerful.",
    c: "From paragraph 6 ('Now Jess was sitting…') the story returns to the present and moves forward. ✓" },
  { n: 284, strand: "inference", lv: "a", passage: P, form: "A", obj: "Infer the motive behind a character's action at the climax.",
    stem: "Why does Mai pull Jess onto the stage at the curtain call?",
    mc: ["to share the moment with Jess and show she is grateful and sorry", "because Jess had asked to take a bow", "to show the audience that Jess was the real queen", "because she had forgotten where to stand"], ans: "a",
    why: { b: "Jess cannot speak, and nothing says she asked; Mai chooses to do it.", c: "Mai performed the role herself; she is honouring Jess, not handing back the part.", d: "She deliberately 'stepped back instead' and walked into the wings — this is planned, not a mistake." },
    hints: ["What had Mai just found out from Jess's notes?", "Think about how Mai had treated Jess at rehearsals."],
    u: "The writer doesn't state Mai's reason, so link this action to what she has learned.",
    s: "Mai has learned that Jess asked for her to be understudy and believes in her. Mai had secretly been jealous and laughed at her. Bringing Jess on stage is a way of thanking her and making up for it — followed soon after by 'Sorry … For laughing.'",
    c: "The action and the apology both point to gratitude and regret. ✓" },
  { n: 285, strand: "main-idea", lv: "a", passage: P, form: "A", obj: "Identify the theme of a narrative.",
    stem: "Which sentence best expresses a main theme of the story?",
    mc: ["Jealousy can blind us to the kindness of others.", "Understudies should never be given the lead role.", "It is easy to perform in front of an audience.", "Losing your voice is the worst thing that can happen."], ans: "a",
    why: { b: "Mai does well in the lead role, so the story suggests the opposite.", c: "Mai's hands go cold and her voice cracks — it is not easy.", d: "Jess's lost voice starts the action, but the story is about the two girls' friendship." },
    hints: ["What did Mai feel about Jess at first, and what did she discover?", "A theme is a message about life, not just an event in the story."],
    u: "A theme is a big idea about people or life that the whole story shows.",
    s: "Mai is secretly jealous of Jess, yet Jess has been supporting her all along — she 'asked for you to be my understudy'. Mai realises this, thanks Jess and apologises. The story shows how jealousy can stop us seeing others' kindness.",
    c: "Jess's last joking note shows the friendship has survived, which fits this theme. ✓" },
];
