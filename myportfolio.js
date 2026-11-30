
document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Typing effect on the main heading */
    const heading = document.querySelector('#home h1');

    if (heading && !reduceMotion) {
        const fullText = heading.textContent.trim();
        heading.setAttribute('aria-label', fullText);
        heading.style.minHeight = heading.offsetHeight + 'px';
        heading.textContent = '';

        let i = 0;

        const typeNext = () => {
            heading.textContent = fullText.slice(0, ++i);

            if (i < fullText.length) {
                setTimeout(typeNext, 55);
            }
        };

        setTimeout(typeNext, 400);
    }

    /* Fade-in on scroll */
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

    /* Mobile hamburger navigation */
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

    /* Highlight the nav link of the section in view */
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

    /* Back-to-top button */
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
        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? 'auto' : 'smooth'
        });
    });

    /* Contact Form: EmailJS Integration */

    // Initialize EmailJS
    emailjs.init({
        publicKey: '6uihsixMghzDp2Nqz'
    });

    const form = document.querySelector('.contact-form');
    const submitBtn = form?.querySelector('.submit-btn');
    const formStatus = form?.querySelector('.form-status');

    if (form && submitBtn && formStatus) {
        const originalButtonContent = submitBtn.innerHTML;

        form.addEventListener('submit', async (event) => {
            event.preventDefault();

            // Collect form details
            const templateParams = {
                name: form.querySelector('#name').value.trim(),
                email: form.querySelector('#email').value.trim(),
                message: form.querySelector('#message').value.trim(),
                time: new Date().toLocaleString()
            };

            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
            formStatus.textContent = '';
            formStatus.className = 'form-status';

            try {
                // 1. Send notification to your Gmail
                await emailjs.send(
                    'service_9243e09',
                    'template_mpek8nn',
                    templateParams
                );

                // Reset form after successful notification
                form.reset();

                // 2. Wait before sending the second request
                await new Promise(resolve => setTimeout(resolve, 1100));

                try {
                    // 3. Send automatic acknowledgement to the visitor
                    await emailjs.send(
                        'service_9243e09',
                        'template_31hpvz7',
                        templateParams
                    );

                    formStatus.textContent =
                        'Your message has been sent successfully! A confirmation email is on its way.';

                    formStatus.classList.add('success');

                } catch (autoReplyError) {
                    console.error('Auto-reply error:', autoReplyError);

                    formStatus.textContent =
                        'Your message was sent successfully, but we could not send the confirmation email.';

                    formStatus.classList.add('success');
                }

            } catch (error) {
                console.error('Contact form error:', error);

                formStatus.textContent =
                    'Sorry, something went wrong. Please try again.';

                formStatus.classList.add('error');
            } finally {
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalButtonContent;
            }
        });
    }
});
