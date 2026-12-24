/* Publication cards: the Abstract/BibTeX buttons share one panel slot (layouts/_partials/publication*.html). */
document.addEventListener("click", function (e) {
  var btn = e.target.closest(".pub-toggle");
  if (!btn) return;
  var open = btn.getAttribute("aria-expanded") === "true";
  btn.closest(".publication").querySelectorAll(".pub-toggle").forEach(function (b) {
    b.setAttribute("aria-expanded", "false");
    document.getElementById(b.getAttribute("aria-controls")).hidden = true;
  });
  if (!open) {
    btn.setAttribute("aria-expanded", "true");
    document.getElementById(btn.getAttribute("aria-controls")).hidden = false;
  }
});
