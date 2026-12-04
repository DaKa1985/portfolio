# Portfolio – David Kallweit

**Live ansehen:** https://daka1985.github.io/portfolio/

Meine persönliche Portfolio-Seite: wer ich bin, wie ich arbeite und welche Projekte ich
umgesetzt habe. Ich mache eine Umschulung zum Fachinformatiker für Anwendungsentwicklung
(Abschluss voraussichtlich Mitte 2027).

*My personal portfolio site: who I am, how I work and the projects I have built.*

![Startseite](screenshots/hero-desktop.jpg)

---

## Über die Seite

Die Seite ist bewusst schlank gehalten und kommt ohne Framework aus. Das ruhige Design
mit natürlicher Farbpalette entstand ursprünglich als Gestaltungskonzept „Calma Café“
und ist jetzt der Stil meiner Portfolio-Seite.

**Technologien:**
- HTML5 (semantische Struktur, Sprunglink zum Inhalt)
- CSS3 (Design-System mit CSS-Variablen, Grid und Flexbox, responsiv)
- JavaScript (Intersection Observer, Navigation, Burger-Menü)

**Besonderheiten:**
- Einblende-Animationen beim Scrollen, abgeschaltet bei „Bewegung reduzieren“ (`prefers-reduced-motion`)
- Aktiver Menüpunkt folgt dem Abschnitt in der Bildschirmmitte
- Burger-Menü mit `aria-expanded`, schließt per Klick oder Escape-Taste
- Keine externen Schriften, kein Tracking, keine Cookies
- Klare Trennung von Struktur, Design und Logik

---

## Projekte auf der Seite

| Projekt | Kurzbeschreibung | Technik |
| --- | --- | --- |
| [SafetyVault](https://github.com/DaKa1985/SafetyVault) | Notfallvorsorge: Checklisten, Vorräte, verschlüsselter Dokumenten-Tresor | C#/.NET 10, WPF, ASP.NET Core, EF Core, Docker |
| [MVU-Anmeldeformular](https://github.com/DaKa1985/mvu-anmeldeformular) | Teamprojekt: vierseitiges Formular nach Model-View-Update, 57 Tests | TypeScript, Vite, Vitest |
| [HelpDeskApp](https://github.com/DaKa1985/HelpDeskApp) | Ticketsystem mit Benutzerverwaltung und PDF-Bericht | C#, WPF/MVVM, Entity Framework 6 |
| Diese Seite | Responsive Portfolio ohne Framework | HTML, CSS, JavaScript |

---

## Screenshots

**Projekte (Desktop):**

![Projekte](screenshots/projects-desktop.jpg)

**Smartphone (Menü geöffnet):**

![Mobile Ansicht](screenshots/mobile-menu.jpg)

---

## Lokal ansehen

Repository klonen und `index.html` im Browser öffnen – es wird kein Build-Schritt benötigt.
