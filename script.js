
// Get HTML elements
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");
const overlay = document.getElementById("messageOverlay");

// Music status
let musicEnabled = false;

// Open the poem
function openMessage() {
    overlay.classList.add("show");
}

// Close the poem
function closeMessage() {
    overlay.classList.remove("show");
}

// Close poem when clicking outside the paper
overlay.addEventListener("click", function(event) {
    if (event.target === overlay) {
        closeMessage();
    }
});

// Music button
musicButton.addEventListener("click", function() {

    if (musicEnabled) {
        music.pause();
        musicEnabled = false;
        musicButton.textContent = "♫ Music: OFF";

    } else {
        music.play()
            .then(() => {
                musicEnabled = true;
                musicButton.textContent = "♫ Music: ON";
            })
            .catch(() => {
                alert("Please check your romantic-piano.mp3 file.");
            });
    }

});

// Close poem using Escape key
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeMessage();
    }
});