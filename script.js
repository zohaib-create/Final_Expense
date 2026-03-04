// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    easing: 'ease-in-out'
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    const backToTop = document.getElementById('backToTop');
    
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    // Back to top button
    if (backToTop) {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    }
});

// Mobile Menu Elements
const menuBtn = document.getElementById('menuBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const closeBtn = document.getElementById('closeSidebar');

// Check if elements exist before adding event listeners
if (menuBtn && sidebar && overlay && closeBtn) {
    // Function to open sidebar
    function openSidebar() {
        menuBtn.classList.add('active');
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Function to close sidebar
    function closeSidebar() {
        menuBtn.classList.remove('active');
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Toggle sidebar on hamburger click
    menuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        if (sidebar.classList.contains('active')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    // Close sidebar when clicking close button
    closeBtn.addEventListener('click', closeSidebar);

    // Close sidebar when clicking overlay
    overlay.addEventListener('click', closeSidebar);

    // ===== FIXED: Close sidebar when clicking on a link and navigate correctly =====
    document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Check if it's a link to another page (contains .html)
            if (href.includes('.html')) {
                // Close the sidebar first
                closeSidebar();
                
                // Small delay to let sidebar close animation finish
                setTimeout(() => {
                    // Navigate to the new page
                    window.location.href = href;
                }, 300); // 300ms matches your sidebar transition time
            } 
            // If it's an anchor link on the same page (starts with #)
            else if (href.startsWith('#')) {
                e.preventDefault(); // Stop default behavior
                const targetSection = document.querySelector(href);
                
                if (targetSection) {
                    closeSidebar();
                    setTimeout(() => {
                        targetSection.scrollIntoView({ behavior: 'smooth' });
                    }, 300);
                }
            }
            // For any other type of link (like full URLs)
            else {
                // Just navigate normally
                closeSidebar();
                setTimeout(() => {
                    window.location.href = href;
                }, 300);
            }
        });
    });

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 991) {
            if (sidebar.classList.contains('active')) {
                closeSidebar();
            }
        }
    });
}

// Active link highlighting
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');
const sidebarLinks = document.querySelectorAll('.sidebar-nav .nav-link');

function highlightActiveLink() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            // Desktop nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
            
            // Sidebar links
            sidebarLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);

// Smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Counter animation for stats
function animateCounter(element, start, end, duration, suffix = '') {
    const range = end - start;
    const increment = range / (duration / 16); // 60fps approximation
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= end) {
            element.textContent = end + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, 16);
}

// Start counter animation when stats section is visible
const statsSection = document.querySelector('.hero-stats');
const statNumbers = document.querySelectorAll('.stat-number');

if (statsSection && statNumbers.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    
                    // Determine suffix based on content
                    let suffix = '';
                    if (stat.textContent.includes('/7')) suffix = '/7';
                    else if (stat.textContent.includes('K')) suffix = 'K+';
                    else if (stat.textContent.includes('%')) suffix = '%';
                    else suffix = '+';
                    
                    // Remove suffix from initial text
                    const initialText = stat.textContent.replace(/[^0-9]/g, '');
                    const start = parseInt(initialText) || 0;
                    
                    animateCounter(stat, start, target, 2000, suffix);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(statsSection);
}

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const scrolled = window.pageYOffset;
        heroSection.style.backgroundPositionY = scrolled * 0.5 + 'px';
    }
});

// Floating cards mouse movement effect
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.floating-card');
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    cards.forEach((card, index) => {
        const speed = index + 1;
        const x = (mouseX * speed * 20);
        const y = (mouseY * speed * 20);
        card.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// Form submission prevention (for demo)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
}

// Back to top button functionality
const backToTop = document.getElementById('backToTop');
if (backToTop) {
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Initial active link highlight
    setTimeout(highlightActiveLink, 100);
});

// Preloader
const preloader = document.createElement('div');
preloader.className = 'preloader';
preloader.innerHTML = '<div class="spinner"></div>';
document.body.appendChild(preloader);

window.addEventListener('load', function() {
    setTimeout(() => {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 500);
});

// Add preloader styles dynamically
const style = document.createElement('style');
style.textContent = `
    .preloader {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: white;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        transition: opacity 0.5s ease;
    }
    
    .spinner {
        width: 50px;
        height: 50px;
        border: 5px solid #f3f3f3;
        border-top: 5px solid #e74c3c;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);

// ============= FOOTER FUNCTIONALITY =============

// Footer Stats Counter
function animateFooterStats() {
    const statValues = document.querySelectorAll('.footer-stats .stat-value');
    
    statValues.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        if (isNaN(target)) return;
        
        let current = 0;
        const increment = target / 50; // Divide into 50 steps
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current);
                setTimeout(updateCounter, 20);
            } else {
                stat.textContent = target;
                stat.classList.add('counting');
            }
        };
        updateCounter();
    });
}

// Newsletter Form Submission
const footerNewsletterForm = document.getElementById('newsletterForm');
if (footerNewsletterForm) {
    footerNewsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const input = this.querySelector('input');
        const message = this.querySelector('.form-message');
        
        if (input && message) {
            if (input.value.trim() !== '') {
                message.textContent = '✓ Thank you for subscribing!';
                message.style.color = '#2ecc71';
                input.value = '';
                
                // Animate success
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
                
                // Clear message after 3 seconds
                setTimeout(() => {
                    message.textContent = '';
                }, 3000);
            } else {
                message.textContent = '⚠ Please enter a valid email';
                message.style.color = '#e74c3c';
            }
        }
    });
}

// Footer Back to Top
const footerBackToTop = document.getElementById('footerBackToTop');

if (footerBackToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 1000) {
            footerBackToTop.classList.add('show');
        } else {
            footerBackToTop.classList.remove('show');
        }
    });

    footerBackToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Live Chat Button
const chatBtn = document.querySelector('.live-chat-btn');
if (chatBtn) {
    chatBtn.addEventListener('click', function() {
        // Add your chat logic here
        alert('Chat support coming soon! Our team is available 24/7.');
        
        // Animate button
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
}

// Social Links Hover Effect Enhancement
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Initialize Footer Stats when in view
const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateFooterStats();
            footerObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const footerStats = document.querySelector('.footer-stats');
if (footerStats) {
    footerObserver.observe(footerStats);
}

// Random Particle Generation Animation
function animateParticles() {
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        // Set random initial positions
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const duration = 5 + Math.random() * 10;
        const delay = Math.random() * 5;
        
        particle.style.left = startX + '%';
        particle.style.top = startY + '%';
        particle.style.animation = `floatParticle ${duration}s ease-in ${delay}s infinite`;
    });
}

// Call particle animation
animateParticles();

// Add resize event listener for responsive adjustments
window.addEventListener('resize', function() {
    // Re-initialize any responsive-dependent features
    if (window.innerWidth > 991) {
        document.body.style.overflow = '';
    }
});

// Smooth reveal for footer cards on scroll
const footerCards = document.querySelectorAll('.footer-info-card, .footer-links-card, .footer-newsletter-card');

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.2 });

footerCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease';
    cardObserver.observe(card);
});

// Copy year automatically in copyright
const yearElements = document.querySelectorAll('.current-year');
const currentYear = new Date().getFullYear();
yearElements.forEach(el => {
    el.textContent = currentYear;
});

// Add touch support for mobile devices
if ('ontouchstart' in window) {
    document.body.classList.add('touch-device');
    
    // Adjust hover effects for touch
    document.querySelectorAll('.social-link, .feature-card, .plan-card').forEach(el => {
        el.addEventListener('touchstart', function() {
            // Trigger hover-like effect on touch
            this.classList.add('touch-hover');
        });
        
        el.addEventListener('touchend', function() {
            setTimeout(() => {
                this.classList.remove('touch-hover');
            }, 300);
        });
    });
}

// Error handling for missing elements
console.log('JavaScript loaded successfully!');

// Performance optimization: Debounce scroll events
function debounce(func, wait = 10) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
}

// Optimize scroll handlers
const optimizedScroll = debounce(() => {
    // Update any scroll-dependent calculations here
    highlightActiveLink();
}, 10);

window.addEventListener('scroll', optimizedScroll);