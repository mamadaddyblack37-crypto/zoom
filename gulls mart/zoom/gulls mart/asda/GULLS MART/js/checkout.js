// Checkout Page JavaScript

function getStoreSettings() {
    try {
        const raw = localStorage.getItem('gullsMartStoreSettings');
        if (!raw) {
            return {
                storeName: 'Gulls Mart',
                deliveryFee: 200,
                shopOwnerPhone: '923228440395',
                codEnabled: true
            };
        }
        const parsed = JSON.parse(raw);
        return {
            storeName: parsed.storeName || 'Gulls Mart',
            deliveryFee: typeof parsed.deliveryFee === 'number' ? parsed.deliveryFee : 200,
            shopOwnerPhone: parsed.shopOwnerPhone || '923228440395',
            codEnabled: parsed.codEnabled !== false
        };
    } catch (e) {
        console.error('Failed to read store settings from storage', e);
        return {
            storeName: 'Gulls Mart',
            deliveryFee: 200,
            shopOwnerPhone: '923228440395',
            codEnabled: true
        };
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadCheckoutItems();
    updateCheckoutSummary();
    
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        // Prefill from saved profile if available
        const savedProfileRaw = localStorage.getItem('gullsMartUserProfile');
        if (savedProfileRaw) {
            try {
                const profile = JSON.parse(savedProfileRaw);
                if (profile) {
                    const fullNameInput = document.getElementById('full-name');
                    const phoneInput = document.getElementById('phone');
                    const addressInput = document.getElementById('address');
                    const cityInput = document.getElementById('city');
                    if (fullNameInput && profile.fullName) fullNameInput.value = profile.fullName;
                    if (phoneInput && profile.phone) phoneInput.value = profile.phone;
                    if (addressInput && profile.address) addressInput.value = profile.address;
                    if (cityInput && profile.city) cityInput.value = profile.city;
                }
            } catch (e) {
                console.error('Failed to parse saved user profile', e);
            }
        }

        // Optional: attach basic location data (if user allows)
        const cityInput = document.getElementById('city');
        if (cityInput && 'geolocation' in navigator) {
            cityInput.addEventListener('focus', function once() {
                cityInput.removeEventListener('focus', once);
                navigator.geolocation.getCurrentPosition(
                    function (pos) {
                        try {
                            const coords = {
                                lat: pos.coords.latitude,
                                lng: pos.coords.longitude
                            };
                            localStorage.setItem('gullsMartLastLocation', JSON.stringify(coords));
                        } catch (e) {
                            console.error('Failed to store location', e);
                        }
                    },
                    function () {
                        // ignore errors – city will still work manually
                    }
                );
            });
        }

        checkoutForm.addEventListener('submit', handleCheckout);
    }
    
    const closeModal = document.querySelector('.close-modal');
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            document.getElementById('order-modal').style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('order-modal');
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // Check if cart is empty
    const cartItems = getCartItems();
    if (cartItems.length === 0) {
        window.location.href = 'cart.html';
    }
});

function loadCheckoutItems() {
    const checkoutItemsContainer = document.getElementById('checkout-items');
    if (!checkoutItemsContainer) return;
    
    const cartItems = getCartItems();
    
    checkoutItemsContainer.innerHTML = cartItems.map(item => {
        const sizeText = item.size ? ` (Size: ${item.size})` : '';
        const itemTotal = item.product.price * item.quantity;
        
        return `
            <div class="summary-row">
                <span>${item.product.name}${sizeText} x${item.quantity}</span>
                <span>Rs. ${itemTotal}</span>
            </div>
        `;
    }).join('');
}

function updateCheckoutSummary() {
    const settings = getStoreSettings();
    const subtotal = getCartTotal();
    const delivery = settings.deliveryFee;
    const total = subtotal + delivery;
    
    const subtotalElement = document.getElementById('checkout-subtotal');
    const totalElement = document.getElementById('checkout-total');
    
    if (subtotalElement) {
        subtotalElement.textContent = `Rs. ${subtotal}`;
    }
    
    if (totalElement) {
        totalElement.textContent = `Rs. ${total}`;
    }
}

function handleCheckout(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const settings = getStoreSettings();
    const deliveryFee = settings.deliveryFee;
    const orderData = {
        fullName: formData.get('fullName'),
        phone: formData.get('phone'),
        address: formData.get('address'),
        city: formData.get('city'),
        notes: formData.get('notes'),
        items: getCartItems(),
        subtotal: getCartTotal(),
        delivery: deliveryFee,
        total: getCartTotal() + deliveryFee,
        orderId: generateOrderId(),
        date: new Date().toISOString()
    };
    
    // Optionally remember customer details on this device (lightweight "registration")
    const remember = formData.get('rememberDetails') === 'on';
    if (remember && orderData.phone) {
        const profileToSave = {
            fullName: orderData.fullName,
            phone: orderData.phone,
            address: orderData.address,
            city: orderData.city
        };
        localStorage.setItem('gullsMartUserProfile', JSON.stringify(profileToSave));
    }

    // Save order to localStorage (in a real app, this would be sent to a server)
    const orders = JSON.parse(localStorage.getItem('gullsMartOrders')) || [];
    orders.push(orderData);
    localStorage.setItem('gullsMartOrders', JSON.stringify(orders));
    
    // Clear cart
    clearCart();
    
    // Show success modal
    const modal = document.getElementById('order-modal');
    const orderIdElement = document.getElementById('order-id');
    
    if (orderIdElement) {
        orderIdElement.textContent = orderData.orderId;
    }
    
    if (modal) {
        modal.style.display = 'block';
    }
    
    // Send WhatsApp notification to shop owner
    sendOrderNotification(orderData);

    if (typeof showAppNotification === 'function') {
        showAppNotification('Your order has been placed successfully!');
    }
}

function generateOrderId() {
    return 'GM-' + Date.now().toString().slice(-8) + '-' + Math.random().toString(36).substr(2, 4).toUpperCase();
}

function sendOrderNotification(orderData) {
    const settings = getStoreSettings();
    // Shop owner's WhatsApp number
    const shopOwnerPhone = settings.shopOwnerPhone; // Format: 923001234567 (without + or spaces)
    
    // Format order items
    const itemsList = orderData.items.map(item => {
        const sizeText = item.size ? ` (${item.size})` : '';
        return `• ${item.product.name}${sizeText} x${item.quantity} = Rs. ${item.product.price * item.quantity}`;
    }).join('\n');
    
    // Create WhatsApp message
    const whatsappMessage = `🦅 *NEW ORDER - GULLS MART*

📦 *Order ID:* ${orderData.orderId}
👤 *Customer:* ${orderData.fullName}
📞 *Phone:* ${orderData.phone}
📍 *Address:* ${orderData.address}, ${orderData.city}
${orderData.notes ? `📝 *Notes:* ${orderData.notes}\n` : ''}
🛒 *Items:*
${itemsList}

💰 *Subtotal:* Rs. ${orderData.subtotal}
🚚 *Delivery:* Rs. ${orderData.delivery}
💵 *Total:* Rs. ${orderData.total}

💳 *Payment:* Cash on Delivery

View order in admin panel: admin.html`;

    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/${shopOwnerPhone}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
    
    // Also show notification to customer
    console.log('Order notification sent to shop owner via WhatsApp');
}
