document.addEventListener('DOMContentLoaded', () => {

    /* =======================================
       1. Mobile Navigation Toggle
    ======================================= */
    const mobileToggleBtn = document.querySelector('.mobile-toggle');
    const mobileCloseBtn = document.querySelector('.mobile-close');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (mobileToggleBtn && mobileCloseBtn && mobileMenu) {
        // Open Mobile Menu
        mobileToggleBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });

        // Close Mobile Menu
        mobileCloseBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        });

        // Close when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    /* =======================================
       2. Scroll Animations (IntersectionObserver)
    ======================================= */
    const animatedElements = document.querySelectorAll('.fade-up, .fade-in-left, .fade-in-right');

    const animationObserverOptions = {
        root: null, // Viewport
        rootMargin: '0px 0px -100px 0px', // Trigger slighly before bottom
        threshold: 0.1 // 10% of element visible
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, animationObserverOptions);

    // Observe each element
    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });

    /* =======================================
       3. Navbar Scroll Effect (Glassmorphism Adjust)
    ======================================= */
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(25, 25, 28, 0.7)';
            navbar.style.border = '1px solid rgba(255, 255, 255, 0.15)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'var(--bg-card)';
            navbar.style.border = '1px solid var(--border-glass)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.2)';
        }
    });

});
