// Reading Y9 — Test A, passage 8 (satirical review of an invented app). Written for Koala Study Mate; not from any NAPLAN or published text.
const P = {
  id: "y9t-serenio-review", title: "Review: Serenio — The App That Will Relax You Whether You Like It or Not", kind: "review",
  text: `Rating: five stars out of five (or out of forty-seven, if you buy the Premium Stars add-on)

Like many teenagers, I have often been told that I spend too much time on my phone. So when my aunt recommended Serenio, an app that promises to "free you from screen stress", I downloaded it immediately — on my phone, obviously, which is where all good escapes from phones begin.

Setting up Serenio takes only forty minutes. First, it asks for permission to access your camera, microphone, contacts, location, calendar and, for reasons it does not explain, your fridge. Then it asks you to rate your current stress level on a scale of one to ten. I chose four. Serenio informed me that four was "concerning" and that I should consider upgrading to Serenio Gold, which recognises stress levels up to fifteen.

The app's main feature is the Mindful Moment. Several times an hour, Serenio sends a cheerful notification reminding you to put your phone down and breathe. To make sure you have noticed, it then sends a second notification asking whether you saw the first one, and a third congratulating you on your progress. On my first day I received one hundred and twelve reminders to stop looking at my phone. I read every single one of them. That is commitment.

There is also a Breathing Coach, a soothing animated jellyfish that grows and shrinks while a gentle voice says "in" and "out". It is genuinely lovely, for about nine seconds, after which an advertisement for a racing game plays at full volume. The developers clearly understand that nothing helps a person relax like the sudden roar of a sports car.

Most impressive is the Streak system. Every day you complete your relaxation goals, Serenio adds a little flame to your profile. Miss a day, and the flames go out, a sad trombone plays, and the jellyfish looks at you with quiet disappointment. I have not missed a day in three weeks. I am terrified of that jellyfish.

Serenio also tracks your screen time and presents it in a weekly report, so you can see exactly how many hours you have spent staring at your phone. According to my latest report, my screen time has increased by 38 per cent since I installed Serenio. The report suggests that I could lower this figure by spending more time in Serenio.

Some critics have complained that an app designed to reduce phone use seems to work by increasing it. These people have simply not understood the vision. Serenio does not want you to stop using your phone. It wants you to stop using other things on your phone, so that you can use Serenio instead. That is not a contradiction. That is a business model.

In conclusion, I have never felt calmer. I check the app the moment I wake up, I check it during dinner, and I check it under my blanket at night, just to make sure I am still relaxed. Five stars. I would give it six, but that is a Premium feature.`,
};

export default [
  { n: 281, strand: "main-idea", lv: "y", passage: P, form: "A", obj: "Identify the target of a satirical text.",
    stem: "What is the writer mainly making fun of in this review?",
    mc: ["apps that claim to help people use their phones less but are designed to keep them hooked and paying", "people who own jellyfish as pets", "aunts who give teenagers bad advice", "racing games that are too loud"], ans: "a",
    why: { b: "The jellyfish is an animation inside the app, not a pet.", c: "The aunt is mentioned once, only to explain how the writer found the app.", d: "The racing game advertisement is one example of the app's problems, not the main target." },
    hints: ["What does Serenio promise to do, and what actually happens?", "Look at the paragraph that ends 'That is a business model.'"],
    u: "Satire uses humour and exaggeration to criticise something real.",
    s: "Serenio promises to 'free you from screen stress', but it sends 112 notifications, plays ads, sells upgrades and increases screen time by 38 per cent. The writer is mocking apps that pretend to help while really keeping users on their phones.",
    c: "Every paragraph adds another example of the same gap between promise and reality. ✓" },
  { n: 282, strand: "inference", lv: "a", passage: P, form: "A", obj: "Explain how irony creates meaning.",
    stem: "After receiving 112 reminders to stop looking at the phone, the writer says, 'I read every single one of them. That is commitment.' Why is this ironic?",
    mc: ["Reading every reminder means the writer looked at the phone even more, which is the opposite of the app's goal.", "The writer is genuinely proud of being so organised.", "The writer did not actually receive any reminders.", "Reading the reminders helped the writer use the phone less."], ans: "a",
    why: { b: "The writer's tone is mocking; 'commitment' is said tongue-in-cheek, not with real pride.", c: "The writer reports a specific number, 112, so reminders were received.", d: "The weekly report later shows screen time went up by 38 per cent." },
    hints: ["What do you have to do in order to read a reminder on your phone?", "What were the reminders asking the writer to do?"],
    u: "Irony occurs when the real meaning or result is the opposite of what is said or expected.",
    s: "Each reminder asked the writer to put the phone down, but reading it meant picking the phone up. Calling this 'commitment' praises behaviour that defeats the whole point of the app.",
    c: "The 38 per cent rise in screen time confirms the reminders made things worse. ✓" },
  { n: 283, strand: "vocab", lv: "a", passage: P, form: "A", obj: "Interpret the tone of a key line in satire.",
    stem: "'That is not a contradiction. That is a business model.' What is the tone of these sentences, and what do they suggest?",
    mc: ["sarcastic — they suggest the app's real purpose is to make money, not to help users", "admiring — they suggest the developers are clever and generous", "angry — they suggest the critics should be punished", "confused — they suggest the writer does not understand the app"], ans: "a",
    why: { b: "The writer only pretends to admire the app; the whole review mocks it.", c: "There is no anger at the critics; the writer pretends to disagree with them for comic effect.", d: "The writer understands the app perfectly — that is why the line is funny." },
    hints: ["Does the writer really believe the critics 'have not understood the vision'?", "Who benefits if you use Serenio instead of other apps?"],
    u: "In satire, a writer often pretends to defend something in order to criticise it.",
    s: "The critics' point — that the app increases phone use — is exactly right. By calling this 'a business model', the writer admits, with mock approval, that the app is designed to capture users' time for profit.",
    c: "Upgrades, Premium Stars and ads throughout the review support this reading. ✓" },
  { n: 284, strand: "vocab", lv: "y", passage: P, form: "A", obj: "Identify a word that reveals a writer's true feeling beneath humour.",
    stem: "Tap the word that shows the Streak system works through **fear** rather than calm.",
    hot: "I have not missed a day in three weeks. I am terrified of that jellyfish.", ans: "terrified",
    why: { "*": "Look for the word that describes the writer's feeling about the jellyfish.", "missed": "'missed' tells us about the streak, not the feeling behind it.", "jellyfish": "'jellyfish' names what the writer feels about, not the feeling itself." },
    hints: ["The app is supposed to make people calm.", "Which word names a strong feeling that is the opposite of calm?"],
    u: "The Streak system is meant to encourage relaxation every day.",
    s: "The writer keeps the streak going because they are 'terrified' of the jellyfish's disappointment. A relaxation app that works through fear shows how silly the design is.",
    c: "'terrified' is a strong, funny exaggeration — the opposite of what the app promises. ✓" },
  { n: 285, strand: "structure", lv: "a", passage: P, form: "A", obj: "Analyse how the opening and ending frame a satirical text.",
    stem: "The review begins with a rating 'out of forty-seven, if you buy the Premium Stars add-on' and ends, 'I would give it six, but that is a Premium feature.' What is the effect of this framing?",
    mc: ["It ties the opening and ending together with the same joke about paying extra, reinforcing the main criticism.", "It shows the writer really thinks the app deserves more than five stars.", "It explains how the app's star ratings are calculated.", "It suggests the writer has upgraded to Serenio Gold."], ans: "a",
    why: { b: "The rating is part of the joke; the review mocks the app throughout.", c: "No real calculation is explained; the numbers are deliberately silly.", d: "Serenio Gold is mentioned in the set-up paragraph, but the writer never says they bought it." },
    hints: ["What do the first and last lines have in common?", "How many times in the review is the reader asked to pay or upgrade?"],
    u: "A frame is when the beginning and the end of a text echo each other.",
    s: "Both lines joke that even the star rating needs a paid upgrade. The review is full of upgrades and paid features, so placing this joke at both ends makes the criticism — that the app is built to make money — the first and last thing the reader sees.",
    c: "The 'Serenio Gold' upgrade and ads in the middle carry the same idea. ✓" },
];
