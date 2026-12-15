const slides = document.querySelectorAll('.slides img');
let index = 0;
let intervalId = null;

document.addEventListener("DOMContentLoaded", initializeSlideshow);

function initializeSlideshow() {

    if (slides.length !== 0) {
       slides[index].classList.add("displaySlide")
        intervalId = setInterval(nextSlide, 5000);
    }
    
}

function showSlide() {

    if(index >= slides.length) {
        index = 0;
    } else if(index < 0) {
        index = slides.length - 1;
    }

    slides.forEach(slide => slide.classList.remove("displaySlide"));
    slides[index].classList.add("displaySlide");
}

function previousSlide() {
    index--;
    showSlide(index);
}

function nextSlide() {
    index++;
    showSlide(index);
}