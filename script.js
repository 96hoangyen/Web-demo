
// Rotating park image
const parkImages = [
    "images/Buffalo Bayou Park.png",
    "images/Hermann Park.png",
    "images/Memorial Park.png",
    "images/Discovery Green Park.png",
    "images/Terry Hershey Park.png",
    "images/Levy Park.png",
    "images/McGovern Centennial Gardens.png",
    "images/Smither Park.png",
    "images/Arthur Storey Park.png",
    "images/Keith-Wiess Park.png"
];
let currentIndex = 0;
setInterval(() => {
    const img = document.getElementById("rotatingImage");
    if (img) {
        currentIndex = (currentIndex + 1) % parkImages.length;
        img.src = parkImages[currentIndex];
    }
}, 3000);

// Countdown Timer
function startCountdown(targetDateStr, elementId) {
    const countDownDate = new Date(targetDateStr).getTime();
    const x = setInterval(function () {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            document.getElementById(elementId).innerHTML = "🎉 The event has started!";
            clearInterval(x);
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById(elementId).innerHTML =
            `⏳ ${days}d ${hours}h ${minutes}m ${seconds}s`;
    }, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
    startCountdown("April 30, 2025 00:00:00", "countdown");
});
