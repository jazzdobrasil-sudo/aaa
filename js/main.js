/**
 * AAA Duplication - Main JavaScript
 * Handles mobile navigation, form submission, and interactive features
 */

// ===================================
// Mobile Navigation Toggle
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate icon
            const icon = this.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 968) {
                    navMenu.classList.remove('active');
                    const icon = mobileMenuToggle.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navMenu.contains(event.target) && 
                !mobileMenuToggle.contains(event.target) && 
                navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
});

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            service: document.getElementById('service').value,
            tapeCount: document.getElementById('tapeCount').value,
            message: document.getElementById('message').value,
            newsletter: document.getElementById('newsletter').checked
        };
        
        // Validate form
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.service || !formData.message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        // In a real application, this would send data to a server
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;
        
        // Simulate server delay
        setTimeout(() => {
            // Log form data to console (for demonstration)
            console.log('Form submitted with data:', formData);
            
            // Show success message
            showFormMessage('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;
            
            // Scroll to message
            document.getElementById('formMessage').scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1500);
    });
}

function showFormMessage(message, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    
    // Hide message after 5 seconds for error messages
    if (type === 'error') {
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }
}

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only prevent default if it's not just "#"
        if (href !== '#' && href.length > 1) {
            e.preventDefault();
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===================================
// Scroll to Top Button
// ===================================
function createScrollToTopButton() {
    // Create button element
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.setAttribute('aria-label', 'Scroll to top');
    
    // Add styles
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--primary-color, #2563eb);
        color: white;
        border: none;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transition: all 0.3s ease;
        z-index: 999;
    `;
    
    document.body.appendChild(scrollButton);
    
    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.style.display = 'flex';
        } else {
            scrollButton.style.display = 'none';
        }
    });
    
    // Scroll to top on click
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect
    scrollButton.addEventListener('mouseenter', () => {
        scrollButton.style.transform = 'translateY(-5px)';
        scrollButton.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.2)';
    });
    
    scrollButton.addEventListener('mouseleave', () => {
        scrollButton.style.transform = 'translateY(0)';
        scrollButton.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    });
}

// Initialize scroll to top button
createScrollToTopButton();

// ===================================
// Animate Elements on Scroll
// ===================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.format-card, .benefit-card, .process-step, .price-card, .testimonial-card, .value-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize animations
if (window.innerWidth > 768) {
    animateOnScroll();
}

// ===================================
// Add Active Class to Current Page Nav Link
// ===================================
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
}

setActiveNavLink();

// ===================================
// Phone Number Formatting
// ===================================
const phoneInput = document.getElementById('phone');

if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        // Format Australian mobile number
        if (value.length > 0) {
            if (value.length <= 4) {
                value = value;
            } else if (value.length <= 7) {
                value = value.slice(0, 4) + ' ' + value.slice(4);
            } else if (value.length <= 10) {
                value = value.slice(0, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7);
            } else {
                value = value.slice(0, 4) + ' ' + value.slice(4, 7) + ' ' + value.slice(7, 10);
            }
        }
        
        e.target.value = value;
    });
}

// ===================================
// Loading State for External Links
// ===================================
document.querySelectorAll('a[href^="tel:"], a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function() {
        // Add a small visual feedback
        this.style.opacity = '0.7';
        setTimeout(() => {
            this.style.opacity = '1';
        }, 200);
    });
});

// ===================================
// Print Friendly Pricing Table
// ===================================
function addPrintStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media print {
            header, footer, .cta-section, .hero-buttons, .btn {
                display: none !important;
            }
            .price-card {
                break-inside: avoid;
                page-break-inside: avoid;
            }
            body {
                font-size: 12pt;
            }
        }
    `;
    document.head.appendChild(style);
}

addPrintStyles();

// ===================================
// Service Selector Price Calculator (Pricing Page)
// ===================================
if (window.location.pathname.includes('pricing.html')) {
    // Add a simple calculator widget
    const pricingIntro = document.querySelector('.pricing-intro .intro-content');
    
    if (pricingIntro) {
        const calculatorHTML = `
            <div class="price-calculator" style="margin-top: 2rem; padding: 2rem; background: #f3f4f6; border-radius: 12px;">
                <h3 style="margin-bottom: 1rem; font-size: 1.3rem;">Quick Price Estimate</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem;">
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Format:</label>
                        <select id="calcFormat" style="width: 100%; padding: 0.7rem; border: 2px solid #e5e7eb; border-radius: 8px; font-size: 1rem;">
                            <option value="25">VHS/VHS-C ($25)</option>
                            <option value="28">8mm/Hi8 ($28)</option>
                            <option value="30">MiniDV ($30)</option>
                            <option value="30">S-VHS ($30)</option>
                            <option value="35">Beta ($35)</option>
                        </select>
                    </div>
                    <div>
                        <label style="display: block; margin-bottom: 0.5rem; font-weight: 500;">Number of Tapes:</label>
                        <input type="number" id="calcTapes" min="1" value="1" style="width: 100%; padding: 0.7rem; border: 2px solid #e5e7eb; border-radius: 8px; font-size: 1rem;">
                    </div>
                </div>
                <div style="text-align: center; padding: 1.5rem; background: white; border-radius: 8px;">
                    <div style="font-size: 0.9rem; color: #6b7280; margin-bottom: 0.5rem;">Estimated Total:</div>
                    <div id="calcTotal" style="font-size: 2.5rem; font-weight: 700; color: #2563eb;">$25</div>
                    <div id="calcDiscount" style="font-size: 0.9rem; color: #10b981; margin-top: 0.5rem; min-height: 20px;"></div>
                </div>
            </div>
        `;
        
        pricingIntro.insertAdjacentHTML('beforeend', calculatorHTML);
        
        // Calculator logic
        const formatSelect = document.getElementById('calcFormat');
        const tapesInput = document.getElementById('calcTapes');
        const totalDisplay = document.getElementById('calcTotal');
        const discountDisplay = document.getElementById('calcDiscount');
        
        function calculatePrice() {
            const pricePerTape = parseFloat(formatSelect.value);
            const tapeCount = parseInt(tapesInput.value) || 1;
            let total = pricePerTape * tapeCount;
            let discount = 0;
            let discountText = '';
            
            // Apply volume discounts
            if (tapeCount >= 50) {
                discount = 0.25;
                discountText = '25% volume discount applied!';
            } else if (tapeCount >= 20) {
                discount = 0.20;
                discountText = '20% volume discount applied!';
            } else if (tapeCount >= 10) {
                discount = 0.15;
                discountText = '15% volume discount applied!';
            } else if (tapeCount >= 5) {
                discount = 0.10;
                discountText = '10% volume discount applied!';
            }
            
            if (discount > 0) {
                total = total * (1 - discount);
            }
            
            totalDisplay.textContent = '$' + Math.round(total);
            discountDisplay.textContent = discountText;
        }
        
        formatSelect.addEventListener('change', calculatePrice);
        tapesInput.addEventListener('input', calculatePrice);
    }
}

// ===================================
// Console Welcome Message
// ===================================
console.log('%c🎬 AAA Duplication', 'font-size: 24px; font-weight: bold; color: #2563eb;');
console.log('%cPreserving memories since 1995', 'font-size: 14px; color: #6b7280;');
console.log('%c📞 Call us: 0419 149 051', 'font-size: 12px; color: #10b981;');

// ===================================
// Performance Optimization
// ===================================

// Lazy load images when they come into viewport
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

lazyLoadImages();

// ===================================
// Accessibility Enhancements
// ===================================

// Skip to main content link
function addSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #2563eb;
        color: white;
        padding: 8px;
        text-decoration: none;
        z-index: 100;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
}

addSkipLink();

// Keyboard navigation for custom elements
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.querySelector('.nav-menu');
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            if (mobileMenuToggle) {
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    }
});

// ===================================
// Form Field Auto-fill Detection
// ===================================
if (contactForm) {
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        // Detect autofill
        input.addEventListener('animationstart', function(e) {
            if (e.animationName === 'onAutoFillStart') {
                input.classList.add('autofilled');
            }
        });
    });
}

console.log('✅ AAA Duplication website initialized successfully!');