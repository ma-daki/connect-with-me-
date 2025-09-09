setTimeout(() => {
    const loadingScreen = document.getElementById('loadingScreen');
    const mainApp = document.getElementById('mainApp');
    
    // Hide loading screen
    loadingScreen.classList.add('hide');
    
    // Show main app after loading screen fades out
    setTimeout(() => {
        mainApp.classList.add('show');
        loadingScreen.style.display = 'none';
    }, 500);
}, 2000);

class RosesGrillsApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.animateOnScroll();
        this.addInteractiveEffects();
    }

    setupEventListeners() {
        // Social media buttons
        const socialButtons = document.querySelectorAll('.social-btn');
        socialButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSocialClick(e));
        });

        // Location card
        const locationCard = document.getElementById('location-card');
        locationCard.addEventListener('click', () => this.handleLocationClick());

        // Map button
        const mapBtn = document.getElementById('map-btn');
        mapBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.handleMapClick();
        });

    }

    handleSocialClick(e) {
        e.preventDefault();
        const social = e.currentTarget.dataset.social;
        const socialNames = {
            twitter: 'Twitter',
            instagram: 'Instagram',
            whatsapp: 'WhatsApp'
        };

        this.showToast(`Opening ${socialNames[social]}...`, 'info');

        // Add ripple effect
        this.createRipple(e.currentTarget, e);

        // Open the actual link in a new tab
        const href = e.currentTarget.getAttribute("href");
        if (href) {
            setTimeout(() => {
                window.open(href, "_blank");  // force open in new tab
                this.showToast(`${socialNames[social]} opened!`, 'success');
            }, 800);
        }
    }


    handleLocationClick() {
        this.showToast('Location details expanded', 'info');
        this.pulseElement(document.querySelector('.location-icon'));
    }

    handleMapClick() {
        this.showToast('Opening Google Maps...', 'info');
        
        // In a real app, this would open Google Maps with the coordinates
        const address = "Adonai Vine School Rayfield, Plot 35805, Jos, Jos South, Plateau State, Nigeria";
        const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(address)}`;
        
        setTimeout(() => {
            this.showToast('Map opened in new tab!', 'success');
            window.open(mapsUrl, '_blank'); // Uncomment for real functionality
        }, 800);
    }

    createRipple(element, event) {
        const ripple = document.createElement('div');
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
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
            z-index: 1000;
        `;
        
        element.style.position = 'relative';
        element.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }

    pulseElement(element) {
        element.style.animation = 'none';
        setTimeout(() => {
            element.style.animation = 'pulse 0.5s ease-in-out 2';
        }, 10);
    }

    animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                }
            });
        }, { threshold: 0.1 });

        // Observe elements for scroll animations
        const animatedElements = document.querySelectorAll('.social-btn, .location-card, .brand-section');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            observer.observe(el);
        });
    }

    addInteractiveEffects() {
        // Add hover sound effects (visual feedback only)
        const interactiveElements = document.querySelectorAll('.social-btn, .map-btn, .logo');
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.filter = 'brightness(1.1)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.filter = 'brightness(1)';
            });
        });

        // Add parallax effect to hero
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero-section');
            const rate = scrolled * -0.5;
            
            if (hero) {
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }

    showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        const container = document.getElementById('toast-container');
        container.appendChild(toast);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.animation = 'slideInRight 0.3s ease-out reverse';
                setTimeout(() => {
                    toast.remove();
                }, 300);
            }
        }, 3000);
    }
}

// Add additional CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    .spinning {
        animation: spin 1s linear infinite !important;
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new RosesGrillsApp();
});

// Add some fun console messages
console.log('🍗 Welcome to Roses\' Grills!');
console.log('🎉 Enjoy our delicious small chops!');