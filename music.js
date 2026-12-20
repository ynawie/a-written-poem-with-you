const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

let musicEnabled = false;

function toggleMusic() {
    if (!music || !musicButton) return;

    if (music.paused) {
        musicEnabled = true;
        music.volume = 0.5;

        music.play()
            .then(() => {
                musicButton.innerText = "♫ Music: ON";
            })
            .catch(() => {
                musicButton.innerText = "♫ Try Again";
            });
    } else {
        musicEnabled = false;
        music.pause();
        musicButton.innerText = "♫ Music: OFF";
    }
}

if (musicButton) {
    musicButton.addEventListener("click", toggleMusic);
}