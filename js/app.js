// Handles mood selection, updates UI and playlist dynamically

function selectMood(moodKey) {
  const mood = moodData[moodKey];

  // Update background
  document.body.style.backgroundColor = mood.color;

  // Update mood description
  const description = document.getElementById("mood-description");
  description.innerText = mood.description;

  // Update playlist
  const playlistFrame = document.getElementById("playlist-frame");
  playlistFrame.src = mood.playlist;

  // Show playlist section
  document.getElementById("playlist-display").classList.remove("hidden");
}

// Toggle mobile menu
document.querySelector(".hamburger").addEventListener("click", () => {
  document.querySelector(".nav-links").classList.toggle("show");
});
