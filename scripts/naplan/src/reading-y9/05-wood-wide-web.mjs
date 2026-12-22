// Reading Y9 — passage 5 (expository, science). Written for Koala Study Mate; not from any NAPLAN or published text.
const P5 = {
  id: "y9-wood-wide-web", title: "The Wood Wide Web: What Do We Really Know?", kind: "informative", level: "y",
  text: `Walk through a eucalypt forest and you will see trunks, leaves and curling strips of bark. What you will not see is the vast network threading through the soil beneath your feet. Fungi live in and around the roots of most plants, forming partnerships known as mycorrhizae, from the Greek words for "fungus" and "root". In recent years these underground networks have become famous, nicknamed the "wood wide web". But the story that has spread through documentaries and social media is, many scientists say, running ahead of the evidence.

The basic partnership is well established. Fungal threads, called hyphae, are far thinner than roots and can reach into tiny gaps in the soil. They gather water and minerals such as phosphorus and pass them to the plant. In return, the plant supplies the fungus with sugars it has made through photosynthesis. Experiments have shown that many plants grow poorly without their fungal partners, and some, including several native orchids, cannot germinate at all without them.

It is also clear that a single fungus can connect to the roots of more than one plant, and that some substances, such as carbon, can move between plants through these connections. So far, so uncontroversial.

The popular story goes much further. It describes "mother trees" deliberately feeding their seedlings, trees warning each other of insect attacks, and forests cooperating like a single, caring community. These ideas are appealing, and they have encouraged people to see forests as more than collections of timber. However, a group of researchers who recently re-examined the field found that many of the most widely shared claims rest on a small number of studies, some conducted on seedlings in pots rather than in real forests. In several cases, the amount of carbon that moved between trees was tiny, and it was not clear whether it helped the receiving tree at all — or whether the fungus was simply moving resources for its own benefit.

This does not mean the popular claims are false. It means they have not yet been tested thoroughly. Forests are enormously complicated, and separating the effect of a fungal network from the effects of sunlight, rainfall and soil is extremely difficult. Scientists are now designing larger, longer experiments in natural forests to find out what is really happening.

Why does the difference matter? Partly because decisions about managing forests are increasingly being justified by appeals to the wood wide web. If we protect old trees because they provide valuable habitat and store large amounts of carbon, that decision rests on solid ground. If we protect them because we believe they are "nursing" their offspring, we may be building good policy on uncertain science — and if that science is later overturned, the policy could be overturned with it.

The underground world of fungi remains one of the most fascinating frontiers in biology. The challenge is to stay curious about it without letting a good story take the place of good evidence.`,
};

export default [
  { n: 51, strand: "main-idea", lv: "y", passage: P5, obj: "Identify the central claim of an expository text that evaluates evidence.",
    stem: "Which statement best describes the writer's main point?",
    mc: ["Fungal partnerships with plants are real, but popular claims about forests cooperating go beyond the current evidence.", "The wood wide web has been proven false by new research.", "Mother trees deliberately feed their seedlings through fungal networks.", "Old trees should not be protected until more research is done."], ans: "a",
    why: { b: "Paragraph 5 says clearly: 'This does not mean the popular claims are false.' They are untested, not disproved.",
      c: "This is the popular story the writer questions, not the writer's own view.",
      d: "The writer says protecting old trees for habitat and carbon 'rests on solid ground'." },
    hints: ["Find the sentence in paragraph 1 that begins 'But …'.", "What does the writer accept, and what does the writer doubt?"],
    u: "The main point covers the whole text: what the writer accepts and what the writer questions.",
    s: "Paragraphs 2–3 accept the basic partnership ('well established', 'uncontroversial'). Paragraphs 4–6 question the bigger story, which is 'running ahead of the evidence'. The last sentence warns against letting 'a good story take the place of good evidence'.",
    c: "The right option includes both halves — the accepted science and the doubtful claims. ✓" },
  { n: 52, strand: "detail", lv: "f", passage: P5, obj: "Locate a detail about a process in an expository text.",
    stem: "In the partnership, what does the **plant** give to the fungus?",
    mc: ["sugars made through photosynthesis", "water gathered from the soil", "minerals such as phosphorus", "warnings about insect attacks"], ans: "a",
    why: { b: "This is the wrong direction — the fungus gathers water and gives it to the plant.",
      c: "Also the wrong direction: the fungus passes minerals to the plant.",
      d: "Warnings are part of the popular story the writer questions, and they are between trees, not from plant to fungus." },
    hints: ["Find the words 'In return' in paragraph 2.", "Each side gives the other something different."],
    u: "In a partnership each side gives something. Make sure you have the right direction.",
    s: "Paragraph 2: the fungus passes water and minerals to the plant. 'In return, the plant supplies the fungus with sugars it has made through photosynthesis.'",
    c: "Plants make sugars by photosynthesis; fungi cannot, so it makes sense the plant provides them. ✓" },
  { n: 53, strand: "detail", lv: "y", passage: P5, obj: "Identify the reasons a writer gives for doubting a claim.",
    stem: "Which **two** reasons does the writer give for doubting the popular story of the wood wide web?",
    multi: ["Many widely shared claims rest on a small number of studies, some on seedlings in pots.", "A single fungus cannot connect to more than one plant.", "The carbon that moved between trees was often tiny, and its benefit unclear.", "Documentaries and social media always exaggerate science.", "Several native orchids cannot germinate without fungi."], ans: ["a", "c"],
    why: { b: "Paragraph 3 says the opposite: it is 'clear that a single fungus can connect to the roots of more than one plant'.",
      d: "The writer says the story spread through these media, but never claims they 'always' exaggerate — that is an over-generalisation.",
      e: "This is true, but it supports the basic partnership the writer accepts; it is not a reason for doubt." },
    hints: ["The reasons for doubt are in paragraph 4, after 'However'.", "Check each option: is it something the writer accepts, rejects, or doubts?"],
    u: "We need two reasons for doubt that the writer actually gives.",
    s: "Paragraph 4: claims 'rest on a small number of studies, some conducted on seedlings in pots rather than in real forests', and 'the amount of carbon that moved between trees was tiny, and it was not clear whether it helped'.",
    c: "Both reasons come straight after 'However', the word that turns from the popular story to the problems with it. ✓" },
  { n: 54, strand: "vocab", lv: "y", passage: P5, obj: "Interpret an idiomatic phrase in context.",
    stem: "Paragraph 3 ends: '**So far, so uncontroversial.**' What does the writer mean?",
    mc: ["Scientists generally agree about the points described so far.", "These points are the most exciting discoveries about fungi.", "Scientists are still arguing about these points.", "These points have not been tested yet."], ans: "a",
    why: { b: "'Uncontroversial' is about agreement, not excitement.",
      c: "This is the opposite — 'controversial' would mean people argue about it; 'uncontroversial' means they do not.",
      d: "Paragraph 2 says the partnership is 'well established' and 'Experiments have shown' it — these points have been tested." },
    hints: ["Break the word up: un + controversial.", "Compare paragraph 3 with paragraph 4, which begins 'The popular story goes much further.'"],
    u: "A 'controversy' is a public argument. The prefix 'un-' means 'not'.",
    s: "'Uncontroversial' means not argued about. 'So far' refers to everything described up to that point — the partnership and the movement of carbon. The writer is saying scientists agree on these, before turning to claims they do not agree on.",
    c: "The next paragraph starts 'The popular story goes much further' — the point where agreement ends. ✓" },
  { n: 55, strand: "purpose", lv: "a", passage: P5, obj: "Analyse why a writer contrasts two lines of reasoning.",
    stem: "In paragraph 6, the writer compares two reasons for protecting old trees. Why?",
    mc: ["to show that a policy based on uncertain science could be undone if that science changes", "to argue that old trees should not be protected", "to prove that old trees do nurse their offspring", "to show that storing carbon matters more than providing habitat"], ans: "a",
    why: { b: "The writer does not oppose protection; the habitat-and-carbon reason 'rests on solid ground'.",
      c: "The word 'believe' and the phrase 'uncertain science' show the writer is not claiming this is proven.",
      d: "Habitat and carbon are given together as one solid reason; the writer does not rank them." },
    hints: ["Read the paragraph's first two sentences: why does 'the difference' matter?", "What could happen to a policy if 'that science is later overturned'?"],
    u: "Writers sometimes place two ideas side by side to show the reader a difference between them.",
    s: "Both reasons lead to the same action — protecting old trees — but one rests on 'solid ground' and the other on 'uncertain science'. If the uncertain science is overturned, a policy built on it 'could be overturned with it'. The writer wants decisions to rest on the stronger evidence.",
    c: "This links back to the opening question, 'Why does the difference matter?', and to the final warning about good stories and good evidence. ✓" },
];
