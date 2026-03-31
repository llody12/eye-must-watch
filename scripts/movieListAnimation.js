const movieList = document.querySelector(".movies-list");
const items = [...movieList.children]; // Get all movie items
let scrollSpeed = 1; // Adjust speed

// Clone all movie items and append them to the end for a seamless loop
items.forEach((item) => {
  const clone = item.cloneNode(true);
  movieList.appendChild(clone);
});

function scrollMovies() {
  movieList.scrollLeft += scrollSpeed;

  // If the original items have fully scrolled out, reset without jump
  if (movieList.scrollLeft >= movieList.scrollWidth / 2) {
    movieList.scrollLeft = 0;
  }

  requestAnimationFrame(scrollMovies);
}

// Start scrolling
scrollMovies();

// Pause scrolling when hovering
movieList.addEventListener("mouseenter", () => (scrollSpeed = 0));
movieList.addEventListener("mouseleave", () => (scrollSpeed = 1));
