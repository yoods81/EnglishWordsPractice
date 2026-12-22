// Reading Y7 — passage 6 (discussion: two sides of an issue). Written for Koala Study Mate; not from any NAPLAN or published text.
const P6 = {
  id: "y7-zoos-debate", title: "Should Zoos Still Exist?", kind: "discussion", level: "a",
  text: `Few places spark arguments quite like the zoo. For some people, a zoo is a place of wonder where children meet animals they would otherwise only see on a screen. For others, it is an outdated idea that should have been retired long ago. Both sides care deeply about animals, which is exactly why the debate is so difficult to settle.

The case for zoos
Supporters argue that modern zoos are very different from the cramped cages of the past. Many zoos now see their main purpose as conservation. They run breeding programs for endangered species, and some animals that had almost vanished from the wild have been returned to their natural habitats thanks to these programs. Zoos also fund research and field projects that protect animals in the wild, often paid for by the very ticket sales that critics object to.

Supporters also point to education. It is one thing to read that a species is endangered; it is another to watch one breathe. People who feel a personal connection to an animal, they say, are more likely to care about protecting its habitat.

The case against zoos
Critics respond that even the best enclosure is a tiny fraction of an animal's natural range. Some animals that travel long distances in the wild may pace in repetitive patterns in captivity, which many scientists regard as a sign of stress. Critics also note that many animals in zoos belong to species that are not endangered at all, so breeding programs cannot be the whole justification.

As for education, opponents ask what visitors actually learn. A quick look at a sleeping lion between a snack and a trip to the gift shop, they argue, may teach little about how that lion lives in the wild. Documentaries and wildlife sanctuaries, where animals have far more space, might do the job better.

Weighing it up
The two sides agree on more than it first appears. Both want healthy animal populations, and both accept that some species would not survive without human help. The real disagreement is about whether keeping animals in captivity is the best way to provide that help, or merely the most familiar one. Perhaps the most useful question is not 'Zoos: yes or no?' but 'Which animals, kept in what conditions, and for what purpose?'`,
};

export default [
  { n: 61, strand: "purpose", lv: "y", passage: P6, obj: "Identify the writer's position in a discussion text.",
    stem: "What is the writer's own position on zoos?",
    mc: ["The writer presents both sides fairly and suggests the issue needs a more careful question than 'yes or no'.", "The writer believes zoos should be closed because animals suffer in captivity.", "The writer believes zoos are essential because of their breeding programs.", "The writer believes documentaries should replace zoos completely."], ans: "a",
    why: { b: "This is the critics' view, reported under 'The case against zoos'. The writer reports it without taking that side.", c: "This is the supporters' view, reported under 'The case for zoos'.", d: "Documentaries are suggested by opponents ('might do the job better'), not claimed by the writer." },
    hints: ["Who is speaking in each middle section — the writer, or 'supporters' and 'critics'?", "Read the final paragraph closely."],
    u: "A discussion text presents more than one side. The writer's own view, if any, usually appears in the conclusion.",
    s: "The middle sections report what 'supporters argue' and what 'critics respond'. In 'Weighing it up' the writer says the sides 'agree on more than it first appears' and suggests a better question: 'Which animals, kept in what conditions, and for what purpose?'",
    c: "The writer never says zoos should stay or go — they reframe the question. ✓" },
  { n: 62, strand: "detail", lv: "y", passage: P6, obj: "Distinguish arguments for and against in a discussion text.",
    stem: "Which **two** arguments are used **against** zoos?",
    multi: ["Some animals pace in repetitive patterns, which may be a sign of stress.", "Many zoo animals belong to species that are not endangered.", "Some animals have been returned to the wild thanks to breeding programs.", "People who feel connected to an animal care more about its habitat.", "Ticket sales help pay for research and field projects."], ans: ["a", "b"],
    why: { c: "This comes from 'The case for zoos' — it supports zoos.", d: "This is the supporters' education argument.", e: "This is near the word 'critics', but it is the supporters' point: the ticket sales critics dislike actually fund conservation." },
    hints: ["Use the headings to find the section with arguments against.", "Be careful with any choice that mentions critics but sits in the supporters' section."],
    u: "In a discussion text, headings often separate the two sides. Check where each idea appears.",
    s: "Under 'The case against zoos', critics say animals 'may pace in repetitive patterns … a sign of stress' and that 'many animals in zoos belong to species that are not endangered at all'.",
    c: "The other three appear under 'The case for zoos'. ✓" },
  { n: 63, strand: "vocab", lv: "a", passage: P6, obj: "Explain the effect of an emphasising word.",
    stem: "Zoos fund research 'often paid for by the **very** ticket sales that critics object to'. What is the effect of the word 'very' here?",
    mc: ["It stresses that the same ticket sales critics dislike are what pay for conservation work.", "It shows that ticket sales are extremely high.", "It suggests that zoo tickets are very expensive.", "It shows that the writer strongly agrees with the critics."], ans: "a",
    why: { b: "'Very' here is not a measure of amount ('very high'); it means 'that exact same'.", c: "The price of tickets is never discussed.", d: "This sentence is in the supporters' section and points out a weakness in the critics' position." },
    hints: ["Try replacing 'very' with 'exact same'. Does the sentence still make sense?", "Why might a supporter enjoy pointing this out?"],
    u: "'Very' does not always mean 'extremely'. Before a noun ('the very thing'), it means 'that exact one', and it adds emphasis.",
    s: "The supporters point out an irony: critics object to people paying to see animals, yet that same money funds projects that protect animals in the wild. 'Very' highlights that it is exactly the same money.",
    c: "'Paid for by the exact same ticket sales that critics object to' keeps the meaning. ✓" },
  { n: 64, strand: "structure", lv: "a", passage: P6, obj: "Explain the function of the conclusion in a discussion text.",
    stem: "How does the final section, 'Weighing it up', relate to the rest of the text?",
    mc: ["It finds common ground between the two sides and changes the question being asked.", "It adds a new argument in favour of zoos.", "It sums up only the case against zoos.", "It tells the story of a family's visit to a zoo."], ans: "a",
    why: { b: "No new argument for zoos is given; the section speaks about 'both sides'.", c: "It mentions both sides: 'Both want healthy animal populations'.", d: "There is no story of a visit; the lion example appears earlier, in the critics' section." },
    hints: ["Count how often the section uses the word 'both'.", "Compare the question in the last sentence with the title."],
    u: "A conclusion can summarise, decide or reframe. Look at what this one actually does.",
    s: "It says the sides 'agree on more than it first appears' (common ground) and then replaces the 'yes or no' question in the title with a more detailed one about which animals, conditions and purposes.",
    c: "The title asks 'Should Zoos Still Exist?'; the ending suggests a better question. ✓" },
  { n: 65, strand: "inference", lv: "a", passage: P6, obj: "Infer the effect of a writer's description in an argument.",
    stem: "Critics describe 'a quick look at a sleeping lion between a snack and a trip to the gift shop'. What are they suggesting?",
    mc: ["A typical zoo visit is too brief and distracted for people to learn much about how the animal really lives.", "Zoo lions sleep because they are unwell.", "Zoo gift shops should be closed.", "Visitors should only come at feeding time."], ans: "a",
    why: { b: "The text says nothing about the lion's health. The sleeping lion is part of a picture of a visit where visitors see very little.", c: "The gift shop is part of a picture of a rushed visit; nobody argues it should close.", d: "This is a possible fix, but the critics do not suggest it." },
    hints: ["What do the words 'quick', 'snack' and 'gift shop' have in common?", "Read the sentence before: what question are opponents asking?"],
    u: "Writers choose details to create an impression. Ask what picture these details build.",
    s: "The paragraph begins 'opponents ask what visitors actually learn'. Placing the lion between a snack and shopping makes the visit sound rushed and shallow, so the critics suggest visitors learn little.",
    c: "The next sentence offers documentaries and sanctuaries as better ways to learn, which fits. ✓" },
];
