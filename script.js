/* stars */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
const totalStars = 180;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function createStars() {
    stars = [];
    for (let i = 0; i < totalStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.6 + 0.2
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "white";

    for (let star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();

        star.y += star.speed;
        if (star.y > canvas.height) {
            star.y = -5;
            star.x = Math.random() * canvas.width;
        }
    }

    requestAnimationFrame(animateStars);
}

resizeCanvas();
createStars();
animateStars();

window.addEventListener("resize", () => {
    resizeCanvas();
    createStars();
});

/* hearts */
const sky = document.getElementById("sky");
const heartsCount = 15;
let clickedHearts = 0;
const animations = ["float1", "float2", "float3"];

for (let i = 0; i < heartsCount; i++) {
    const item = document.createElement("div");
    item.className = "item";

    item.style.left = Math.random() * 88 + "vw";
    item.style.top = Math.random() * 80 + "vh";
    item.style.animationName = animations[Math.floor(Math.random() * animations.length)];
    item.style.animationDuration = (5 + Math.random() * 4) + "s";
    item.style.animationDelay = (Math.random() * 2) + "s";

    const btn = document.createElement("button");
    btn.className = "heart-btn";
    btn.setAttribute("tabindex", "-1");
    btn.innerHTML = "❤️";

    const msg = document.createElement("span");
    msg.className = "msg";
    msg.textContent = "sorry";

    btn.onclick = function () {
        btn.innerHTML = "🤍🌹";
        btn.style.cursor = "default";
        btn.onclick = null;
        item.classList.add("changed");

        clickedHearts++;

        if (clickedHearts === heartsCount) {
            showFinalScreen();
        }
    };

    item.appendChild(btn);
    item.appendChild(msg);
    sky.appendChild(item);
}

function showFinalScreen() {
    document.getElementById("mainTitle").style.display = "none";
    document.getElementById("sky").style.display = "none";
    document.getElementById("finalScreen").classList.add("show");
}