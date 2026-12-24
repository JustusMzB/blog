/* Plays <video data-autoplay> muted while it is on screen, pauses it otherwise.
   Respects "reduce motion": then nothing starts by itself. */
document.addEventListener("DOMContentLoaded", function () {
  "use strict";
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        var p = e.target.play();
        if (p) p.catch(function () {});   // refused by the browser: poster stays
      } else e.target.pause();
    });
  }, { threshold: 0.4 });
  document.querySelectorAll("video[data-autoplay]").forEach(function (v) {
    v.muted = true;
    v.addEventListener("playing", function () { v.parentElement.classList.add("is-playing"); });
    io.observe(v);
  });
});
