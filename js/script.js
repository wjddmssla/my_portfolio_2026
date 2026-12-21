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

// 스크롤 등장 애니메이션 (JS가 없으면 내용은 그대로 보입니다)
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });

    const reveal = (selector, stagger) => {
        document.querySelectorAll(selector).forEach((target) => {
            target.classList.add("reveal");
            if (stagger) {
                target.classList.add("stagger");
                [...target.children].forEach((child, index) => child.style.setProperty("--i", index));
            }
            revealObserver.observe(target);
        });
    };

    reveal(".section-top, .about-grid > *, .live-photo-board, .live-copy, .work-intro, #work .actions, .career-head > .action, .contact-title, .contact-copy", false);
    reveal(".work-buttons, .record-column, .career-list, .skill-list, .contact-list", true);
}

document.querySelectorAll("details").forEach((detail) => {
    detail.addEventListener("toggle", () => {
        const summary = detail.querySelector("summary");
        if (summary) summary.setAttribute("aria-expanded", String(detail.open));
    });
});
