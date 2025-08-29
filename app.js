// Portfolio Website JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollEffects();
    initMobileMenu();
    initSmoothScrolling();
    initActiveNavigation();
    initProjectButtons();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Handle hero CTA buttons
    const viewWorkButton = document.querySelector('#view-work-btn');
    if (viewWorkButton) {
        viewWorkButton.addEventListener('click', function(e) {
            e.preventDefault();
            const projectsSection = document.querySelector('#projects');
            if (projectsSection) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = projectsSection.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Handle download resume button
    const resumeButton = document.querySelector('#download-resume-btn');
    if (resumeButton) {
        resumeButton.addEventListener('click', function(e) {
            e.preventDefault();
            // Show a professional message about contacting for resume
            showNotification('Please contact Prabhat directly at ranjanprabhat555@gmail.com to request his resume.', 'info');
        });
    }
}

// Project buttons functionality
function initProjectButtons() {
    // Handle Live Demo buttons
    const demoBtns = document.querySelectorAll('.project-demo-btn');
    demoBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const projectTitle = this.closest('.project-card').querySelector('.project-title').textContent;
            showNotification(`${projectTitle} demo will be available soon. Contact Prabhat for more details.`, 'info');
        });
    });
    
    // Handle GitHub buttons
    const githubBtns = document.querySelectorAll('.project-github-btn');
    githubBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const projectTitle = this.closest('.project-card').querySelector('.project-title').textContent;
            showNotification(`${projectTitle} repository will be made public soon. Follow Prabhat on GitHub for updates.`, 'info');
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Handle close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Scroll effects for navbar
function initScrollEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove scrolled class for styling
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
}

// Mobile menu functionality
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navbarNav = document.querySelector('.navbar-nav');
    
    if (mobileMenuToggle && navbarNav) {
        mobileMenuToggle.addEventListener('click', function() {
            navbarNav.classList.toggle('active');
            this.classList.toggle('active');
            
            // Change icon
            const icon = this.querySelector('i');
            if (navbarNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                navbarNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            const navbar = document.querySelector('.navbar');
            if (!navbar.contains(e.target)) {
                navbarNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

// Smooth scrolling for all internal links
function initSmoothScrolling() {
    // Handle all anchor links that weren't handled by navigation
    document.querySelectorAll('a[href^="#"]:not(.nav-link)').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Active navigation highlighting
function initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function highlightActiveNav() {
        const scrollY = window.pageYOffset;
        const navbarHeight = document.querySelector('.navbar').offsetHeight;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - navbarHeight - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Throttle scroll event for better performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(highlightActiveNav);
            ticking = true;
            setTimeout(() => ticking = false, 10);
        }
    });
}

// Animation on scroll (optional enhancement)
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    document.querySelectorAll('.card, .skill-card, .project-card, .certificate-card, .highlight-card, .education-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize scroll animations on load
document.addEventListener('DOMContentLoaded', function() {
    // Add a small delay to ensure all elements are rendered
    setTimeout(initScrollAnimations, 100);
});

// Add notification styles dynamically
function addNotificationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 5rem;
            right: var(--space-16);
            z-index: 2000;
            max-width: 400px;
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-lg);
            animation: slideInRight 0.3s ease-out;
        }
        
        .notification--info {
            border-left: 4px solid var(--color-primary);
        }
        
        .notification--success {
            border-left: 4px solid var(--color-success);
        }
        
        .notification--error {
            border-left: 4px solid var(--color-error);
        }
        
        .notification--warning {
            border-left: 4px solid var(--color-warning);
        }
        
        .notification-content {
            display: flex;
            align-items: flex-start;
            gap: var(--space-12);
            padding: var(--space-16);
        }
        
        .notification-content i:first-child {
            color: var(--color-primary);
            margin-top: var(--space-2);
            flex-shrink: 0;
        }
        
        .notification-content span {
            flex: 1;
            color: var(--color-text);
            font-size: var(--font-size-sm);
            line-height: 1.4;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--color-text-secondary);
            cursor: pointer;
            padding: 0;
            margin-left: auto;
            flex-shrink: 0;
        }
        
        .notification-close:hover {
            color: var(--color-text);
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @media (max-width: 480px) {
            .notification {
                left: var(--space-16);
                right: var(--space-16);
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// Enhanced mobile menu styles (add these styles dynamically)
function addMobileMenuStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .navbar-nav {
                position: fixed;
                top: 4rem;
                left: 0;
                right: 0;
                background: var(--color-surface);
                border-top: 1px solid var(--color-border);
                flex-direction: column;
                padding: var(--space-16);
                transform: translateX(-100%);
                transition: transform var(--duration-normal) var(--ease-standard);
                box-shadow: var(--shadow-lg);
            }
            
            .navbar-nav.active {
                transform: translateX(0);
            }
            
            .navbar-nav li {
                margin-bottom: var(--space-12);
            }
            
            .nav-link {
                font-size: var(--font-size-lg);
                padding: var(--space-8) 0;
                display: block;
            }
            
            .mobile-menu-toggle.active {
                color: var(--color-primary);
            }
        }
        
        .nav-link.active {
            color: var(--color-primary);
        }
        
        .nav-link.active::after {
            width: 100%;
        }
        
        .navbar.scrolled {
            background: rgba(255, 255, 255, 0.98);
            box-shadow: var(--shadow-sm);
        }
        
        @media (prefers-color-scheme: dark) {
            .navbar.scrolled {
                background: rgba(31, 33, 33, 0.98);
            }
        }
        
        /* Scroll animations */
        .animate-in {
            animation: fadeInUp 0.6s ease-out forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        /* Initially hide elements that will animate */
        .card, .skill-card, .project-card, .certificate-card, .highlight-card, .education-card {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        /* Show elements immediately on reduced motion preference */
        @media (prefers-reduced-motion: reduce) {
            .card, .skill-card, .project-card, .certificate-card, .highlight-card, .education-card {
                opacity: 1;
                transform: none;
                transition: none;
            }
            
            .animate-in {
                animation: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// Utility function to debounce events
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Initialize mobile menu and notification styles on load
addMobileMenuStyles();
addNotificationStyles();

// Handle form submissions (if any forms are added later)
function handleFormSubmissions() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Handle form submission here
            console.log('Form submitted');
        });
    });
}

// Error handling for missing elements
window.addEventListener('error', function(e) {
    console.warn('Portfolio script error:', e.message);
});

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            if (perfData) {
                console.log(`Portfolio loaded in ${Math.round(perfData.loadEventEnd - perfData.loadEventStart)}ms`);
            }
        }, 0);
    });
}

// Smooth reveal for elements on page load
function initPageLoadAnimations() {
    // Show hero content immediately
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }
    
    // Progressively show other sections as user scrolls
    const sections = document.querySelectorAll('section:not(#hero)');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        
        setTimeout(() => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.1 });
            
            observer.observe(section);
        }, index * 100);
    });
}

// Initialize page load animations
window.addEventListener('load', function() {
    setTimeout(initPageLoadAnimations, 100);
});

// Export functions for potential future use
window.portfolioApp = {
    initNavigation,
    initScrollEffects,
    initMobileMenu,
    initSmoothScrolling,
    initActiveNavigation,
    initProjectButtons,
    initScrollAnimations,
    showNotification,
    debounce
};