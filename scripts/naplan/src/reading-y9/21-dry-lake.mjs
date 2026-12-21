// Reading Y9 — Test A, passage 1 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-dry-lake", title: "The Lake That Wasn't", kind: "narrative",
  text: `Everyone in Merrigup called it the lake, although Jesse had never once seen water in it. For most of the year it was a wide white crust of salt that stretched to the horizon, so bright at midday that it hurt to look at. Tourists sometimes stopped on the highway to photograph it. Jesse could not imagine why.

He had lived in Merrigup for all of his fifteen years and had never found it interesting. The town had one shop, which closed at four, a football oval the colour of burnt toast, and phone reception that disappeared whenever the wind changed. When his mother asked him to take his cousin Ava out to the lake for the afternoon, he groaned loudly enough for the neighbours to hear.

Ava was nine. She had arrived from Melbourne three days earlier, the morning after the biggest storm the district had seen in years, with a notebook, a magnifying glass and a list. The list was titled THINGS I WILL FIND. It had twenty-three items on it, and Jesse had never heard of most of them.

"Shield shrimp," she read aloud as they walked out along the track. "Banded stilts. Salt crystals shaped like cubes. What's a shield shrimp?"

"No idea," said Jesse, who knew perfectly well but did not feel like explaining.

When they reached the edge, he stopped. The lake was not white. For the first time in his life it held water — a thin, shining sheet of it, no deeper than his ankles, reflecting the clouds so perfectly that the sky seemed to continue under his feet.

Ava did not wait for permission. She waded straight in, crouched and scooped up a handful of water. Tiny shapes were darting about in her palm.

"They're alive!" she shrieked, and a flock of birds standing far out on the water rose all at once, with a sound like a sheet being shaken out.

"Where did they go?" she whispered.

"They'll come back," Jesse said, surprising himself. "Those shrimp hatch from eggs that sit in the dry mud for years, waiting for rain. The birds fly in from hundreds of kilometres away to feed on them. If you stand still, they'll land again."

They stood still. Slowly the birds circled and settled, until the water around them was crowded with long pink legs. Ava ticked something on her list and looked up at him with an expression he had not seen on anyone's face for a long time. It took him a moment to recognise it as admiration.

By the time the sun was low, Ava had ticked off eleven items. Jesse had found six of them for her. He had also told her, without quite meaning to, about the summer his grandfather had shown him salt crystals as big as sugar cubes, and about the night the whole lake had glowed silver under a full moon.

"You know everything about this place," Ava said as they walked home.

Jesse almost told her that there was nothing much to know. Instead he looked back at the lake, where the last of the birds were landing, one after another, on water that had not been there a week ago.

"Not everything," he said. "The water won't last long. We'd better come back tomorrow."

That night, when the reception finally returned, he caught himself searching for how long a shield shrimp egg can wait.`,
};

export default [
  { n: 211, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find the reasons given for a character's feeling.",
    stem: "At the start of the story, why does Jesse groan when his mother asks him to take Ava out?",
    mc: ["He finds Merrigup and the lake boring.", "He is afraid of getting stuck in the salt.", "He has to work at the shop until four.", "He thinks Ava is too young to walk that far."], ans: "a",
    why: { b: "Nothing in the story says he is afraid of the lake.", c: "The shop is mentioned only because it closes at four, as one more dull thing about the town.", d: "The story never says he worries about Ava's age." },
    hints: ["Read paragraphs 1 and 2 carefully.", "What does paragraph 2 say Jesse thought of Merrigup after fifteen years?"],
    u: "The groan comes at the end of paragraph 2, so look for the reasons just before it.",
    s: "Paragraph 1 says Jesse 'could not imagine why' tourists photograph the lake. Paragraph 2 says he 'had never found it interesting' and lists the early-closing shop and bad reception. He groans because he expects a dull afternoon.",
    c: "The list of complaints comes straight before the groan, so it explains it. ✓" },
  { n: 212, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Interpret figurative description in context.",
    stem: "The water was 'reflecting the clouds so perfectly that **the sky seemed to continue under his feet**'. What does this description suggest about the water?",
    mc: ["It was very still and shiny, like a mirror.", "It was deep enough to swim in.", "It was full of fast-moving shrimp.", "It was dark and muddy."], ans: "a",
    why: { b: "The same sentence says it was 'no deeper than his ankles'.", c: "The shrimp are found later, in Ava's hand; this sentence is about the reflection.", d: "Dark, muddy water would not reflect the clouds 'so perfectly'." },
    hints: ["What kind of surface reflects clouds clearly?", "How deep does the same sentence say the water was?"],
    u: "The writer describes how the water looked, not how deep it was.",
    s: "If the clouds appear perfectly in the water, its surface must be calm and shiny. Looking down, Jesse sees sky — as if the sky carries on beneath him.",
    c: "'a thin, shining sheet' in the same sentence supports a mirror-like surface. ✓" },
  { n: 213, strand: "inference", lv: "f", passage: P, form: "A", obj: "Infer a character's attitude from a gap between words and thoughts.",
    stem: "\"No idea,\" said Jesse, who knew perfectly well but did not feel like explaining.\n\nWhat does this show about Jesse at this point in the story?",
    mc: ["He is not yet willing to make an effort for Ava.", "He has forgotten what a shield shrimp is.", "He wants Ava to look it up in her notebook.", "He is too shy to speak to his cousin."], ans: "a",
    why: { b: "The sentence says he 'knew perfectly well', so he has not forgotten.", c: "Nothing suggests he is trying to teach her to look things up; he simply does not feel like explaining.", d: "He talks to her easily later, and the narrator gives a different reason." },
    hints: ["Does Jesse really have no idea?", "Why would someone pretend not to know an answer?"],
    u: "Jesse's words ('No idea') and the narrator's comment ('knew perfectly well') do not match.",
    s: "He knows the answer but will not share it, because he 'did not feel like explaining'. At this stage he is still grumpy and unwilling to put in effort for Ava.",
    c: "Later he explains the shrimp 'surprising himself', which shows how much he changes. ✓" },
  { n: 214, strand: "structure", lv: "y", passage: P, form: "A", obj: "Sequence key events that show a character's change.",
    stem: "Put these events in the order they happen in the story.",
    order: ["Ava reads items from her list aloud.", "Jesse sees that the lake is holding water.", "Ava's shriek makes the birds fly up.", "Jesse explains where the shrimp come from.", "Jesse notices that Ava admires him.", "Jesse says they should come back tomorrow."],
    why: { "*": "Follow the afternoon from the walk out, to the lake's edge, to the birds, to the walk home." },
    hints: ["The list is read on the track, before they reach the lake.", "Jesse explains the shrimp after Ava asks where the birds went."],
    u: "The story follows one afternoon in time order, so the order of the paragraphs is the order of the events.",
    s: "Ava reads her list on the track. At the edge, Jesse sees the water. Ava's shriek scares the birds. Jesse explains the shrimp and the birds. When the birds land again, she looks at him with admiration. On the way home he says they should come back.",
    c: "Each event leads to the next: the shriek leads to the question, and the explanation leads to the admiration. ✓" },
  { n: 215, strand: "inference", lv: "y", passage: P, form: "A", obj: "Interpret a detail that mirrors a character's change.",
    stem: "Jesse explains that shield shrimp hatch 'from eggs that sit in the dry mud for years, waiting for rain'. How does this detail connect to Jesse himself?",
    mc: ["Like the eggs, Jesse's interest in his home has been waiting, and it comes to life when something new happens.", "Like the eggs, Jesse is stuck in Merrigup and will never leave.", "Like the shrimp, Jesse is too small to be noticed by others.", "Like the birds, Jesse plans to fly far away from the town."], ans: "a",
    why: { b: "The story is about Jesse changing, not about being stuck; the eggs do hatch.", c: "Ava notices and admires Jesse, so he is not unnoticed.", d: "At the end he wants to come back tomorrow, not leave." },
    hints: ["What happens to the eggs once the rain comes?", "How is Jesse different at the end compared with the start?"],
    u: "Writers sometimes use a detail from nature to reflect what is happening inside a character.",
    s: "For fifteen years Jesse found nothing interesting, like a lake that is always dry. The rain and Ava's visit bring the lake to life — and they also bring out knowledge and interest that were already in him, like eggs waiting in the mud.",
    c: "The last line shows him searching for how long the eggs can wait — his new interest is now active. ✓" },
];
