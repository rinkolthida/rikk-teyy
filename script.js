function showInvitation() {
    document.getElementById("details").style.display = "block";

    document.getElementById("details").scrollIntoView({
        behavior: "smooth"
    });
}

const weddingDate = new Date("2027-01-06T08:00:00+07:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.querySelector(".countdown").innerHTML =
            "The Egagement Day Has Arrived!";
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((distance / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((distance / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((distance / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// --- កូដដែលថែមថ្មីសម្រាប់ចាក់ចម្រៀង ---
const music = document.getElementById("bgMusic");
let isPlaying = false;

function playMusic() {
    if (!isPlaying && music) {
        music.play().then(() => {
            isPlaying = true;
        }).catch(() => {});
    }
}

window.addEventListener("load", playMusic);
document.addEventListener("click", playMusic, { once: true });
document.addEventListener("touchstart", playMusic, { once: true });
