# 🦅 Gulls Mart - E-Commerce Website

A modern, colorful, and trust-based e-commerce website for Gulls Mart, a physical stationery shop in Ichhra, Lahore.

## 🏪 About

Gulls Mart is a kids & school stationery store offering:
- School Uniforms
- Book Depot (School & college books)
- School Bags
- Stationery items (pens, copies, colors, geometry boxes, etc.)

## 🎯 Features

- ✅ **Cash on Delivery Only** - No online payment required
- ✅ **Physical Shop Address** - Clearly displayed for trust
- ✅ **Category-based Shopping** - Easy navigation by product type
- ✅ **Shopping Cart** - Add, remove, and update quantities
- ✅ **Responsive Design** - Works on all devices (mobile, tablet, desktop)
- ✅ **WhatsApp Integration** - Quick order via WhatsApp
- ✅ **Trust Badges** - COD badges and physical store verification
- ✅ **Modern UI** - Bright, friendly, kid-safe design

## 🎨 Design

- **Color Palette**: Blue, Yellow, Red, White
- **Fonts**: Nunito & Fredoka (rounded, easy-to-read)
- **Style**: Clean, organized, parent-friendly, child-attractive

## 📁 Project Structure

```
GULLS MART/
├── index.html          # Home page
├── shop.html           # Shop/Categories page
├── product.html        # Product detail page
├── cart.html           # Shopping cart
├── checkout.html       # Checkout (COD only)
├── about.html          # About Us page
├── contact.html        # Contact Us page
├── admin.html          # Admin Panel (Order Management)
├── css/
│   └── style.css      # Main stylesheet
└── js/
    ├── products.js    # Product data
    ├── cart.js        # Cart management
    ├── main.js        # Main functionality
    ├── shop.js        # Shop page logic
    ├── product-detail.js  # Product page logic
    ├── cart-page.js   # Cart page logic
    ├── checkout.js    # Checkout logic
    ├── contact.js     # Contact form logic
    └── admin.js        # Admin panel logic
```

## 🚀 Getting Started

1. **Open the website**: Simply open `index.html` in a web browser
2. **No server required**: This is a static website that works locally
3. **For production**: Upload all files to a web hosting service

## 📱 Pages Overview

### 1. Home Page (`index.html`)
- Hero banner with call-to-action
- Category cards (Books, Uniforms, Bags, Stationery)
- Why Choose Us section
- Featured products
- Trust badges

### 2. Shop Page (`shop.html`)
- Category filters
- Product grid
- Filter by category (Books, Uniforms, Bags, Stationery)

### 3. Product Detail Page (`product.html`)
- Product image and details
- Price and description
- Size selector (for uniforms)
- Stock status
- Add to cart button
- COD badge

### 4. Cart Page (`cart.html`)
- View all cart items
- Update quantities
- Remove items
- Order summary
- Proceed to checkout

### 5. Checkout Page (`checkout.html`)
- Delivery information form
- Order summary
- COD payment method (only option)
- Order confirmation

### 6. About Us Page (`about.html`)
- Store information
- Physical address
- Services offered
- Why choose Gulls Mart

### 7. Contact Us Page (`contact.html`)
- Shop address
- Phone numbers
- WhatsApp quick order button
- Contact form
- Google Maps location

### 8. Admin Panel (`admin.html`)
- View all orders
- Order statistics (Total, Pending, Confirmed, Revenue)
- Filter orders by status
- Update order status (Pending → Confirmed → Delivered)
- Contact customers (Call/WhatsApp)
- Cancel or delete orders

## 🔧 Customization

### Update Shop Information

1. **Phone Number**: Search for `+92 300 1234567` in all HTML files and replace
2. **WhatsApp Number**: Update WhatsApp links (search for `wa.me/923001234567`)
3. **Shop Owner WhatsApp** (for order notifications): 
   - Open `js/checkout.js`
   - Find line with `const shopOwnerPhone = '923001234567';`
   - Replace with your WhatsApp number (format: 923001234567 without + or spaces)
4. **Address**: Update address in footer and contact page

### Add/Edit Products

Edit `js/products.js` to add or modify products. Each product needs:
- `id`: Unique number
- `name`: Product name
- `category`: "books", "uniforms", "bags", or "stationery"
- `price`: Price in PKR
- `image`: Emoji or image path
- `description`: Product description
- `inStock`: true/false
- `sizes`: Array of sizes or null

### Change Colors

Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-blue: #2563eb;
    --primary-yellow: #fbbf24;
    --primary-red: #ef4444;
    /* ... */
}
```

## 💾 Data Storage

The website uses **localStorage** to store:
- Shopping cart items
- Orders (after checkout)
- Contact form messages

**Note**: In a production environment, you should replace localStorage with a backend server and database.

## 📦 Order Management

### How Shop Owner Gets Notified:

1. **WhatsApp Notification**: When a customer places an order, a WhatsApp message is automatically sent to the shop owner with:
   - Order ID
   - Customer details (name, phone, address)
   - Order items and quantities
   - Total amount
   - Payment method (COD)

2. **Admin Panel**: Shop owner can access `admin.html` to:
   - View all orders
   - See order statistics
   - Update order status (Pending → Confirmed → Delivered)
   - Contact customers directly (Call/WhatsApp)
   - Filter orders by status

### Order Status Flow:
- **Pending** (default) - New order received
- **Confirmed** - Shop owner confirmed the order
- **Delivered** - Order has been delivered
- **Cancelled** - Order cancelled

### Accessing Admin Panel:
Simply open `admin.html` in your browser. All orders are stored locally and can be viewed, updated, and managed from there.

## 📞 Contact Information

**Gulls Mart**
- Address: Shop #15, Ground Floor, Bashir Center, Ichhra, Lahore
- Phone: +92 300 1234567 (Update this)
- WhatsApp: +92 300 1234567 (Update this)

## 🛡️ Trust Features

- Physical shop address displayed prominently
- COD badges on all pages
- "No Online Payment Needed" messaging
- Real store verification
- Clear business information

## 📱 Mobile Responsive

The website is fully responsive and works on:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktops (1024px+)

## 🔄 Future Enhancements (Optional)

- Backend integration for order management
- Admin panel for order tracking
- SMS order confirmation
- Product image uploads
- Customer reviews
- Search functionality
- Order tracking system

## 📝 License

This website is created for Gulls Mart. All rights reserved.

---

**Note**: Remember to update phone numbers, WhatsApp links, and Google Maps embed URL before going live!
