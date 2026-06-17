const cake = document.getElementById("cake");
const cakeMessage = document.getElementById("cakeMessage");

let candlesLit = false;

cake.addEventListener("click", () => {

    candlesLit = !candlesLit;

    if (candlesLit) {
        cake.textContent = "🕯️🎂🕯️";
        cakeMessage.textContent =
        "✨ Make a wish before blowing the candles! ✨";
    } else {
        cake.textContent = "💨🎂";
        cakeMessage.textContent =
        "🎉 Candles blown out! Hope your wish comes true! 💖";
    }

});

const giftBtn = document.getElementById("giftBtn");
const giftBox = document.getElementById("giftBox");

const noteBtn = document.getElementById("noteBtn");
const note = document.getElementById("note");

giftBtn.addEventListener("click", () => {

    if (giftBox.classList.contains("hidden")) {

        giftBox.classList.remove("hidden");
        note.classList.add("hidden");

        giftBox.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        giftBox.classList.add("hidden");

    }

});

noteBtn.addEventListener("click", () => {

    if (note.classList.contains("hidden")) {

        note.classList.remove("hidden");
        giftBox.classList.add("hidden");

        note.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } else {

        note.classList.add("hidden");

    }

});

const container = document.querySelector(".floating-container");

function createFloating() {

    const floating = document.createElement("div");

    const symbols = [
        "🎀",
        "💕",
        "💖",
        "🌸",
        "✨"
    ];

    floating.classList.add("floating");

    floating.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    floating.style.left =
        Math.random() * 100 + "vw";

    floating.style.fontSize =
        Math.random() * 20 + 20 + "px";

    floating.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    container.appendChild(floating);

    setTimeout(() => {
        floating.remove();
    }, 10000);

}

setInterval(createFloating, 400);