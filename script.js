function goToValentine() {
    const name = document.getElementById("nameInput").value;

    if (name.trim() === "") {
        alert("Please enter your name!");
        return;
    }

    localStorage.setItem("valentineName", name);
    window.location.href = "valentine.html";
}

if (window.location.pathname.includes("valentine.html")) {

    const name = localStorage.getItem("valentineName");
    document.getElementById("valentineText").innerText =
        name + ", will you be my Valentine? 💖";

    createHearts();

    const song = document.getElementById("valentineSong");
    document.body.addEventListener("click", () => {
        song.play();
    });
}

function goToSuccess() {
    window.location.href = "success.html";
}

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

let scale = 1;

if (noBtn) {

    noBtn.addEventListener("mouseover", moveButton);
    noBtn.addEventListener("touchstart", moveButton); // mobile support

    function moveButton() {

        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        const maxX = window.innerWidth - btnWidth - 20;
        const maxY = window.innerHeight - btnHeight - 20;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";

        scale += 0.4;
        yesBtn.style.transform = "scale(" + scale + ")";

        if (scale >= 4) {
            yesBtn.classList.add("fullscreen");
        }
    }
}

/* Floating Hearts */
function createHearts() {
    const heartsContainer = document.querySelector(".hearts");

    setInterval(() => {
        const heart = document.createElement("span");
        heart.innerHTML = "💖";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = Math.random() * 20 + 15 + "px";
        heart.style.animationDuration = Math.random() * 3 + 3 + "s";

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);

    }, 500);
}
