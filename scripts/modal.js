// Function to load the modal from modal.html
function loadModal() {
  fetch("../html/modal.html") // Adjust path based on file structure
    .then(response => response.text())
    .then(html => {
      document.body.insertAdjacentHTML("beforeend", html); // Add modal to the page
      setupModalEvents(); // Call function to activate modal functionality
    })
    .catch(error => console.error("Error loading modal:", error));
}

// Function to set up modal behavior
function setupModalEvents() {
  const loginModal = document.getElementById("authModal");
  const registerModal = document.getElementById("registerModal");
  const openModalBtn = document.getElementById("openModalBtn");
  const footerSpans = document.querySelectorAll(".footer-login");
  const closeBtns = document.querySelectorAll(".close-btn");
  const showLogin = document.getElementById("showLogin");
  const showRegister = document.getElementById("showRegister");

  if (!loginModal || !registerModal) return; // Ensure modals loaded

  // Open Login Modal when clicking the button
  openModalBtn?.addEventListener("click", () => {
    loginModal.style.display = "flex";
  });

  // Open Login Modal when clicking a footer span
  footerSpans.forEach(span => {
    span.addEventListener("click", () => {
      loginModal.style.display = "flex";
    });
  });

  // Switch from login to register modal
  showRegister?.addEventListener("click", (event) => {
    event.preventDefault();
    loginModal.style.display = "none";
    registerModal.style.display = "flex";
  });

  // Switch from register to login modal
  showLogin?.addEventListener("click", (event) => {
    event.preventDefault();
    registerModal.style.display = "none";
    loginModal.style.display = "flex";
  });

  // Close modal when clicking the close button
  closeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      loginModal.style.display = "none";
      registerModal.style.display = "none";
    });
  });

  // Close modal when clicking outside
  window.addEventListener("click", (event) => {
    if (event.target === loginModal) loginModal.style.display = "none";
    if (event.target === registerModal) registerModal.style.display = "none";
  });
}

// Load modal when the page loads
document.addEventListener("DOMContentLoaded", loadModal);
