// Shop Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const productsGrid = document.getElementById('products-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const emptyState = document.getElementById('empty-state');
    const searchInput = document.getElementById('product-search');
    
    // Get category from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    
    // Set initial state
    let currentCategory = categoryParam || 'all';
    let currentSearch = '';
    
    // Activate filter button based on URL
    filterButtons.forEach(btn => {
        if (btn.dataset.category === currentCategory) {
            btn.classList.add('active');
        }
    });
    
    // Load products
    loadProducts(currentCategory, currentSearch);
    
    // Filter button event listeners
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            currentCategory = this.dataset.category;
            loadProducts(currentCategory, currentSearch);
        });
    });

    // Search input (simple real-time filter)
    if (searchInput) {
        searchInput.addEventListener('input', function () {
            currentSearch = this.value.toLowerCase().trim();
            loadProducts(currentCategory, currentSearch);
        });
    }
});

function loadProducts(category, searchTerm) {
    const productsGrid = document.getElementById('products-grid');
    const emptyState = document.getElementById('empty-state');
    
    if (!productsGrid) return;
    
    const productsRaw = getProductsByCategory(category);
    const query = (searchTerm || '').toLowerCase().trim();
    const products = query
        ? productsRaw.filter(p => {
            const name = (p.name || '').toLowerCase();
            const desc = (p.description || '').toLowerCase();
            return name.includes(query) || desc.includes(query);
        })
        : productsRaw;
    
    if (products.length === 0) {
        productsGrid.style.display = 'none';
        if (emptyState) {
            emptyState.style.display = 'block';
        }
        return;
    }
    
    productsGrid.style.display = 'grid';
    if (emptyState) {
        emptyState.style.display = 'none';
    }
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${getProductDisplayImage(product)}</div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">Rs. ${product.price}</p>
                <div class="product-card-actions">
                    <a href="product.html?id=${product.id}" class="btn btn-secondary">View Details</a>
                    <button class="btn btn-primary product-card-add" type="button" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');

    // Wire up add-to-cart buttons (works well on mobile taps)
    productsGrid.querySelectorAll('.product-card-add').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = this.getAttribute('data-product-id');
            if (!id) return;
            addToCart(parseInt(id, 10));
        });
    });
}
