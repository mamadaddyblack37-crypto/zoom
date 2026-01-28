// Cart Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    updateCartSummary();
});

function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (!cartItemsContainer) return;
    
    const cartItems = getCartItems();
    
    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h2>Your cart is empty</h2>
                <p>Add some products to your cart to continue shopping.</p>
                <a href="shop.html" class="btn btn-primary" style="margin-top: 1rem;">Start Shopping</a>
            </div>
        `;
        if (checkoutBtn) {
            checkoutBtn.style.display = 'none';
        }
        return;
    }
    
    if (checkoutBtn) {
        checkoutBtn.style.display = 'block';
    }
    
    cartItemsContainer.innerHTML = cartItems.map(item => {
        const sizeText = item.size ? ` (Size: ${item.size})` : '';
        
        return `
            <div class="cart-item">
                <div class="cart-item-image">${getProductDisplayImage(item.product)}</div>
                <div class="cart-item-info">
                    <h3 class="cart-item-name">${item.product.name}${sizeText}</h3>
                    <p class="cart-item-price">Rs. ${item.product.price} each</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.productId}, '${item.size || ''}', ${item.quantity - 1})">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.productId}, '${item.size || ''}', ${item.quantity + 1})">+</button>
                        <button class="remove-btn" onclick="removeItem(${item.productId}, '${item.size || ''}')">Remove</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function updateQuantity(productId, size, newQuantity) {
    updateCartQuantity(productId, size === '' ? null : size, newQuantity);
    loadCartItems();
    updateCartSummary();
}

function removeItem(productId, size) {
    if (confirm('Remove this item from cart?')) {
        removeFromCart(productId, size === '' ? null : size);
        loadCartItems();
        updateCartSummary();
    }
}

function updateCartSummary() {
    const settings = (function () {
        try {
            const raw = localStorage.getItem('gullsMartStoreSettings');
            if (!raw) {
                return { deliveryFee: 200 };
            }
            const parsed = JSON.parse(raw);
            return {
                deliveryFee: typeof parsed.deliveryFee === 'number' ? parsed.deliveryFee : 200
            };
        } catch (e) {
            console.error('Failed to read store settings from storage', e);
            return { deliveryFee: 200 };
        }
    })();

    const subtotal = getCartTotal();
    const delivery = settings.deliveryFee;
    const total = subtotal + delivery;
    
    const subtotalElement = document.getElementById('cart-subtotal');
    const totalElement = document.getElementById('cart-total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `Rs. ${subtotal}`;
    }
    
    if (totalElement) {
        totalElement.textContent = `Rs. ${total}`;
    }
}
