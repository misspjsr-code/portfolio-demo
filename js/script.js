/* =========================
   MOBILE MENU TOGGLE
========================= */
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector("header nav ul");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

/* =========================
   SMOOTH SCROLL
========================= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

/* =========================
   PORTFOLIO FILTER
========================= */
const filterButtons = document.querySelectorAll(".filter-buttons button");
const portfolioCards = document.querySelectorAll(".portfolio-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;

        portfolioCards.forEach(card => {
            card.style.display =
                filter === "all" || card.classList.contains(filter)
                    ? "block"
                    : "none";
        });
    });
});

/* =========================
   LIGHTBOX (IMAGE + VIDEO)
========================= */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxVideo = document.getElementById("lightbox-video");
const closeBtn = document.getElementById("close");

portfolioCards.forEach(card => {
    card.addEventListener("click", () => {
        const img = card.querySelector("img");
        const video = card.querySelector("video");

        if (!lightbox) return;

        lightbox.style.display = "flex";

        if (img) {
            lightboxImg.src = img.src;
            lightboxImg.style.display = "block";
            if (lightboxVideo) {
                lightboxVideo.style.display = "none";
                lightboxVideo.pause();
            }
        }

        if (video) {
            lightboxVideo.src = video.src;
            lightboxVideo.style.display = "block";
            lightboxImg.style.display = "none";
        }
    });
});

/* =========================
   LIGHTBOX CLOSE
========================= */
if (closeBtn) {
    closeBtn.addEventListener("click", () => {
        lightbox.style.display = "none";
        if (lightboxVideo) lightboxVideo.pause();
    });
}

if (lightbox) {
    lightbox.addEventListener("click", e => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
            if (lightboxVideo) lightboxVideo.pause();
        }
    });
}
