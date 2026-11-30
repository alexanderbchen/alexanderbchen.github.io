(function () {
  // GitHub Pages is case-sensitive and macOS isn't, so a photo saved as .JPG but
  // linked as .jpg (or the other way around) only breaks once the site is live.
  // If an image fails to load, try it once more with its extension's case flipped.
  function retryCase(img) {
    if (!img || img.tagName !== "IMG" || img.getAttribute("data-case-retry")) return;
    var src = img.getAttribute("src") || "", m = /\.(jpe?g|png|gif|webp)(?=[?#]|$)/i.exec(src);
    if (!m) return;
    var ext = m[1], flip = ext === ext.toLowerCase() ? ext.toUpperCase() : ext.toLowerCase();
    img.setAttribute("data-case-retry", "1");
    img.setAttribute("src", src.slice(0, m.index + 1) + flip + src.slice(m.index + 1 + ext.length));
  }
  document.addEventListener("error", function (e) { retryCase(e.target); }, true);
  [].forEach.call(document.images, function (img) {
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) retryCase(img);
  });

  // KaTeX (same delimiters as the original site; no SRI so the CDN loads cleanly)
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  }

  // Band reveal (numbered aside + underline + content fade), same as original.
  // threshold must stay 0: a section taller than the viewport can never reach a
  // percentage threshold (a 20,000px band in a 900px window peaks at ~4%), which
  // would leave its content stuck at opacity:0 forever.
  var bands = document.querySelectorAll(".band");
  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting || e.intersectionRatio > 0) {
          e.target.classList.add("in"); reveal.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0 });
    bands.forEach(function (b) { reveal.observe(b); });

    // Safety net: anything still unrevealed shortly after load gets shown.
    // Guards against a band already spanning the viewport on first paint, and
    // against late image layout shifting things around.
    window.setTimeout(function () {
      bands.forEach(function (b) {
        var r = b.getBoundingClientRect();
        if (!b.classList.contains("in") && r.top < window.innerHeight && r.bottom > 0) {
          b.classList.add("in"); reveal.unobserve(b);
        }
      });
    }, 700);
  } else {
    bands.forEach(function (b) { b.classList.add("in"); });
  }

  // A note for anyone who opens the console.
  try {
    console.log("%cHi! You found the console.", "font:600 15px 'STIX Two Text', Georgia, serif; color:#2e3a8c;");
    console.log("Since you like looking under the hood: there's a deck of cards hidden on this site. Try /deck.html, or earn it on the Stage performance page. :]");
  } catch (e) {}
})();
