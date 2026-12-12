
/* =========================================
   01. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
    document.body.classList.remove("menu-open");

    menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

navLinks.forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});

window.addEventListener("resize", () => {

    if (window.innerWidth > 750) {
        closeMenu();
    }

});


/* =========================================
   02. STICKY NAVBAR
========================================= */

const header = document.getElementById("header");

function updateNavbar() {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

}

window.addEventListener("scroll", updateNavbar, { passive: true });

updateNavbar();


/* =========================================
   03. ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.id;

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${currentId}`
                );

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


/* =========================================
   04. TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typingText");

const words = [
    "Web Developer",
    "UI/UX Designer",
    "Creative Thinker",
    "Digital Creator"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {

    const currentWord = words[wordIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 55 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1500;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;

    }

    setTimeout(typeAnimation, speed);

}

if (typingText) {
    typeAnimation();
}


/* =========================================
   05. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =========================================
   06. BACK TO TOP
========================================= */

const backToTop = document.getElementById("backToTop");

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   07. DYNAMIC COPYRIGHT YEAR
========================================= */

const copyrightYear = document.getElementById("copyrightYear");

copyrightYear.textContent = new Date().getFullYear();


/* =========================================
   08. CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        formNote.textContent = "Please complete all fields.";
        return;

    }

    // Replace with your real email address
    const recipient = "yourmail@example.com";

    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    const mailURL =
        `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;

    formNote.textContent =
        "Opening your email application to send the message...";

    window.location.href = mailURL;

});


/* =========================================
   09. PORTFOLIO LINK PLACEHOLDERS
========================================= */

// Replace # links in portfolio cards with your actual project URLs.
