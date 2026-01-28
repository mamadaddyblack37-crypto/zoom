// Main JavaScript for Gulls Mart

// Mobile menu toggle & global UI setup
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');

    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }

    // Register service worker for PWA / offline support
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(function (err) {
            console.error('Service worker registration failed', err);
        });
    }

    // Load featured products on home page
    if (document.getElementById('featured-products')) {
        loadFeaturedProducts();
    }

    // Initialize simple "database" defaults for admin in localStorage (only if not already set)
    if (!localStorage.getItem('gullsMartAdmin')) {
        const defaultAdmin = {
            username: 'admin',
            // NOTE: Plain text only for demo in static site – change this in real deployment
            password: '1234'
        };
        localStorage.setItem('gullsMartAdmin', JSON.stringify(defaultAdmin));
    }

    // Admin login modal wiring (home page and any page that includes the markup)
    const adminOpenBtn = document.getElementById('admin-login-open');
    const adminModal = document.getElementById('admin-login-modal');
    const adminCloseBtn = document.getElementById('admin-login-close');
    const adminForm = document.getElementById('admin-login-form');

    if (adminOpenBtn && adminModal) {
        adminOpenBtn.addEventListener('click', function () {
            adminModal.style.display = 'block';
        });
    }

    if (adminCloseBtn && adminModal) {
        adminCloseBtn.addEventListener('click', function () {
            adminModal.style.display = 'none';
        });
    }

    // Close admin modal when clicking outside
    if (adminModal) {
        window.addEventListener('click', function (event) {
            if (event.target === adminModal) {
                adminModal.style.display = 'none';
            }
        });
    }

    if (adminForm) {
        adminForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const formData = new FormData(adminForm);
            const username = formData.get('username');
            const password = formData.get('password');

            try {
                const stored = JSON.parse(localStorage.getItem('gullsMartAdmin')) || {};
                if (username === stored.username && password === stored.password) {
                    // Optionally mark admin as logged in
                    localStorage.setItem('gullsMartAdminLoggedIn', 'true');
                    window.location.href = 'admin.html';
                } else {
                    alert('Invalid admin credentials. Please try again.');
                }
            } catch (err) {
                alert('Admin login is not configured correctly.');
            }
        });
    }
});

// Generic toast notification helper (reuses cart styles if available)
function showAppNotification(message) {
    if (typeof showCartNotification === 'function') {
        showCartNotification(message);
        return;
    }
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #fbbf24 0%, #fcd34d 100%);
        color: #1e40af;
        padding: 1rem 2rem;
        border-radius: 12px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        font-weight: 600;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
        if (notification.parentNode) notification.parentNode.removeChild(notification);
    }, 2000);
}

// Load featured products
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const featuredProducts = getFeaturedProducts();
    
    if (featuredProducts.length === 0) {
        container.innerHTML = '<p>No products available at the moment.</p>';
        return;
    }

    container.innerHTML = featuredProducts.map(product => `
        <div class="product-card">
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">Rs. ${product.price}</p>
                <a href="product.html?id=${product.id}" class="btn btn-primary">View Details</a>
            </div>
        </div>
    `).join('');
}

// Smooth scroll for in-page anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // Allow empty or just "#" links to behave normally
        if (!href || href === '#') return;

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
