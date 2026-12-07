/* Scroll reveal: sections and cards fade up as they enter the viewport.
   Loaded in <head> (not deferred) so the hidden state is set before first paint.
   Skipped entirely when the visitor prefers reduced motion. */
(function () {
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    var root = document.documentElement;
    root.classList.add("reveal-ready");

    var SELECTORS = [
        // Home
        ".hero-kicker", ".hero-division", ".hero-visual",
        ".tl-heading", ".tl-status", ".tl-stage",
        ".why-img-content", ".why-img-visual",
        ".updates-heading", ".updates-list > li",
        // About Us
        ".about-intro-header", ".about-intro-text", ".about-card", ".gallery-tile",
        ".about-join-statement", ".about-stat", ".about-website-cta",
        // Design / Development
        ".ps-heading", ".ps-card", ".ps-container .discord-cta"
    ].join(",");

    function init() {
        var items = Array.prototype.slice.call(document.querySelectorAll(SELECTORS));

        // Stagger siblings that come into view together (capped so long lists stay snappy).
        var counts = new Map();
        items.forEach(function (el) {
            var n = counts.get(el.parentNode) || 0;
            counts.set(el.parentNode, n + 1);
            el.style.setProperty("--reveal-delay", Math.min(n, 4) * 90 + "ms");
            el.classList.add("reveal");
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

        items.forEach(function (el) { observer.observe(el); });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
