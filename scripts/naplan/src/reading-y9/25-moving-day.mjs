// Reading Y9 — Test A, passage 5 (poem). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-moving-day", title: "Moving Day", kind: "poem",
  text: `The house is learning to echo.
Each room we empty
hands our voices back to us,
a little thinner than we gave them.

Mum wraps the plates in yesterday's news,
so every cup we own
will wake in the new kitchen
knowing about floods up north
and a cricket score
nobody will remember.

Dad unscrews the curtain rods.
My brother tapes the boxes shut
with the seriousness of a surgeon,
writing BOOKS, BATHROOM, MISC
in letters that lean like tired fence posts.

Next door, the neighbour's kelpie
watches us through a gap in the palings,
head tilted, the way she always does
when something in the world
has stopped making sense.
I know exactly how she feels.

Outside, the lemon tree
we planted the summer Nan died
is heavy with fruit
that will ripen for strangers.
Mum fills a shopping bag anyway,
then stands there holding it
as if she has forgotten
what lemons are for.

I am given the smallest job:
the laundry shelf, the pegs,
the jar of buttons no one has sewn on
in eleven years.
I take my time.
I am in no hurry to be finished.

Behind the laundry door
pencil lines climb the frame,
a ladder of birthdays
with our names beside each rung.
Here is the year I was four
and stood on tiptoe to cheat.
Here is the year my brother passed me,
the line he drew himself,
pressed so hard it scarred the paint.

The new owners will paint this door.
They will choose a colour
from a card with a cheerful name —
Morning Mist, perhaps, or Coastal Calm —
and one coat will be enough
to make us disappear.

I think about asking Dad
to take the frame with us,
to prise it off with the claw of his hammer
and wedge it in the truck
between the fridge and the mattress.
I know what he would say.
I don't ask.

Instead I find a pencil
and stand against the wood
one last time, heels to the skirting board,
the way we always did.
I draw the line myself.
It's crooked.
I don't fix it.

When the truck pulls out
the house looks smaller,
the way a face looks smaller
when someone has stopped smiling.
My brother waves at it.
He says he isn't, but he is.

Tonight, in a room
that smells of someone else's carpet,
I will lie awake and measure
the distance between here and there,
and it will not be in kilometres.`,
};

export default [
  { n: 251, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Interpret figurative language in a poem.",
    stem: "The poem opens: 'The house is learning to echo.' What does this line suggest?",
    mc: ["As the rooms are emptied, sounds bounce back because nothing is left to soften them.", "The house is old and falling apart.", "The family is shouting because they are angry.", "Someone in the house is practising singing."], ans: "a",
    why: { b: "Nothing in the poem says the house is falling apart; it is being emptied.", c: "The family is busy and sad, not angry.", d: "This reads 'learning' as if a person were practising a sound. Nobody sings in the poem — it is the empty house that 'learns' to echo." },
    hints: ["Read the next three lines of the first stanza.", "Why do empty rooms sound different from full ones?"],
    u: "The house is given a human action ('learning'). This is personification.",
    s: "The next lines say 'Each room we empty / hands our voices back to us'. Without furniture and curtains, voices echo. The house is 'learning' this new sound as it empties.",
    c: "'a little thinner than we gave them' also hints that the family's voices are quieter and sadder. ✓" },
  { n: 252, strand: "inference", lv: "f", passage: P, form: "A", obj: "Infer a speaker's feelings from their actions.",
    stem: "The speaker says, 'I take my time. / I am in no hurry to be finished.' Why does the speaker work slowly?",
    mc: ["The speaker does not want to leave the house.", "The laundry shelf is the hardest job.", "The speaker is tired after carrying boxes.", "The speaker is waiting for the new owners to arrive."], ans: "a",
    why: { b: "The speaker calls it 'the smallest job', so it is not the hardest.", c: "The poem does not say the speaker carried boxes or was tired.", d: "The new owners are only imagined later; they are not expected that day." },
    hints: ["What happens when all the jobs are finished?", "How does the speaker feel about the house throughout the poem?"],
    u: "The speaker has an easy job but chooses to do it slowly.",
    s: "Finishing the packing means leaving. Taking time over 'the smallest job' delays that moment, which shows the speaker does not want to go.",
    c: "Later the speaker wants to take the door frame along — more evidence of not wanting to leave. ✓" },
  { n: 253, strand: "inference", lv: "y", passage: P, form: "A", obj: "Identify what a recurring image symbolises.",
    stem: "What do the pencil lines on the laundry door frame **mainly** represent in the poem?",
    mc: ["the family's shared history of growing up in the house", "the speaker's wish to be taller than the brother", "the damage the family has done to the house", "a list of the jobs still left to do"], ans: "a",
    why: { b: "The tiptoe memory is one small moment, not what the lines mainly stand for.", c: "One line 'scarred the paint', but the lines are treasured, not seen as damage.", d: "The lines record birthdays and heights, not jobs." },
    hints: ["What does each line record?", "Why would the speaker want to take the frame to the new house?"],
    u: "A symbol is an object that stands for a bigger idea.",
    s: "The lines are 'a ladder of birthdays with our names beside each rung' — a record of the children growing up over many years in this home. Painting over them would 'make us disappear'.",
    c: "The speaker adds one last line before leaving, keeping the record going to the very end. ✓" },
  { n: 254, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Identify the word that carries a key idea in a line of poetry.",
    stem: "Tap the word that shows what the speaker fears painting the door will do to the family's memories.",
    hot: "and one coat will be enough to make us disappear.", ans: "disappear",
    why: { "*": "Look for the word that describes the effect of the paint on 'us'.", "coat": "'coat' names the paint, not what it will do.", "enough": "'enough' tells us how little paint is needed, not the result." },
    hints: ["What does the paint cover up?", "Which word says what will happen to 'us'?"],
    u: "The new owners will paint over the pencil lines.",
    s: "The lines record the family, so covering them will 'make us disappear' — as if the family had never lived there.",
    c: "The cheerful paint names (Morning Mist, Coastal Calm) contrast sharply with this sad word. ✓" },
  { n: 255, strand: "structure", lv: "a", passage: P, form: "A", obj: "Analyse how a poem's ending develops an earlier idea.",
    stem: "The poem ends: 'I will lie awake and measure / the distance between here and there, / and it will not be in kilometres.' How does this ending connect to the rest of the poem?",
    mc: ["It returns to the idea of measuring from the door frame, but now the distance measured is emotional rather than physical.", "It shows that the new house is very far away from the old one.", "It suggests the speaker will soon move back to the old house.", "It explains that the speaker cannot sleep because the new carpet smells."], ans: "a",
    why: { b: "'it will not be in kilometres' tells us the poem is not about physical distance.", c: "Nothing suggests a move back; the house has new owners.", d: "The carpet smell shows the room is unfamiliar, but the measuring is the main idea of the ending." },
    hints: ["Where else in the poem is something measured?", "If the distance is not in kilometres, what could it be measured in?"],
    u: "Poems often bring back an earlier image at the end, with a changed meaning.",
    s: "Earlier, the family measured height on the door frame. At the end the speaker 'measures' again, but the distance is how far they feel from home and their past — a feeling, not kilometres.",
    c: "The poem moves from physical marks (pencil lines) to an inner feeling, which makes the ending stronger. ✓" },
];
