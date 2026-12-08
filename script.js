
// ==========================================
// MAHESH BHAMARE - PORTFOLIO JAVASCRIPT
// ==========================================


// 1. SELECT HTML ELEMENTS

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const yearElement = document.getElementById("year");


// 2. MOBILE NAVIGATION MENU

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    });

}


// Close mobile menu after clicking a navigation link

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        if (menuToggle) {

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

        }

    });

});


// 3. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            event.preventDefault();
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// 4. ACTIVE NAVIGATION WHILE SCROLLING

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 180;

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navItems.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


// 5. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach((element) => {

        element.classList.add("visible");

    });

}


// 6. AUTOMATIC FOOTER YEAR

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 7. CONTACT FORM

// Replace this with your real email address.

const PORTFOLIO_EMAIL = "YOUR_EMAIL@gmail.com";

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const formData = new FormData(contactForm);

        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const subject = formData.get("subject").trim();
        const message = formData.get("message").trim();


        // Check empty fields

        if (!name || !email || !subject || !message) {

            formStatus.textContent = "Please fill in all fields.";

            return;

        }


        // Check whether the email is still a placeholder

        if (PORTFOLIO_EMAIL === "maheshbhamare126@gmail.com") {

            formStatus.textContent =
                "Please configure your email address in script.js first.";

            return;

        }


        // Prepare the email

        const emailSubject = encodeURIComponent(subject);

        const emailBody = encodeURIComponent(

            `Hello Mahesh,

Name: ${name}
Email: ${email}

Message:
${message}

Sent from your portfolio website.`

        );


        const mailtoLink =
            `mailto:${PORTFOLIO_EMAIL}?subject=${emailSubject}&body=${emailBody}`;


        // Open the visitor's default email application

        formStatus.textContent =
            "Opening your email application...";

        window.location.href = mailtoLink;

    });

}


// 8. BACK TO TOP BUTTON

const backToTop = document.querySelector(".back-top");

if (backToTop) {

    backToTop.addEventListener("click", (event) => {

        event.preventDefault();

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


// ==========================================
// PORTFOLIO JAVASCRIPT INITIALIZED
// ==========================================

console.log("Mahesh Bhamare Portfolio Loaded Successfully!");
