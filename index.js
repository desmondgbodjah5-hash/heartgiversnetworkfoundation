// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    /**
     * Throttles a function to limit its execution rate.
     * @param {Function} func The function to throttle.
     * @param {number} delay The delay in milliseconds.
     * @returns {Function} The throttled function.
     */
    const throttle = (func, delay) => {
        let inProgress = false;
        return (...args) => {
            if (inProgress) {
                return;
            }
            inProgress = true;
            func(...args);
            setTimeout(() => {
                inProgress = false;
            }, delay);
        };
    };

    // --- Navbar scroll effect ---
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        const handleScroll = () => {
            // Use classList.toggle for a cleaner implementation
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        };
        window.addEventListener('scroll', throttle(handleScroll, 100));
    }

    // --- Burger menu toggle ---
    const burger = document.querySelector('.burger');
    const navbarItems = document.querySelector('.navbar-items');
    const navLinks = document.querySelectorAll('.navbar-items ul li a');

    const toggleMenu = () => {
        navbarItems.classList.toggle('h-class'); // Slides menu
        burger.classList.toggle('v-class'); // Hides burger icon
        navbar.classList.toggle('menu-open'); // Makes navbar transparent
    };

    if (burger && navbarItems && navbar && navLinks) {
        burger.addEventListener('click', toggleMenu);

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbarItems.classList.contains('h-class')) {
                    toggleMenu();
                }
            });
        });
    }

    // --- Dynamic Copyright Year ---
    const copyrightYear = document.querySelector('#copyright-year');
    if (copyrightYear) {
        copyrightYear.textContent = new Date().getFullYear();
    }
});