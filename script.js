/* =====================================
   VAISHU - MAIN JAVASCRIPT
===================================== */

// 1. Mobile navigation drawer
(function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("primaryNav");

    if (!toggle || !nav) return;

    function setMenuOpen(isOpen) {
        nav.classList.toggle("open", isOpen);
        toggle.setAttribute("aria-expanded", String(isOpen));
    }

    toggle.addEventListener("click", function() {
        const isOpen = toggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
    });

    nav.querySelectorAll("a").forEach(function(link) {
        link.addEventListener("click", function() {
            setMenuOpen(false);
        });
    });

    document.addEventListener("click", function(event) {
        if (
            nav.classList.contains("open") &&
            !nav.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            setMenuOpen(false);
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
            setMenuOpen(false);
            toggle.focus();
        }
    });

    window.addEventListener("resize", function() {
        if (window.innerWidth > 860 && nav.classList.contains("open")) {
            setMenuOpen(false);
        }
    });
})();


// 2. Smooth scrolling for same-page hash links
document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener("click", function(event) {
        const href = this.getAttribute("href");
        if (!href || href === "#") return;

        const target = document.querySelector(href);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});


// 3. Active navigation highlight on scroll
(function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll('#primaryNav a[href^="#"]'));
    if (!navLinks.length) return;

    const sections = navLinks
        .map(function(link) {
            return document.querySelector(link.getAttribute("href"));
        })
        .filter(Boolean);

    if (!sections.length) return;

    function updateActiveLink() {
        const offset = window.scrollY + 130;
        let currentId = sections[0].id;

        sections.forEach(function(section) {
            if (section.offsetTop <= offset) {
                currentId = section.id;
            }
        });

        navLinks.forEach(function(link) {
            const matches = link.getAttribute("href") === "#" + currentId;
            link.classList.toggle("active", matches);
        });
    }

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });
})();


// 4. Unified service & package selection
function chooseService(service) {
    try {
        sessionStorage.setItem("selectedService", service);
    } catch (error) {
        console.warn("Session storage unavailable:", error);
    }

    const url = "contact.html?service=" + encodeURIComponent(service);
    window.location.href = url;
}

document.querySelectorAll("[data-service]").forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();
        const service = this.getAttribute("data-service");
        if (service) {
            chooseService(service.trim());
        } else {
            window.location.href = "contact.html";
        }
    });
});


// 5. Pre-fill chosen service on contact page
document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    const serviceField = contactForm.querySelector('[name="service"]');
    const subjectField = contactForm.querySelector('[name="subject"]');

    let selectedService = "";

    try {
        const params = new URLSearchParams(window.location.search);
        selectedService = params.get("service") || "";
    } catch (error) {
        selectedService = "";
    }

    if (!selectedService) {
        try {
            selectedService = sessionStorage.getItem("selectedService") || "";
            if (selectedService) {
                sessionStorage.removeItem("selectedService");
            }
        } catch (error) {
            console.warn("Could not retrieve selected service:", error);
        }
    }

    if (selectedService) {
        if (serviceField) {
            if (serviceField.tagName === "SELECT") {
                const hasOption = Array.from(serviceField.options).some(function(opt) {
                    return opt.value === selectedService;
                });

                if (!hasOption) {
                    const customOption = document.createElement("option");
                    customOption.value = selectedService;
                    customOption.textContent = selectedService;
                    serviceField.appendChild(customOption);
                }
            }

            serviceField.value = selectedService;
        }

        if (subjectField && !subjectField.value.trim()) {
            subjectField.value = selectedService;
        }
    }
});


// 6. Footer current year
document.querySelectorAll(".copyright").forEach(function(element) {
    element.textContent = "© " + new Date().getFullYear() + " Vaishu. All Rights Reserved.";
});


// 7. Console greeting
console.log(
    "%cWelcome to Vaishu!",
    "color:#a855f7;font-size:20px;font-weight:bold;"
);
