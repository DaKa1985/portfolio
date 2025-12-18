console.log("Calma Café läuft");

document.addEventListener("DOMContentLoaded", function () {
    const heroOverlay = document.querySelector(".hero-overlay");
    heroOverlay.classList.add("visible");
});

const fadeInObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    },
    { threshold: 0.2 }
);

document.querySelectorAll(".fade-in").forEach(section => {
    fadeInObserver.observe(section);
});

const burger = document.querySelector(".burger");
const navLinksContainer = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    const isOpen = navLinksContainer.classList.toggle("active");
    burger.classList.toggle("active");
    burger.setAttribute("aria-expanded", isOpen);
});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(item => {
    item.addEventListener("click", () => {

        // Active sofort setzen
        navItems.forEach(link => link.classList.remove("active"));
        item.classList.add("active");

        // Mobile Menü schließen
        navLinksContainer.classList.remove("active");
        burger.classList.remove("active");
    });
});


const sections = document.querySelectorAll("section");

const navObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");

                navItems.forEach(link => {
                    link.classList.remove("active");

                    if (link.getAttribute("href") === `#${id}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    },
    { threshold: 0.6 }
);

sections.forEach(section => {
    navObserver.observe(section);
});
