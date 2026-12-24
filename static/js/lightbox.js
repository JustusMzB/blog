/* Minimal lightbox for figure.photo links (layouts/shortcodes/photo.html).
   Click opens the photo large; arrows / swipe / keys to browse; Esc, × or backdrop to close. */
(function () {
  "use strict";
  var links = [], idx = 0, box, img, cap, count, lastFocus;

  function build() {
    box = document.createElement("div");
    box.className = "lb";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.hidden = true;
    box.innerHTML =
      '<button type="button" class="lb__btn lb__close" aria-label="Close">×</button>' +
      '<button type="button" class="lb__btn lb__prev" aria-label="Previous">‹</button>' +
      '<figure class="lb__fig"><img class="lb__img" alt=""><figcaption class="lb__cap"></figcaption></figure>' +
      '<button type="button" class="lb__btn lb__next" aria-label="Next">›</button>' +
      '<div class="lb__count"></div>';
    document.body.appendChild(box);
    img = box.querySelector(".lb__img");
    cap = box.querySelector(".lb__cap");
    count = box.querySelector(".lb__count");

    box.querySelector(".lb__close").addEventListener("click", close);
    box.querySelector(".lb__prev").addEventListener("click", function (e) { e.stopPropagation(); go(-1); });
    box.querySelector(".lb__next").addEventListener("click", function (e) { e.stopPropagation(); go(1); });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.classList.contains("lb__fig")) close(); });

    // swipe
    var x0 = null, y0 = null;
    box.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    box.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
      else if (dy > 80 && Math.abs(dy) > Math.abs(dx)) close();
      x0 = y0 = null;
    });
  }

  function show(i) {
    idx = (i + links.length) % links.length;
    var a = links[idx], thumb = a.querySelector("img"), fc = a.closest("figure").querySelector("figcaption");
    var cropped = a.closest("figure").classList.contains("photo--thumb");
    img.src = thumb && !cropped ? thumb.currentSrc || thumb.src : "";   // instant preview (uncropped only), then full size
    var full = new Image();
    full.onload = function () { if (links[idx] === a) img.src = a.href; };
    full.src = a.href;
    img.alt = thumb ? thumb.alt : "";
    cap.textContent = fc ? fc.textContent : "";
    count.textContent = links.length > 1 ? (idx + 1) + " / " + links.length : "";
    box.classList.toggle("lb--single", links.length < 2);
    [idx - 1, idx + 1].forEach(function (j) {            // preload neighbours
      var n = links[(j + links.length) % links.length]; if (n) new Image().src = n.href;
    });
  }
  function go(d) { show(idx + d); }

  function open(i) {
    if (!box) build();
    lastFocus = document.activeElement;
    show(i);
    box.hidden = false;
    document.documentElement.classList.add("lb-open");
    box.querySelector(".lb__close").focus();
    document.addEventListener("keydown", onKey);
  }
  function close() {
    box.hidden = true;
    img.src = "";
    document.documentElement.classList.remove("lb-open");
    document.removeEventListener("keydown", onKey);
    if (lastFocus) lastFocus.focus();
  }
  function onKey(e) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
  }

  document.addEventListener("DOMContentLoaded", function () {
    links = Array.prototype.slice.call(document.querySelectorAll("figure.photo > a"));
    links.forEach(function (a, i) {
      a.removeAttribute("target");
      a.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // keep "open in new tab"
        e.preventDefault();
        open(i);
      });
    });
  });
})();
