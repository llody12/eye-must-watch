const popup = document.getElementById("popupModal");
const closeBtn = document.getElementById("closePopup");
const form = document.getElementById("popupForm");

let activeItem = null;

// Show the first hidden tile on page load (or button click if you want)
document.querySelectorAll(".list-item")[0].classList.remove("hidden");

// OPEN MODAL when clicking "+"
document.querySelectorAll(".my-list").forEach(container => {
  container.addEventListener("click", (e) => {
    const btn = e.target.closest(".open-popup");
    if (!btn) return;

    activeItem = btn.closest(".list-item");
    form.reset();
    document.getElementById("posterPreview").style.display = "none";
    popup.style.display = "flex";
  });
});

// CLOSE MODAL
closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// FORM SUBMIT (add/edit)
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("movieTitle").value;
  const status = document.getElementById("movieStatus").value;
  const poster = document.getElementById("moviePoster").value;

  if (!activeItem) return;

  activeItem.classList.remove("hidden");

  activeItem.innerHTML = `
    <div class="movie-info">
      <img src="${poster}" alt="Poster" class="movie-poster">
      <h3 class="movie-title">${title}</h3>
      <p class="movie-status">Status: ${status}</p>
      <div class="movie-buttons">
        <button class="edit-button">Editar</button>
        <button class="remove-button">Remover</button>
      </div>
    </div>
  `;

  // EDIT
  activeItem.querySelector(".edit-button").addEventListener("click", () => {
    document.getElementById("movieTitle").value = title;
    document.getElementById("movieStatus").value = status;
    document.getElementById("moviePoster").value = poster;
    const preview = document.getElementById("posterPreview");
    preview.src = poster;
    preview.style.display = "block";
    popup.style.display = "flex";
  });

  // REMOVE
  activeItem.querySelector(".remove-button").addEventListener("click", () => {
    activeItem.innerHTML = `
      <button class="open-popup">
        <ion-icon class="add-circle" name="add-circle-outline"></ion-icon>
      </button>
    `;
    activeItem.classList.add("hidden");

    // Reattach open-popup
    activeItem.querySelector(".open-popup").addEventListener("click", (e) => {
      activeItem = e.target.closest(".list-item");
      form.reset();
      document.getElementById("posterPreview").style.display = "none";
      popup.style.display = "flex";
    });
  });

  // Auto-reveal the next empty slot
  const next = document.querySelector(".list-item.hidden");
  if (next) next.classList.remove("hidden");

  popup.style.display = "none";
});
