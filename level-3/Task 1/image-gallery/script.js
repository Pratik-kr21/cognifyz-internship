// ============ LIGHTBOX ============
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
const closeBtn = document.getElementById("lightbox-close");
const prevBtn = document.getElementById("lightbox-prev");
const nextBtn = document.getElementById("lightbox-next");

let currentImages = [];
let currentIndex = 0;

function updateLightbox() {
    lightboxImg.src = currentImages[currentIndex].src;
    lightboxCaption.textContent = currentImages[currentIndex].alt;
    lightboxCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
}

function openLightbox(index) {
    // Collect only visible images
    currentImages = Array.from(document.querySelectorAll('.gallery-item:not(.hidden) img'));
    currentIndex = index;
    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    updateLightbox();
}

function closeLightbox() {
    lightbox.classList.remove("show");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function nextImage() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateLightbox();
}

function prevImage() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateLightbox();
}

// Event: click on gallery items
function attachGalleryListeners() {
    const items = document.querySelectorAll('.gallery-item:not(.hidden)');
    items.forEach((item, idx) => {
        item.onclick = () => openLightbox(idx);
        item.onkeypress = (e) => { if (e.key === 'Enter') openLightbox(idx); };
    });
}

attachGalleryListeners();

// Event: lightbox controls
closeBtn.addEventListener("click", closeLightbox);
nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);

lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("show")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
});

// ============ FILTER ============
const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        galleryItems.forEach(item => {
            if (filter === "all" || item.dataset.category === filter) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });

        // Re-attach listeners after filter changes
        attachGalleryListeners();
    });
});
