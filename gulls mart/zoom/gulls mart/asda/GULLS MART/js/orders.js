// My Orders / Order Tracking Page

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

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('orders-search-form');
    const resultsContainer = document.getElementById('orders-results');

    if (!form || !resultsContainer) return;

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        const phoneRaw = (formData.get('phone') || '').toString().trim();
        const orderIdRaw = (formData.get('orderId') || '').toString().trim();

        if (!phoneRaw) {
            alert('Please enter the phone number you used at checkout.');
            return;
        }

        const orders = getAllOrders();
        const phoneNormalized = phoneRaw;

        let filtered = orders.filter(o => (o.phone || '').trim() === phoneNormalized);
        if (orderIdRaw) {
            filtered = filtered.filter(o => (o.orderId || '').toLowerCase() === orderIdRaw.toLowerCase());
        }

        if (filtered.length === 0) {
            resultsContainer.innerHTML = `
                <div class="empty-orders">
                    <div class="empty-orders-icon">📭</div>
                    <h3>No orders found</h3>
                    <p>Make sure you entered the same phone number you used when placing the order.</p>
                </div>
            `;
            return;
        }

        // Sort newest first
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

        resultsContainer.innerHTML = filtered.map(order => {
            const status = order.status || 'pending';
            const statusText = status.charAt(0).toUpperCase() + status.slice(1);
            const orderDate = order.date
                ? new Date(order.date).toLocaleString('en-PK', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })
                : '-';

            const statusBadgeClass =
                status === 'confirmed' ? 'status-confirmed' :
                status === 'delivered' ? 'status-delivered' :
                status === 'cancelled' ? 'status-cancelled' :
                'status-pending';

            return `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <div class="order-id">${order.orderId}</div>
                            <div class="order-date">${orderDate}</div>
                        </div>
                        <span class="order-status ${statusBadgeClass}">${statusText}</span>
                    </div>
                    <div class="order-details">
                        <div class="detail-item">
                            <span class="detail-label">Name:</span>
                            <span>${order.fullName || '-'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Phone:</span>
                            <span>${order.phone || '-'}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Address:</span>
                            <span>${order.address || ''}${order.city ? ', ' + order.city : ''}</span>
                        </div>
                    </div>
                    <div class="order-items">
                        <strong>Items:</strong>
                        ${(order.items || []).map(item => {
                            const sizeText = item.size ? ` (${item.size})` : '';
                            const lineTotal = item.product && item.product.price
                                ? item.product.price * item.quantity
                                : 0;
                            return `
                                <div class="order-item">
                                    <span>${item.product ? item.product.name : 'Item'}${sizeText} x${item.quantity}</span>
                                    <span>Rs. ${lineTotal}</span>
                                </div>
                            `;
                        }).join('')}
                        <div class="order-total">
                            Subtotal: Rs. ${order.subtotal} | Delivery: Rs. ${order.delivery} |
                            <strong>Total: Rs. ${order.total}</strong>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    });
}
);

