// Reading Y7 — Test A, passage 6 (poem, original). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-big-school", title: "Big School", kind: "poem",
  text: `On the first morning the gates are a mouth
that swallows us whole, five hundred at once,
and I am a pebble washed in with the tide,
rolled and tumbled, lost.

The corridors stretch like streets in a city
whose map I have not been given.
Bells ring. Doors slam. Somewhere
a locker clangs like a dropped saucepan,
and everyone except me
knows exactly where to go.

At recess I stand by the bubblers
and practise looking busy.
My lunch is a stone in my bag.
The older kids are giants, laughing high above me
in a language made of jokes I don't get.

In maths a girl called Priya lends me a ruler
and rolls her eyes at the clock with me
as the minutes crawl past on their hands and knees.
By science we share a secret joke
about the skeleton in the corner
who looks like he's waiting for a bus.

On the fourth day I find the library on my own.
On the fifth, I give directions
to a boy who looks the way I felt —
eyes wide, map upside down,
a pebble in the tide.

Now the gates are only gates.
The corridors are only corridors,
and I know which stairs to take two at a time.
The bell rings.
I don't look at the map.
I just go.`,
};

export default [
  { n: 261, strand: "inference", lv: "f", passage: P, form: "A", obj: "Infer a speaker's feelings from imagery in a poem.",
    stem: "How does the speaker feel on the first morning?",
    mc: ["small, lost and overwhelmed", "excited and confident", "bored and sleepy", "angry with the other students"], ans: "a",
    why: { b: "Confidence comes at the end of the poem, not on the first morning.", c: "Nothing suggests boredom; the speaker is 'rolled and tumbled, lost'.", d: "The speaker feels lost among the others, not angry with them." },
    hints: ["Read the first stanza again.", "What happens to a pebble washed in by the tide?"],
    u: "The poem does not name the feeling directly, so look at the pictures the words create.",
    s: "The gates 'swallow us whole, five hundred at once', and the speaker is 'a pebble washed in with the tide, / rolled and tumbled, lost'. A tiny pebble pushed about by the sea feels small and helpless.",
    c: "The second stanza agrees: 'everyone except me / knows exactly where to go'. ✓" },
  { n: 262, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Interpret personification in a poem.",
    stem: "\"the minutes crawl past on their hands and knees\". What does this line suggest?",
    mc: ["Time seems to pass very slowly.", "The students are crawling on the floor.", "The clock in the room is broken.", "The maths lesson finishes early."], ans: "a",
    why: { b: "It is the minutes, not the students, that 'crawl' — this is not meant literally.", c: "Nothing says the clock is broken; it just seems slow.", d: "Crawling is slow, so the lesson feels long, not short." },
    hints: ["Who or what is doing the crawling?", "Is crawling a fast or a slow way to move?"],
    u: "Personification gives human actions to something that is not human — here, time.",
    s: "Minutes cannot really crawl. By giving them 'hands and knees', the poet shows that the lesson feels as if it is moving at a crawl — very slowly. Priya 'rolls her eyes at the clock' for the same reason.",
    c: "Try it: 'as the minutes pass very slowly'. The meaning fits the eye-rolling. ✓" },
  { n: 263, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Identify a word chosen for its sound (onomatopoeia).",
    stem: "Tap the word in these lines that **imitates a sound**.",
    hot: "a locker clangs like a dropped saucepan,", ans: "clangs",
    why: { "*": "Look for the word that sounds like the noise it describes.", "saucepan": "'Saucepan' names an object in the comparison; the sound word comes earlier.", "dropped": "'Dropped' tells you what happened to the saucepan, not what it sounds like." },
    hints: ["Say each word aloud.", "Which word sounds like metal banging?"],
    u: "Onomatopoeia is a word that sounds like the noise it names, such as 'buzz' or 'bang'.",
    s: "'Clangs' imitates the loud ringing sound of metal hitting metal. The comparison 'like a dropped saucepan' helps us hear it even more clearly.",
    c: "It fits the noisy list around it: 'Bells ring. Doors slam.' ✓" },
  { n: 264, strand: "structure", lv: "y", passage: P, form: "A", obj: "Describe how mood changes across a poem.",
    stem: "How does the speaker's mood change from the beginning to the end of the poem?",
    mc: ["from feeling lost and alone to feeling confident and at home", "from feeling happy to feeling homesick", "from feeling bored to feeling scared", "it stays nervous the whole way through"], ans: "a",
    why: { b: "It is the other way round: the worry is at the start, the ease at the end.", c: "The speaker is never bored, and is far less scared by the end.", d: "The last stanza shows confidence: 'I don't look at the map. / I just go.'" },
    hints: ["Compare the first two stanzas with the last one.", "What changes after Priya lends the ruler?"],
    u: "To track mood, compare how the speaker feels at different points in the poem.",
    s: "Stanzas 1–3: 'lost', 'everyone except me', 'my lunch is a stone'. Stanza 4: a friend and a shared joke. Stanza 5: finding the library alone and helping someone else. Last stanza: the gates are 'only gates' and the speaker takes stairs 'two at a time'.",
    c: "The poem moves step by step — friendship, independence, then confidence. ✓" },
  { n: 265, strand: "purpose", lv: "a", passage: P, form: "A", obj: "Explain why a poet repeats an image.",
    stem: "In the fifth stanza, the poet repeats the image of **a pebble in the tide**. Why?",
    mc: ["to show the speaker now recognises their old feeling in someone else, and has changed", "to show the speaker still feels just as lost as on the first day", "to suggest the school is close to the beach", "to describe the new boy's clothes"], ans: "a",
    why: { b: "By then the speaker is giving directions, so they are no longer lost.", c: "The tide is a comparison for how the speaker felt, not a real place.", d: "The image describes how the boy feels, not what he wears." },
    hints: ["Who did the pebble image describe in the first stanza?", "Who does it describe in the fifth stanza — and what is the speaker doing for him?"],
    u: "When a poet repeats an image, it often links two moments so the reader can compare them.",
    s: "In stanza 1, the speaker was 'a pebble washed in with the tide'. In stanza 5, the same image describes a boy 'who looks the way I felt', while the speaker gives him directions. The repeat shows how far the speaker has come.",
    c: "The word 'felt' (past tense) confirms the feeling belongs to the speaker's past. ✓" },
];
