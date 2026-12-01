export const WORDS = ["creek", "burrow", "mammal", "protect", "generation", "shallow", "underwater", "sense", "unusual"];
export const DICT = {
  creek: ["noun", "A small, narrow stream of water.", "We looked for yabbies in the creek."],
  mammal: ["noun", "An animal that has fur or hair and feeds its babies milk.", "A kangaroo is a mammal that carries its baby in a pouch."],
  generation: ["noun", "All the people born and living at about the same time.", "My grandma's generation grew up without the internet."],
  underwater: ["adverb", "Below the surface of the water.", "She can swim underwater for ten seconds."],
  curious: ["adjective", "Wanting to know or learn about something.", "The curious koala peeked out of the tree."],
  shallow: ["adjective", "Not deep; with only a short distance from the top to the bottom.", "We paddled in the shallow end of the pool."],
  burrow: ["noun", "A hole or tunnel dug in the ground by an animal to live in.", "The wombat slept in its burrow all day."],
  nocturnal: ["adjective", "Awake and active at night rather than during the day.", "Possums are nocturnal, so they come out after dark."],
  sense: ["verb", "To feel or notice something without being told.", "Dogs can sense when a storm is coming."],
  ancient: ["adjective", "Very, very old; from a long time ago.", "We saw ancient rock paintings on our trip."],
  unusual: ["adjective", "Not common or not normal; different from what you expect.", "It is unusual to see snow in Sydney."],
  protect: ["verb", "To keep someone or something safe from harm.", "Sunscreen helps protect your skin."],
  habitat: ["noun", "The natural home of an animal or plant.", "The rainforest is the habitat of many birds."],
};
const KO = { creek: "개울", mammal: "포유동물", generation: "세대", underwater: "물속에서", curious: "호기심이 많은", shallow: "얕은", burrow: "굴", nocturnal: "야행성의", sense: "감지하다", ancient: "아주 오래된", unusual: "특이한", protect: "보호하다", habitat: "서식지" };
// Local server has no API keys and the container can't reach the free dictionaries, so answer those calls the way the real services do.
export async function installMocks(ctx, { extractDelay = 1800 } = {}) {
  await ctx.route("**/api/extract-words", async (r) => {
    if (r.request().method() !== "POST") return r.continue();
    await new Promise((res) => setTimeout(res, extractDelay));
    r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ words: WORDS, photo: { scope: "day", limit: 30, left: 29 } }) });
  });
  await ctx.route("https://api.dictionaryapi.dev/**", (r) => {
    const w = decodeURIComponent(r.request().url().split("/").pop());
    const d = DICT[w]; if (!d) return r.fulfill({ status: 404, body: "[]" });
    r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify([{ word: w, meanings: [{ partOfSpeech: d[0], definitions: [{ definition: d[1], example: d[2] }] }] }]) });
  });
  await ctx.route("https://api.mymemory.translated.net/**", (r) => {
    const q = new URL(r.request().url()).searchParams.get("q") || "";
    r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ responseData: { translatedText: KO[q.toLowerCase()] || "뜻" } }) });
  });
  await ctx.route("https://en.wiktionary.org/**", (r) => r.fulfill({ status: 404, body: "{}" }));
}
