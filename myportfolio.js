document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /*   Typing effect on the main heading  */
    const heading = document.querySelector('#home h1');

    if (heading && !reduceMotion) {
        const fullText = heading.textContent.trim();
        heading.setAttribute('aria-label', fullText);
        heading.style.minHeight = heading.offsetHeight + 'px'; // stops the page jumping
        heading.textContent = '';

        let i = 0;
        const typeNext = () => {
            heading.textContent = fullText.slice(0, ++i);
            if (i < fullText.length) setTimeout(typeNext, 55);
        };
        setTimeout(typeNext, 400);
    }

    /*   Fade-in on scroll  */
    const revealTargets = document.querySelectorAll(
        '.section-heading, #about > div, .project-card, .certifications, ' +
        '.education-card, .contact-form, .contact-info, .all-projects'
    );

    if ('IntersectionObserver' in window && !reduceMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealTargets.forEach(el => {
            el.classList.add('reveal');
            revealObserver.observe(el);
        });
    }

        /*   Mobile hamburger navigation  */
    const menuToggle = document.getElementById('menu-toggle');
    const navList = document.getElementById('nav-links');

    if (menuToggle && navList) {
        const closeMenu = () => {
            navList.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.setAttribute('aria-label', 'Open navigation menu');
        };

        menuToggle.addEventListener('click', () => {
            const isOpen = navList.classList.toggle('active');

            menuToggle.classList.toggle('active', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute(
                'aria-label',
                isOpen ? 'Close navigation menu' : 'Open navigation menu'
            );
        });

        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', event => {
            if (!event.target.closest('nav') && navList.classList.contains('active')) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });
    }

    /*   Highlight the nav link of the section in view  */
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    const trackedSections = [...navLinks]
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if ('IntersectionObserver' in window) {
        const navObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(link => {
                        link.classList.toggle(
                            'active',
                            link.getAttribute('href') === '#' + entry.target.id
                        );
                    });
                }
            });
        }, { rootMargin: '-40% 0px -55% 0px' });

        trackedSections.forEach(section => navObserver.observe(section));
    }

    /*   Back-to-top button  */
    const topBtn = document.createElement('button');
    topBtn.className = 'back-to-top';
    topBtn.type = 'button';
    topBtn.setAttribute('aria-label', 'Back to top');
    topBtn.textContent = '↑';
    document.body.appendChild(topBtn);

    window.addEventListener('scroll', () => {
        topBtn.classList.toggle('show', window.scrollY > 500);
    });

    topBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });

    /*   Contact form: stop double submissions  */
    const form = document.querySelector('.contact-form');
    const submitBtn = form ? form.querySelector('.submit-btn') : null;

    if (form && submitBtn) {
        form.addEventListener('submit', () => {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        });
    }
});