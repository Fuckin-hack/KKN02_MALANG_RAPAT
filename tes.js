// tes.js - Premium Script untuk UMKM Desa Malang Rapat
// Enhanced dengan modern animations, scroll effects, dan micro-interactions
// Created with ❤️ for professional web experience

(function() {
    'use strict';

    console.log('%c✨ Premium UMKM Script Initialized ✨', 'color: #FFD700; font-weight: bold; font-size: 16px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');

    // ══════════════════════════════════════════════════════════
    // CONFIG & UTILITIES
    // ══════════════════════════════════════════════════════════
    
    const config = {
        scrollThreshold: 80,
        headerHideThreshold: 200,
        animationDelay: 150,
        rippleDuration: 600,
        scrollRevealDistance: 50,
        parallaxSpeed: 0.5
    };

    // Debounce utility untuk performa optimal
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle utility untuk scroll events
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ══════════════════════════════════════════════════════════
    // HAMBURGER MENU - Enhanced dengan Ripple & Smooth Animations
    // ══════════════════════════════════════════════════════════
    
    function initHamburgerMenu() {
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');

        if (!navToggle || !navMenu) return;

        // Toggle menu dengan efek ripple
        navToggle.addEventListener('click', (e) => {
            const isActive = navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');

            // Animasi ikon bars ↔ times
            const icon = navToggle.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }

            // Tambahkan aria-label untuk accessibility
            navToggle.setAttribute('aria-expanded', isActive);
            navMenu.setAttribute('aria-hidden', !isActive);

            // Ripple effect yang lebih smooth
            createRipple(e, navToggle);

            // Lock body scroll saat menu terbuka (mobile)
            if (window.innerWidth <= 768) {
                document.body.style.overflow = isActive ? 'hidden' : '';
            }
        });

        // Tutup menu saat link diklik
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(() => {
                    closeMenu(navToggle, navMenu);
                }, config.animationDelay);
            });
        });

        // Tutup menu saat klik di luar (mobile)
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && 
                navMenu.classList.contains('active') &&
                !navToggle.contains(e.target) &&
                !navMenu.contains(e.target)) {
                closeMenu(navToggle, navMenu);
            }
        });

        // Tutup menu dengan ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                closeMenu(navToggle, navMenu);
            }
        });
    }

    function closeMenu(toggle, menu) {
        toggle.classList.remove('active');
        menu.classList.remove('active');
        
        const icon = toggle.querySelector('i');
        if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        }

        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function createRipple(event, element) {
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        element.appendChild(ripple);
        setTimeout(() => ripple.remove(), config.rippleDuration);
    }

    // ══════════════════════════════════════════════════════════
    // HEADER SCROLL EFFECT - Smart Hide/Show dengan Parallax
    // ══════════════════════════════════════════════════════════
    
    function initHeaderScroll() {
        const header = document.querySelector('header');
        if (!header) return;

        let lastScroll = 0;
        let ticking = false;

        const handleScroll = () => {
            const currentScroll = window.scrollY;

            // Add/remove scrolled class
            if (currentScroll > config.scrollThreshold) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Smart hide/show header
            if (currentScroll > config.headerHideThreshold) {
                if (currentScroll > lastScroll && currentScroll > config.headerHideThreshold) {
                    // Scrolling down
                    header.style.transform = 'translateY(-100%)';
                } else {
                    // Scrolling up
                    header.style.transform = 'translateY(0)';
                }
            }

            lastScroll = currentScroll <= 0 ? 0 : currentScroll;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(handleScroll);
                ticking = true;
            }
        }, { passive: true });
    }

    // ══════════════════════════════════════════════════════════
    // SMOOTH SCROLL - Enhanced dengan Easing Custom
    // ══════════════════════════════════════════════════════════
    
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                
                // Ignore empty hash
                if (targetId === '#' || targetId === '#!') return;
                
                const targetElement = document.querySelector(targetId);
                if (!targetElement) return;

                e.preventDefault();

                // Offset untuk header fixed
                const headerHeight = document.querySelector('header')?.offsetHeight || 0;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update URL tanpa jump
                if (history.pushState) {
                    history.pushState(null, null, targetId);
                }
            });
        });
    }

    // ══════════════════════════════════════════════════════════
    // SCROLL REVEAL ANIMATION - Fade In saat Scroll
    // ══════════════════════════════════════════════════════════
    
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.about, .kontak, section');
        
        if (!revealElements.length) return;

        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealOnScroll = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Optional: unobserve setelah revealed
                    // revealOnScroll.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => {
            el.classList.add('reveal-element');
            revealOnScroll.observe(el);
        });
    }

    // ══════════════════════════════════════════════════════════
    // PARALLAX EFFECT - Subtle Hero Background Movement
    // ══════════════════════════════════════════════════════════
    
    function initParallax() {
        const hero = document.querySelector('.hero');
        if (!hero) return;

        const handleParallax = throttle(() => {
            const scrolled = window.scrollY;
            const parallaxOffset = scrolled * config.parallaxSpeed;
            hero.style.backgroundPositionY = `${parallaxOffset}px`;
        }, 16); // ~60fps

        window.addEventListener('scroll', handleParallax, { passive: true });
    }

    // ══════════════════════════════════════════════════════════
    // ACTIVE NAV LINK - Highlight berdasarkan Section
    // ══════════════════════════════════════════════════════════
    
    function initActiveNavLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

        if (!sections.length || !navLinks.length) return;

        const observerOptions = {
            threshold: 0.3,
            rootMargin: '-80px 0px -50% 0px'
        };

        const navObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => navObserver.observe(section));
    }

    // ══════════════════════════════════════════════════════════
    // BUTTON HOVER EFFECTS - Magnetic & Glow
    // ══════════════════════════════════════════════════════════
    
    function initButtonEffects() {
        const buttons = document.querySelectorAll('.btn');

        buttons.forEach(button => {
            // Magnetic effect (desktop only)
            if (window.innerWidth > 768) {
                button.addEventListener('mousemove', (e) => {
                    const rect = button.getBoundingClientRect();
                    const x = e.clientX - rect.left - rect.width / 2;
                    const y = e.clientY - rect.top - rect.height / 2;

                    button.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) translateY(-4px) scale(1.02)`;
                });

                button.addEventListener('mouseleave', () => {
                    button.style.transform = '';
                });
            }

            // Touch feedback untuk mobile
            button.addEventListener('touchstart', () => {
                button.style.transform = 'scale(0.98)';
            });

            button.addEventListener('touchend', () => {
                button.style.transform = '';
            });
        });
    }

    // ══════════════════════════════════════════════════════════
    // LAZY LOADING IMAGES - Performa Optimal
    // ══════════════════════════════════════════════════════════
    
    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        if (!images.length) return;

        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // ══════════════════════════════════════════════════════════
    // SCROLL PROGRESS BAR - Visual Feedback
    // ══════════════════════════════════════════════════════════
    
    function initScrollProgress() {
        // Create progress bar element
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.innerHTML = '<div class="scroll-progress-bar"></div>';
        document.body.appendChild(progressBar);

        const progressFill = progressBar.querySelector('.scroll-progress-bar');

        const updateProgress = throttle(() => {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            progressFill.style.width = `${scrolled}%`;
        }, 16);

        window.addEventListener('scroll', updateProgress, { passive: true });
    }

    // ══════════════════════════════════════════════════════════
    // BACK TO TOP BUTTON - Smooth dengan Fade In/Out
    // ══════════════════════════════════════════════════════════
    
    function initBackToTop() {
        // Create back to top button
        const backToTop = document.createElement('button');
        backToTop.className = 'back-to-top';
        backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
        backToTop.setAttribute('aria-label', 'Kembali ke atas');
        document.body.appendChild(backToTop);

        // Show/hide based on scroll
        const toggleBackToTop = throttle(() => {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }, 100);

        window.addEventListener('scroll', toggleBackToTop, { passive: true });

        // Scroll to top on click
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ══════════════════════════════════════════════════════════
    // PRELOADER - Optional Loading Animation
    // ══════════════════════════════════════════════════════════
    
    function initPreloader() {
        const preloader = document.querySelector('.preloader');
        
        if (preloader) {
            window.addEventListener('load', () => {
                setTimeout(() => {
                    preloader.classList.add('fade-out');
                    setTimeout(() => preloader.remove(), 400);
                }, 300);
            });
        }
    }

    // ══════════════════════════════════════════════════════════
    // COPY TO CLIPBOARD - untuk kontak info
    // ══════════════════════════════════════════════════════════
    
    function initCopyToClipboard() {
        const contactInfos = document.querySelectorAll('.kontak-info p');

        contactInfos.forEach(info => {
            info.style.cursor = 'pointer';
            info.title = 'Klik untuk copy';

            info.addEventListener('click', () => {
                const text = info.textContent.trim();
                
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(text).then(() => {
                        showToast('✓ Tersalin ke clipboard!');
                    });
                }
            });
        });
    }

    // ══════════════════════════════════════════════════════════
    // TOAST NOTIFICATION
    // ══════════════════════════════════════════════════════════
    
    function showToast(message, duration = 2000) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.classList.add('show'), 10);
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, duration);
    }

    // ══════════════════════════════════════════════════════════
    // PERFORMANCE MONITOR (Development Only)
    // ══════════════════════════════════════════════════════════
    
    function initPerformanceMonitor() {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            const perfData = performance.getEntriesByType('navigation')[0];
            
            console.log('%c📊 Performance Metrics', 'color: #00ff88; font-weight: bold; font-size: 14px;');
            console.log(`⚡ DOM Load: ${(perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart).toFixed(2)}ms`);
            console.log(`🎨 Page Load: ${(perfData.loadEventEnd - perfData.loadEventStart).toFixed(2)}ms`);
            console.log(`🚀 Total Time: ${(perfData.loadEventEnd - perfData.fetchStart).toFixed(2)}ms`);
        }
    }

    // ══════════════════════════════════════════════════════════
    // ACCESSIBILITY ENHANCEMENTS
    // ══════════════════════════════════════════════════════════
    
    function initAccessibility() {
        // Keyboard navigation untuk mobile menu
        const focusableElements = document.querySelectorAll('a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        
        // Skip to main content
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.className = 'skip-to-main';
        skipLink.textContent = 'Skip to main content';
        document.body.insertBefore(skipLink, document.body.firstChild);

        // Focus visible for keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-nav');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-nav');
        });
    }

    // ══════════════════════════════════════════════════════════
    // INITIALIZE ALL MODULES
    // ══════════════════════════════════════════════════════════
    
    function init() {
        // Core functionality
        initHamburgerMenu();
        initHeaderScroll();
        initSmoothScroll();
        
        // Enhanced features
        initScrollReveal();
        initParallax();
        initActiveNavLinks();
        initButtonEffects();
        initLazyLoading();
        
        // UI enhancements
        initScrollProgress();
        initBackToTop();
        initPreloader();
        initCopyToClipboard();
        
        // Accessibility & Performance
        initAccessibility();
        initPerformanceMonitor();

        console.log('%c✓ All Premium Features Loaded Successfully!', 'color: #00ff88; font-weight: bold; font-size: 14px;');
        console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #FFD700;');
    }

    // Start when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();