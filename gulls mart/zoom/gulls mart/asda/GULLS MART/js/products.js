// Products Data for Gulls Mart (base catalog built into the site)
const baseProducts = [
    // Books Category
    {
        id: 1,
        name: "Class 1 English Book",
        category: "books",
        price: 350,
        image: "📘",
        description: "Complete English textbook for Class 1 students. Includes colorful illustrations and engaging activities.",
        inStock: true,
        sizes: null
    },
    {
        id: 2,
        name: "Class 2 Math Book",
        category: "books",
        price: 380,
        image: "📘",
        description: "Mathematics textbook for Class 2 with exercises and practice problems.",
        inStock: true,
        sizes: null
    },
    {
        id: 3,
        name: "Class 5 Science Book",
        category: "books",
        price: 450,
        image: "📘",
        description: "Science textbook covering basic concepts for Class 5 students.",
        inStock: true,
        sizes: null
    },
    {
        id: 4,
        name: "Class 10 Physics Book",
        category: "books",
        price: 650,
        image: "📘",
        description: "Complete Physics textbook for Class 10 with solved examples.",
        inStock: true,
        sizes: null
    },
    {
        id: 5,
        name: "College Chemistry Book",
        category: "books",
        price: 850,
        image: "📘",
        description: "Advanced Chemistry book for college students.",
        inStock: true,
        sizes: null
    },
    {
        id: 6,
        name: "Urdu Qaida",
        category: "books",
        price: 200,
        image: "📘",
        description: "Basic Urdu learning book for beginners.",
        inStock: true,
        sizes: null
    },
    
    // Uniforms Category
    {
        id: 7,
        name: "Boys School Shirt",
        category: "uniforms",
        price: 1200,
        image: "👕",
        description: "High-quality cotton school shirt for boys. Available in multiple sizes.",
        inStock: true,
        sizes: ["Small", "Medium", "Large", "X-Large"]
    },
    {
        id: 8,
        name: "Girls School Shirt",
        category: "uniforms",
        price: 1100,
        image: "👕",
        description: "Comfortable school shirt for girls with proper fit.",
        inStock: true,
        sizes: ["Small", "Medium", "Large", "X-Large"]
    },
    {
        id: 9,
        name: "School Trousers",
        category: "uniforms",
        price: 1500,
        image: "👖",
        description: "Durable school trousers available in various sizes.",
        inStock: true,
        sizes: ["Small", "Medium", "Large", "X-Large"]
    },
    {
        id: 10,
        name: "School Skirt",
        category: "uniforms",
        price: 1000,
        image: "👗",
        description: "Comfortable school skirt for girls.",
        inStock: true,
        sizes: ["Small", "Medium", "Large"]
    },
    {
        id: 11,
        name: "School Tie",
        category: "uniforms",
        price: 250,
        image: "👔",
        description: "School tie matching uniform colors.",
        inStock: true,
        sizes: null
    },
    {
        id: 12,
        name: "School Blazer",
        category: "uniforms",
        price: 2500,
        image: "🧥",
        description: "Formal school blazer for special occasions.",
        inStock: true,
        sizes: ["Small", "Medium", "Large", "X-Large"]
    },
    
    // Bags Category
    {
        id: 13,
        name: "Cartoon School Bag",
        category: "bags",
        price: 1800,
        image: "🎒",
        description: "Colorful cartoon-themed school bag with multiple compartments.",
        inStock: true,
        sizes: null
    },
    {
        id: 14,
        name: "Sports Backpack",
        category: "bags",
        price: 2200,
        image: "🎒",
        description: "Durable sports-style backpack for school and outdoor activities.",
        inStock: true,
        sizes: null
    },
    {
        id: 15,
        name: "Classic School Bag",
        category: "bags",
        price: 1500,
        image: "🎒",
        description: "Traditional school bag with side pockets and main compartment.",
        inStock: true,
        sizes: null
    },
    {
        id: 16,
        name: "Wheeled School Bag",
        category: "bags",
        price: 3500,
        image: "🎒",
        description: "School bag with wheels for easy transportation.",
        inStock: true,
        sizes: null
    },
    {
        id: 17,
        name: "Mini Backpack",
        category: "bags",
        price: 1200,
        image: "🎒",
        description: "Small backpack perfect for younger students.",
        inStock: true,
        sizes: null
    },
    {
        id: 18,
        name: "Lunch Bag",
        category: "bags",
        price: 500,
        image: "🍱",
        description: "Insulated lunch bag to keep food fresh.",
        inStock: true,
        sizes: null
    },
    
    // Stationery Category
    {
        id: 19,
        name: "Ballpoint Pen Set (12 pcs)",
        category: "stationery",
        price: 150,
        image: "✏️",
        description: "Set of 12 quality ballpoint pens in assorted colors.",
        inStock: true,
        sizes: null
    },
    {
        id: 20,
        name: "Notebook Set (5 pcs)",
        category: "stationery",
        price: 300,
        image: "📓",
        description: "Set of 5 ruled notebooks, 80 pages each.",
        inStock: true,
        sizes: null
    },
    {
        id: 21,
        name: "Color Pencil Set (24 colors)",
        category: "stationery",
        price: 450,
        image: "🖍️",
        description: "Set of 24 colored pencils for art and drawing.",
        inStock: true,
        sizes: null
    },
    {
        id: 22,
        name: "Geometry Box",
        category: "stationery",
        price: 350,
        image: "📐",
        description: "Complete geometry box with compass, ruler, protractor, and more.",
        inStock: true,
        sizes: null
    },
    {
        id: 23,
        name: "Eraser Set",
        category: "stationery",
        price: 80,
        image: "🧹",
        description: "Set of 5 quality erasers.",
        inStock: true,
        sizes: null
    },
    {
        id: 24,
        name: "Sharpener & Eraser Combo",
        category: "stationery",
        price: 100,
        image: "✏️",
        description: "Sharpener and eraser combo pack.",
        inStock: true,
        sizes: null
    },
    {
        id: 25,
        name: "Watercolor Paint Set",
        category: "stationery",
        price: 600,
        image: "🎨",
        description: "12-color watercolor paint set with brush.",
        inStock: true,
        sizes: null
    },
    {
        id: 26,
        name: "Marker Set (10 pcs)",
        category: "stationery",
        price: 400,
        image: "🖊️",
        description: "Set of 10 permanent markers in various colors.",
        inStock: true,
        sizes: null
    },
    {
        id: 27,
        name: "Stapler with Staples",
        category: "stationery",
        price: 250,
        image: "📎",
        description: "Heavy-duty stapler with 1000 staples.",
        inStock: true,
        sizes: null
    },
    {
        id: 28,
        name: "Glue Stick (3 pcs)",
        category: "stationery",
        price: 120,
        image: "🧴",
        description: "Set of 3 glue sticks for craft projects.",
        inStock: true,
        sizes: null
    }
];

// ----- Admin / Custom Products "Database" (localStorage) -----

function getStoredAdminProducts() {
    try {
        const raw = localStorage.getItem('gullsMartAdminProducts');
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error('Failed to read admin products from storage', e);
        return [];
    }
}

function saveStoredAdminProducts(products) {
    localStorage.setItem('gullsMartAdminProducts', JSON.stringify(products || []));
}

// Per-product overrides (for editing base or admin products)
function getStoredProductOverrides() {
    try {
        const raw = localStorage.getItem('gullsMartProductOverrides');
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error('Failed to read product overrides from storage', e);
        return [];
    }
}

function saveStoredProductOverrides(overrides) {
    localStorage.setItem('gullsMartProductOverrides', JSON.stringify(overrides || []));
}

// Get merged list: base catalog + admin-created products, then apply overrides
function getAllProducts() {
    const adminProducts = getStoredAdminProducts();
    const overrides = getStoredProductOverrides();

    const all = [...baseProducts, ...adminProducts];

    if (overrides.length === 0) {
        return all;
    }

    return all.map(product => {
        const ov = overrides.find(o => o.id === product.id);
        if (!ov) return product;
        // Merge override fields on top of original product
        const { id, ...rest } = ov;
        return Object.assign({}, product, rest);
    });
}

// Helper to generate next product ID for admin-created products
function getNextProductId() {
    const all = getAllProducts();
    const maxId = all.reduce((max, p) => Math.max(max, p.id || 0), 0);
    return maxId + 1;
}

// Get product by ID (search in both base + custom)
function getProductById(id) {
    const numId = parseInt(id);
    return getAllProducts().find(product => product.id === numId);
}

// Get products by category (from combined list)
function getProductsByCategory(category) {
    const all = getAllProducts();
    if (category === 'all') {
        return all;
    }
    return all.filter(product => product.category === category);
}

// Get featured products (first 6 from combined list)
function getFeaturedProducts() {
    return getAllProducts().slice(0, 6);
}

// Unified helper for displaying product image (emoji or URL)
function getProductDisplayImage(product) {
    // If admin set a direct imageUrl, render an <img>
    if (product.imageUrl) {
        const safeUrl = String(product.imageUrl);
        return `<img src="${safeUrl}" alt="${product.name || 'Product'}" class="product-img-tag">`;
    }
    // Fallback to existing emoji/icon string
    if (product.image) {
        return product.image;
    }
    // Final fallback
    return '📦';
}
