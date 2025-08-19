// Product data with trendy badges
const products = [
    {
        id: 1,
        name: "Vintage Denim Jacket",
        image: "https://images.unsplash.com/photo-1521498542256-5aeb47ba2b36?w=300",
        original_price: 2999,
        sale_price: 899,
        brand: "Classic Blue",
        badge: "TRENDING",
        category: "Jackets"
    },
    {
        id: 2,
        name: "Designer Summer Dress",
        image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300",
        original_price: 4500,
        sale_price: 1350,
        brand: "Fashion Forward",
        badge: "HOT",
        category: "Dresses"
    },
    {
        id: 3,
        name: "Leather Boots",
        image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=300",
        original_price: 3200,
        sale_price: 1280,
        brand: "Urban Style",
        badge: "NEW",
        category: "Footwear"
    },
    {
        id: 4,
        name: "Wool Sweater",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=300",
        original_price: 2800,
        sale_price: 840,
        brand: "Cozy Knits",
        badge: "SALE",
        category: "Knitwear"
    },
    {
        id: 5,
        name: "Silk Scarf",
        image: "https://images.unsplash.com/photo-1601762603339-fd61e28b698d?w=300",
        original_price: 1200,
        sale_price: 360,
        brand: "Elegant Accessories",
        badge: "LIMITED",
        category: "Accessories"
    },
    {
        id: 6,
        name: "Casual T-Shirt",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300",
        original_price: 800,
        sale_price: 240,
        brand: "Everyday Basics",
        badge: "BESTSELLER",
        category: "Basics"
    },
    {
        id: 7,
        name: "Formal Blazer",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300",
        original_price: 5500,
        sale_price: 1650,
        brand: "Professional",
        badge: "PREMIUM",
        category: "Formal"
    },
    {
        id: 8,
        name: "Vintage Handbag",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300",
        original_price: 2200,
        sale_price: 660,
        brand: "Retro Chic",
        badge: "VINTAGE",
        category: "Bags"
    }
];

// Carousel state
let currentSlide = 0;
const itemsPerView = window.innerWidth > 768 ? 4 : window.innerWidth > 480 ? 3 : 2;
const maxSlides = Math.max(0, products.length - itemsPerView);

// Wishlist state
let wishlist = new Set();

// Hero section animation states
let currentTextIndex = 0;
const heroTexts = ['CLOTHES', 'SHOES', 'BAGS', 'ACCESSORIES'];
let textAnimationInterval;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupEventListeners();
    updateCarouselPosition();
    initializeAnimations();
    
    // Initialize hero animations with delay to ensure DOM is ready
    setTimeout(() => {
        initializeHeroAnimations();
    }, 100);
});

// Initialize hero section animations
function initializeHeroAnimations() {
    console.log('Initializing hero animations...');
    
    // Start text cycling animation
    startTextCycling();
    
    // Force start 3D clothing animations
    forceStart3DClothingAnimations();
    
    // Show floating button after some time
    setTimeout(() => {
        const floatingBtn = document.querySelector('.floating-btn');
        if (floatingBtn) {
            floatingBtn.style.opacity = '1';
            floatingBtn.style.transform = 'translateY(0)';
        }
    }, 2000);
}

// Force start 3D clothing animations with explicit CSS application
function forceStart3DClothingAnimations() {
    const clothingItems = document.querySelectorAll('.clothing-item');
    console.log(`Found ${clothingItems.length} clothing items`);
    
    if (clothingItems.length === 0) {
        console.error('No clothing items found!');
        return;
    }
    
    clothingItems.forEach((item, index) => {
        // Force visibility
        item.style.display = 'block';
        item.style.visibility = 'visible';
        item.style.opacity = '1';
        item.style.zIndex = '5';
        
        // Apply animation with JavaScript
        const durations = ['8s', '10s', '6s', '9s', '7s', '8s', '5s', '9s', '7.5s', '6.5s'];
        const duration = durations[index] || '8s';
        
        // Parse current delay
        const currentDelay = parseFloat(item.style.animationDelay) || 0;
        
        // Set animation properties
        item.style.animationName = 'moveClothing3D';
        item.style.animationDuration = duration;
        item.style.animationTimingFunction = 'linear';
        item.style.animationIterationCount = 'infinite';
        item.style.animationDelay = `${currentDelay}s`;
        item.style.willChange = 'transform, opacity';
        
        console.log(`Clothing item ${index} animated with duration ${duration} and delay ${currentDelay}s`);
        
        // Ensure continuous animation by restarting periodically
        const durationMs = parseFloat(duration) * 1000;
        setInterval(() => {
            // Briefly pause and restart animation
            item.style.animationPlayState = 'paused';
            setTimeout(() => {
                item.style.animationPlayState = 'running';
            }, 50);
        }, durationMs + 1000); // Restart a bit after each cycle
    });
}

// Enhanced text cycling with proper management
function startTextCycling() {
    const textWords = document.querySelectorAll('.text-word');
    console.log(`Found ${textWords.length} text words`);
    
    if (textWords.length === 0) {
        console.error('No text words found!');
        return;
    }
    
    // Clear any existing interval
    if (textAnimationInterval) {
        clearInterval(textAnimationInterval);
    }
    
    // Set initial state - show first word
    textWords.forEach((word, index) => {
        word.classList.remove('active');
        if (index === 0) {
            word.classList.add('active');
        }
    });
    
    currentTextIndex = 0;
    console.log(`Starting text cycling with "${heroTexts[currentTextIndex]}"`);
    
    // Start cycling with 2-second intervals
    textAnimationInterval = setInterval(() => {
        // Remove active from current
        if (textWords[currentTextIndex]) {
            textWords[currentTextIndex].classList.remove('active');
        }
        
        // Move to next text
        currentTextIndex = (currentTextIndex + 1) % heroTexts.length;
        
        // Add active to new current
        if (textWords[currentTextIndex]) {
            textWords[currentTextIndex].classList.add('active');
            console.log(`Switched to text: "${heroTexts[currentTextIndex]}" (index ${currentTextIndex})`);
        }
    }, 2000); // 2 second intervals
}

// Render product cards with trendy elements
function renderProducts() {
    const carouselTrack = document.getElementById('carouselTrack');
    if (!carouselTrack) return;

    carouselTrack.innerHTML = '';

    products.forEach(product => {
        const productCard = createProductCard(product);
        carouselTrack.appendChild(productCard);
    });
}

// Create individual trendy product card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const discountPercentage = Math.round(((product.original_price - product.sale_price) / product.original_price) * 100);
    const badgeClass = getBadgeClass(product.badge);
    const isWishlisted = wishlist.has(product.id);

    card.innerHTML = `
        <div class="product-image-container">
            <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            <div class="product-badge ${badgeClass}">${product.badge}</div>
            <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, this)">
                <i class="fas fa-heart"></i>
            </button>
        </div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-brand">${product.brand}</p>
            <div class="product-prices">
                <span class="original-price">₹${product.original_price.toLocaleString()}</span>
                <span class="sale-price">₹${product.sale_price.toLocaleString()}</span>
                <span class="discount-badge" style="background: var(--color-error); color: white; padding: 2px 6px; border-radius: 4px; font-size: var(--font-size-xs); font-weight: var(--font-weight-bold);">${discountPercentage}% OFF</span>
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-shopping-cart"></i> 
                <span>Add to Cart</span>
            </button>
        </div>
    `;

    // Add entrance animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        card.style.transition = 'all 0.6s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    }, 100);

    return card;
}

// Get badge class based on badge type
function getBadgeClass(badge) {
    const badgeMap = {
        'TRENDING': 'badge-trending',
        'HOT': 'badge-hot',
        'NEW': 'badge-new',
        'SALE': 'badge-sale',
        'LIMITED': 'badge-limited',
        'BESTSELLER': 'badge-bestseller',
        'PREMIUM': 'badge-premium',
        'VINTAGE': 'badge-vintage'
    };
    return badgeMap[badge] || 'badge-new';
}

// Toggle wishlist with trendy animation
function toggleWishlist(productId, button) {
    const isActive = button.classList.contains('active');
    
    if (isActive) {
        wishlist.delete(productId);
        button.classList.remove('active');
        showNotification('Removed from wishlist', 'info');
    } else {
        wishlist.add(productId);
        button.classList.add('active');
        showNotification('Added to wishlist ❤️', 'success');
        
        // Trigger heart animation
        const heart = button.querySelector('i');
        heart.style.animation = 'heartBeat 0.6s ease';
        setTimeout(() => {
            heart.style.animation = '';
        }, 600);
    }
}

// Smooth carousel navigation with easing
function moveCarousel(direction) {
    currentSlide += direction;
    
    // Boundary checks with smooth wrap-around
    if (currentSlide < 0) {
        currentSlide = 0;
    } else if (currentSlide > maxSlides) {
        currentSlide = maxSlides;
    }
    
    updateCarouselPosition();
    
    // Add subtle shake effect when reaching boundaries
    const carouselContainer = document.querySelector('.carousel-container');
    if ((currentSlide === 0 && direction === -1) || (currentSlide === maxSlides && direction === 1)) {
        carouselContainer.style.animation = 'shake 0.3s ease';
        setTimeout(() => {
            carouselContainer.style.animation = '';
        }, 300);
    }
}

// Update carousel position with smooth easing
function updateCarouselPosition() {
    const carouselTrack = document.getElementById('carouselTrack');
    if (!carouselTrack) return;

    const cardWidth = 300; // Match CSS flex-basis
    const gap = 24; // Match CSS gap
    const translateX = -(currentSlide * (cardWidth + gap));
    
    carouselTrack.style.transform = `translateX(${translateX}px)`;
    
    // Update button states
    updateCarouselButtons();
}

// Update carousel button states with visual feedback
function updateCarouselButtons() {
    const prevBtn = document.querySelector('.carousel-btn-prev');
    const nextBtn = document.querySelector('.carousel-btn-next');
    
    if (prevBtn) {
        prevBtn.style.opacity = currentSlide === 0 ? '0.5' : '1';
        prevBtn.style.pointerEvents = currentSlide === 0 ? 'none' : 'auto';
        prevBtn.style.transform = currentSlide === 0 ? 'translateY(-50%) scale(0.9)' : 'translateY(-50%) scale(1)';
    }
    
    if (nextBtn) {
        nextBtn.style.opacity = currentSlide >= maxSlides ? '0.5' : '1';
        nextBtn.style.pointerEvents = currentSlide >= maxSlides ? 'none' : 'auto';
        nextBtn.style.transform = currentSlide >= maxSlides ? 'translateY(-50%) scale(0.9)' : 'translateY(-50%) scale(1)';
    }
}

// Enhanced add to cart with animation
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Find the clicked button and animate it
        const buttons = document.querySelectorAll(`button[onclick="addToCart(${productId})"]`);
        buttons.forEach(button => {
            button.style.transform = 'scale(0.95)';
            button.innerHTML = '<i class="fas fa-check"></i> <span>Added!</span>';
            button.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
            
            setTimeout(() => {
                button.style.transform = 'scale(1)';
                button.innerHTML = '<i class="fas fa-shopping-cart"></i> <span>Add to Cart</span>';
                button.style.background = 'linear-gradient(45deg, var(--color-primary), var(--color-primary-hover))';
            }, 1500);
        });
        
        // Show success message with product info
        showNotification(`${product.name} added to cart! 🛒`, 'success');
        
        // Add floating cart animation
        createFloatingCartAnimation();
    }
}

// Create floating cart animation
function createFloatingCartAnimation() {
    const cart = document.createElement('div');
    cart.innerHTML = '<i class="fas fa-shopping-cart"></i>';
    cart.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 2rem;
        color: var(--color-primary);
        z-index: 10000;
        pointer-events: none;
        animation: cartFloat 1s ease-out forwards;
    `;
    
    document.body.appendChild(cart);
    
    setTimeout(() => {
        if (cart.parentNode) {
            cart.remove();
        }
    }, 1000);
}

// Redirect to store with smooth transition
function redirectToStore() {
    // Add loading animation to button
    const buttons = document.querySelectorAll('button[onclick="redirectToStore()"]');
    buttons.forEach(button => {
        const originalContent = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Loading...</span>';
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = originalContent;
            button.disabled = false;
        }, 2000);
    });
    
    showNotification('Redirecting to store... 🏪', 'info');
    
    // Simulate redirect with page transition effect
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(45deg, #f093fb, #f5576c);
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.5s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.5rem;
        font-weight: bold;
    `;
    overlay.innerHTML = '<div><i class="fas fa-store"></i> Opening Store...</div>';
    
    document.body.appendChild(overlay);
    
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 100);
    
    setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            if (overlay.parentNode) {
                overlay.remove();
            }
            showNotification('Store page would open here! 🎉', 'success');
        }, 500);
    }, 1500);
}

// Enhanced notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    
    const typeColors = {
        success: '#4ecdc4',
        error: '#ff6b6b',
        info: '#667eea',
        warning: '#feca57'
    };
    
    const typeIcons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(255, 255, 255, 0.95);
        backdrop-filter: blur(10px);
        color: var(--color-text);
        padding: var(--space-16) var(--space-20);
        border-radius: var(--radius-lg);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 320px;
        border-left: 4px solid ${typeColors[type]};
        transform: translateX(100%);
        transition: all var(--duration-normal) var(--ease-standard);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: var(--space-12);">
            <i class="fas ${typeIcons[type]}" 
               style="color: ${typeColors[type]}; font-size: var(--font-size-lg);"></i>
            <span style="font-weight: var(--font-weight-medium);">${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Trigger entrance animation
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove with exit animation
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 4000);
}

// Initialize smooth animations and interactions
function initializeAnimations() {
    // Enhanced intersection observer for section animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Add stagger animation for child elements
                const children = entry.target.querySelectorAll('.point, .benefit-card, .product-card');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    const sectionsToAnimate = document.querySelectorAll('.discount-section, .latest-launches, .about-process, .cod-section');
    sectionsToAnimate.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
        
        // Set initial state for child elements
        const children = section.querySelectorAll('.point, .benefit-card, .product-card');
        children.forEach(child => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(20px)';
            child.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
    });
    
    // Hero text fade-in animation
    const animatedTextContainer = document.querySelector('.animated-text-container');
    if (animatedTextContainer) {
        animatedTextContainer.style.opacity = '0';
        animatedTextContainer.style.transform = 'scale(0.9)';
        animatedTextContainer.style.transition = 'all 1s ease';
        
        setTimeout(() => {
            animatedTextContainer.style.opacity = '1';
            animatedTextContainer.style.transform = 'scale(1)';
        }, 500);
    }
}

// Setup enhanced event listeners
function setupEventListeners() {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Enhanced newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const submitBtn = newsletterForm.querySelector('.btn');
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        if (submitBtn && emailInput) {
            submitBtn.addEventListener('click', function(e) {
                e.preventDefault();
                const email = emailInput.value.trim();
                
                if (email && isValidEmail(email)) {
                    // Add loading state
                    const originalText = submitBtn.textContent;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';
                    submitBtn.disabled = true;
                    
                    setTimeout(() => {
                        showNotification('Thank you for subscribing! 📧', 'success');
                        emailInput.value = '';
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                    }, 1500);
                } else {
                    showNotification('Please enter a valid email address! ⚠️', 'warning');
                    emailInput.style.borderColor = '#ff6b6b';
                    setTimeout(() => {
                        emailInput.style.borderColor = '';
                    }, 2000);
                }
            });
            
            // Real-time email validation
            emailInput.addEventListener('input', function() {
                const email = this.value.trim();
                if (email && !isValidEmail(email)) {
                    this.style.borderColor = '#ff6b6b';
                } else {
                    this.style.borderColor = '';
                }
            });
        }
    }
    
    // Responsive carousel handling
    let resizeTimeout;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const newItemsPerView = window.innerWidth > 768 ? 4 : window.innerWidth > 480 ? 3 : 2;
            const newMaxSlides = Math.max(0, products.length - newItemsPerView);
            
            if (currentSlide > newMaxSlides) {
                currentSlide = newMaxSlides;
            }
            
            updateCarouselPosition();
            
            // Restart hero animations on resize for better mobile experience
            if (textAnimationInterval) {
                clearInterval(textAnimationInterval);
                setTimeout(() => {
                    startTextCycling();
                }, 100);
            }
            
            // Re-initialize 3D clothing animations
            setTimeout(() => {
                forceStart3DClothingAnimations();
            }, 200);
        }, 250);
    });
    
    // Enhanced touch/swipe support for carousel
    let touchStartX = 0;
    let touchEndX = 0;
    let touchStartY = 0;
    let touchEndY = 0;
    
    const carousel = document.querySelector('.carousel');
    if (carousel) {
        carousel.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });
        
        carousel.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            handleSwipe();
        }, { passive: true });
    }
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diffX = touchStartX - touchEndX;
        const diffY = Math.abs(touchStartY - touchEndY);
        
        // Only handle horizontal swipes
        if (Math.abs(diffX) > swipeThreshold && diffY < 100) {
            if (diffX > 0) {
                // Swiped left - next
                moveCarousel(1);
            } else {
                // Swiped right - previous
                moveCarousel(-1);
            }
        }
    }
    
    // Keyboard navigation for carousel
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            moveCarousel(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            moveCarousel(1);
        }
    });
    
    // Auto-play carousel with pause on hover
    let autoPlayInterval;
    
    function startAutoPlay() {
        autoPlayInterval = setInterval(() => {
            if (currentSlide >= maxSlides) {
                currentSlide = 0;
            } else {
                currentSlide++;
            }
            updateCarouselPosition();
        }, 6000);
    }
    
    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
        }
    }
    
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        startAutoPlay();
        carouselContainer.addEventListener('mouseenter', stopAutoPlay);
        carouselContainer.addEventListener('mouseleave', startAutoPlay);
        carouselContainer.addEventListener('touchstart', stopAutoPlay);
    }
    
    // Add hover effects for COD benefit cards
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Add shake animation for boundaries and cart float animation
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes cartFloat {
        0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        50% {
            opacity: 1;
            transform: translate(-50%, -70px) scale(1.2);
        }
        100% {
            opacity: 0;
            transform: translate(-50%, -100px) scale(0.8);
        }
    }
`;
document.head.appendChild(shakeStyle);

// Performance optimization: Lazy load images with intersection observer
function lazyLoadImages() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Add preload for critical hero images
const criticalImages = [
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=300&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop&crop=center'
];

criticalImages.forEach(src => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
});

// Clean up intervals when page is unloaded
window.addEventListener('beforeunload', function() {
    if (textAnimationInterval) {
        clearInterval(textAnimationInterval);
    }
});

// Debug function to check hero elements
function debugHeroElements() {
    console.log('=== HERO DEBUG ===');
    console.log('Clothing items:', document.querySelectorAll('.clothing-item').length);
    console.log('Text words:', document.querySelectorAll('.text-word').length);
    console.log('Hero section:', document.querySelector('.hero-redesigned'));
    console.log('Text container:', document.querySelector('.animated-text-container'));
    
    const clothingItems = document.querySelectorAll('.clothing-item');
    clothingItems.forEach((item, index) => {
        console.log(`Clothing ${index}:`, {
            display: getComputedStyle(item).display,
            visibility: getComputedStyle(item).visibility,
            opacity: getComputedStyle(item).opacity,
            animation: getComputedStyle(item).animation
        });
    });
}

// Call debug function after a delay
setTimeout(debugHeroElements, 1000);