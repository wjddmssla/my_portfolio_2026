
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

if (menu && nav) {
    menu.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");

        menu.textContent = isOpen ? "CLOSE −" : "MENU +";
        menu.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
            menu.textContent = "MENU +";
            menu.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", (event) => {
        if (!nav.contains(event.target) && !menu.contains(event.target)) {
            nav.classList.remove("open");
            menu.textContent = "MENU +";
            menu.setAttribute("aria-expanded", "false");
        }
    });
}


// Scroll reveal animation
const revealTargets = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealTargets.forEach((target) => {
        revealObserver.observe(target);
    });
} else {
    revealTargets.forEach((target) => {
        target.classList.add("is-visible");
    });
}


// Detail section accessibility
document.querySelectorAll("details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
        const summary = detail.querySelector("summary");

        if (summary) {
            summary.setAttribute("aria-expanded", String(detail.open));
        }
    });
});
