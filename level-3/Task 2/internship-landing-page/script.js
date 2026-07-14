// ============ SMOOTH SCROLL ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
            toggleMobileMenu();
        }
    });
});

// ============ NAVBAR SCROLL EFFECT ============
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

// ============ MOBILE MENU ============
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

// Create overlay
const navOverlay = document.createElement("div");
navOverlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:99;opacity:0;visibility:hidden;transition:all 0.3s ease;";
document.body.appendChild(navOverlay);

function toggleMobileMenu() {
    const isOpen = navLinks.classList.toggle("active");
    navToggle.classList.toggle("active");
    navToggle.setAttribute("aria-expanded", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
    navOverlay.style.opacity = isOpen ? "1" : "0";
    navOverlay.style.visibility = isOpen ? "visible" : "hidden";
}

navToggle.addEventListener("click", toggleMobileMenu);
navOverlay.addEventListener("click", toggleMobileMenu);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("active")) {
        toggleMobileMenu();
    }
});

// ============ SCROLL REVEAL ANIMATION ============
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Animate sections on scroll
document.querySelectorAll('.about-card, .benefit-card, .tech-item, .skills-column').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});
