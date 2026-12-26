// Public NAPLAN search pages (/naplan-practice, /naplan-year-N): countdown and the sample questions.
// The pages are built by scripts/naplan-pages.mjs; without this script they are still complete to read.
(function () {
  "use strict";
  const box = document.querySelector(".nx-dday");
  if (box) {
    let today = new Date().toISOString().slice(0, 10);
    try { today = new Date().toLocaleDateString("en-CA", { timeZone: "Australia/Sydney" }); } catch (e) { /* old browser: UTC day */ }
    const days = Math.round((Date.parse(box.dataset.from) - Date.parse(today)) / 86400000);
    const b = box.querySelector("b");
    if (today > box.dataset.to) box.hidden = true; // this year's tests are over
    else { b.textContent = days > 0 ? `${days} day${days === 1 ? "" : "s"} to go` : "On now"; b.hidden = false; }
  }
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".nx-opts button");
    if (!btn) return;
    const q = btn.closest(".nx-q"), ok = "ok" in btn.dataset;
    q.querySelectorAll(".nx-opts button").forEach((x) => {
      x.classList.toggle("nx-ok", "ok" in x.dataset);
      x.classList.toggle("nx-no", x === btn && !ok);
      x.setAttribute("aria-pressed", String(x === btn));
    });
    const res = q.querySelector(".nx-res"), strong = document.createElement("b");
    strong.textContent = ok ? "✓ Correct!" : "✗ Not quite.";
    res.replaceChildren(strong, ok ? "" : " " + btn.dataset.why);
    res.hidden = false;
    q.querySelector(".nx-why").hidden = false;
  });
})();
