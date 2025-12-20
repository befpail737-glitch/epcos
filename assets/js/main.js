/*
 * EPCOS Distributor Website - Main JavaScript
 * Handles interactive elements, navigation, and other dynamic website functionality
 */

// Mobile Navigation Toggle
let mobileToggle;
let navMenu;

function initMobileNavigation() {
    mobileToggle = document.querySelector('.mobile-toggle');
    navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            mobileToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
        });
    }
}

// Initialize contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleContactSubmission(this);
        });
    }
}

// Handle contact form submission
function handleContactSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validation
    if (!data.name || !data.email || !data.company || !data.inquiryType || !data.subject || !data.message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // In a real implementation, this would submit to a server
    console.log('Contact form submitted:', data);
    
    // Show confirmation
    alert('Thank you for your inquiry! Our team will contact you shortly.');
    form.reset();
}

// Handle resource request form
function handleResourceRequest(event) {
    event.preventDefault();
    const form = event.target;
    
    // In a real implementation, this would submit to a server
    alert('Thank you for your resource request! Our team will contact you shortly.');
    form.reset();
}

// Handle documentation request form
function handleDocRequest(event) {
    event.preventDefault();
    const form = event.target;
    
    // In a real implementation, this would submit to a server
    alert('Thank you for your documentation request! The document will be sent to your email shortly.');
    form.reset();
}

// Handle newsletter subscription
function initNewsletterForms() {
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            
            if (validateEmail(emailInput.value)) {
                // In a real implementation, this would submit to a server
                console.log('Newsletter subscription:', emailInput.value);
                alert('Thank you for subscribing to our newsletter!');
                form.reset();
            } else {
                alert('Please enter a valid email address.');
            }
        });
    });
}

// Email validation utility
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Initialize accordions and collapsible sections
function initAccordions() {
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');
    
    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            this.setAttribute('aria-expanded', !isExpanded);
            content.style.display = isExpanded ? 'none' : 'block';
        });
    });
}

// Initialize smooth scrolling for anchor links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Search functionality for documentation
function searchDocs(query) {
    // In a real implementation, this would redirect to a search results page
    console.log('Searching for:', query);
    
    // For demo purposes, just log the search and simulate result
    alert(`Searching for: ${query}\n\nIn a real implementation, this would show search results.`);
}

// Show WeChat QR code functionality
function showWeChatQR() {
    // In a real implementation, this would show a modal with the WeChat QR code
    alert('WeChat QR code would be displayed here.\n\nContact ID: +86 18612518271');
}

// Initialize dynamic content updates
function initDynamicContent() {
    // Highlight current page in navigation
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        if (currentPage.includes(link.getAttribute('href').replace('/', ''))) {
            link.classList.add('current');
        }
    });
    
    // Update year in footer
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // Initialize any product comparison tools
    initProductComparison();
    
    // Initialize any interactive calculators
    initCalculators();
}

// Initialize product comparison features
function initProductComparison() {
    const compareButtons = document.querySelectorAll('.compare-btn');
    
    compareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.dataset.productId;
            addToComparison(productId);
        });
    });
}

// Add product to comparison
function addToComparison(productId) {
    let comparisonList = JSON.parse(localStorage.getItem('comparisonList')) || [];
    
    if (!comparisonList.includes(productId)) {
        comparisonList.push(productId);
        localStorage.setItem('comparisonList', JSON.stringify(comparisonList));
        
        // Update UI indicators
        updateComparisonIndicator();
        console.log(`Added ${productId} to comparison list`);
    }
}

// Update comparison indicator
function updateComparisonIndicator() {
    const comparisonCount = document.querySelector('.comparison-count');
    const list = JSON.parse(localStorage.getItem('comparisonList')) || [];
    
    if (comparisonCount) {
        comparisonCount.textContent = list.length;
    }
}

// Initialize calculators and interactive tools
function initCalculators() {
    // Initialize capacitor ripple calculator if present
    const rippleCalcBtn = document.getElementById('rippleCalcBtn');
    if (rippleCalcBtn) {
        rippleCalcBtn.addEventListener('click', calculateRipple);
    }
    
    // Initialize life prediction calculator if present
    const lifeCalcBtn = document.getElementById('lifeCalcBtn');
    if (lifeCalcBtn) {
        lifeCalcBtn.addEventListener('click', calculateLife);
    }
}

// Example ripple current calculator
function calculateRipple() {
    // Example calculation implementation
    const voltage = parseFloat(document.getElementById('voltage').value);
    const current = parseFloat(document.getElementById('current').value);
    
    if (isNaN(voltage) || isNaN(current)) {
        alert('Please enter valid values for voltage and current.');
        return;
    }
    
    // Perform calculation (this is a simplified example)
    const result = voltage * current * 0.1; // Simplified calculation
    
    // Display result
    alert(`Estimated Ripple Current: ${result.toFixed(2)} A`);
}

// Example life calculation
function calculateLife() {
    // Example calculation implementation
    const temp = parseFloat(document.getElementById('operatingTemp').value);
    const voltage = parseFloat(document.getElementById('voltageRatio').value);
    
    if (isNaN(temp) || isNaN(voltage)) {
        alert('Please enter valid values for temperature and voltage ratio.');
        return;
    }
    
    // Perform calculation (this is a simplified example)
    const baseLife = 8000; // Hours at rated conditions
    const tempFactor = Math.pow(2, (105 - temp) / 10);
    const voltageFactor = Math.pow(2, (1.0 - voltage) / 0.1);
    const estimatedLife = baseLife * tempFactor * voltageFactor;
    
    // Display result
    alert(`Estimated Life: ${estimatedLife.toFixed(0)} hours (${(estimatedLife/8760).toFixed(1)} years)`);
}

// Handle tab navigation
function initTabs() {
    const tabControls = document.querySelectorAll('[role="tab"]');
    
    tabControls.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            const tabPanelId = this.getAttribute('aria-controls');
            const tabPanel = document.getElementById(tabPanelId);
            const tabList = this.closest('[role="tablist"]');
            
            // Remove active states
            tabList.querySelectorAll('[role="tab"]').forEach(t => {
                t.setAttribute('aria-selected', 'false');
            });
            
            tabList.querySelectorAll('[role="tabpanel"]').forEach(tp => {
                tp.setAttribute('hidden', 'true');
            });
            
            // Set active states
            this.setAttribute('aria-selected', 'true');
            tabPanel.removeAttribute('hidden');
        });
    });
}

// Initialize image carousels if present
function initImageCarousels() {
    const carousels = document.querySelectorAll('.image-carousel');
    
    carousels.forEach(carousel => {
        const slides = carousel.querySelectorAll('.slide');
        const dots = carousel.querySelectorAll('.dot');
        let currentIndex = 0;
        
        function showSlide(index) {
            slides.forEach(slide => slide.style.display = 'none');
            dots.forEach(dot => dot.classList.remove('active'));
            
            slides[index].style.display = 'block';
            dots[index].classList.add('active');
        }
        
        // Create dots if they don't exist
        if (dots.length === 0) {
            const dotsContainer = document.createElement('div');
            dotsContainer.className = 'carousel-dots';
            
            slides.forEach((slide, idx) => {
                const dot = document.createElement('span');
                dot.className = 'dot';
                dot.addEventListener('click', () => {
                    showSlide(idx);
                    currentIndex = idx;
                });
                dotsContainer.appendChild(dot);
            });
            
            carousel.appendChild(dotsContainer);
        }
        
        // Initialize first slide
        showSlide(0);
        
        // Auto-advance
        setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        }, 5000);
    });
}

// Handle form validation
function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            isValid = false;
            field.classList.add('error');
        } else {
            field.classList.remove('error');
        }
    });
    
    return isValid;
}

// Initialize scroll effects for header
function initScrollEffects() {
    const header = document.querySelector('.site-header');

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 10) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Initialize all website functionality
function initWebsite() {
    initMobileNavigation();
    initContactForm();
    initNewsletterForms();
    initAccordions();
    initSmoothScrolling();
    initDynamicContent();
    initTabs();
    initImageCarousels();
    initScrollEffects();

    // Add any additional initialization here
    console.log('Website initialized successfully');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initWebsite);

// Additional functions that might be called from HTML
function handleSubmit(event) {
    event.preventDefault();
    // Handle form submission for general forms
    console.log('Form submitted');
    alert('Your request has been received. Our team will contact you soon.');
    event.target.reset();
}

// Export functions for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        validateEmail,
        searchDocs,
        showWeChatQR,
        handleContactSubmission,
        handleResourceRequest,
        initWebsite
    };
}