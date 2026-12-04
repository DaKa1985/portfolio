// Hero beim Laden sofort einblenden
document.addEventListener("DOMContentLoaded", () => {
    document.querySelector(".hero-overlay").classList.add("visible");
});

// Abschnitte beim Scrollen einblenden
const fadeInObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                fadeInObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll(".fade-in").forEach(section => {
    fadeInObserver.observe(section);
});

// Burger-Menü (Smartphone)
const burger = document.querySelector(".burger");
const navLinksContainer = document.querySelector(".nav-links");

function setMenuOpen(isOpen) {
    navLinksContainer.classList.toggle("active", isOpen);
    burger.classList.toggle("active", isOpen);
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Menü schließen" : "Menü öffnen");
}

burger.addEventListener("click", () => {
    setMenuOpen(!navLinksContainer.classList.contains("active"));
});

// Menü mit Escape schließen
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        setMenuOpen(false);
    }
});

// Aktiven Menüpunkt markieren
const navItems = document.querySelectorAll(".nav-links a");

function markActive(id) {
    navItems.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
}

navItems.forEach(item => {
    item.addEventListener("click", () => {
        markActive(item.getAttribute("href").slice(1));
        setMenuOpen(false);
    });
});

// Der Abschnitt in der Bildschirmmitte gilt als aktiv –
// funktioniert auch bei langen Abschnitten auf dem Smartphone
const navObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                markActive(entry.target.id);
            }
        });
    },
    { rootMargin: "-45% 0px -50% 0px" }
);

document.querySelectorAll("section[id]").forEach(section => {
    navObserver.observe(section);
});
