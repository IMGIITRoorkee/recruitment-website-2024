/* Timeline: the spine fills with gold as you scroll, and each medallion
   lights up once the fill reaches it. With reduced motion (or no JS) the
   spine simply shows fully filled. */
(function () {
    var track = document.querySelector(".tl-track");
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var stages = Array.prototype.slice.call(track.querySelectorAll(".tl-stage"));
    var ticking = false;

    function update() {
        ticking = false;
        var rect = track.getBoundingClientRect();
        var line = window.innerHeight * 0.6;        // fill follows a point 60% down the screen
        var filled = Math.max(0, Math.min(rect.height, line - rect.top));
        track.style.setProperty("--tl-progress", (filled / rect.height).toFixed(4));

        stages.forEach(function (stage) {
            var medallion = stage.querySelector(".tl-medallion") || stage;
            var m = medallion.getBoundingClientRect();
            var centre = m.top + m.height / 2 - rect.top;
            stage.classList.toggle("is-reached", centre <= filled);
        });
    }

    function onScroll() {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    track.classList.add("tl-track--animated");
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
})();
