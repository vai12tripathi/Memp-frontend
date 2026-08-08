const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function changeSlide() {

    
    slides[currentSlide].classList.remove("active");

    
    currentSlide++;

    
    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    
    slides[currentSlide].classList.add("active");
}


setInterval(changeSlide, 2000);