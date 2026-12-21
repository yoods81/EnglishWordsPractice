// Reading Y9 — Test A, passage 7 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-the-regent", title: "The Regent", kind: "narrative",
  text: `Everyone in Burrumbeet Springs seemed to have an opinion about the Regent closing, and most of those opinions were wrong. I know because I worked the kiosk on Friday and Saturday nights, and nobody who wrote angry letters to the local paper had bought a ticket in years.

"It's a tragedy," Mrs Okafor told me on the final night, handing over exact change for a choc-top. She had not been to a film since the one about the talking pig, and that was when I was in Year 4.

I didn't think it was a tragedy. I thought it was arithmetic. Two hundred and twelve seats, and on a good night we sold thirty. The roof leaked over row K. The heating made a noise like a tractor going uphill. Anyone could see the numbers didn't work, and I told Mr Ferris so when he first broke the news to me in the projection booth, back in March.

"You're probably right," he had said, and gone on threading film through a projector that was older than my parents. He was the only person in the district who still knew how. The Regent had switched to digital years ago for new releases, but on the last Saturday of every month Mr Ferris ran something old and real, on reels that arrived in battered tin canisters, and he let me watch from the booth.

On the final night, the town turned up. All of it. People I had never seen inside the building queued down the footpath and around the corner past the bakery. We sold out for the first time since the eighties, according to Mr Ferris, and the kiosk ran out of choc-tops before the ads had finished. I stopped counting the money. It didn't matter any more, and besides, my hands were shaking, which I put down to the draught from the foyer doors.

Mr Ferris had chosen a film I had never heard of, in black and white, about a woman who kept a lighthouse. I didn't watch much of it. Mostly I watched the beam. From the little window of the booth you could see it stretch across the darkness above all those heads, a long cone of dust and light that seemed solid enough to walk along. Every face in the theatre was turned up towards the place where it landed.

When the credits rolled, nobody moved. Then somebody at the back started clapping, and soon the whole room was on its feet, clapping towards the booth instead of the screen. Mr Ferris pretended not to notice. He switched off the projector, and the beam folded itself back into the lens and was gone.

"Well," he said. "That's that."

Afterwards I swept the aisles one last time, though there was no reason to. Row K was wet as usual. I found a ticket stub, a hair clip and a crumpled program from 1987 that someone must have brought from home.

I kept the program. I don't know why. It's in my desk drawer, under my school reports, and some nights I take it out and read the cast list of a film nobody remembers.

It was arithmetic, though. I still say that.`,
};

export default [
  { n: 271, strand: "inference", lv: "y", passage: P, form: "A", obj: "Infer the reason behind a narrator's judgement.",
    stem: "Why does the narrator say that most of the town's opinions about the Regent closing 'were wrong'?",
    mc: ["The people complaining had not supported the cinema by buying tickets.", "The cinema was not really closing.", "The narrator knew the cinema would reopen in a new building.", "The letters to the paper contained false facts about the films."], ans: "a",
    why: { b: "The whole story is about the final night, so it really is closing.", c: "No reopening is mentioned anywhere.", d: "The narrator objects to who wrote the letters, not to facts in them." },
    hints: ["Read the second half of the first sentence and the sentence after it.", "What does Mrs Okafor's example show?"],
    u: "The narrator gives evidence straight after making the claim.",
    s: "'nobody who wrote angry letters … had bought a ticket in years'. Mrs Okafor calls it 'a tragedy' but has not seen a film since the narrator was in Year 4. The narrator thinks people who did not come cannot complain.",
    c: "The 'arithmetic' paragraph (thirty tickets on a good night) supports this view. ✓" },
  { n: 272, strand: "inference", lv: "a", passage: P, form: "A", obj: "Recognise when a narrator's explanation is unreliable.",
    stem: "The narrator says, 'my hands were shaking, which I put down to the draught from the foyer doors.' What does this most suggest?",
    mc: ["The narrator is more emotional about the closing than they are willing to admit.", "The heating in the cinema had finally broken down.", "The narrator was nervous about handling so much money.", "The narrator was ill on the final night."], ans: "a",
    why: { b: "The heating is noisy, but nothing says it broke. The narrator blames a draught, and even that sounds like an excuse.", c: "The narrator has just 'stopped counting the money', so money is not the worry.", d: "There is no sign of illness anywhere in the story." },
    hints: ["What has the narrator just seen happen at the cinema?", "Why might someone blame something as small as a draught?"],
    u: "A first-person narrator does not always tell us their true feelings. Readers can see more than the narrator says.",
    s: "The narrator has just watched the whole town arrive for the last night. Shaking hands suggest strong emotion, but the narrator blames 'the draught from the foyer doors'. This weak excuse shows they are hiding — perhaps even from themselves — how much they care.",
    c: "Other details, like keeping the program, point the same way. ✓" },
  { n: 273, strand: "inference", lv: "a", passage: P, form: "A", obj: "Interpret a symbol in a narrative.",
    stem: "At the end of the film, 'the beam folded itself back into the lens and was gone.' What does this image most suggest?",
    mc: ["Something the whole town shared is ending for good.", "The projector was broken and needed repairs.", "Mr Ferris was angry that people were clapping.", "The film was too old to be shown again."], ans: "a",
    why: { b: "Mr Ferris simply switched it off; it was not broken.", c: "He 'pretended not to notice' the clapping, which suggests he was moved or modest, not angry.", d: "The story never says the film itself cannot be shown again." },
    hints: ["Earlier, what did every face in the theatre do when the beam was on?", "This is the last time the projector is switched off at the Regent."],
    u: "In the earlier paragraph, the beam stretched above 'all those heads' and 'every face … was turned up' to it — it connected the whole audience.",
    s: "When the beam disappears into the lens, the light that joined the town together is gone. Since this is the last show, the image stands for the end of the Regent and what it meant to the community.",
    c: "Mr Ferris's words straight after, 'That's that', confirm the sense of an ending. ✓" },
  { n: 274, strand: "inference", lv: "a", passage: P, form: "A", obj: "Select details that reveal a narrator's hidden feelings.",
    stem: "Which **two** details best suggest that the narrator cares about the Regent more than they admit?",
    multi: ["The narrator keeps the program from 1987 in a desk drawer.", "The narrator describes the heating as noisy.", "The narrator sweeps the aisles one last time, though there was no reason to.", "The narrator sells a choc-top to Mrs Okafor.", "The narrator tells Mr Ferris that the numbers didn't work."], ans: ["a", "c"],
    why: { b: "The noisy heating is one of the narrator's reasons the cinema could not survive.", d: "Selling a choc-top is simply the narrator's job.", e: "This supports the narrator's 'arithmetic' view, not hidden feelings." },
    hints: ["Look for actions the narrator does not need to do.", "The narrator says 'I don't know why' about one of them."],
    u: "Actions can reveal feelings that a narrator does not state.",
    s: "Sweeping 'though there was no reason to' and keeping the program ('I don't know why', and taking it out 'some nights') are things you do for something you care about.",
    c: "The other choices are either part of the job or support the narrator's practical argument. ✓" },
  { n: 275, strand: "structure", lv: "a", passage: P, form: "A", obj: "Analyse the effect of a story's ending.",
    stem: "The story ends: 'It was arithmetic, though. I still say that.' What is the effect of ending with these lines?",
    mc: ["The return to the narrator's opening claim is ironic: after everything, it sounds as if they are trying to convince themselves.", "It proves that the narrator never cared about the cinema.", "It tells the reader the cinema will reopen once the numbers improve.", "It shows the narrator has decided to study maths."], ans: "a",
    why: { b: "The story's details show the opposite; the ending is ironic, not proof.", c: "Nothing suggests the cinema will reopen.", d: "'Arithmetic' refers to the ticket numbers, not to school subjects." },
    hints: ["Where has the narrator used the word 'arithmetic' before?", "Does the rest of the story make the narrator's claim seem complete?"],
    u: "Endings that echo the beginning invite the reader to compare: has anything changed?",
    s: "In paragraph 3 the narrator says the closing was 'arithmetic', not a tragedy. By the end we have seen shaking hands, the swept aisles and the kept program. 'I still say that' sounds stubborn rather than convincing, so the reader sees an irony the narrator will not admit.",
    c: "The word 'though' admits there is a reason to doubt the claim. ✓" },
];
