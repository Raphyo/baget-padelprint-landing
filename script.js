/**
 * PadelPrint - Modern Landing Page
 * Interactive JavaScript for dynamic functionality
 */

// ============================================
// NAVIGATION
// ============================================

const navToggle = document.getElementById('navToggle');
const navMenu = document.querySelector('.nav-menu');

navToggle?.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
    });
});

// ============================================
// DESIGN FILTER
// ============================================

const filterButtons = document.querySelectorAll('.filter-btn');
const designCards = document.querySelectorAll('.design-card');

function initializeDesigns() {
    // Show all designs by default
    designCards.forEach(card => {
        card.classList.add('active');
    });
}

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Update active button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        // Filter designs
        designCards.forEach(card => {
            card.classList.remove('active');
            
            if (filter === 'all' || card.getAttribute('data-filter') === filter) {
                // Trigger animation
                setTimeout(() => {
                    card.classList.add('active');
                }, 50);
            }
        });
    });
});

// Initialize on page load
initializeDesigns();

// ============================================
// SMOOTH SCROLL HELPER
// ============================================

window.scrollToPricing = function() {
    const pricingSection = document.getElementById('pricing');
    pricingSection.scrollIntoView({ behavior: 'smooth' });
};

// ============================================
// NEWSLETTER SIGNUP
// ============================================

const newsletterForm = document.getElementById('newsletterForm');
const emailInput = document.getElementById('emailInput');
const newsletterMessage = document.getElementById('newsletterMessage');

newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = emailInput.value.trim();

    // Validate email
    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }

    try {
        // Simulate API call to save email
        await saveEmail(email);

        // Show success message
        showMessage('✓ Welcome to PadelPrint! Check your inbox for your 15% discount.', 'success');

        // Reset form
        newsletterForm.reset();
        emailInput.focus();

        // Clear message after 5 seconds
        setTimeout(() => {
            newsletterMessage.textContent = '';
            newsletterMessage.classList.remove('success', 'error');
        }, 5000);

    } catch (error) {
        showMessage('Something went wrong. Please try again.', 'error');
        console.error('Newsletter signup error:', error);
    }
});

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showMessage(message, type) {
    newsletterMessage.textContent = message;
    newsletterMessage.className = `newsletter-message ${type}`;
}

async function saveEmail(email) {
    // In a real application, this would send the email to your backend
    // For now, we'll simulate it with a delay and local storage
    return new Promise((resolve) => {
        setTimeout(() => {
            // Store in localStorage for demonstration
            const emails = JSON.parse(localStorage.getItem('padelprint_emails') || '[]');
            if (!emails.includes(email)) {
                emails.push(email);
                localStorage.setItem('padelprint_emails', JSON.stringify(emails));
            }
            console.log('Email saved:', email);
            console.log('All emails:', emails);
            resolve();
        }, 500);
    });
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards for animation
document.querySelectorAll('.value-card, .design-card, .pricing-card, .testimonial-card').forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// ============================================
// MOBILE MENU CLOSE ON SCROLL
// ============================================

document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container')) {
        if (navMenu && window.innerWidth <= 768) {
            navMenu.style.display = 'none';
        }
    }
});

// ============================================
// PRICING COMPARISON INTERACTION
// ============================================

// Add hover effects to pricing cards
const pricingCards = document.querySelectorAll('.pricing-card');

pricingCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        pricingCards.forEach(c => {
            if (c !== card) {
                c.style.opacity = '0.7';
            }
        });
    });

    card.addEventListener('mouseleave', () => {
        pricingCards.forEach(c => {
            c.style.opacity = '1';
        });
    });
});

// ============================================
// SCROLL TO TOP BUTTON (Optional)
// ============================================

const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '↑';
scrollTopButton.className = 'scroll-to-top';
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    z-index: 999;
    box-shadow: var(--shadow-md);
    transition: var(--transition);
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopButton.style.display = 'flex';
    } else {
        scrollTopButton.style.display = 'none';
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

scrollTopButton.addEventListener('mouseenter', () => {
    scrollTopButton.style.transform = 'scale(1.1)';
    scrollTopButton.style.backgroundColor = '#145a3a';
});

scrollTopButton.addEventListener('mouseleave', () => {
    scrollTopButton.style.transform = 'scale(1)';
    scrollTopButton.style.backgroundColor = 'var(--primary-color)';
});

// ============================================
// PAGE LOAD ANALYTICS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🎾 PadelPrint - Made by Padel, for Padel');
    console.log('Welcome to the fastest-growing padel apparel brand!');
    
    // Log page load time
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`Page loaded in ${pageLoadTime}ms`);

    // Track user preferences
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    console.log(`Dark mode preference: ${prefersDarkMode}`);

    // Log stored emails (for development)
    const storedEmails = localStorage.getItem('padelprint_emails');
    if (storedEmails) {
        console.log(`📧 Stored subscribers: ${JSON.parse(storedEmails).length}`);
    }
});

// ============================================
// KEYBOARD SHORTCUTS
// ============================================

document.addEventListener('keydown', (e) => {
    // Press '/' to focus search
    if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
        emailInput.focus();
        e.preventDefault();
    }

    // Press 'Escape' to close mobile menu
    if (e.key === 'Escape') {
        if (navMenu) navMenu.style.display = 'none';
    }
});

// ============================================
// FEATURE DETECTION & POLYFILLS
// ============================================

// Check if localStorage is available
const isLocalStorageAvailable = (() => {
    try {
        const test = '__test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (e) {
        return false;
    }
})();

if (!isLocalStorageAvailable) {
    console.warn('localStorage is not available. Email signup may not persist.');
}

// ============================================
// RESPONSIVE BEHAVIOR
// ============================================

const handleResize = () => {
    if (window.innerWidth > 768 && navMenu) {
        navMenu.style.display = 'flex';
    }
};

window.addEventListener('resize', handleResize);

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================

// Lazy load images (if implemented in future)
if ('IntersectionObserver' in window) {
    console.log('✓ Intersection Observer is supported');
}

// Check for service worker support
if ('serviceWorker' in navigator) {
    // Service worker would be registered here in a production app
    console.log('✓ Service Worker is supported');
}

// ============================================
// USER INTERACTION TRACKING
// ============================================

// Track design filter clicks
filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const filterName = button.getAttribute('data-filter');
        console.log(`📊 User selected filter: ${filterName}`);
    });
});

// Track pricing tier clicks
document.querySelectorAll('.pricing-card .btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const tierName = button.closest('.pricing-card').querySelector('h3')?.textContent || 'Unknown';
        console.log(`💳 User clicked checkout: ${tierName}`);
    });
});

// Track design clicks
designCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.closest('.btn')) {
            const designName = card.querySelector('h3')?.textContent || 'Unknown';
            console.log(`🎨 User viewed design: ${designName}`);
        }
    });
});

console.log('✓ All interactive features loaded successfully');
