// ========================================
// PRODUCT PAGE JAVASCRIPT - FIXED VERSION
// Integrated and Optimized
// Version: 2.0.1
// ========================================

'use strict';

// ========================================
// 1. PRODUCT DETAILS TOGGLE
// ========================================
function toggleDetails(button) {
    const details = button.nextElementSibling;
    const isActive = details.classList.contains('active');
    
    if (!isActive) {
        // Expand
        button.classList.add('active');
        details.classList.add('active');
        details.style.maxHeight = details.scrollHeight + 'px';
        button.innerHTML = '<i class="fas fa-chevron-up"></i> Sembunyikan Detail';
    } else {
        // Collapse
        button.classList.remove('active');
        details.classList.remove('active');
        details.style.maxHeight = '0';
        button.innerHTML = '<i class="fas fa-chevron-down"></i> Lihat Detail Lengkap';
    }
    
    // Add ripple effect
    createRipple(button, event);
}

// ========================================
// 2. MOBILE NAVIGATION
// ========================================
const MobileNav = {
    toggle: null,
    menu: null,
    overlay: null,
    isOpen: false,
    
    init() {
        this.toggle = document.getElementById('navToggle');
        this.menu = document.getElementById('navMenu');
        
        if (this.toggle && this.menu) {
            this.createOverlay();
            this.bindEvents();
        }
    },
    
    createOverlay() {
        this.overlay = document.createElement('div');
        this.overlay.classList.add('nav-overlay');
        this.overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 998;
        `;
        document.body.appendChild(this.overlay);
    },
    
    bindEvents() {
        this.toggle.addEventListener('click', () => this.toggleMenu());
        this.overlay.addEventListener('click', () => this.closeMenu());
        
        // Close on link click
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeMenu();
            }
        });
    },
    
    toggleMenu() {
        if (this.isOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    },
    
    openMenu() {
        this.menu.classList.add('active');
        this.overlay.style.opacity = '1';
        this.overlay.style.visibility = 'visible';
        document.body.style.overflow = 'hidden';
        this.isOpen = true;
        
        const icon = this.toggle.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        }
    },
    
    closeMenu() {
        this.menu.classList.remove('active');
        this.overlay.style.opacity = '0';
        this.overlay.style.visibility = 'hidden';
        document.body.style.overflow = '';
        this.isOpen = false;
        
        const icon = this.toggle.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    }
};

// ========================================
// 3. SMART HEADER SCROLL
// ========================================
const HeaderScroll = {
    header: null,
    lastScroll: 0,
    scrollThreshold: 50,
    
    init() {
        this.header = document.getElementById('header');
        
        if (this.header) {
            this.bindEvents();
            this.checkInitialScroll();
        }
    },
    
    bindEvents() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
    },
    
    handleScroll() {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class
        if (currentScroll > this.scrollThreshold) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
        
        // Hide/show header based on scroll direction
        if (currentScroll > this.lastScroll && currentScroll > this.scrollThreshold) {
            // Scrolling down
            this.header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            this.header.style.transform = 'translateY(0)';
        }
        
        this.lastScroll = currentScroll;
    },
    
    checkInitialScroll() {
        if (window.scrollY > this.scrollThreshold) {
            this.header.classList.add('scrolled');
        }
    }
};

// ========================================
// 4. SMOOTH SCROLL
// ========================================
const SmoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                
                if (href === '#' || href === '#!') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    this.scrollTo(target);
                }
            });
        });
    },
    
    scrollTo(element) {
        const headerOffset = 100;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
};

// ========================================
// 5. LAZY LOAD IMAGES
// ========================================
const LazyLoad = {
    init() {
        const images = document.querySelectorAll('img[data-src]');
        
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            images.forEach(img => {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
            });
        }
    }
};

// ========================================
// 6. SCROLL ANIMATIONS
// ========================================
const AnimateOnScroll = {
    init() {
        const elements = document.querySelectorAll('.product-card, .feature-box');
        
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, index * 100);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
            
            elements.forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(el);
            });
        }
    }
};

// ========================================
// 7. BACK TO TOP BUTTON
// ========================================
const BackToTop = {
    button: null,
    
    init() {
        this.createButton();
        this.bindEvents();
    },
    
    createButton() {
        this.button = document.createElement('button');
        this.button.id = 'backToTop';
        this.button.setAttribute('aria-label', 'Kembali ke atas');
        this.button.innerHTML = '<i class="fas fa-arrow-up"></i>';
        
        this.button.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #FFD700 0%, #FFA500 100%);
            color: #001F3F;
            border: none;
            border-radius: 50%;
            font-size: 1.2rem;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 999;
            box-shadow: 0 4px 12px rgba(255,215,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
        `;
        
        document.body.appendChild(this.button);
    },
    
    bindEvents() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                this.button.style.opacity = '1';
                this.button.style.visibility = 'visible';
            } else {
                this.button.style.opacity = '0';
                this.button.style.visibility = 'hidden';
            }
        });
        
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        this.button.addEventListener('mouseenter', () => {
            this.button.style.transform = 'translateY(-5px) scale(1.1)';
            this.button.style.boxShadow = '0 6px 16px rgba(255,215,0,0.4)';
        });
        
        this.button.addEventListener('mouseleave', () => {
            this.button.style.transform = 'none';
            this.button.style.boxShadow = '0 4px 12px rgba(255,215,0,0.3)';
        });
    }
};

// ========================================
// 8. RIPPLE EFFECT
// ========================================
function createRipple(element, event) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255,255,255,0.6);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleAnim 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple to buttons
document.addEventListener('DOMContentLoaded', () => {
    document.addEventListener('click', (e) => {
        const target = e.target.closest('.product-btn, .btn');
        if (target && !target.classList.contains('detail-toggle')) {
            createRipple(target, e);
        }
    });
});

// ========================================
// MODAL FUNCTIONALITY
// ========================================
const Modal = {
    init() {
        const modal = document.querySelector('.modal-overlay');
        const triggers = document.querySelectorAll('[data-modal="contact"]');
        const closeButtons = document.querySelectorAll('.modal-close, .close-modal');
        
        if (!modal) return;
        
        // Open modal
        triggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
                document.body.classList.add('modal-open');
            });
        });
        
        // Close modal
        closeButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.remove('active');
                document.body.classList.remove('modal-open');
            });
        });
        
        // Close on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.classList.remove('modal-open');
            }
        });
        
        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                modal.classList.remove('active');
                document.body.classList.remove('modal-open');
            }
        });
    }
};

// ========================================
// MAIN INITIALIZATION
// ========================================
function initApp() {
    console.log('🚀 Product Page Initialized');
    
    // Initialize all modules
    MobileNav.init();
    HeaderScroll.init();
    SmoothScroll.init();
    LazyLoad.init();
    AnimateOnScroll.init();
    BackToTop.init();
    Modal.init();
    
    // Mark app as ready
    document.body.classList.add('app-ready');
    
    console.log('✅ All modules loaded successfully!');
}

// Start when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Debounce function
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

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ========================================
// EXPORT FOR GLOBAL ACCESS
// ========================================
window.ProductPage = {
    toggleDetails,
    createRipple,
    MobileNav,
    HeaderScroll,
    SmoothScroll,
    Modal
};