let index = 0;

function showSlides() {
    let slides = document.querySelectorAll(".slide");
    slides.forEach(slide => slide.style.opacity = "0"); // Hide all slides

    index = (index + 1) % slides.length; // Loop back to first slide
    slides[index].style.opacity = "1"; // Show current slide

    setTimeout(showSlides, 3000); // Change image every 3 seconds
}

showSlides();
