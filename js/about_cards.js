// About Us: spotlight that follows the cursor across the Role / Culture cards
(function () {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.querySelectorAll(".about-card").forEach(function (card) {
        card.addEventListener("pointermove", function (e) {
            var rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
            card.style.setProperty("--my", (e.clientY - rect.top) + "px");
        });
    });
})();
