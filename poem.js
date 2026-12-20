const bottle = document.getElementById("bottle");
const paper = document.getElementById("paper");
const overlay = document.getElementById("overlay");
const closePoemButton = document.getElementById("closePoemButton");

function openMessage() {
    paper.classList.add("show");
    overlay.classList.add("show");
}

function closeMessage() {
    paper.classList.remove("show");
    overlay.classList.remove("show");
}

bottle.addEventListener("click", openMessage);
bottle.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openMessage();
    }
});

overlay.addEventListener("click", closeMessage);
closePoemButton.addEventListener("click", closeMessage);