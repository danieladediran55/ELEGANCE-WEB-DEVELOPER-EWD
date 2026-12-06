/* =====================================
   ELEGANCE WEB DEVELOPER (EWD)
   MAIN JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. MOBILE NAVIGATION
    // =================================

    const header = document.getElementById("link");

    if (header) {

        const menuButton = document.createElement("button");

        menuButton.innerHTML = '<i class="ri-menu-line"></i>';

        menuButton.className = "menu-toggle";

        menuButton.setAttribute("aria-label", "Open navigation menu");

        menuButton.setAttribute("aria-expanded", "false");

        header.parentNode.insertBefore(menuButton, header);

        menuButton.addEventListener("click", function () {

            header.classList.toggle("active");

            const isOpen = header.classList.contains("active");

            menuButton.innerHTML = isOpen
                ? '<i class="ri-close-line"></i>'
                : '<i class="ri-menu-line"></i>';

            menuButton.setAttribute("aria-expanded", isOpen);

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close menu after clicking a link

        const navLinks = header.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                header.classList.remove("active");

                menuButton.innerHTML = '<i class="ri-menu-line"></i>';

                menuButton.setAttribute("aria-expanded", "false");

            });

        });

    }


    // =================================
    // 2. ACTIVE NAVIGATION LINK
    // =================================

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const navigationLinks = document.querySelectorAll("#link a");

    navigationLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        }

    });


    // =================================
    // 3. SMOOTH SCROLLING
    // =================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =================================
    // 4. SCROLL TO TOP BUTTON
    // =================================

    const topButton = document.createElement("button");

    topButton.innerHTML = '<i class="ri-arrow-up-line"></i>';

    topButton.className = "scroll-top";

    topButton.setAttribute("aria-label", "Scroll to top");

    document.body.appendChild(topButton);

    window.addEventListener("scroll", function () {

        if (window.scrollY > 350) {

            topButton.classList.add("show");

        } else {

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // =================================
    // 5. SCROLL REVEAL ANIMATION
    // =================================

    const revealElements = document.querySelectorAll(
        "#intro, #home, #social, footer"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("revealed");

        });

    }


    // =================================
    // 6. SOCIAL MEDIA INTERACTION
    // =================================

    const socialImages = document.querySelectorAll("#social img");

    socialImages.forEach(function (image) {

        image.addEventListener("mouseenter", function () {

            image.style.transform = "scale(1.2)";

        });

        image.addEventListener("mouseleave", function () {

            image.style.transform = "scale(1)";

        });

    });


    // =================================
    // 7. AUTOMATIC COPYRIGHT YEAR
    // =================================

    const footerHeading = document.querySelector("footer h3");

    if (footerHeading) {

        footerHeading.innerHTML =
            "&copy;" + new Date().getFullYear() +
            " Elegance Web Developer (EWD). All Rights Reserved.";

    }


    // =================================
    // 8. WEBSITE WELCOME MESSAGE
    // =================================

    console.log(
        "Welcome to Elegance Web Developer (EWD)!"
    );

    console.log(
        "Where Creativity Meets Technology, Excellence Comes to Life."
    );

});