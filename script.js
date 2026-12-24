// One typing animation only — avoid duplicate const/function declarations.
const typingElement = document.querySelector(".typing");

const roles = [
    "SOC Analyst",
    "Cybersecurity Student",
    "Python Programmer",
    "Network Security Enthusiast"
];

if (typingElement) {
    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const currentRole = roles[roleIndex];

        typingElement.textContent = currentRole.substring(0, characterIndex);

        if (!deleting && characterIndex < currentRole.length) {
            characterIndex++;
            setTimeout(typeEffect, 90);
        } else if (!deleting) {
            deleting = true;
            setTimeout(typeEffect, 1300);
        } else if (characterIndex > 0) {
            characterIndex--;
            setTimeout(typeEffect, 45);
        } else {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(typeEffect, 350);
        }
    }

    typeEffect();
}

// Mobile navigation menu.
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        menuBtn.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
            menuBtn.setAttribute("aria-label", "Open navigation");
            menuBtn.textContent = "☰";
        });
    });
}

// Reveal elements as they enter the viewport.
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("show"));
}

// Highlight the navigation link for the section currently in view.
const pageSections = document.querySelectorAll("main section[id]");
const pageNavLinks = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                pageNavLinks.forEach((link) => {
                    const isCurrent = link.getAttribute("href") === `#${entry.target.id}`;
                    link.classList.toggle("active", isCurrent);
                });
            }
        });
    }, { rootMargin: "-25% 0px -60% 0px" });

    pageSections.forEach((section) => sectionObserver.observe(section));
}

// Contact form: opens the visitor's email application.
// Replace this placeholder with your own email address.
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const recipient = "balaramkshatriya123@gmail.com";
        

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
        const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = mailto;
    });
}

// Display the current year in the footer.
const yearElement = document.getElementById("currentYear");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log("Welcome to Seelam Balarama Krishna's Portfolio!");
