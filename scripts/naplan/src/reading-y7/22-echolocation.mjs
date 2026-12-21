// Reading Y7 — Test A, passage 2 (informative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-echolocation", title: "Hunting by Echo: How Microbats Find Their Food", kind: "informative",
  text: `When the sun goes down over an Australian town, a second shift of animals goes to work. Among the busiest are microbats — small, insect-eating bats that most people never notice. Some species weigh less than a twenty-cent coin, yet a single microbat can catch hundreds of insects in one night.

**Calls and echoes**
How does a tiny animal find a moth in complete darkness? The answer is echolocation. As it flies, a microbat sends out a stream of short, high-pitched calls through its mouth or nose. Most of these calls are far too high for human ears to hear. When a call hits an object, such as a tree trunk or a beetle, some of the sound bounces back as an echo. The bat's large, sensitive ears pick up the echo, and its brain uses it to work out where the object is, how big it is and even which way it is moving.

**Closing in**
Echolocation is not a single sound but a conversation with the night. While a bat is searching, it calls slowly, perhaps ten times a second. Once it detects an insect, it calls faster and faster so that it can track every twist and turn. In the final moment before a catch, some bats make well over a hundred calls a second. Scientists who record bats call this rapid burst a "feeding buzz".

**Not blind at all**
People sometimes say someone is "as blind as a bat", but the saying is wrong. Microbats have working eyes and can see, especially in dim light. In the dark, however, sound gives them far more detail than their eyes can, so echolocation is the tool they rely on most.

**Why microbats matter**
Because they eat so many insects, microbats help to keep the number of mosquitoes, moths and beetles under control. Some of these insects damage crops and gardens, so microbats are useful neighbours for farmers and gardeners alike.

**How you can help**
Many microbats roost in hollows in old trees. When these trees are cut down, the bats lose their homes. Leaving old trees standing, putting up a bat box and keeping pet cats inside at night are simple ways to help these small hunters survive.`,
};

export default [
  { n: 221, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in an information text.",
    stem: "According to the text, how does a microbat work out where an insect is?",
    mc: ["by listening to the echoes of its own calls", "by following the insect's smell", "by seeing the insect with its large eyes", "by feeling the air move with its wings"], ans: "a",
    why: { b: "Smell is never mentioned in the text.", c: "The text says that in the dark, sound gives far more detail than its eyes can.", d: "Feeling the air is not mentioned; the text is about sound and ears." },
    hints: ["Look under the heading 'Calls and echoes'.", "What do the bat's ears pick up?"],
    u: "The question is about how a bat finds an insect, so look for the section that explains echolocation.",
    s: "Under 'Calls and echoes': the bat sends out calls; the sound bounces back 'as an echo'; its ears pick up the echo 'and its brain uses it to work out where the object is'.",
    c: "The section 'Not blind at all' also says echolocation is the tool bats 'rely on most'. ✓" },
  { n: 222, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Work out the meaning of a word from its context.",
    stem: "\"When the sun goes down over an Australian town, a second **shift** of animals goes to work.\" What does 'shift' mean here?",
    mc: ["a group that works at a different time of day", "a sudden change in direction", "a piece of clothing", "a key on a keyboard"], ans: "a",
    why: { b: "'Shift' can mean a change, but here the sentence is about animals that 'go to work' at night.", c: "That is a different meaning of the word; there is no clothing in this sentence.", d: "That is another meaning, but it has nothing to do with animals going to work." },
    hints: ["The sentence says the animals 'go to work'.", "Think of people who work at night in a hospital. What is their working time called?"],
    u: "Many words have more than one meaning. The rest of the sentence shows which meaning fits.",
    s: "The animals 'go to work' when 'the sun goes down'. A shift is a group of workers who take over at a set time, so the night animals are like a second team of workers taking over from the day animals.",
    c: "Try it: 'a second team of animals, working at a different time, goes to work.' The meaning fits. ✓" },
  { n: 223, strand: "main-idea", lv: "f", passage: P, form: "A", obj: "Identify the main idea of a section of a text.",
    stem: "What is the section headed **Not blind at all** mainly about?",
    mc: ["A common saying about bats is untrue, because microbats can see.", "Microbats are completely blind and rely only on sound.", "Bats see better than any other animal.", "People should not use sayings about animals."], ans: "a",
    why: { b: "This is the very idea the section says is wrong: 'Microbats have working eyes and can see.'", c: "The section says sound gives more detail than eyes in the dark — so their sight is not the best.", d: "The section corrects one saying; it does not tell people to stop using sayings." },
    hints: ["Read the first two sentences of the section.", "What does the writer say about the saying 'as blind as a bat'?"],
    u: "A main idea sums up the whole section, not one small detail.",
    s: "The section begins by saying the saying 'is wrong', then explains that 'Microbats have working eyes and can see'. Its main idea is that the saying is untrue.",
    c: "The heading 'Not blind at all' matches this main idea. ✓" },
  { n: 224, strand: "detail", lv: "y", passage: P, form: "A", obj: "Locate two facts stated in an information text.",
    stem: "Which **two** facts about microbat calls are stated in the text?",
    multi: ["Most of the calls are too high for people to hear.", "The calls get faster as a bat closes in on an insect.", "Bats call loudest when they are resting.", "The calls can be heard from many kilometres away.", "Bats stop calling once they detect an insect."], ans: ["a", "b"],
    why: { c: "The text does not talk about calls while bats rest; it describes calls during flight.", d: "Distance is never mentioned, and people cannot hear most calls at all.", e: "The opposite is true: once it detects an insect it 'calls faster and faster'." },
    hints: ["Check the sections 'Calls and echoes' and 'Closing in'.", "Only choose facts that the text actually states."],
    u: "Check each choice against the words in the text.",
    s: "'Calls and echoes' says: 'Most of these calls are far too high for human ears to hear.' 'Closing in' says: 'Once it detects an insect, it calls faster and faster.'",
    c: "Both choices match sentences in the text; the other three are not stated or are contradicted. ✓" },
  { n: 225, strand: "purpose", lv: "f", passage: P, form: "A", obj: "Identify the purpose of a section in an information text.",
    stem: "Why has the writer included the final section, **How you can help**?",
    mc: ["to suggest ways readers can protect microbats", "to explain how echolocation works", "to warn readers that microbats are dangerous", "to describe what microbats eat"], ans: "a",
    why: { b: "Echolocation is explained earlier, under 'Calls and echoes'.", c: "Nothing in the text says microbats are dangerous; it calls them 'useful neighbours'.", d: "Their food is described in 'Why microbats matter', not in the last section." },
    hints: ["Read the heading of the last section carefully.", "What does the last sentence list?"],
    u: "Headings in an information text often tell you the job of each section.",
    s: "The last section explains that bats lose homes when old trees are cut down, then lists 'simple ways to help': leaving old trees, a bat box, keeping cats inside at night.",
    c: "The heading itself says 'How you can help' — it speaks directly to the reader. ✓" },
];
