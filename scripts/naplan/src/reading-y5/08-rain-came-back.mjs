// Reading Y5 — passage 8 (poem). Written for Koala Study Mate; not from any NAPLAN or published text.
const P8 = {
  id: "y5-rain-came-back", title: "The Night the Rain Came Back", kind: "poem", level: "a",
  text: `All summer the paddocks were the colour of toast.
The dam shrank to a puddle
and then to a crust of cracked clay,
like a jigsaw nobody wanted to finish.

Dad stopped saying, "Maybe tomorrow."
He just checked the sky each evening
the way you check a letterbox
when you know it will be empty.

The sheep stood in what shade they could find,
heads low, saving their steps.
Even the galahs were quiet,
perched in the dead gum like pink and grey ornaments.

Then one night in March
the iron roof began to tick —
one drop, then ten, then a thousand,
until the whole house was a drum.

Nobody went back to bed.
Mum opened the back door wide
and we stood on the veranda in our pyjamas,
breathing in the smell of wet dust.

Dad walked straight out into it.
He didn't say anything.
He just tipped his face up to the sky
and let the rain wash the waiting off.

By morning the creek was talking again,
chattering over its stones
as if it had saved up
a whole summer of news.

And down by the fence, so small you'd miss them,
the first green threads of grass
were pushing up through the ground
like a promise someone finally kept.`,
};

export default [
  { n: 81, strand: "vocab", lv: "y", passage: P8, obj: "Explain the meaning of a metaphor.",
    stem: "The poet writes that **'the whole house was a drum'**. What does this mean?",
    mc: ["The rain on the roof was loud and steady, like drumming.", "Someone in the family was playing a drum.", "The house was round, like a drum.", "The house was empty inside."], ans: "a",
    why: { b: "Took the words literally. Nobody plays an instrument in the poem.", c: "Compared the shape instead of the sound. The lines before are about the noise of drops on the roof.", d: "A drum is hollow, but the family is inside the house, so it is not empty." },
    hints: ["Read the two lines before this one.", "What sound does rain make on an iron roof?"],
    u: "A metaphor says one thing *is* another to show how they are alike. Work out what the house and a drum have in common here.",
    s: "The lines before say 'the iron roof began to tick — one drop, then ten, then a thousand'. So many drops hitting the roof make a loud, beating sound, like a drum.",
    c: "The next stanza says 'Nobody went back to bed' — it was too loud and exciting to sleep. ✓" },
  { n: 82, strand: "inference", lv: "a", passage: P8, obj: "Interpret a simile to understand a character's feelings.",
    stem: "Dad checked the sky **'the way you check a letterbox when you know it will be empty'**. What does this tell you about Dad?",
    mc: ["He kept looking for rain out of habit, but no longer expected any.", "He was waiting for an important letter.", "He was sure it would rain that evening.", "He did not care whether it rained or not."], ans: "a",
    why: { b: "Took the comparison literally. The letterbox shows how Dad looked at the sky, not something he was waiting for.", c: "The words 'you know it will be empty' show he did not expect rain.", d: "He still checked the sky every evening, and later he walks out into the rain — he cared a lot." },
    hints: ["How do you feel when you check something you know will be empty?", "Read the line before: what did Dad stop saying?"],
    u: "A simile compares two things using 'like' or 'the way'. Think about what the two things have in common.",
    s: "You might check an empty letterbox just because you always do, without hope. Dad also 'stopped saying, \"Maybe tomorrow.\"' So he still looked at the sky each evening, but he had stopped expecting rain.",
    c: "His silent walk into the rain later shows how much it meant to him after so much waiting. ✓" },
  { n: 83, strand: "vocab", lv: "y", passage: P8, obj: "Identify a word that gives a thing human qualities (personification).",
    stem: "Tap the word in this line that makes the creek seem like a **person**.",
    hot: "By morning the creek was talking again,", ans: "talking",
    why: { "*": "Look for an action that people do but a creek cannot really do.", creek: "'creek' is the thing being described, not the human action.", morning: "'morning' tells us when, not what the creek did." },
    hints: ["What can people do that a creek cannot?", "The next line says the creek was 'chattering'."],
    u: "Personification describes a thing as if it were a person, to help us picture it.",
    s: "A creek cannot really talk. Saying it 'was talking' describes the sound of the running water as if it were a voice.",
    c: "The next lines continue the idea: it was 'chattering' and had 'a whole summer of news'. ✓" },
  { n: 84, strand: "structure", lv: "a", passage: P8, obj: "Explain how the organisation of a poem supports its meaning.",
    stem: "How is this poem organised?",
    mc: ["The first stanzas describe the dry time, and the rest describe the rain and what it brings.", "Each stanza describes a different season of the year.", "The stanzas tell what happens to the sheep, then the galahs, then the creek.", "The poem begins and ends with the same stanza."], ans: "a",
    why: { b: "The dry time is all one summer, and the rain comes in March. The stanzas do not move through four seasons.", c: "The sheep, galahs and creek are each mentioned in one stanza, but they are details, not the plan of the whole poem.", d: "The first stanza is about dry paddocks and the last is about new grass — they are different." },
    hints: ["Find the stanza that begins with 'Then'.", "Compare the stanzas before it with the ones after it."],
    u: "Look at what each stanza is about, and where the poem changes.",
    s: "Stanzas 1–3 show the drought: toast-coloured paddocks, a cracked dam, quiet animals. Stanza 4 begins 'Then one night in March' and the rain arrives. Stanzas 4–8 show the rain and the new life after it.",
    c: "The turning point is the word 'Then', and the mood changes from tired to joyful. ✓" },
  { n: 85, strand: "main-idea", lv: "a", passage: P8, obj: "Interpret the closing image of a poem to state its main message.",
    stem: "The poem ends with grass growing **'like a promise someone finally kept'**. What main idea does this ending give the poem?",
    mc: ["After a long and hard wait, hope has come true.", "Grass grows best when it is near a fence.", "People should always keep their promises.", "The family will soon have to wait for rain again."], ans: "a",
    why: { b: "The fence only tells us where the grass was. It is not the poem's message.", c: "The poem compares the grass to a kept promise; it is not giving a lesson about promises.", d: "Nothing at the end suggests the dry time will return; the mood is hopeful." },
    hints: ["What had the family been waiting and hoping for?", "How does it feel when a promise is finally kept?"],
    u: "The final image of a poem often sums up its main message.",
    s: "The family waited all summer for rain, and Dad had almost given up hope. The new grass is the first sign that things will grow again — like a promise that took a long time but was 'finally kept'.",
    c: "The word 'finally' links back to all the waiting in the poem, and 'promise' fits the hopeful mood. ✓" },
];
