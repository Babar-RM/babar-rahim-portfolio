/* ============================================================
   BABAR RAHIM PORTFOLIO — MAIN JAVASCRIPT
   This file controls only small interactive features:
   1. Mobile navigation menu
   2. Reveal elements when they enter the screen
   3. Automatically update the footer year
   ============================================================ */

// ------------------------------------------------------------
// 1. MOBILE NAVIGATION
// ------------------------------------------------------------

// Find the menu button and the list of navigation links in HTML.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open or close the menu when the user clicks the menu button.
menuToggle.addEventListener("click", () => {
  const menuIsOpen = navLinks.classList.toggle("open");

  // Keep accessibility information in sync with the menu state.
  menuToggle.setAttribute("aria-expanded", String(menuIsOpen));
  menuToggle.setAttribute(
    "aria-label",
    menuIsOpen ? "Close navigation" : "Open navigation"
  );
});

// Close the mobile menu after the user selects a navigation link.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// ------------------------------------------------------------
// 2. SCROLL REVEAL ANIMATION
// ------------------------------------------------------------

// IntersectionObserver detects when an element becomes visible.
// This avoids running a scroll event on every small movement.
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");

        // Stop observing after the animation has happened once.
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

// Watch every HTML element that has the "reveal" class.
document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

// ------------------------------------------------------------
// 3. AUTOMATIC FOOTER YEAR
// ------------------------------------------------------------

// Always show the current year without manually editing the HTML.
document.getElementById("year").textContent = new Date().getFullYear();
