// Reading Y9 — passage 7 (poem, original). Written for Koala Study Mate; not from any NAPLAN or published text.
const P7 = {
  id: "y9-what-the-creek-keeps", title: "What the Creek Keeps", kind: "poem", level: "a",
  text: `I.
When I was nine, the creek was a talker.
It chattered over stones all summer,
gossiped with the reeds,
told the same long story to the river
and never once ran out of breath.

Grandad said it was older than the fences,
older than the farm, older than the name
someone painted on the gate.
He said the land had been reading it
for thousands of years before we came
to add our scribble in the margins.

II.
This year I come back in January
and the creek has lost its voice.
Its bed is a cracked plate,
glazed white with salt,
and the stones it used to polish
lie scattered like old teeth.

The river red gums lean in close,
the way people lean over a hospital bed,
dropping their leaves like quiet apologies.
A heron stands where the deep pool was,
one leg folded, thinking it over.

Grandad doesn't walk down here anymore.
His knees, he says. But I have seen him
watching from the verandah, hat in his hands,
like a man waiting outside a room
for news he already knows.

III.
I go down alone, with a spade,
because I don't know what else to bring.
I dig where the pool was, half a metre,
and the soil turns from dust to brown,
from brown to dark, from dark to cool —
and there, at the bottom, a thin shine,
a held breath:
water.

Not much. A cupful, maybe. Enough.

I kneel there longer than I mean to,
my hands in the cold mud,
the way you might hold the wrist of someone sleeping
just to feel that something is still going on
beneath the quiet.
When I climb out, the paddocks look the same,
brown to the edge of the sky,
but I don't.

IV.
That night the thunder rolls in from the west
like furniture being dragged across the sky.
By morning the creek is clearing its throat,
coughing up leaves and the summer's dust,
finding the old words slowly, one by one,
the way Grandad finds his after a long silence.

He walks down with me, slowly,
and we stand on the bank, not talking,
because for once it is the creek's turn.
It tells the story the way it always has,
and I understand that it never forgot it.
It was only keeping it underground,
deep where the heat could not reach,
waiting for someone to come and listen.`,
};

export default [
  { n: 71, strand: "vocab", lv: "y", passage: P7, obj: "Interpret a metaphor in a poem.",
    stem: "'Its bed is a cracked plate, / glazed white with salt'. What does this metaphor suggest about the creek bed?",
    mc: ["It is dry, hard and broken, with a white crust of salt.", "It is smooth and shiny like new crockery.", "Someone has dropped dishes in the creek.", "It is full of water that reflects the sky."], ans: "a",
    why: { b: "The plate is 'cracked', so the image is of something damaged, not new.",
      c: "This reads the metaphor literally — the poet is comparing the bed to a plate, not describing real dishes.",
      d: "Section II says the creek 'has lost its voice' — it is dry, not full." },
    hints: ["What does a 'cracked' plate look and feel like?", "When mud dries out in a drought, what happens to its surface?"],
    u: "A metaphor describes one thing as if it were another. Think about which features of a plate the poet wants us to notice.",
    s: "A cracked plate is hard, flat and split into pieces; 'glazed white' adds a shiny white coating. Dried creek mud cracks into pieces, and salt left behind as water evaporates leaves a white crust.",
    c: "This fits the drought in section II, where the creek is silent and the deep pool is gone. ✓" },
  { n: 72, strand: "inference", lv: "a", passage: P7, obj: "Infer a character's emotions from a simile in a poem.",
    stem: "Grandad watches 'like a man waiting outside a room / for news he already knows.' What does this suggest about him?",
    mc: ["He is grieving, believing the creek is lost, and cannot bear to look closely.", "His sore knees are the only reason he stays on the verandah.", "He is angry with the speaker for going to the creek.", "He no longer cares about the creek or the farm."], ans: "a",
    why: { b: "The speaker says 'His knees, he says. But …' — the 'But' tells us the knees are an excuse.",
      c: "Nothing suggests anger; he later walks down with the speaker.",
      d: "Someone who did not care would not watch with his 'hat in his hands' — a sign of respect or sorrow." },
    hints: ["Who waits outside a room for news?", "What kind of news might someone 'already know'?"],
    u: "This simile compares Grandad to someone waiting outside a hospital room — it links to the gum trees leaning 'over a hospital bed'.",
    s: "Waiting for news you 'already know' means expecting bad news, such as a death. Grandad believes the creek is dying, and staying away protects him from seeing it. 'Hat in his hands' adds a sense of mourning.",
    c: "In section IV, once the creek recovers, he walks down with the speaker — showing it was sadness, not his knees, that kept him away. ✓" },
  { n: 73, strand: "main-idea", lv: "a", passage: P7, obj: "Identify the theme of a poem.",
    stem: "Which statement best expresses a central **theme** of the poem?",
    mc: ["Things that seem lost may survive out of sight, waiting to be renewed.", "Droughts in Australia are becoming worse every year.", "Children should not dig holes in creek beds.", "Old people should listen more carefully to young people."], ans: "a",
    why: { b: "The poem describes one drought on one farm; it makes no claim about trends.",
      c: "Digging is how the speaker discovers the hidden water — it is presented as hopeful, not wrong.",
      d: "In the poem the speaker learns from Grandad and the land; the poem does not make this argument." },
    hints: ["What does the speaker find at the bottom of the hole?", "Read the final four lines carefully."],
    u: "A theme is a big idea about life that the poem explores, not just a summary of what happens.",
    s: "The creek seems dead, yet water is 'keeping' underground. After the rain, it tells its story again — it 'never forgot it'. Grandad, too, finds his words 'after a long silence'. The poem suggests that what seems lost can endure and return.",
    c: "The title, 'What the Creek Keeps', points to the same idea: something kept safe through hard times. ✓" },
  { n: 74, strand: "structure", lv: "a", passage: P7, obj: "Trace an extended metaphor across the structure of a poem.",
    stem: "The poem describes the creek as if it had a voice. Put these images in the order they appear in the poem.",
    order: ["The creek is 'a talker' that chatters over stones.", "The creek 'has lost its voice'.", "Water lies at the bottom of the hole like 'a held breath'.", "The creek is 'clearing its throat'.", "The creek 'tells the story the way it always has'."],
    why: { "*": "The four numbered sections move from the creek's voice, to silence, to a hidden breath, to the voice returning — the extended metaphor follows the poem's pattern of loss and renewal." },
    hints: ["Each image belongs to one of the numbered sections I–IV.", "Think: talking → silence → breath → throat → speaking again."],
    u: "An extended metaphor carries one comparison through a whole poem. Here the creek is like a person with a voice.",
    s: "Section I: a 'talker'. Section II: 'lost its voice'. Section III: 'a held breath'. Section IV: 'clearing its throat', and finally it 'tells the story'.",
    c: "The order matches the drought story: alive, silent, a sign of life, recovering, fully restored. ✓" },
  { n: 75, strand: "purpose", lv: "a", passage: P7, obj: "Analyse why a poet links two subjects through comparison.",
    stem: "In section IV, the creek finds its old words 'the way Grandad finds his after a long silence'. Why does the poet make this comparison?",
    mc: ["to connect the creek and Grandad, showing that both are recovering after a hard time", "to show that Grandad has trouble speaking because of his age", "to suggest that Grandad and the creek are both about to disappear", "to explain that Grandad taught the creek how to talk"], ans: "a",
    why: { b: "This reads it too literally. The 'long silence' matches the drought — a time of grief, not a medical problem.",
      c: "Section IV is about recovery: the rain comes and Grandad walks down. Nothing is disappearing.",
      d: "The creek is personified; it does not literally learn from Grandad." },
    hints: ["When was Grandad silent or absent in the poem?", "What happens to both the creek and Grandad in section IV?"],
    u: "Poets often link two subjects so that what happens to one helps us understand the other.",
    s: "In section II, both are silent: the creek 'has lost its voice' and Grandad stays on the verandah. In section IV, both return: the creek finds 'the old words' and Grandad walks down to the bank. The comparison shows their recovery is shared.",
    c: "They stand together 'not talking, because for once it is the creek's turn' — the two are now in step. ✓" },
];
