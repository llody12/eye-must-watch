const searchBtn = document.getElementById("searchPoster");
const titleInput = document.getElementById("movieTitle");
const posterInput = document.getElementById("moviePoster");
const posterPreview = document.getElementById("posterPreview");

searchBtn.addEventListener("click", () => {
  const title = titleInput.value.trim();
  if (!title) return alert("Digite um título de filme");

  fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(title)}&apikey=2c56a5bd`)
    .then(res => res.json())
    .then(data => {
      if (data.Response === "True" && data.Poster !== "N/A") {
        posterInput.value = data.Poster;
        posterPreview.src = data.Poster;
        posterPreview.style.display = "block";
      } else {
        alert("Poster não encontrado.");
        posterPreview.style.display = "none";
      }
    })
    .catch(() => {
      alert("Erro ao buscar poster.");
      posterPreview.style.display = "none";
    });
});