// Public NAPLAN search pages (design C, 2026-12-26): /naplan-practice (all years) and /naplan-year-3|5|7|9.
// Used by gen-learn-pages.mjs. Test times and dates come from worker/naplan/rules-2026.json, topics and counts from the
// question bank. The sample questions are written ONLY for these pages: their answers are public, so never copy a
// question from worker/naplan/ here (tests/naplan-pages.test.mjs checks).
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const NAPLAN_YEARS = [3, 5, 7, 9];
const DOMAINS = ["numeracy", "conventions", "reading"];
const NAMES = { writing: "Writing", reading: "Reading", conventions: "Language", numeracy: "Numeracy" };
// app topic ids (js/naplan-practice.js STRANDS) in page words, in the order they are listed
const TOPICS = {
  placevalue: "place value", integers: "integers", addition: "addition and subtraction", multiplication: "multiplication and division",
  fractions: "fractions", percentages: "percentages", algebra: "algebra", money: "money", time: "time", measurement: "measurement",
  shape: "shape", location: "location", data: "data", patterns: "patterns",
  spelling: "spelling", punctuation: "punctuation", grammar: "grammar", wordclass: "word classes", sentence: "sentences",
  "main-idea": "main idea", detail: "finding details", inference: "reading between the lines", purpose: "author’s purpose",
  vocab: "words in context", structure: "how the text works",
};

// options: [text, why it is wrong]; the right answer has no second part
export const SAMPLES = {
  3: [
    { area: "Numeracy", stem: "Mia has 3 bags with 6 shells in each bag. She gives 4 shells to her brother. How many shells does she have left?",
      options: [["13", "That adds 3, 6 and 4. The bags are equal groups, so multiply first."], ["14"], ["18", "18 is all the shells. Mia still gives 4 away."], ["22", "That adds the 4 shells. She gave them away, so subtract."]],
      explain: "3 bags of 6 is 3 × 6 = 18 shells. She gives 4 away: 18 − 4 = 14." },
    { area: "Language", stem: "Choose the word that completes the sentence. “The dogs ___ barking at the gate.”",
      options: [["was", "“Was” goes with one dog. Here there is more than one."], ["is", "“Is” goes with one dog. Here there is more than one."], ["were"], ["be", "“Be” cannot stand on its own here."]],
      explain: "“Dogs” means more than one, so the sentence needs “were”." },
    { area: "Reading", text: "Tom pulled on his boots and took the umbrella from its hook. Outside, the clouds were low and dark.", stem: "What does Tom think will happen?",
      options: [["It will rain."], ["It will get hot.", "Dark clouds and an umbrella do not suggest a hot day."], ["He will go to bed.", "He is getting ready to go out, not to sleep."], ["He will lose his boots.", "He has just put his boots on. Nothing says he will lose them."]],
      explain: "The text never says “rain”, but the boots, the umbrella and the dark clouds are all clues." },
  ],
  5: [
    { area: "Numeracy", stem: "A movie starts at 4:45 pm and runs for 1 hour and 35 minutes. What time does it finish?",
      options: [["5:20 pm", "That adds only the 35 minutes. Add the hour too."], ["5:45 pm", "That adds only the hour. Add the 35 minutes too."], ["6:20 pm"], ["7:20 pm", "That is one hour too many."]],
      explain: "One hour after 4:45 pm is 5:45 pm. Add 15 minutes to reach 6:00 pm, then the other 20 minutes: 6:20 pm." },
    { area: "Language", stem: "One bird has built a nest. Which sentence is correct?",
      options: [["The birds nest is in the gum tree.", "The nest belongs to the bird, so an apostrophe is needed."], ["The bird’s nest is in the gum tree."], ["The birds’ nest is in the gum tree.", "An apostrophe after the s means more than one bird."], ["The bird nest’s is in the gum tree.", "The bird owns the nest, so the apostrophe belongs with “bird”."]],
      explain: "There is one bird and the nest belongs to it, so add an apostrophe and s to “bird”: the bird’s nest." },
    { area: "Reading", text: "The bakery had been quiet all winter. Then Mr Costa put a tray of warm scones on a table outside, and by nine o’clock the queue reached the post office.", stem: "Why did the queue grow so long?",
      options: [["The warm scones brought people in."], ["The post office was closed.", "The post office only shows how far the queue reached."], ["Winter had just begun.", "The bakery was quiet all winter, so winter did not bring the crowd."], ["Mr Costa moved the bakery.", "He moved a tray of scones outside, not the bakery."]],
      explain: "The word “then” links the two events: the scones went outside, and the queue followed." },
  ],
  7: [
    { area: "Numeracy", stem: "A jacket costs $80. The price is reduced by 15%. What is the sale price?",
      options: [["$12", "$12 is the amount taken off, not the new price."], ["$65", "That takes off $15. The reduction is 15% of $80."], ["$68"], ["$92", "That adds the 15%. A reduction makes the price lower."]],
      explain: "10% of $80 is $8 and 5% is $4, so 15% is $12. The sale price is $80 − $12 = $68." },
    { area: "Language", stem: "Which sentence is punctuated correctly?",
      options: [["When the bell rang, the students packed up."], ["When the bell rang the students, packed up.", "The comma separates “the students” from what they did."], ["When, the bell rang the students packed up.", "The comma cuts “when” off from the rest of its clause."], ["When the bell rang. The students packed up.", "“When the bell rang” is not a complete sentence by itself."]],
      explain: "“When the bell rang” is an opening clause that cannot stand alone. A comma marks where it ends and the main clause begins." },
    { area: "Reading", text: "Every morning Leila checked the letterbox, although she told her brother she was only stretching her legs. On Friday she walked back slowly, her hands empty.", stem: "How is Leila most likely feeling on Friday?",
      options: [["disappointed"], ["relieved", "She checks every day because she wants something to arrive."], ["proud", "Nothing has gone well for her. Her hands are empty."], ["angry with her brother", "He has done nothing to upset her in the text."]],
      explain: "She has been hoping for a letter and hiding it. Walking slowly with empty hands shows that it still has not come." },
  ],
  9: [
    { area: "Numeracy", stem: "What is the value of x in 5x − 8 = 27?",
      options: [["3.8", "That takes 8 from 27. Add 8 to both sides instead."], ["7"], ["30", "35 must be divided by 5, not reduced by 5."], ["35", "35 is the value of 5x. Divide by 5 to find x."]],
      explain: "Add 8 to both sides: 5x = 35. Divide both sides by 5: x = 7. Check: 5 × 7 − 8 = 27." },
    { area: "Language", stem: "Choose the word that completes the sentence. “The list of names ___ on the teacher’s desk.”",
      options: [["are", "This matches “names”, but the sentence is about the list."], ["is"], ["were", "This matches “names”, but the sentence is about the list."], ["been", "“Been” needs a helper such as “has”."]],
      explain: "The subject is “list”, which is singular. “Of names” only describes it, so the verb is “is”." },
    { area: "Reading", text: "The council calls the new car park “progress”. Perhaps it is. But the forty fig trees that shaded the street for a century were never asked, and neither were we.", stem: "What is the writer’s main point?",
      options: [["Local people should have been consulted."], ["The car park should have been bigger.", "The writer never asks for more parking."], ["Fig trees make a street unsafe.", "The trees are praised for their shade."], ["The council explained its plans well.", "The writer complains that nobody was asked."]],
      explain: "The trees could not really be asked. The writer uses them to lead to the real complaint: “neither were we”." },
  ],
};

export function loadNaplanFacts(root) {
  const read = (p) => JSON.parse(readFileSync(join(root, "worker", "naplan", p), "utf8"));
  const list = (j) => (Array.isArray(j) ? j : j.items);
  const rules = read("rules-2026.json");
  const facts = { rules, years: {} };
  for (const y of NAPLAN_YEARS) {
    const f = { topics: {}, practice: 0, testSize: {} };
    for (const d of DOMAINS) {
      const practice = list(read(`items/${d}-y${y}.json`)).filter((i) => i.testEligibility === "practice");
      const strands = new Set(practice.map((i) => i.strand));
      for (const s of strands) if (!TOPICS[s]) throw new Error(`naplan-pages: no page name for topic "${s}"`);
      f.topics[d] = Object.keys(TOPICS).filter((s) => strands.has(s)).map((s) => TOPICS[s]);
      f.practice += practice.length;
      f.testSize[d] = read(`forms/y${y}-${d}-A.json`).parts.reduce((n, p) => n + p.items.length, 0);
    }
    facts.years[y] = f;
  }
  return facts;
}

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const sentence = (a) => cap(a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0]) + ".";

export function naplanPages(root, esc) {
  const { rules, years } = loadNaplanFacts(root);
  const w = rules.nextWindow, day = (s) => Number(s.slice(8)), yr = w.from.slice(0, 4);
  const month = (s) => new Date(`${s}T00:00:00Z`).toLocaleString("en-AU", { month: "long", timeZone: "UTC" });
  const when = month(w.from) === month(w.to) ? `${day(w.from)} to ${day(w.to)} ${month(w.to)}` : `${day(w.from)} ${month(w.from)} to ${day(w.to)} ${month(w.to)}`;
  const minutes = (y, d) => rules.tests[`y${y}`][d].minutes;
  const dday = `<p class="nx-dday" data-from="${w.from}" data-to="${w.to}"><b hidden></b><span>NAPLAN ${yr} runs from ${when}.</span></p>`;
  const cta = (text, to) => `<p class="nx-go"><a class="nx-cta" href="/?naplan=${to}">${text}</a></p>`;
  const hero = (crumbs, h1, lead, button, to) => `<div class="nx-hero"><div>
      <nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>
      <h1>${h1}</h1>
      <p class="lead">${lead}</p>
      ${cta(button, to)}
      <p class="nx-small">No account needed.</p>
    </div><img class="nx-koala" src="/img/koala/base.webp" alt="" loading="lazy" /></div>
    ${dday}`;
  const plans = `<h2>Free and Premium</h2>
    <div class="nx-grid nx-g3"><div class="nx-card"><h3>No account</h3><ul><li>10 practice questions a day in each area</li></ul></div><div class="nx-card"><h3>Free account</h3><ul><li>30 practice questions a day in each area</li><li>One Full Test in each area</li></ul></div><div class="nx-card"><h3>Premium</h3><ul><li>Unlimited practice</li><li>Every Full Test, with retakes</li><li>Review reminders for missed topics</li></ul></div></div>
    <p class="nx-small"><a href="/pricing">Compare all plans</a></p>`;
  const faq = (y) => `<h2>Common questions</h2>
    <dl class="nx-faq"><dt>Is it free?</dt><dd>Yes, you can start without an account. A free account adds more questions and a timed test in each area.</dd><dt>Are these real NAPLAN questions?</dt><dd>No. We write every question ourselves in a similar style.</dd><dt>Does it cover writing?</dt><dd>Not yet. ${y === 3 ? "Year 3 students do the writing test on paper." : "It covers reading, language and numeracy."}</dd></dl>`;
  const disclaimer = `<p class="nx-disc">NAPLAN-style questions written by Koala Study Mate. Not affiliated with, endorsed by or operated by ACARA or any Australian government education authority. Practice results are not official NAPLAN results.</p>`;
  const question = (q, n) => {
    const long = q.options.some(([t]) => t.length > 16);
    return `<section class="nx-card nx-q" aria-labelledby="nx-q${n}"><p class="nx-area">${esc(q.area)}</p>${q.text ? `<p class="nx-text">${esc(q.text)}</p>` : ""}<h3 class="nx-stem" id="nx-q${n}">${esc(q.stem)}</h3><div class="nx-opts${long ? " nx-one" : ""}">${q.options.map(([t, why]) =>
      `<button type="button"${why ? ` data-why="${esc(why)}"` : " data-ok"}>${esc(t)}</button>`).join("")}</div><div class="nx-exp" aria-live="polite"><p class="nx-res" hidden></p><p class="nx-why" hidden>${esc(q.explain)}</p></div></section>`;
  };
  const calc = (y) => (rules.tests[`y${y}`].numeracy.parts.some((p) => p.calculator) ? "one part without a calculator, one part with" : "no calculator");

  const pages = [{
    slug: "naplan-practice", crumb: "NAPLAN practice", level: "Years 3, 5, 7 and 9",
    title: "Free NAPLAN Practice for Years 3, 5, 7 and 9",
    desc: `Free NAPLAN-style practice questions for Years 3, 5, 7 and 9 in numeracy, language and reading, with hints and explanations. See NAPLAN ${yr} dates and test times.`,
    main: `${hero(`<a href="/learn">Free lists</a> › NAPLAN practice`, "Free NAPLAN practice for Years 3, 5, 7 and 9", "Short practice rounds with hints and step-by-step explanations, plus timed tests set out like the online one.", "Start practising", "open")}
    <h2>Choose your year</h2>
    <div class="nx-grid nx-g4">${NAPLAN_YEARS.map((y) => `<a class="nx-card nx-year" href="/naplan-year-${y}"><b>Year ${y}</b><span>${years[y].topics.numeracy.length} maths topics, ${years[y].topics.conventions.length} language topics and reading texts</span><i>Try Year ${y} questions →</i></a>`).join("")}</div>
    <h2>How long is each NAPLAN test?</h2>
    <table class="nx-table"><thead><tr><th scope="col">Test</th>${NAPLAN_YEARS.map((y) => `<th scope="col">Year ${y}</th>`).join("")}</tr></thead><tbody>${rules.testOrder.map((d) => `<tr><th scope="row">${NAMES[d]}</th>${NAPLAN_YEARS.map((y) => `<td>${minutes(y, d)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="nx-small">Minutes for each test, in the order they are sat. Koala Study Mate covers reading, language and numeracy, but not writing.</p>
    ${plans}
    ${faq()}
    ${disclaimer}`,
  }];
  for (const y of NAPLAN_YEARS) {
    const f = years[y];
    pages.push({
      slug: `naplan-year-${y}`, crumb: `Year ${y}`, level: `Year ${y}`,
      title: `Year ${y} NAPLAN Practice Questions – Free`,
      desc: `Free Year ${y} NAPLAN-style practice in numeracy, language and reading. Try sample questions with explanations, see the topics and check the ${yr} test times.`,
      main: `${hero(`<a href="/naplan-practice">NAPLAN practice</a> › Year ${y}`, `Year ${y} NAPLAN practice`, `Free Year ${y} questions in numeracy, language and reading. Every answer comes with a clear explanation, and there are hints when your child gets stuck.`, `Start Year ${y} practice`, y)}
    <h2>Year ${y} sample questions</h2>
    <div class="nx-grid">${SAMPLES[y].map(question).join("")}</div>
    <p class="nx-after">There are more than ${Math.floor(f.practice / 100) * 100} Year ${y} practice questions in the app.</p>
    ${cta(`Start Year ${y} practice`, y)}
    <h2>Year ${y} test times</h2>
    <table class="nx-table"><thead><tr><th scope="col">Test</th><th scope="col">Time</th><th scope="col">Our Full Test</th></tr></thead><tbody>${rules.testOrder.map((d) => `<tr><th scope="row">${NAMES[d]}</th><td>${minutes(y, d)} min${d === "writing" && rules.tests[`y${y}`].writing.mode === "paper" ? ", on paper" : ""}</td><td>${f.testSize[d] ? `${f.testSize[d]} questions` : "Not covered"}</td></tr>`).join("")}</tbody></table>
    <p class="nx-small">Tests are listed in the order they are sat. Year ${y} numeracy: ${calc(y)}.</p>
    <h2>Year ${y} topics</h2>
    <div class="nx-grid nx-g3">${DOMAINS.map((d) => `<div class="nx-card"><h3>${NAMES[d]}</h3><p>${esc(sentence(f.topics[d]))}</p></div>`).join("")}</div>
    ${plans}
    ${faq(y)}
    <h2>Other years</h2>
    <ul class="nx-links">${NAPLAN_YEARS.filter((o) => o !== y).map((o) => `<li><a href="/naplan-year-${o}">Year ${o} NAPLAN practice</a></li>`).join("")}</ul>
    ${disclaimer}`,
    });
  }
  return pages;
}
