// Product Detail Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Update floating cart count
    updateFloatingCartCount();
    
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (!productId) {
        document.getElementById('product-detail-content').innerHTML = `
            <div class="empty-state">
                <p>Product not found. <a href="shop.html">Browse all products</a></p>
            </div>
        `;
        return;
    }
    
    const product = getProductById(productId);
    
    if (!product) {
        document.getElementById('product-detail-content').innerHTML = `
            <div class="empty-state">
                <p>Product not found. <a href="shop.html">Browse all products</a></p>
            </div>
        `;
        return;
    }
    
    loadProductDetail(product);
});

// Update floating cart count
function updateFloatingCartCount() {
    const floatingCartCount = document.getElementById('floating-cart-count');
    if (floatingCartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        floatingCartCount.textContent = totalItems;
        
        // Add animation when count changes
        if (totalItems > 0) {
            floatingCartCount.style.animation = 'bounce 0.5s ease';
            setTimeout(() => {
                floatingCartCount.style.animation = '';
            }, 500);
        }
    }
}

function loadProductDetail(product) {
    const container = document.getElementById('product-detail-content');
    const categoryBreadcrumb = document.getElementById('product-category-breadcrumb');
    
    if (categoryBreadcrumb) {
        const categoryNames = {
            'books': 'Books',
            'uniforms': 'Uniforms',
            'bags': 'Bags',
            'stationery': 'Stationery'
        };
        categoryBreadcrumb.textContent = categoryNames[product.category] || 'Product';
    }
    
    let sizeSelectorHTML = '';
    if (product.sizes && product.sizes.length > 0) {
        sizeSelectorHTML = `
            <div class="size-selector">
                <label>Select Size:</label>
                <div class="size-options" id="size-options">
                    ${product.sizes.map(size => `
                        <button type="button" class="size-option" data-size="${size}">${size}</button>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    const stockStatusClass = product.inStock ? 'in-stock' : '';
    const stockStatusText = product.inStock ? '✓ In Stock' : '✗ Out of Stock';
    
    container.innerHTML = `
        <div class="product-detail-image" id="product-detail-image">${getProductDisplayImage(product)}</div>
        <div class="product-detail-info">
            <h1>${product.name}</h1>
            <p class="product-detail-price">Rs. ${product.price}</p>
            <div class="product-description">
                ${product.description}
            </div>
            ${sizeSelectorHTML}
            <div class="stock-status ${stockStatusClass}">
                <strong>${stockStatusText}</strong>
            </div>
            <div class="cod-badge">💰 Cash on Delivery Available</div>
            <button class="btn btn-primary btn-block" id="add-to-cart-btn" ${!product.inStock ? 'disabled' : ''}>
                ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>
            <a href="shop.html?category=${product.category}" class="btn btn-secondary btn-block" style="margin-top: 1rem;">
                Back to ${product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </a>
        </div>
    `;
    
    // Size selector functionality
    if (product.sizes && product.sizes.length > 0) {
        const sizeOptions = document.querySelectorAll('.size-option');
        let selectedSize = null;
        
        sizeOptions.forEach(option => {
            option.addEventListener('click', function() {
                sizeOptions.forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                selectedSize = this.dataset.size;
            });
        });
        
        // Add to cart button
        document.getElementById('add-to-cart-btn').addEventListener('click', function() {
            if (!product.inStock) return;
            
            if (product.sizes && product.sizes.length > 0 && !selectedSize) {
                alert('Please select a size first!');
                return;
            }
            
            addToCart(product.id, selectedSize);
            updateFloatingCartCount();
            
            // Animate button
            this.textContent = '✓ Added to Cart!';
            this.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            this.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.background = '';
                this.style.transform = '';
            }, 2000);
        });
    } else {
        // Add to cart button for products without sizes
        document.getElementById('add-to-cart-btn').addEventListener('click', function() {
            if (!product.inStock) return;
            
            addToCart(product.id);
            updateFloatingCartCount();
            
            // Animate button
            this.textContent = '✓ Added to Cart!';
            this.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            this.style.transform = 'scale(0.95)';
            
            setTimeout(() => {
                this.textContent = 'Add to Cart';
                this.style.background = '';
                this.style.transform = '';
            }, 2000);
        });
    }

    // Simple tap-to-zoom for product image (mobile-friendly)
    const imageEl = document.getElementById('product-detail-image');
    if (imageEl) {
        let zoomed = false;
        imageEl.addEventListener('click', function () {
            zoomed = !zoomed;
            if (zoomed) {
                this.style.transform = 'scale(1.6)';
                this.style.cursor = 'zoom-out';
            } else {
                this.style.transform = '';
                this.style.cursor = 'zoom-in';
            }
        });
    }
}
