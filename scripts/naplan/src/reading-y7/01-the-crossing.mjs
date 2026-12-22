// Reading Y7 — passage 1 (narrative with a flashback). Written for Koala Study Mate; not from any NAPLAN or published text.
const P1 = {
  id: "y7-the-crossing", title: "The Crossing", kind: "narrative", level: "f",
  text: `The ferry horn gave two long blasts, and the island slid out of the morning haze like a whale surfacing. Tess gripped the railing. Beside her, Grandpa Len had his eyes shut and his face turned to the wind, as if he were reading it.

'Same old smell,' he said. 'Salt and diesel. Fifty years, and it hasn't changed a bit.'

Tess didn't answer. She was thinking about the last time she had stood at a railing like this one, two summers ago, when the sea had not seemed friendly at all.

That day she had been in the little dinghy with Grandpa, learning to sail in the bay behind his house. The sky had been clear when they left the beach. Then, without warning, the wind swung around and the water turned the colour of slate. The sail cracked like a whip. Tess had frozen, her hands locked on the rope, certain the boat would tip.

'Let it go, Tess,' Grandpa had said, so calmly that she almost didn't hear him. 'Let the rope run. The boat knows what to do if you stop fighting it.'

She had opened her fingers. The sail had gone slack, the dinghy had steadied, and they had drifted back to shore, soaked and silent. Afterwards she had refused to go near the boat for the rest of the holidays. Grandpa never once mentioned it, which somehow made it worse.

Now the ferry shuddered as it swung towards the jetty. Grandpa opened his eyes.

'Your mum tells me you joined the sailing club at school,' he said, still looking at the water.

Tess felt her cheeks go warm. 'Only the beginners' group. We mostly practise knots.'

'Knots are a fine place to start.' He was quiet for a moment. 'I capsized four times my first summer. Four. My father used to say the sea doesn't care how brave you are, only how well you listen.'

The ferry bumped against the old tyres on the jetty, and a deckhand threw a rope to the shore. Tess watched it uncoil through the air and drop in a neat loop around the bollard.

'Grandpa,' she said, 'is the dinghy still in your shed?'

He finally turned to look at her, and the lines around his eyes deepened. 'It's been waiting,' he said.`,
};

export default [
  { n: 11, strand: "structure", lv: "f", passage: P1, obj: "Recognise a flashback in a narrative.",
    stem: "Paragraphs 4 to 6 (beginning 'That day she had been in the little dinghy') are different from the rest of the story. Why?",
    mc: ["They describe something that happened two summers earlier.", "They are told by Grandpa instead of by the narrator.", "They describe a dream Tess has on the ferry.", "They happen after the ferry reaches the jetty."], ans: "a",
    why: { b: "Grandpa speaks in paragraph 5, but the same narrator tells the whole story. Speech is not a change of narrator.", c: "Nothing says Tess is asleep. Paragraph 3 says she was 'thinking about the last time', which is a memory, not a dream.", d: "The ferry only reaches the jetty near the end. Paragraph 7 begins 'Now', which brings us back to the present." },
    hints: ["Read the last sentence of paragraph 3. What is Tess doing?", "Look at the verbs in paragraphs 4 to 6: 'had been', 'had said', 'had opened'. What does 'had' tell you about time?"],
    u: "A flashback is a part of a story that jumps back to an earlier time. Writers usually signal it with a time clue and the past perfect tense ('had been').",
    s: "Paragraph 3 ends with Tess 'thinking about the last time … two summers ago'. Paragraphs 4 to 6 then tell that earlier day using 'had' verbs. Paragraph 7 begins 'Now', returning to the ferry.",
    c: "The time clue 'two summers ago' and the word 'Now' frame the memory on both sides. ✓" },
  { n: 12, strand: "vocab", lv: "f", passage: P1, obj: "Interpret a simile in context.",
    stem: "'The sail cracked **like a whip**.' What does this simile suggest about the sail?",
    mc: ["It made a sudden, loud, sharp sound as the wind hit it.", "It was torn in half by the wind.", "It was long, thin and made of leather.", "It was being used to punish the sailors."], ans: "a",
    why: { b: "'Cracked' can mean broken, but in paragraph 6 the sail goes 'slack' and the dinghy steadies, so the sail was not torn.", c: "The comparison is about the sound and suddenness, not the shape or material of a whip.", d: "This takes the comparison far too literally. Nobody is being punished." },
    hints: ["What sound does a whip make when it is flicked?", "The wind has just swung around suddenly. What would that do to a sail?"],
    u: "A simile compares two things using 'like' or 'as'. Ask: in what way are they alike?",
    s: "A whip makes a sudden, sharp crack. When the wind swung around, it filled the sail with a snap — sudden, loud and frightening, just like a whip.",
    c: "The next sentence says Tess 'had frozen', which fits a sudden, scary sound. ✓" },
  { n: 13, strand: "structure", lv: "y", passage: P1, obj: "Put the events of a story with a flashback in the order they really happened.",
    stem: "The story does not tell events in the order they happened. Put these events in the order they **really happened**, from earliest to latest.",
    order: ["Tess freezes with her hands locked on the rope.", "Tess refuses to go near the boat for the rest of the holidays.", "Tess joins the beginners' group at the school sailing club.", "Tess asks Grandpa whether the dinghy is still in his shed."],
    why: { "*": "The story starts on the ferry, then jumps back two summers. Put the flashback events first, then the sailing club (which Mum has already told Grandpa about), then what Tess says at the jetty." },
    hints: ["Which events happen 'two summers ago'?", "Grandpa has already heard about the sailing club before they reach the jetty, so it happened before the ferry trip."],
    u: "In a story with a flashback, the order of the telling is not the order of the events. Use time clues to rebuild the real order.",
    s: "Two summers ago: Tess freezes (paragraph 4), then refuses to go near the boat (paragraph 6). Some time later she joins the sailing club — Grandpa says 'Your mum tells me you joined'. Last, at the jetty, she asks about the dinghy.",
    c: "Each event needs the one before it: she can only refuse the boat after the scare, and only ask about the dinghy after deciding to sail again. ✓" },
  { n: 14, strand: "inference", lv: "f", passage: P1, obj: "Infer a character's motive from the ending of a story.",
    stem: "Why does Tess ask whether the dinghy is still in Grandpa's shed?",
    mc: ["She is ready to try sailing with Grandpa again.", "She wants to prove she is braver than Grandpa was.", "She wants to practise her knots on the dinghy's rope.", "She plans to sail across to the island by herself."], ans: "a",
    why: { b: "Grandpa tells her he capsized four times, but nothing shows Tess wants to compete with him. His story helps her, it does not challenge her.", c: "Knots are mentioned, but choosing this answer focuses on a small detail instead of the bigger change in Tess.", d: "They are already on the ferry to the island, and nothing suggests sailing alone." },
    hints: ["How did Tess feel about the dinghy after the scare?", "What has Grandpa just told her about his own first summer?"],
    u: "The question asks for a reason the story does not state directly, so link clues from different parts of the story.",
    s: "After the scare Tess 'refused to go near the boat'. Now she has joined a sailing club, and Grandpa has shown that even he capsized four times. Asking about the dinghy shows she wants to go back out with him.",
    c: "Grandpa's reply, 'It's been waiting', shows he understands she means to sail again. ✓" },
  { n: 15, strand: "purpose", lv: "y", passage: P1, obj: "Explain why an author includes a detail.",
    stem: "Why does the author include Grandpa's story about capsizing **four times** in his first summer?",
    mc: ["to show Tess that everyone struggles at first, so her fear is nothing to be ashamed of", "to show that Grandpa was never a very good sailor", "to explain why a ferry is safer than a dinghy", "to show that Grandpa's father was too strict with him"], ans: "a",
    why: { b: "This takes the detail at face value. Grandpa has sailed for fifty years; he shares the story to help Tess, not to criticise himself.", c: "The story never compares the safety of ferries and dinghies.", d: "His father's saying is about listening to the sea. It is advice, not strictness." },
    hints: ["Think about what Tess is embarrassed about.", "Notice that Tess's cheeks 'go warm' just before Grandpa tells this story."],
    u: "Authors include details for a reason. Ask: what does this detail do for the main character at this moment?",
    s: "Tess is embarrassed — she blushes and says she is 'only' a beginner. Grandpa responds by admitting his own failures, which tells her that being scared or making mistakes is a normal part of learning.",
    c: "Straight after this, Tess asks about the dinghy, so his story worked. ✓" },
];

export const examples = [
  { strand: "purpose", lv: "y", title: "Working out an author's purpose",
    stem: "Read the text.\n\nBring a hat, bring water and bring a friend — the Coastal Cliff Walk reopens this Saturday, and the views have never been better!\n\nWhat is the main purpose of this text?",
    answer: "to persuade people to go on the Coastal Cliff Walk",
    steps: [["u", "Purpose means why the text was written: to tell a story, to inform, to explain or to persuade. Look at how the writer talks to the reader."],
      ["s", "The writer gives commands ('Bring a hat … bring a friend') and uses an exciting claim ('the views have never been better!'). Commands and enthusiastic claims are signs of persuasion."],
      ["c", "It does give one fact (the walk reopens on Saturday), but the fact is there to get people to come. So the main purpose is to persuade. ✓"]] },
];
