const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#nav-menu");

function toggleMenu() {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.textContent = isOpen ? "✕" : "☰";
}

function closeMenu() {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.textContent = "☰";
}

if (navToggle && navMenu) {
    navToggle.addEventListener("click", toggleMenu);

    // Close the menu after tapping a link
    navMenu.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
    });
}
