// Dummy Product Data
const products = {
    fashion: [
        { id: 'f1', name: 'Premium Silk Dress', price: 120, img: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500&q=80', category: 'Fashion' },
        { id: 'f2', name: 'Vintage Leather Jacket', price: 250, img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80', category: 'Fashion' },
        { id: 'f3', name: 'Designer Summer Shirt', price: 85, img: 'https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=500&q=80', category: 'Fashion' },
        { id: 'f4', name: 'Classic Denim Jeans', price: 95, img: 'https://images.unsplash.com/photo-1542272604-780c96852d62?w=500&q=80', category: 'Fashion' },
    ],
    shoes: [
        { id: 's1', name: 'Urban Run Sneakers', price: 140, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', category: 'Shoes' },
        { id: 's2', name: 'Formal Oxford Shoes', price: 180, img: 'https://images.unsplash.com/photo-1614252209344-0c46fcf851be?w=500&q=80', category: 'Shoes' },
        { id: 's3', name: 'Casual Loafers', price: 110, img: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&q=80', category: 'Shoes' },
        { id: 's4', name: 'High-Top Boots', price: 210, img: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&q=80', category: 'Shoes' },
    ],
    perfumes: [
        { id: 'p1', name: 'Midnight Bloom Eau de Parfum', price: 150, img: 'https://images.unsplash.com/photo-1594035910387-bea477215286?w=500&q=80', category: 'Perfume' },
        { id: 'p2', name: 'Oceanic Breeze Cologne', price: 90, img: 'https://images.unsplash.com/photo-1582211594533-268f4f1edcb9?w=500&q=80', category: 'Perfume' },
        { id: 'p3', name: 'Oud Wood Essence', price: 320, img: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=500&q=80', category: 'Perfume' },
        { id: 'p4', name: 'Vanilla Velvet', price: 110, img: 'https://images.unsplash.com/photo-1595532585465-350711cc316a?w=500&q=80', category: 'Perfume' },
    ],
    watches: [
        { id: 'w1', name: 'Chronograph Executive', price: 850, img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500&q=80', category: 'Watches' },
        { id: 'w2', name: 'Minimalist Silver Timepiece', price: 340, img: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&q=80', category: 'Watches' },
        { id: 'w3', name: 'Smart Fitness Tracker', price: 299, img: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500&q=80', category: 'Watches' },
        { id: 'w4', name: 'Rose Gold Classic', price: 420, img: 'https://images.unsplash.com/photo-1623998021450-85c29c644e0d?w=500&q=80', category: 'Watches' },
    ],
    beauty: [
        { id: 'b1', name: 'Hydrating Face Serum', price: 45, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&q=80', category: 'Beauty' },
        { id: 'b2', name: 'Matte Lipstick Set', price: 65, img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&q=80', category: 'Beauty' },
        { id: 'b3', name: 'Organic Body Butter', price: 30, img: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500&q=80', category: 'Beauty' },
        { id: 'b4', name: 'Revitalizing Night Cream', price: 55, img: 'https://images.unsplash.com/photo-1556228578-8d4e92ebef2e?w=500&q=80', category: 'Beauty' },
    ],
    crockery: [
        { id: 'c1', name: 'Ceramic Dinner Set (16 Piece)', price: 120, img: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=500&q=80', category: 'Crockery' },
        { id: 'c2', name: 'Crystal Wine Glasses (Set of 4)', price: 85, img: 'https://images.unsplash.com/photo-1582239120610-ea01b96a9ce7?w=500&q=80', category: 'Crockery' },
        { id: 'c3', name: 'Handcrafted Clay Teapot', price: 40, img: 'https://images.unsplash.com/photo-1576404289047-98317a3a80f0?w=500&q=80', category: 'Crockery' },
        { id: 'c4', name: 'Marble Serving Tray', price: 60, img: 'https://images.unsplash.com/photo-1622325327299-4d6cbdb3c57a?w=500&q=80', category: 'Crockery' },
    ],
    daily: [
        { id: 'd1', name: 'Essential Cotton T-Shirt', price: 25, img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80', category: 'Daily Wear' },
        { id: 'd2', name: 'Comfort Lounge Joggers', price: 45, img: 'https://images.unsplash.com/photo-1556821840-02aeb6b107e9?w=500&q=80', category: 'Daily Wear' },
        { id: 'd3', name: 'Everyday Canvas Tote Bag', price: 35, img: 'https://images.unsplash.com/photo-1597404294360-feeeda04612e?w=500&q=80', category: 'Daily Wear' },
        { id: 'd4', name: 'Thermal Cozy Socks (3 Pack)', price: 18, img: 'https://images.unsplash.com/photo-1586350977265-d01cc949704e?w=500&q=80', category: 'Daily Wear' },
    ],
    travel: [
        { id: 't1', name: 'Mountain Explorer Bike', price: 1200, img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500&q=80', category: 'Travel/Bike' },
        { id: 't2', name: 'Hard Shell Suitcase', price: 220, img: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=500&q=80', category: 'Travel/Bike' },
        { id: 't3', name: 'Urban Commuter E-Bike', price: 1850, img: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=500&q=80', category: 'Travel/Bike' },
        { id: 't4', name: 'Leather Travel Duffle', price: 160, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a46?w=500&q=80', category: 'Travel/Bike' },
    ]
};

// Global Store State
let cart = JSON.parse(localStorage.getItem('nexusmart_cart')) || [];

// Populate Products
function loadProducts() {
    Object.keys(products).forEach(category => {
        const grid = document.getElementById(`grid-${category}`);
        if(grid) {
            products[category].forEach(product => {
                grid.innerHTML += `
                    <div class="product-card">
                        <div class="product-image">
                            <img src="${product.img}" alt="${product.name}" loading="lazy">
                        </div>
                        <div class="product-info">
                            <div class="product-category">${product.category}</div>
                            <h3 class="product-title">${product.name}</h3>
                            <div class="product-price">$${product.price.toFixed(2)}</div>
                            <button class="add-to-cart" onclick="addToCart('${product.id}', '${product.name}', ${product.price}, '${product.img}')">
                                Add to Cart
                            </button>
                        </div>
                    </div>
                `;
            });
        }
    });
}

// Cart Mechanics
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');

function toggleCart() {
    const isActive = cartSidebar.classList.contains('active');
    if(isActive) {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    } else {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        renderCart();
    }
}

document.getElementById('open-cart').addEventListener('click', toggleCart);
document.getElementById('close-cart').addEventListener('click', toggleCart);
cartOverlay.addEventListener('click', toggleCart);

function addToCart(id, name, price, img) {
    const existing = cart.find(item => item.id === id);
    if(existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name, price, img, qty: 1 });
    }
    saveCart();
    updateCartIcon();
    
    // Mini animation indication
    const btn = event.currentTarget;
    const oldText = btn.innerText;
    btn.innerText = "Added!";
    btn.style.background = "var(--primary)";
    btn.style.color = "#fff";
    setTimeout(() => {
        btn.innerText = oldText;
        btn.style.background = "";
        btn.style.color = "";
    }, 1000);
}

function updateCartIcon() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalQty;
}

function saveCart() {
    localStorage.setItem('nexusmart_cart', JSON.stringify(cart));
}

function renderCart() {
    if(cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty.</div>';
        cartTotalPrice.innerText = '$0.00';
        return;
    }

    let html = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.qty;
        html += `
            <div class="cart-item">
                <img src="${item.img}" alt="${item.name}">
                <div class="item-details">
                    <div class="item-title">${item.name}</div>
                    <div class="item-price">$${item.price.toFixed(2)}</div>
                    <div class="item-qty">
                        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = html;
    cartTotalPrice.innerText = '$' + total.toFixed(2);
}

function changeQty(index, delta) {
    if(cart[index].qty + delta > 0) {
        cart[index].qty += delta;
    } else {
        cart.splice(index, 1);
    }
    saveCart();
    renderCart();
    updateCartIcon();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateCartIcon();
}

// Checkout Modal Logic
const checkoutModalOverlay = document.getElementById('checkout-modal');
const closeCheckoutBtn = document.getElementById('close-checkout');
const checkoutForm = document.getElementById('checkout-form');
const startCheckoutBtn = document.getElementById('start-checkout-btn');
const orderSuccess = document.getElementById('order-success');

startCheckoutBtn.addEventListener('click', () => {
    if(cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    toggleCart(); // Close sidebar
    checkoutForm.classList.remove('hidden');
    orderSuccess.classList.add('hidden');
    checkoutModalOverlay.classList.add('active');
});

closeCheckoutBtn.addEventListener('click', () => {
    checkoutModalOverlay.classList.remove('active');
});

checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // GATHER ORDER DATA
    const name = document.getElementById('cust-name').value;
    const email = document.getElementById('cust-email').value;
    const address = document.getElementById('cust-address').value;
    const phone = document.getElementById('cust-phone').value;
    const orderId = 'ORD-' + Math.floor(Math.random() * 1000000);
    const date = new Date().toLocaleString();
    let total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    const newOrder = {
        orderId,
        date,
        customer: { name, email, address, phone },
        items: [...cart],
        total: total.toFixed(2),
        status: 'Pending Dispatch' // Default status
    };

    // SECURE STORAGE - MOCK BACKEND
    // Using an encoded trick to simulate 'secure' free storage in local browser
    // In production, user will link Firebase Database here.
    let orders = JSON.parse(localStorage.getItem('nexusmart_orders') || '[]');
    orders.push(newOrder);
    localStorage.setItem('nexusmart_orders', JSON.stringify(orders));

    // Clear cart
    cart = [];
    saveCart();
    updateCartIcon();

    // Show success
    checkoutForm.classList.add('hidden');
    orderSuccess.classList.remove('hidden');
    document.getElementById('success-order-id').innerText = orderId;
});

document.getElementById('continue-shopping').addEventListener('click', () => {
    checkoutModalOverlay.classList.remove('active');
    // Scroll to top or specific section
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    updateCartIcon();
});
