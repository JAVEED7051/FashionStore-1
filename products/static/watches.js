
document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".promotion-slide");
    const dots = document.querySelectorAll(".slider-dot");
    const nextButton = document.querySelector(".next-slide");
    const prevButton = document.querySelector(".prev-slide");

    if (!slides.length) return;

    let currentSlide = 0;
    let slideTimer;

    function showSlide(index) {

        slides[currentSlide].classList.remove("active");
        dots[currentSlide].classList.remove("active");

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function previousSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        clearInterval(slideTimer);

        slideTimer = setInterval(function () {
            nextSlide();
        }, 4000);
    }

    nextButton.addEventListener("click", function () {
        nextSlide();
        startAutoSlide();
    });

    prevButton.addEventListener("click", function () {
        previousSlide();
        startAutoSlide();
    });

    dots.forEach(function (dot, index) {

        dot.addEventListener("click", function () {
            showSlide(index);
            startAutoSlide();
        });

    });

    startAutoSlide();

});
