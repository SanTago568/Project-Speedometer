document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Sticky Header Effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('header');
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(255, 255, 255, 0.98)';
                header.style.padding = '0';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
            }
        }
    });

    // WhatsApp Widget Injection
    const whatsappWidgetConfig = `
    <div class="whatsapp-widget" id="whatsappWidget">
        <div class="whatsapp-header">
            <div class="whatsapp-header-icon">
                <svg class="whatsapp-icon" style="width: 40px; height: 40px; fill: white;" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
                    <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
                </svg>
            </div>
            <div class="whatsapp-header-text">
                <h3>Start a Conversation</h3>
                <p>Hi! Click one of our members below to chat on WhatsApp ;)</p>
            </div>
        </div>
        <div class="whatsapp-body">
            <div class="whatsapp-body-title">The team typically replies in a few minutes.</div>
            
            <a href="https://wa.me/60126989781" class="contact-item" target="_blank">
                <div class="contact-info-wrapper">
                    <div class="contact-avatar">👤</div>
                    <div class="contact-details">
                        <h4>Customer Support</h4>
                        <p>Sales & General Inquiry</p>
                    </div>
                </div>
                <div class="contact-icon">
                   <svg style="width: 20px; height: 20px; fill: #25d366" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg>
                </div>
            </a>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', whatsappWidgetConfig);

    const whatsappFloat = document.querySelector('.whatsapp-float');
    const whatsappWidget = document.getElementById('whatsappWidget');

    if (whatsappFloat && whatsappWidget) {
        whatsappFloat.addEventListener('click', (e) => {
            e.preventDefault();
            whatsappWidget.classList.toggle('active');
        });

        // Close widget when clicking outside
        document.addEventListener('click', (e) => {
            if (!whatsappWidget.contains(e.target) && !whatsappFloat.contains(e.target)) {
                whatsappWidget.classList.remove('active');
            }
        });
    }

    // Stats Counter Animation
    const statsStrip = document.getElementById('stats-strip');
    const animateStats = document.querySelectorAll('.animate-stat');

    if (statsStrip && animateStats.length > 0) {
        let hasAnimated = false;

        // Count up animation function
        function countUp(element, target, suffix = '', duration = 2000) {
            const start = 0;
            const increment = target / (duration / 16); // 60fps
            let current = start;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                    element.classList.remove('counting');
                }
                element.textContent = Math.floor(current) + suffix;
                element.classList.add('counting');
            }, 16);
        }

        // Intersection Observer to trigger animation when visible
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;

                    // Animate each stat item
                    animateStats.forEach(stat => {
                        stat.classList.add('animated');
                    });

                    // Start count-up for each number
                    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
                    statNumbers.forEach(num => {
                        const target = parseInt(num.dataset.count);
                        const suffix = num.dataset.suffix || '';
                        countUp(num, target, suffix, 2000);
                    });
                }
            });
        }, observerOptions);

        statsObserver.observe(statsStrip);
    }

    // Company Overview Animation Observer
    const overviewCards = document.querySelectorAll('.overview-card');
    if (overviewCards.length > 0) {
        const overviewObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-visible');
                    observer.unobserve(entry.target); // Only animate once
                }
            });
        }, {
            root: null,
            threshold: 0.2 // Trigger when 20% visible
        });

        overviewCards.forEach(card => {
            overviewObserver.observe(card);
        });
    }

    // Certificate Carousel Logic
    const certSlider = document.querySelector('.cert-slider');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (certSlider && prevBtn && nextBtn) {
        const cards = document.querySelectorAll('.cert-card');
        // Initial check for cards
        if (cards.length > 0) {
            const gap = 20; // Gap between cards in CSS
            let cardWidth = cards[0].offsetWidth + gap;
            let currentIndex = 0;
            const visibleCards = 3; // Show 3 cards at a time
            const maxIndex = Math.max(0, cards.length - visibleCards); // Max scroll index

            // Update card width on resize
            window.addEventListener('resize', () => {
                if (cards.length > 0) {
                    cardWidth = cards[0].offsetWidth + gap;
                    updateSliderPosition();
                }
            });

            prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateSliderPosition();
                }
            });

            nextBtn.addEventListener('click', () => {
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateSliderPosition();
                }
            });

            function updateSliderPosition() {
                certSlider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            }
        }
    }

    // Certificate Lightbox Functionality
    const lightbox = document.getElementById('cert-lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxOverlay = document.querySelector('.lightbox-overlay');
    const certCards = document.querySelectorAll('.cert-card');

    if (lightbox && lightboxImage && certCards.length > 0) {
        // Open lightbox when clicking a certificate
        certCards.forEach(card => {
            card.addEventListener('click', () => {
                const img = card.querySelector('img');
                if (img) {
                    lightboxImage.src = img.src;
                    lightboxImage.alt = img.alt;
                    lightbox.classList.add('active');
                    document.body.style.overflow = 'hidden'; // Prevent scrolling
                }
            });
        });

        // Close lightbox functions
        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }

        // Close on button click
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        // Close on overlay click
        if (lightboxOverlay) {
            lightboxOverlay.addEventListener('click', closeLightbox);
        }

        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }
});
