// =====================================================
// PORTFOLIO JAVASCRIPT
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    // =================================================
    // NAVBAR - CLOSE MOBILE MENU AFTER CLICK
    // =================================================

    const navLinks = document.querySelectorAll(".nav-link");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            if (
                navbarCollapse &&
                navbarCollapse.classList.contains("show")
            ) {
                const bsCollapse =
                    bootstrap.Collapse.getInstance(navbarCollapse);

                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }

        });

    });


    // =================================================
    // ACTIVE NAVIGATION LINK
    // =================================================

    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach((section) => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.getAttribute("id");
            }

        });

        navLinks.forEach((link) => {

            link.classList.remove("active");

            const linkTarget = link.getAttribute("href");

            if (linkTarget === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    });


    // =================================================
    // NAVBAR SHADOW WHEN SCROLLING
    // =================================================

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            navbar.style.boxShadow =
                "0 5px 20px rgba(15, 23, 42, 0.08)";

        } else {

            navbar.style.boxShadow = "none";

        }

    });


    // =================================================
    // SCROLL REVEAL ANIMATION
    // =================================================

    const revealElements = document.querySelectorAll(
        ".section-heading, .about-card, .skill-card, .project-card, .timeline-item"
    );

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("reveal-visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach((element) => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });


    // =================================================
    // PROJECT CARDS - STAGGER ANIMATION
    // =================================================

    const projectCards =
        document.querySelectorAll(".project-card");

    projectCards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.1}s`;

    });


    // =================================================
    // SKILLS - STAGGER ANIMATION
    // =================================================

    const skillCards =
        document.querySelectorAll(".skill-card");

    skillCards.forEach((card, index) => {

        card.style.transitionDelay =
            `${index * 0.05}s`;

    });


    // =================================================
    // CURRENT YEAR IN FOOTER
    // =================================================

    const footerText = document.querySelector("footer p");

    if (footerText) {

        const currentYear =
            new Date().getFullYear();

        footerText.innerHTML =
            `© ${currentYear} Jovan. All rights reserved.`;

    }


    // =================================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // =================================================

    const anchorLinks =
        document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId =
                link.getAttribute("href");

            if (
                targetId === "#" ||
                targetId.length === 0
            ) {
                return;
            }

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

});


const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});