/* Minimal lightbox for figure.photo links (layouts/_shortcodes/photo.html).
   Click opens the photo large; arrows / swipe / keys to browse; Esc, × or backdrop to close. */
(function () {
  "use strict";
  var links = [], idx = 0, box, img, vid, cap, count, lastFocus;

  function build() {
    box = document.createElement("div");
    box.className = "lb";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.hidden = true;
    box.innerHTML =
      '<button type="button" class="lb__btn lb__close" aria-label="Close">×</button>' +
      '<button type="button" class="lb__btn lb__prev" aria-label="Previous">‹</button>' +
      '<figure class="lb__fig"><img class="lb__img" alt=""><video class="lb__img lb__video" controls muted playsinline hidden></video><figcaption class="lb__cap"></figcaption></figure>' +
      '<button type="button" class="lb__btn lb__next" aria-label="Next">›</button>' +
      '<div class="lb__count"></div>';
    document.body.appendChild(box);
    img = box.querySelector("img.lb__img");
    vid = box.querySelector(".lb__video");
    vid.muted = true;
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

  function stopVideo() {
    vid.pause();
    vid.removeAttribute("src");
    vid.load();
  }

  function show(i) {
    idx = (i + links.length) % links.length;
    var a = links[idx], thumb = a.querySelector("img, video"), fc = a.closest("figure").querySelector("figcaption");
    var cropped = a.closest("figure").classList.contains("photo--thumb");
    var isVideo = a.hasAttribute("data-video");
    stopVideo();
    img.hidden = isVideo;
    vid.hidden = !isVideo;
    if (isVideo) {
      img.removeAttribute("src");
      vid.poster = thumb.poster;
      vid.setAttribute("aria-label", thumb.getAttribute("aria-label") || "");
      vid.src = a.href;
      var p = vid.play();
      if (p) p.catch(function () {});                    // autoplay refused: controls stay available
    } else {
      img.src = thumb && !cropped ? thumb.currentSrc || thumb.src : "";   // instant preview (uncropped only), then full size
      var full = new Image();
      full.onload = function () { if (links[idx] === a) img.src = a.href; };
      full.src = a.href;
    }
    img.alt = thumb && !isVideo ? thumb.alt : "";
    cap.textContent = fc ? fc.textContent : "";
    count.textContent = links.length > 1 ? (idx + 1) + " / " + links.length : "";
    box.classList.toggle("lb--single", links.length < 2);
    [idx - 1, idx + 1].forEach(function (j) {            // preload neighbours
      var n = links[(j + links.length) % links.length]; if (n && !n.hasAttribute("data-video")) new Image().src = n.href;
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
    stopVideo();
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

  function bind(a, i) {
    a.removeAttribute("target");
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // keep "open in new tab"
      e.preventDefault();
      open(i);
    });
  }

  /* {{< reel >}}: scrollable strip with a copy of every photo/video on the page */
  function fillReel(reel) {
    if (!links.length) return;
    var de = document.documentElement.lang.slice(0, 2) === "de";
    reel.innerHTML =
      '<div class="reel__view">' +
      '<button type="button" class="reel__btn reel__btn--prev" hidden>‹</button><div class="reel__track"></div>' +
      '<button type="button" class="reel__btn reel__btn--next">›</button></div>';
    var track = reel.querySelector(".reel__track"),
        prev = reel.querySelector(".reel__btn--prev"), next = reel.querySelector(".reel__btn--next");
    prev.setAttribute("aria-label", de ? "Zurück" : "Previous");
    next.setAttribute("aria-label", de ? "Weiter" : "Next");
    links.forEach(function (a, i) {
      var fig = a.closest("figure").cloneNode(true);
      fig.removeAttribute("style");
      track.appendChild(fig);
      bind(fig.querySelector("a"), i);
    });
    function scroll(d) { track.scrollBy({ left: d * track.clientWidth * .8, behavior: "smooth" }); }
    function update() {
      prev.hidden = track.scrollLeft < 5;
      next.hidden = track.scrollLeft + track.clientWidth > track.scrollWidth - 5;
    }
    prev.addEventListener("click", function () { scroll(-1); });
    next.addEventListener("click", function () { scroll(1); });
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("load", update);
  }

  document.addEventListener("DOMContentLoaded", function () {
    links = Array.prototype.slice.call(document.querySelectorAll("figure.photo > a"));
    links.forEach(bind);
    document.querySelectorAll(".reel").forEach(fillReel);
  });
})();
