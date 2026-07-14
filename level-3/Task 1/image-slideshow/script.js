// ============ SLIDESHOW ENGINE ============
const slides = document.querySelectorAll(".slide");
const dotsContainer = document.getElementById("dots-container");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const playPauseBtn = document.getElementById("play-pause-btn");

let currentSlide = 0;
let timer = null;
let isPlaying = true;
const INTERVAL = 3000; // 3 seconds

// Generate dots dynamically
slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
    resetTimer();
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

function startTimer() {
    timer = setInterval(nextSlide, INTERVAL);
}

function resetTimer() {
    if (isPlaying) {
        clearInterval(timer);
        startTimer();
    }
}

// Event: arrows
nextBtn.addEventListener("click", () => { nextSlide(); resetTimer(); });
prevBtn.addEventListener("click", () => { prevSlide(); resetTimer(); });

// Event: play/pause
playPauseBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    if (isPlaying) {
        startTimer();
        playPauseBtn.textContent = "⏸ Pause";
        playPauseBtn.setAttribute("aria-label", "Pause slideshow");
    } else {
        clearInterval(timer);
        playPauseBtn.textContent = "▶ Play";
        playPauseBtn.setAttribute("aria-label", "Play slideshow");
    }
});

// Event: keyboard
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { nextSlide(); resetTimer(); }
    if (e.key === "ArrowLeft")  { prevSlide(); resetTimer(); }
});

// Event: pause on hover, resume on leave
const slideshowEl = document.getElementById("slideshow");
slideshowEl.addEventListener("mouseenter", () => { if (isPlaying) clearInterval(timer); });
slideshowEl.addEventListener("mouseleave", () => { if (isPlaying) startTimer(); });

// Start autoplay
startTimer();
