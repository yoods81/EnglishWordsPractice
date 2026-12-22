// Reading Y7 — passage 7 (poem, original). Written for Koala Study Mate; not from any NAPLAN or published text.
const P7 = {
  id: "y7-drought-breaks", title: "The Day the Drought Broke", kind: "poem", level: "a",
  text: `For eleven months the sky was a locked door,
blue and hard and polished,
and the dams shrank back like shy animals
into the cracked brown mouth of the paddock,
and the wind carried our topsoil off to someone else's town.

Dad stopped looking up.
He read the weather page the way you'd read
a letter from someone who has forgotten you,
then folded it small and dropped it in the bin.

The sheep wore the dust like old coats.
The creek was a crooked scar
we walked across without wetting our shoes,
and even the cockatoos sounded thirsty,
screeching at a sun that would not blink.

Then one afternoon in March
the air changed its mind.
It went heavy and green-smelling,
thick as a held breath,
and the light turned the colour of weak tea.

The first drops hit the tin roof
like someone knocking, unsure of their welcome.
Then the knocking became a crowd,
a stampede, a standing ovation,
a thousand hands applauding on the iron.

Mum ran out in her socks.
My little brother, who had never once
seen proper rain, stood on the veranda
with his palms held out
as though the sky were handing him a present.

And Dad — Dad just stood in the yard,
his hat in his hand, his shirt turning dark,
saying nothing at all,
and letting the sky say it for him.

By morning the creek had remembered its way.
It ran brown and noisy, full of sticks and news,
and the paddock drank, and drank,
and the frogs began their small loud arguments
as if they had only been waiting for permission.

We know it will not last forever.
Next year the door may lock again.
But for now the tank is singing in the downpipe,
and the whole dry world is learning
how to say thank you.`,
};

export default [
  { n: 71, strand: "vocab", lv: "y", passage: P7, obj: "Interpret a metaphor in a poem.",
    stem: "In the first line, 'the sky was **a locked door**'. What does this metaphor suggest?",
    mc: ["The rain was being kept away, and there seemed to be no way to make it come.", "The sky was dark and stormy for eleven months.", "The family stayed locked inside the house.", "The gate to the paddock had been locked."], ans: "a",
    why: { b: "The next line says the sky was 'blue and hard and polished' — clear, not stormy.", c: "This takes the 'door' literally. The door is the sky, not the house.", d: "No gate is mentioned. The poet is describing the sky, not the farm." },
    hints: ["What does a locked door stop you from getting?", "Look at the last stanza: 'Next year the door may lock again.' What would lock again?"],
    u: "A metaphor describes one thing as if it were another. Think about what a locked door does.",
    s: "A locked door keeps something out of reach. The clear, 'hard' sky held back the rain for eleven months, and nothing the family could do would open it.",
    c: "In the last stanza the 'door may lock again' — meaning the drought may return. ✓" },
  { n: 72, strand: "vocab", lv: "a", passage: P7, obj: "Identify personification in a line of poetry.",
    stem: "Tap the word in this line that makes the creek seem like a living thing that can think.",
    hot: "By morning the creek had remembered its way.", ans: "remembered",
    why: { "*": "Look for the action that only a person (or animal) with a mind could do.", "creek": "'Creek' is the thing being described, not the word that gives it human qualities.", "way": "A creek can have a path or 'way' — the human quality comes from the verb.", "morning": "'Morning' tells us when, not how the creek is described." },
    hints: ["Personification gives human actions or feelings to something that is not human.", "Can a creek really think back to the past?"],
    u: "Personification describes a non-living thing as if it could think, feel or act like a person.",
    s: "Only something with a memory can 'remember'. By saying the creek **remembered** its way, the poet makes the creek seem alive, as if it had simply forgotten how to flow during the drought.",
    c: "The same stanza gives the frogs 'arguments', and the last stanza has the tank 'singing' — more personification. ✓" },
  { n: 73, strand: "inference", lv: "a", passage: P7, obj: "Infer a character's feelings by linking two parts of a poem.",
    stem: "In stanza 7, Dad stands in the rain 'saying nothing at all, / and letting the sky say it for him'. What does this suggest?",
    mc: ["His relief is too strong to put into words, and the rain expresses it for him.", "He is annoyed that his shirt is getting wet.", "He is angry that the rain took so long to come.", "He cannot hear the family because the rain is too loud."], ans: "a",
    why: { b: "His shirt 'turning dark' shows how long he stands there willingly; he does not move away.", c: "Nothing in this stanza suggests anger; he holds his hat 'in his hand' as if in respect.", d: "This takes 'saying nothing' literally. The line is about his feelings, not about hearing." },
    hints: ["Look back at stanza 2. How did Dad feel during the drought?", "What would the rain mean to a farmer after eleven dry months?"],
    u: "Poems often show feelings through actions instead of naming them. Compare Dad at two points in the poem.",
    s: "In stanza 2 Dad 'stopped looking up' and threw the weather page away — he had lost hope. Now he stands bareheaded and silent in the rain. The rain itself 'says' what he feels: deep relief and gratitude.",
    c: "His silence contrasts with Mum running out and the brother's open palms — each person reacts in their own way. ✓" },
  { n: 74, strand: "structure", lv: "a", passage: P7, obj: "Explain how a sequence of images builds meaning.",
    stem: "In stanza 5 the rain is compared to 'someone knocking', then 'a crowd', 'a stampede' and 'a standing ovation'. What is the effect of this sequence?",
    mc: ["Each comparison is bigger than the last, showing the rain growing heavier and the excitement building.", "It shows the rain slowly getting lighter until it stops.", "It suggests that a crowd of visitors arrived at the farm.", "It shows that the rain was frightening, like a stampede of animals."], ans: "a",
    why: { b: "The order runs from one knock to a thousand hands — growing, not fading.", c: "This takes the comparisons literally. No visitors arrive.", d: "A stampede can be scary, but the sequence ends with a 'standing ovation' and 'applauding', which are joyful." },
    hints: ["Start with 'someone knocking'. How many people is that?", "Where does the sequence end, and how does applause feel?"],
    u: "Poets sometimes build a list of images that grow in size or strength. This is called a build-up, or climax.",
    s: "A single knock → a crowd → a stampede → a standing ovation. The sound gets louder and the rain heavier with each image, and finishing with applause makes the downpour feel like a celebration.",
    c: "The stanza's last line, 'a thousand hands applauding', is the biggest and loudest image. ✓" },
  { n: 75, strand: "purpose", lv: "a", passage: P7, obj: "Identify the tone of a poem's final stanza.",
    stem: "Which word pair best describes the **tone** of the final stanza?",
    mc: ["grateful but realistic", "carefree and certain", "bitter and angry", "frightened and worried"], ans: "a",
    why: { b: "The stanza begins 'We know it will not last forever', so it is not certain or carefree.", c: "Nothing in the stanza blames anyone; it ends with 'thank you'.", d: "It admits the drought may return, but the main feeling is thanks, not fear." },
    hints: ["Read the first two lines of the last stanza, then the last two.", "Is the speaker sure the good times will continue?"],
    u: "Tone is the attitude or feeling the writer's words create. A stanza can mix two feelings.",
    s: "'We know it will not last forever. / Next year the door may lock again' is realistic. 'The tank is singing … learning how to say thank you' is grateful. So the tone is grateful but realistic.",
    c: "The word 'But' joins the two feelings: realistic about the future, thankful for now. ✓" },
];
