// Spotlight that follows the cursor across cards marked .has-spotlight
// (About Us Role/Culture cards, Design/Development problem statement cards)
(function () {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.querySelectorAll(".has-spotlight").forEach(function (card) {
        card.addEventListener("pointermove", function (e) {
            var rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
            card.style.setProperty("--my", (e.clientY - rect.top) + "px");
        });
    });
})();
