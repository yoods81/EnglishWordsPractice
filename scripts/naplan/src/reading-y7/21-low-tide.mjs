// Reading Y7 — Test A, passage 1 (narrative). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y7t-low-tide", title: "Low Tide", kind: "narrative",
  text: `Ruby had promised Mum she would keep an eye on Theo, which was easier said than done. Her little brother was seven and moved like a wind-up toy, darting from one rock pool to the next before she had finished looking at the first.

"Ruby! Come here! Quick!"

She picked her way across the slippery rocks to where he was crouched. In a pool no bigger than a bathtub, a sea star the colour of a ripe apricot was clinging to the wall. Theo had already rolled up his sleeve.

"I'm taking it home," he announced. "It can live in the fish tank."

Ruby remembered the first time she had found a sea star, on this same stretch of coast, with Nan holding her hand. She had wanted to take it home too. Nan had knelt beside her and said, "Everything in this pool belongs to this pool, love. We're only visitors."

"It wouldn't last a day in our tank," Ruby said. "It needs the waves and the right food. And look — it's holding on tight. That's its home."

Theo frowned. For a moment Ruby thought he would grab it anyway. Instead, he lay on his stomach and pressed his nose almost to the water. "What's it doing?"

"Hunting, probably. Very, very slowly."

They watched together for a long time. A tiny crab sidled out from under a ledge and vanished again. A shrimp, almost see-through, flicked past the sea star's arm. Theo counted the arms twice to be sure. Five.

When the first waves began to slosh over the outer rocks, Ruby knew the tide had turned. "Time to go," she said. "The sea's coming back for its pools."

On the walk up the beach, Theo held her hand without being asked. At the top of the track he turned to look back at the rocks, already half covered in foam.

"We're only visitors," he said seriously, as if he had thought of it himself.

Ruby smiled and didn't correct him.`,
};

export default [
  { n: 211, strand: "detail", lv: "f", passage: P, form: "A", obj: "Find a fact that is stated in a story.",
    stem: "What did Theo first want to do with the sea star?",
    mc: ["take it home to live in the fish tank", "count its arms", "watch it hunt", "show it to Nan"], ans: "a",
    why: { b: "Theo counts the arms later, after Ruby has talked him out of taking it.", c: "Watching it hunt is what they do instead, after Ruby explains.", d: "Nan is only in Ruby's memory; she is not at the beach." },
    hints: ["Find the first thing Theo says after he finds the sea star.", "Look for the word 'announced'."],
    u: "The question asks what Theo wanted at first, so look at what he says straight after finding it.",
    s: "Paragraph 4: \"I'm taking it home,\" he announced. \"It can live in the fish tank.\"",
    c: "Ruby's reply — 'It wouldn't last a day in our tank' — answers exactly this plan. ✓" },
  { n: 212, strand: "vocab", lv: "f", passage: P, form: "A", obj: "Interpret a simile used to describe a character.",
    stem: "Theo \"moved like a wind-up toy\". What does this suggest about him?",
    mc: ["He was full of energy and kept rushing about.", "He moved stiffly because he was cold.", "He was small for his age.", "He stopped often because he was tired."], ans: "a",
    why: { b: "A wind-up toy can look stiff, but the rest of the sentence says he was 'darting' quickly, not stiff with cold.", c: "His size is not what is being compared; the comparison is about how he moved.", d: "The sentence says he darted on before Ruby had finished — the opposite of stopping." },
    hints: ["Read the rest of the sentence after the comparison.", "What does a wind-up toy do once it is let go?"],
    u: "A simile compares two things using 'like' or 'as'. Here Theo's movement is compared to a wind-up toy.",
    s: "A wind-up toy zooms around non-stop once it is released. The same sentence says Theo was 'darting from one rock pool to the next'. So he was energetic and kept rushing about.",
    c: "This also explains why keeping an eye on him was 'easier said than done'. ✓" },
  { n: 213, strand: "structure", lv: "f", passage: P, form: "A", obj: "Sequence the main events of a narrative.",
    stem: "Put these events in the order they happen in the story.",
    order: ["Theo calls Ruby over to a rock pool.", "Theo says he will take the sea star home.", "A tiny crab comes out from under a ledge.", "Waves begin to slosh over the outer rocks.", "Theo turns to look back at the rocks."],
    why: { "*": "Follow the story from the rock pool, to watching together, to the tide turning, to the walk up the beach." },
    hints: ["Find each event and note which paragraph it is in.", "The walk up the beach comes last, after the tide turns."],
    u: "This story is told in time order, so the paragraphs show the order of events.",
    s: "Paragraph 2: Theo calls Ruby. Paragraph 4: he plans to take it home. Paragraph 9: the crab. Paragraph 10: the waves. Paragraph 11: Theo looks back from the top of the track.",
    c: "Each event happens before the next one. ✓" },
  { n: 214, strand: "inference", lv: "y", passage: P, form: "A", obj: "Infer a character's feelings and reasons from the ending.",
    stem: "Why did Ruby smile and **not correct** Theo at the end?",
    mc: ["She was pleased he now believed Nan's lesson as if it were his own idea.", "She did not hear what he said.", "She thought he had made up the words himself.", "She was too tired to argue after the long day."], ans: "a",
    why: { b: "She smiles straight after he speaks, so she heard him.", c: "Ruby knows the words came from Nan — the phrase 'as if he had thought of it himself' shows they did not.", d: "Nothing suggests she is tired; the smile shows she is happy, not worn out." },
    hints: ["Where did the words 'We're only visitors' first come from?", "How would you feel if someone younger took a lesson you care about to heart?"],
    u: "The writer does not say why Ruby smiles, so we use earlier parts of the story.",
    s: "In paragraph 5, Nan says 'We're only visitors' to young Ruby. At the end, Theo repeats it 'as if he had thought of it himself'. Ruby is happy that the lesson has been passed on, so she lets him feel it is his.",
    c: "The memory of Nan in the middle and the ending link together — the lesson has moved from Nan to Ruby to Theo. ✓" },
  { n: 215, strand: "main-idea", lv: "f", passage: P, form: "A", obj: "Identify the main idea of a narrative.",
    stem: "What is this story mainly about?",
    mc: ["An older sister helps her brother learn to respect sea creatures in their home.", "Two children get caught by a dangerous high tide.", "A boy learns how to look after a fish tank.", "A girl remembers a holiday with her grandmother."], ans: "a",
    why: { b: "Ruby notices the tide turning and they leave in time; there is no danger.", c: "The fish tank is only Theo's first idea, and it is rejected.", d: "The memory of Nan is one paragraph; it supports the main story about Ruby and Theo." },
    hints: ["What problem starts the story, and how does it end?", "Think about what Theo understands by the last lines."],
    u: "The main idea covers the whole story, not just one part.",
    s: "Theo wants to take the sea star; Ruby explains it belongs in its pool; they watch it instead; and Theo ends up repeating 'We're only visitors'. The story is about Ruby helping him respect the creatures' home.",
    c: "The beginning, middle and end all fit this idea. ✓" },
];
