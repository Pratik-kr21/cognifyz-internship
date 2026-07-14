// DOM elements
const hamburger = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");

// Create overlay element for mobile menu backdrop
const overlay = document.createElement("div");
overlay.classList.add("nav-overlay");
document.body.appendChild(overlay);

// Toggle menu open/close
function toggleMenu() {
    const isOpen = navMenu.classList.toggle("active");
    hamburger.classList.toggle("active");
    overlay.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", isOpen);
    
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? "hidden" : "";
}

// Event: hamburger click
hamburger.addEventListener("click", toggleMenu);

// Event: overlay click closes menu
overlay.addEventListener("click", toggleMenu);

// Event: close menu when any nav link is clicked
document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        if (navMenu.classList.contains("active")) {
            toggleMenu();
        }
    });
});

// Event: close menu on Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("active")) {
        toggleMenu();
    }
});
