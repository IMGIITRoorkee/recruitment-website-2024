// About Us photo lightbox
var slideIndex = 1;

function openModal() {
    document.getElementById("myModal").style.display = "flex";
    document.body.style.overflow = "hidden";
}

function closeModal() {
    document.getElementById("myModal").style.display = "none";
    document.body.style.overflow = "";
}

function modalClick(e) {
    e.stopPropagation();
}

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    var slides = document.getElementsByClassName("mySlides");
    if (!slides.length) return;
    if (n > slides.length) { slideIndex = 1; }
    if (n < 1) { slideIndex = slides.length; }
    for (var i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex - 1].style.display = "block";
}

document.addEventListener("DOMContentLoaded", function () {
    showSlides(slideIndex);
});

document.addEventListener("keydown", function (e) {
    var modal = document.getElementById("myModal");
    if (!modal || modal.style.display !== "flex") return;
    if (e.key === "Escape") closeModal();
    else if (e.key === "ArrowLeft") plusSlides(-1);
    else if (e.key === "ArrowRight") plusSlides(1);
});
