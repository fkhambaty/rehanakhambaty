// ===================================
// Rehana Khambaty Institute
// Main JavaScript File
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initMobileMenu();
    initCounterAnimation();
    initLevelAccordion();
    initSmoothScroll();
    initFormValidation();
    initScrollAnimations();
    initAdminKeyButton();
    initDynamicPrices();
});

// ===================================
// Navbar Scroll Effect
// ===================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Trigger on load if already scrolled
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    }
}

// ===================================
// Mobile Menu Toggle
// ===================================
function initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (!navToggle || !navMenu) return;
    
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// ===================================
// Counter Animation
// ===================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    if (counters.length === 0) return;
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-count'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element, target) {
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, stepTime);
}

// ===================================
// Level Accordion
// ===================================
function initLevelAccordion() {
    const levelHeaders = document.querySelectorAll('.level-header');
    
    if (levelHeaders.length === 0) return;
    
    levelHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const levelCard = this.closest('.level-card');
            const content = levelCard.querySelector('.level-content');
            const toggle = this.querySelector('.level-toggle i');
            
            // Close all other accordions
            document.querySelectorAll('.level-card').forEach(card => {
                if (card !== levelCard) {
                    card.querySelector('.level-content').classList.remove('active');
                    const otherToggle = card.querySelector('.level-toggle i');
                    if (otherToggle) {
                        otherToggle.classList.remove('fa-minus');
                        otherToggle.classList.add('fa-plus');
                    }
                }
            });
            
            // Toggle current accordion
            content.classList.toggle('active');
            
            if (toggle) {
                if (content.classList.contains('active')) {
                    toggle.classList.remove('fa-plus');
                    toggle.classList.add('fa-minus');
                } else {
                    toggle.classList.remove('fa-minus');
                    toggle.classList.add('fa-plus');
                }
            }
        });
    });
    
    // Open first accordion by default
    const firstLevelCard = document.querySelector('.level-card');
    if (firstLevelCard) {
        const firstContent = firstLevelCard.querySelector('.level-content');
        const firstToggle = firstLevelCard.querySelector('.level-toggle i');
        if (firstContent) {
            firstContent.classList.add('active');
        }
        if (firstToggle) {
            firstToggle.classList.remove('fa-plus');
            firstToggle.classList.add('fa-minus');
        }
    }
}

// ===================================
// Smooth Scroll for Anchor Links
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Form Validation
// ===================================
function initFormValidation() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (!contactForm) return;
    
    // For FormSubmit forms, we validate but don't prevent submission
    contactForm.addEventListener('submit', function(e) {
        let isValid = true;
        
        // Clear previous errors
        this.querySelectorAll('.error-message').forEach(el => el.remove());
        this.querySelectorAll('input, select, textarea').forEach(el => el.style.borderColor = '');
        
        // Email validation
        const emailField = this.querySelector('[type="email"]');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                isValid = false;
                showError(emailField, 'Please enter a valid email');
            }
        }
        
        // Phone validation
        const phoneField = this.querySelector('[type="tel"]');
        if (phoneField && phoneField.value) {
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phoneField.value.replace(/\D/g, ''))) {
                isValid = false;
                showError(phoneField, 'Please enter a valid 10-digit phone number');
            }
        }
        
        if (!isValid) {
            e.preventDefault();
        }
    });
    
    // Clear errors on input
    contactForm.querySelectorAll('input, select, textarea').forEach(field => {
        field.addEventListener('input', function() {
            clearError(this);
        });
    });
}

function showError(field, message) {
    clearError(field);
    
    field.style.borderColor = '#e74c3c';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.cssText = 'color: #e74c3c; font-size: 0.85rem; margin-top: 5px;';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

function clearError(field) {
    field.style.borderColor = '';
    const errorDiv = field.parentNode.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #0d4f4f 0%, #1a7a7a 100%);
        color: white;
        padding: 30px 50px;
        border-radius: 16px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        text-align: center;
        animation: fadeInUp 0.3s ease;
    `;
    successDiv.innerHTML = `
        <i class="fas fa-check-circle" style="font-size: 3rem; margin-bottom: 15px; display: block; color: #d4a853;"></i>
        <h3 style="margin-bottom: 10px;">Thank You!</h3>
        <p>We'll contact you shortly to schedule your demo class.</p>
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => successDiv.remove(), 300);
    }, 3000);
}

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.course-card, .benefit-item, .testimonial-card, .level-card');
    
    if (animatedElements.length === 0) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// ===================================
// API Data Endpoint (for Android App)
// ===================================
window.getInstituteCourseData = function() {
    return {
        institute: {
            name: "Rehana Khambaty",
            tagline: "Unlock Your Child's Mathematical Genius",
            contact: {
                phone: "+91 9004865889",
                email: "rehankhambaty@gmail.com",
                address: "Classes available Online & Offline"
            },
            stats: {
                students: 1500,
                experience: 30,
                successRate: 98
            }
        },
        courses: {
            abacus: {
                name: "Abacus Program",
                description: "Master the ancient art of mental calculation",
                ageGroup: "5-14 years",
                levels: [
                    { level: 1, name: "Foundation", duration: "3 months", price: 4999 },
                    { level: 2, name: "Elementary", duration: "3 months", price: 5499 },
                    { level: 3, name: "Intermediate", duration: "4 months", price: 5999 },
                    { level: 4, name: "Pre-Advanced", duration: "4 months", price: 6499 },
                    { level: 5, name: "Advanced", duration: "4 months", price: 6999 },
                    { level: 6, name: "Expert", duration: "4 months", price: 7499 },
                    { level: 7, name: "Master", duration: "5 months", price: 7999 },
                    { level: 8, name: "Grand Master", duration: "6 months", price: 8999 }
                ]
            },
            vedicMath: {
                name: "Vedic Mathematics",
                description: "Ancient Indian mathematical techniques",
                ageGroup: "10+ years",
                levels: [
                    { level: 1, name: "Foundation", duration: "2 months", price: 3999 },
                    { level: 2, name: "Intermediate", duration: "3 months", price: 4999 },
                    { level: 3, name: "Advanced", duration: "3 months", price: 5999 },
                    { level: 4, name: "Expert", duration: "4 months", price: 6999 },
                    { level: 5, name: "Master", duration: "4 months", price: 7999 },
                    { level: 6, name: "Grand Master", duration: "5 months", price: 8999 }
                ]
            }
        }
    };
};

// Add fade out animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; transform: translate(-50%, -50%); }
        to { opacity: 0; transform: translate(-50%, -60%); }
    }
`;
document.head.appendChild(style);

// ===================================
// Admin Key (subtle)
// ===================================
function initAdminKeyButton() {
    if (document.querySelector('.admin-key-button')) return;
    const btn = document.createElement('a');
    btn.href = 'admin.html';
    btn.className = 'admin-key-button';
    btn.setAttribute('aria-label', 'Admin');
    btn.innerHTML = '<i class="fas fa-key"></i>';
    btn.style.cssText = `
        position: fixed;
        right: 16px;
        bottom: 16px;
        width: 36px;
        height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: rgba(0,0,0,0.35);
        color: rgba(255,255,255,0.7);
        text-decoration: none;
        z-index: 9999;
        backdrop-filter: blur(4px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        transition: opacity 0.2s ease, transform 0.2s ease;
        opacity: 0.55;
    `;
    btn.addEventListener('mouseenter', ()=>{ btn.style.opacity = '0.9'; });
    btn.addEventListener('mouseleave', ()=>{ btn.style.opacity = '0.55'; });
    document.body.appendChild(btn);
}

// ===================================
// Dynamic Prices (pull from JSON + overrides)
// ===================================
async function initDynamicPrices() {
    const priceNodes = document.querySelectorAll('.level-price[data-course][data-level]');
    if (priceNodes.length === 0) return;

    let data = null;
    try {
        const res = await fetch('api/courses.json', { cache: 'no-store' });
        if (res.ok) data = await res.json();
    } catch (_) {}
    if (!data) {
        // fallback
        data = window.getInstituteCourseData ? window.getInstituteCourseData() : null;
    }
    if (!data) return;

    const overrides = JSON.parse(localStorage.getItem('rk_rates') || '{}');

    priceNodes.forEach(node => {
        const courseKey = node.getAttribute('data-course'); // 'abacus' or 'vedic'
        const level = parseInt(node.getAttribute('data-level'), 10);
        let price = null;
        if (courseKey === 'abacus') {
            price = data.courses.abacus.levels[level - 1]?.price;
            if (overrides.abacus && overrides.abacus[level] != null) price = overrides.abacus[level];
        } else {
            // vedic
            price = data.courses.vedicMath.levels[level - 1]?.price;
            if (overrides.vedic && overrides.vedic[level] != null) price = overrides.vedic[level];
        }
        if (price != null) {
            node.textContent = `₹${Number(price).toLocaleString('en-IN')}`;
        }
    });
}

