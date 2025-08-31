const songInput = document.getElementById("songUrl");
const fetchBtn = document.getElementById("fetchBtn");

// Fetch button → open the song
fetchBtn.addEventListener("click", () => {
    const songUrl = songInput.value.trim();

    if (!songUrl) {
        alert("⚠️ Please paste a Spotify link!");
        return;
    }

    if (!songUrl.startsWith("https://open.spotify.com/")) {
        alert("❌ Please enter a valid Spotify link!");
        return;
    }

    // Redirect to Spotify song page in new tab
    window.open(songUrl, "_blank");
});

// Control buttons → redirect to Spotify page
const buttons = document.querySelectorAll("button");

buttons[1].addEventListener("click", () => {
    if (songInput.value.trim()) window.open(songInput.value.trim(), "_blank");
});

buttons[2].addEventListener("click", () => {
    if (songInput.value.trim()) window.open(songInput.value.trim(), "_blank");
});

buttons[3].addEventListener("click", () => {
    if (songInput.value.trim()) window.open(songInput.value.trim(), "_blank");
});
