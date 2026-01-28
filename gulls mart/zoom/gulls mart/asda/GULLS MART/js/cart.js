// Shopping Cart Management
let cart = JSON.parse(localStorage.getItem('gullsMartCart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('gullsMartCart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
    });
    
    // Update floating cart count if exists
    const floatingCartCount = document.getElementById('floating-cart-count');
    if (floatingCartCount) {
        floatingCartCount.textContent = totalItems;
        if (totalItems > 0) {
            floatingCartCount.style.animation = 'bounce 0.5s ease';
            setTimeout(() => {
                floatingCartCount.style.animation = '';
            }, 500);
        }
    }
}

// Add item to cart
function addToCart(productId, size = null) {
    const product = getProductById(productId);
    if (!product) {
        alert('Product not found!');
        return;
    }

    const cartItem = cart.find(item => 
        item.productId === productId && item.size === size
    );

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({
            productId: productId,
            size: size,
            quantity: 1
        });
    }

    saveCart();
    showCartNotification('Item added to cart!');
}

// Remove item from cart
function removeFromCart(productId, size = null) {
    cart = cart.filter(item => 
        !(item.productId === productId && item.size === size)
    );
    saveCart();
    
    // Reload cart page if on cart page
    if (window.location.pathname.includes('cart.html')) {
        location.reload();
    }
}

// Update item quantity in cart
function updateCartQuantity(productId, size, newQuantity) {
    const cartItem = cart.find(item => 
        item.productId === productId && item.size === size
    );

    if (cartItem) {
        if (newQuantity <= 0) {
            removeFromCart(productId, size);
        } else {
            cartItem.quantity = newQuantity;
            saveCart();
        }
    }
}

// Get cart items with product details
function getCartItems() {
    return cart.map(item => {
        const product = getProductById(item.productId);
        return {
            ...item,
            product: product
        };
    }).filter(item => item.product); // Filter out any items with missing products
}

// Calculate cart total
function getCartTotal() {
    return getCartItems().reduce((total, item) => {
        return total + (item.product.price * item.quantity);
    }, 0);
}

// Clear cart
function clearCart() {
    cart = [];
    saveCart();
}

// Show cart notification
function showCartNotification(message) {
    // Create notification element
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
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Add CSS animations for notification
if (!document.getElementById('cart-notification-styles')) {
    const style = document.createElement('style');
    style.id = 'cart-notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize cart count on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateCartCount);
} else {
    updateCartCount();
}
