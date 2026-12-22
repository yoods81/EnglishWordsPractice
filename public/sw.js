/* Koala Study Mate service worker.
   - Same-origin pages/scripts/styles/images: network first, so a fresh deploy
     shows up immediately; the cached copy is used only when offline.
   - /api/* is never cached (logins, shared words, sync always go to the server).
   - Google Fonts: stale-while-revalidate. Bump CACHE when the list changes. */
const CACHE = "koala-study-v335";
const PRECACHE = [
  "/", "/index.html", "/css/style.css", "/css/themes.css", "/css/admin.css", "/css/intro.css", "/js/app.js", "/js/intro.js", "/js/tt-games.js", "/js/support.js",
  "/js/faq-data.js", "/js/faq.js", "/js/admin-cs.js", "/js/koala-core.js", "/js/wordlist-mine.js", "/js/quiz-core.js", "/js/asmr-sound.js", "/js/koala-wardrobe.js", "/js/koala-admin-items.js", "/js/typing-core.js", "/js/typing-hub.js", "/css/typing.css", "/css/koala-house.css", "/js/words.js", "/js/words_ko.js", "/js/town-words-data.js", "/js/word-images.js", "/css/naplan.css", "/js/naplan-figures.js", "/js/naplan-admin.js", "/js/naplan-hub.js", "/js/naplan-inputs.js", "/js/naplan-practice.js", "/js/naplan-test.js", "/js/naplan-records.js",
  "/favicon.svg?v=4", "/icon-192.png?v=4", "/icon-512.png?v=4", "/apple-touch-icon.png?v=4", "/manifest.webmanifest", "/screenshots/home.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(new Request(u, { cache: "reload" }))))).then(() => self.skipWaiting())
  );
});

self.addEventListener("message", (event) => {
  if (event.data === "version" && event.source) event.source.postMessage({ type: "version", cache: CACHE });
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  if (url.origin === self.location.origin) {
    if (url.pathname.startsWith("/api/")) return;
    // Koala House: the admin screen is never cached, and the house page itself always asks the server
    // (the server decides per HOUSE3D switch who may open it — a cached copy must not get round an emergency stop).
    if (url.pathname.startsWith("/house/admin/")) return;
    if (url.pathname === "/house" || url.pathname === "/house/" || url.pathname === "/house/index.html") return;
    event.respondWith(
      fetch(req, { cache: "no-cache" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req, { ignoreSearch: true }).then((hit) =>
            hit || (req.mode === "navigate" ? caches.match("/index.html") : Response.error())
          )
        )
    );
    return;
  }

  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open(CACHE).then((c) =>
        c.match(req).then((hit) => {
          const net = fetch(req).then((res) => { if (res && res.ok) c.put(req, res.clone()); return res; }).catch(() => hit);
          return hit || net;
        })
      )
    );
  }
});
