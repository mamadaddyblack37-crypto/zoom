// Admin Panel JavaScript

let currentFilter = 'all';
let adminEditingProductId = null;
let adminPendingImageDataUrl = null;

document.addEventListener('DOMContentLoaded', function() {
    // Orders section
    loadOrders();
    
    const filterButtons = document.querySelectorAll('.filter-status-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            filterButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter = this.dataset.status;
            loadOrders();
        });
    });

    // Products management section
    initAdminProducts();

    // Customers, reports, settings
    initAdminCustomers();
    initAdminReports();
    initStoreSettings();
});

// ========== ORDERS ==========

function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('gullsMartOrders')) || [];
    
    // Update statistics
    updateStatistics(orders);
    
    // Filter orders
    let filteredOrders = orders;
    if (currentFilter !== 'all') {
        filteredOrders = orders.filter(order => order.status === currentFilter);
    }
    
    // Sort by date (newest first)
    filteredOrders.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    // Display orders
    displayOrders(filteredOrders);
}

function updateStatistics(orders) {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => !o.status || o.status === 'pending').length;
    const confirmedOrders = orders.filter(o => o.status === 'confirmed').length;
    const totalRevenue = orders.reduce((sum, order) => {
        if (order.status !== 'cancelled') {
            return sum + order.total;
        }
        return sum;
    }, 0);
    
    document.getElementById('total-orders').textContent = totalOrders;
    document.getElementById('pending-orders').textContent = pendingOrders;
    document.getElementById('confirmed-orders').textContent = confirmedOrders;
    document.getElementById('total-revenue').textContent = `Rs. ${totalRevenue.toLocaleString()}`;
}

function displayOrders(orders) {
    const container = document.getElementById('orders-container');
    
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-orders">
                <div class="empty-orders-icon">📦</div>
                <h2>No orders found</h2>
                <p>Orders will appear here when customers place them.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = orders.map(order => {
        const status = order.status || 'pending';
        const statusClass = `status-${status}`;
        const statusText = status.charAt(0).toUpperCase() + status.slice(1);
        const orderDate = new Date(order.date).toLocaleString('en-PK', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <div class="order-id">${order.orderId}</div>
                        <div class="order-date">${orderDate}</div>
                    </div>
                    <span class="order-status ${statusClass}">${statusText}</span>
                </div>
                
                <div class="order-details">
                    <div class="detail-item">
                        <span class="detail-label">Customer:</span>
                        <span>${order.fullName}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Phone:</span>
                        <a href="tel:${order.phone}">${order.phone}</a>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Address:</span>
                        <span>${order.address}, ${order.city}</span>
                    </div>
                    ${order.notes ? `
                    <div class="detail-item">
                        <span class="detail-label">Notes:</span>
                        <span>${order.notes}</span>
                    </div>
                    ` : ''}
                </div>
                
                <div class="order-items">
                    <strong>Items:</strong>
                    ${order.items.map(item => {
                        const sizeText = item.size ? ` (${item.size})` : '';
                        const itemTotal = item.product.price * item.quantity;
                        return `
                            <div class="order-item">
                                <span>${item.product.name}${sizeText} x${item.quantity}</span>
                                <span>Rs. ${itemTotal}</span>
                            </div>
                        `;
                    }).join('')}
                    <div class="order-total">
                        Subtotal: Rs. ${order.subtotal} | Delivery: Rs. ${order.delivery} | 
                        <strong>Total: Rs. ${order.total}</strong>
                    </div>
                </div>
                
                <div class="order-actions">
                    ${status === 'pending' ? `
                        <button class="btn btn-success btn-small" onclick="updateOrderStatus('${order.orderId}', 'confirmed')">
                            ✓ Confirm Order
                        </button>
                        <button class="btn btn-info btn-small" onclick="contactCustomer('${order.phone}', '${order.orderId}')">
                            📞 Call Customer
                        </button>
                        <button class="btn btn-info btn-small" onclick="whatsappCustomer('${order.phone}', '${order.orderId}')">
                            💬 WhatsApp
                        </button>
                    ` : ''}
                    ${status === 'confirmed' ? `
                        <button class="btn btn-success btn-small" onclick="updateOrderStatus('${order.orderId}', 'delivered')">
                            ✓ Mark as Delivered
                        </button>
                        <button class="btn btn-info btn-small" onclick="contactCustomer('${order.phone}', '${order.orderId}')">
                            📞 Call Customer
                        </button>
                    ` : ''}
                    ${status !== 'cancelled' && status !== 'delivered' ? `
                        <button class="btn btn-secondary btn-small" onclick="updateOrderStatus('${order.orderId}', 'cancelled')">
                            ✗ Cancel Order
                        </button>
                    ` : ''}
                    ${status === 'cancelled' ? `
                        <button class="btn btn-secondary btn-small" onclick="deleteOrder('${order.orderId}')">
                            🗑️ Delete Order
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const orders = JSON.parse(localStorage.getItem('gullsMartOrders')) || [];
    const orderIndex = orders.findIndex(o => o.orderId === orderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        if (newStatus === 'confirmed' || newStatus === 'delivered') {
            orders[orderIndex].statusUpdatedAt = new Date().toISOString();
        }
        localStorage.setItem('gullsMartOrders', JSON.stringify(orders));
        loadOrders();
        
        // Show notification
        alert(`Order ${orderId} status updated to ${newStatus.charAt(0).toUpperCase() + newStatus.slice(1)}`);
    }
}

function contactCustomer(phone, orderId) {
    window.location.href = `tel:${phone}`;
}

function whatsappCustomer(phone, orderId) {
    // Remove any non-digit characters and ensure it starts with country code
    const cleanPhone = phone.replace(/\D/g, '');
    const whatsappPhone = cleanPhone.startsWith('92') ? cleanPhone : '92' + cleanPhone;
    
    const message = `Hello! This is Gulls Mart regarding your order ${orderId}. How can we assist you?`;
    window.open(`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`, '_blank');
}

function deleteOrder(orderId) {
    if (confirm('Are you sure you want to delete this order? This action cannot be undone.')) {
        const orders = JSON.parse(localStorage.getItem('gullsMartOrders')) || [];
        const filteredOrders = orders.filter(o => o.orderId !== orderId);
        localStorage.setItem('gullsMartOrders', JSON.stringify(filteredOrders));
        loadOrders();
        alert('Order deleted successfully');
    }
}

// ========== PRODUCTS MANAGEMENT ==========

function initAdminProducts() {
    const form = document.getElementById('admin-product-form');
    const container = document.getElementById('admin-products-container');
    const fileInput = document.getElementById('product-image-file');

    if (!form || !container) return;

    // Handle local file -> data URL for image
    if (fileInput) {
        fileInput.addEventListener('change', function () {
            const file = this.files && this.files[0];
            if (!file) {
                adminPendingImageDataUrl = null;
                return;
            }
            const reader = new FileReader();
            reader.onload = function (e) {
                adminPendingImageDataUrl = e.target.result;
            };
            reader.readAsDataURL(file);
        });
    }

    // Initial render
    renderAdminProducts();

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        const name = (formData.get('name') || '').toString().trim();
        const category = (formData.get('category') || '').toString().trim();
        const price = parseInt(formData.get('price'), 10) || 0;
        const imageUrlText = (formData.get('imageUrl') || '').toString().trim();
        const description = (formData.get('description') || '').toString().trim();
        const sizesRaw = (formData.get('sizes') || '').toString();
        const inStock = formData.get('inStock') === 'on';

        if (!name || !category || !price) {
            alert('Please fill in at least name, category and price.');
            return;
        }

        let sizes = null;
        if (sizesRaw.trim()) {
            sizes = sizesRaw.split(',').map(s => s.trim()).filter(Boolean);
            if (sizes.length === 0) {
                sizes = null;
            }
        }
        
        // Decide image source: local file (data URL) takes priority, then URL input
        let finalImageUrl = adminPendingImageDataUrl || imageUrlText || null;

        if (adminEditingProductId === null) {
            // Create NEW product (always as admin product)
            const newProduct = {
                id: getNextProductId(),
                name,
                category,
                price,
                description,
                imageUrl: finalImageUrl,
                inStock,
                sizes
            };

            const existing = getStoredAdminProducts();
            existing.push(newProduct);
            saveStoredAdminProducts(existing);
        } else {
            // EDIT existing product (base or admin) via overrides
            const overrides = getStoredProductOverrides();
            const index = overrides.findIndex(o => o.id === adminEditingProductId);
            const overrideData = {
                id: adminEditingProductId,
                name,
                category,
                price,
                description,
                imageUrl: finalImageUrl,
                inStock,
                sizes
            };
            if (index === -1) {
                overrides.push(overrideData);
            } else {
                overrides[index] = overrideData;
            }
            saveStoredProductOverrides(overrides);
        }

        // Reset editing state and form
        adminEditingProductId = null;
        adminPendingImageDataUrl = null;
        form.reset();
        const stockCheckbox = document.getElementById('product-instock');
        if (stockCheckbox) stockCheckbox.checked = true;
        if (fileInput) fileInput.value = '';

        renderAdminProducts();
        alert('Product saved. It is now visible on the shop pages.');
    });
}

function renderAdminProducts() {
    const container = document.getElementById('admin-products-container');
    if (!container) return;
    
    const products = getAllProducts();

    if (products.length === 0) {
        container.innerHTML = `
            <div class="empty-orders">
                <div class="empty-orders-icon">📦</div>
                <h3>No custom products yet</h3>
                <p>Add products using the form on the left.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = products.map(p => `
        <div class="admin-product-card">
            <div class="admin-product-thumb">
                ${getProductDisplayImage(p)}
            </div>
            <div class="admin-product-meta">
                <h4>${p.name}</h4>
                <p>
                    Category: ${p.category} • Price: Rs. ${p.price}
                    ${p.inStock ? '• In stock' : '• Out of stock'}
                </p>
            </div>
            <div class="admin-product-actions">
                <button class="btn btn-info btn-small" onclick="startEditProduct(${p.id})">Edit</button>
                <button class="btn btn-secondary btn-small" onclick="deleteAdminProduct(${p.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

function deleteAdminProduct(id) {
    if (!confirm('Delete this product?')) return;

    // Remove from admin products (if it exists there)
    const existingAdmin = getStoredAdminProducts();
    const newAdmin = existingAdmin.filter(p => p.id !== id);
    saveStoredAdminProducts(newAdmin);

    // Also remove any overrides for this id
    const overrides = getStoredProductOverrides();
    const newOverrides = overrides.filter(o => o.id !== id);
    saveStoredProductOverrides(newOverrides);

    renderAdminProducts();
}

function startEditProduct(id) {
    const form = document.getElementById('admin-product-form');
    const fileInput = document.getElementById('product-image-file');
    if (!form) return;

    const product = getProductById(id);
    if (!product) {
        alert('Product not found.');
        return;
    }

    adminEditingProductId = id;
    adminPendingImageDataUrl = null;
    if (fileInput) fileInput.value = '';

    form.querySelector('#product-name').value = product.name || '';
    form.querySelector('#product-category').value = product.category || 'books';
    form.querySelector('#product-price').value = product.price || '';
    form.querySelector('#product-image-url').value = product.imageUrl || '';
    form.querySelector('#product-description').value = product.description || '';

    const sizesField = form.querySelector('#product-sizes');
    if (sizesField) {
        sizesField.value = Array.isArray(product.sizes) ? product.sizes.join(', ') : '';
    }

    const stockCheckbox = form.querySelector('#product-instock');
    if (stockCheckbox) {
        stockCheckbox.checked = product.inStock !== false;
    }
}

// ========== CUSTOMERS, REPORTS & SETTINGS ==========

function getAllOrders() {
    try {
        const raw = localStorage.getItem('gullsMartOrders');
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error('Failed to read orders from storage', e);
        return [];
    }
}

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

function saveStoreSettings(settings) {
    const safe = {
        storeName: settings.storeName || 'Gulls Mart',
        deliveryFee: typeof settings.deliveryFee === 'number' ? settings.deliveryFee : 200,
        shopOwnerPhone: settings.shopOwnerPhone || '923228440395',
        codEnabled: settings.codEnabled !== false
    };
    localStorage.setItem('gullsMartStoreSettings', JSON.stringify(safe));
}

function initAdminCustomers() {
    const container = document.getElementById('admin-customers-container');
    if (!container) return;

    const orders = getAllOrders();
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-orders">
                <div class="empty-orders-icon">👥</div>
                <h3>No customers yet</h3>
                <p>Customers will appear after they place orders.</p>
            </div>
        `;
        return;
    }

    const customersByPhone = {};
    orders.forEach(order => {
        const phone = order.phone || 'Unknown';
        if (!customersByPhone[phone]) {
            customersByPhone[phone] = {
                phone,
                name: order.fullName || 'Unknown',
                city: order.city || '',
                totalOrders: 0,
                totalSpent: 0,
                lastOrderDate: null
            };
        }
        const c = customersByPhone[phone];
        c.totalOrders += 1;
        c.totalSpent += order.total || 0;
        const orderDate = order.date ? new Date(order.date) : null;
        if (orderDate && (!c.lastOrderDate || orderDate > c.lastOrderDate)) {
            c.lastOrderDate = orderDate;
        }
    });

    const customers = Object.values(customersByPhone).sort((a, b) => b.totalSpent - a.totalSpent);

    container.innerHTML = `
        <table class="admin-table">
            <thead>
                <tr>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Orders</th>
                    <th>Total Spent</th>
                    <th>Last Order</th>
                </tr>
            </thead>
            <tbody>
                ${customers.map(c => `
                    <tr>
                        <td>${c.name}</td>
                        <td><a href="tel:${c.phone}">${c.phone}</a></td>
                        <td>${c.city || '-'}</td>
                        <td>${c.totalOrders}</td>
                        <td>Rs. ${c.totalSpent.toLocaleString()}</td>
                        <td>${c.lastOrderDate ? c.lastOrderDate.toLocaleDateString('en-PK') : '-'}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
        <p class="admin-help-text">
            Tip: Tap on the phone number to quickly call a customer from your mobile.
        </p>
    `;
}

function initAdminReports() {
    const container = document.getElementById('admin-reports-container');
    if (!container) return;

    const orders = getAllOrders();
    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-orders">
                <div class="empty-orders-icon">📊</div>
                <h3>No data yet</h3>
                <p>Reports will appear after customers place orders.</p>
            </div>
        `;
        return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    let todayRevenue = 0;
    let todayOrders = 0;
    const revenueByDay = {};
    const categoryTotals = {};

    orders.forEach(order => {
        const date = order.date ? new Date(order.date) : null;
        const dateKey = date ? order.date.slice(0, 10) : 'unknown';
        const total = order.total || 0;

        if (dateKey === todayStr) {
            todayOrders += 1;
            todayRevenue += total;
        }

        if (!revenueByDay[dateKey]) {
            revenueByDay[dateKey] = 0;
        }
        revenueByDay[dateKey] += total;

        if (Array.isArray(order.items)) {
            order.items.forEach(item => {
                const category = item.product && item.product.category ? item.product.category : 'other';
                if (!categoryTotals[category]) {
                    categoryTotals[category] = 0;
                }
                categoryTotals[category] += item.product.price * item.quantity;
            });
        }
    });

    const recentDays = Object.entries(revenueByDay)
        .filter(([day]) => day !== 'unknown')
        .sort((a, b) => a[0] < b[0] ? 1 : -1)
        .slice(0, 7);

    const topCategories = Object.entries(categoryTotals)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 4);

    container.innerHTML = `
        <div class="admin-stats" style="margin-bottom:1rem;">
            <div class="stat-card">
                <div class="stat-number">${todayOrders}</div>
                <div class="stat-label">Orders Today</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">Rs. ${todayRevenue.toLocaleString()}</div>
                <div class="stat-label">Today Revenue (COD)</div>
            </div>
        </div>

        <h3 style="margin-top:0.5rem;">Last 7 Days</h3>
        <table class="admin-table" style="margin-top:0.5rem;">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Revenue</th>
                </tr>
            </thead>
            <tbody>
                ${recentDays.map(([day, amount]) => `
                    <tr>
                        <td>${day}</td>
                        <td>Rs. ${amount.toLocaleString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>

        <h3 style="margin-top:1rem;">Top Categories</h3>
        <table class="admin-table" style="margin-top:0.5rem;">
            <thead>
                <tr>
                    <th>Category</th>
                    <th>Revenue</th>
                </tr>
            </thead>
            <tbody>
                ${topCategories.map(([cat, amount]) => `
                    <tr>
                        <td>${cat}</td>
                        <td>Rs. ${amount.toLocaleString()}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function initStoreSettings() {
    const form = document.getElementById('store-settings-form');
    if (!form) return;

    const settings = getStoreSettings();

    const nameInput = document.getElementById('store-name');
    const deliveryInput = document.getElementById('delivery-fee');
    const phoneInput = document.getElementById('owner-whatsapp');
    const codCheckbox = document.getElementById('cod-enabled');

    if (nameInput) nameInput.value = settings.storeName || '';
    if (deliveryInput) deliveryInput.value = settings.deliveryFee != null ? settings.deliveryFee : '';
    if (phoneInput) phoneInput.value = settings.shopOwnerPhone || '';
    if (codCheckbox) codCheckbox.checked = settings.codEnabled !== false;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const newSettings = {
            storeName: nameInput ? nameInput.value.trim() : settings.storeName,
            deliveryFee: deliveryInput ? (parseInt(deliveryInput.value, 10) || 0) : settings.deliveryFee,
            shopOwnerPhone: phoneInput ? phoneInput.value.trim() : settings.shopOwnerPhone,
            codEnabled: codCheckbox ? codCheckbox.checked : settings.codEnabled
        };

        saveStoreSettings(newSettings);
        alert('Store settings saved. New orders will use these values.');
    });
}
