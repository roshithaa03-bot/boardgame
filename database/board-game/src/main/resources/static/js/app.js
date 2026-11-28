/**
 * Board Game Hub - Integrated Client JS
 * Interacts with Spring Boot REST Controllers + Cart & Order Tracking Engine
 */

const API_BASE = '/api';

// Currently simulated logged-in user (User ID 2 = Alice)
const CURRENT_USER_ID = 2;

// Storage Keys
const CART_STORAGE_KEY = 'bgh_cart_items';
const ORDERS_STORAGE_KEY = 'bgh_orders_list';

// Tracking Status Pipeline
const ORDER_STAGES = [
    { key: 'placed', title: 'Order Placed', description: 'Your order has been placed and payment confirmed.', icon: 'bi-check2-circle' },
    { key: 'packed', title: 'Packed & Dispatched', description: 'Items packed and handed to courier partner.', icon: 'bi-box-seam' },
    { key: 'shipped', title: 'Out for Delivery', description: 'Courier agent is out for delivery to your address.', icon: 'bi-truck' },
    { key: 'delivered', title: 'Delivered', description: 'Package successfully delivered to recipient.', icon: 'bi-house-check' }
];

// Utility: Fetch JSON
async function fetchJson(url, options = {}) {
    try {
        const res = await fetch(url, options);
        if (!res.ok) {
            const errText = await res.text();
            throw new Error(errText || `HTTP Error ${res.status}`);
        }
        if (res.status === 204) return null;
        return await res.json();
    } catch (err) {
        console.error('API Fetch Error:', err);
        throw err;
    }
}

// Format Currency
function formatCurrency(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
}

// Render Stars
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    let starsHtml = '';
    for (let i = 0; i < fullStars; i++) starsHtml += '<i class="bi bi-star-fill text-warning"></i> ';
    if (halfStar) starsHtml += '<i class="bi bi-star-half text-warning"></i> ';
    const remaining = 5 - Math.ceil(rating);
    for (let i = 0; i < remaining; i++) starsHtml += '<i class="bi bi-star text-secondary"></i> ';
    return starsHtml;
}

// Generate Game Card HTML with Add to Cart and Buy Now
function createGameCardHtml(game, isFavorited = false) {
    const catName = game.category ? (game.category.categoryName || game.category) : 'Board Game';
    const id = game.gameId || game.id;
    const title = game.title || game.name;
    const price = game.price || 499;

    return `
    <div class="col-md-6 col-lg-4 mb-4">
        <div class="game-card h-100">
            <div class="position-relative">
                <img src="${game.imageUrl || 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'}" 
                     class="game-card-img" alt="${title}"
                     onerror="this.src='https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'">
                <span class="position-absolute top-0 end-0 m-3 category-badge">${catName}</span>
            </div>
            <div class="game-card-body">
                <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="difficulty-badge difficulty-${game.difficulty || 'Medium'}">${game.difficulty || 'Medium'}</span>
                    <span class="rating-pill"><i class="bi bi-star-fill text-warning me-1"></i>${Number(game.rating || 4.5).toFixed(1)}</span>
                </div>
                <h5 class="card-title fw-bold text-white mb-2">${title}</h5>
                <p class="card-text text-secondary small flex-grow-1">${(game.description || '').substring(0, 90)}...</p>
                <div class="d-flex justify-content-between text-muted small mb-3 border-top border-secondary border-opacity-25 pt-2">
                    <span><i class="bi bi-people me-1"></i>${game.minPlayers || 2}-${game.maxPlayers || 4} Players</span>
                    <span><i class="bi bi-clock me-1"></i>${game.playTimeMinutes || 30} mins</span>
                    <span class="fw-bold text-warning">${formatCurrency(price)}</span>
                </div>
                <div class="d-flex gap-2 flex-wrap">
                    <a href="details.html?id=${id}" class="btn btn-outline-light btn-sm" title="View details">
                        <i class="bi bi-eye"></i>
                    </a>
                    <button class="btn btn-warning btn-sm flex-grow-1 text-dark fw-bold" 
                            onclick='addToCartFromCard(${JSON.stringify({id, name: title, category: catName, price, imageUrl: game.imageUrl}).replace(/'/g, "&apos;")})'>
                        <i class="bi bi-cart-plus me-1"></i>Add to Cart
                    </button>
                    <button class="btn btn-success btn-sm fw-bold px-2" 
                            onclick='buyNowFromCard(${JSON.stringify({id, name: title, category: catName, price, imageUrl: game.imageUrl}).replace(/'/g, "&apos;")})' title="Instant Checkout">
                        ⚡ Buy Now
                    </button>
                    <button class="btn btn-sm ${isFavorited ? 'btn-danger' : 'btn-outline-warning'}" 
                            onclick="toggleFavorite(${id}, this)" title="Bookmark Favorite">
                        <i class="bi ${isFavorited ? 'bi-heart-fill' : 'bi-heart'}"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>
    `;
}

// Toggle Favorite
async function toggleFavorite(gameId, buttonElement) {
    try {
        const isFav = buttonElement.querySelector('i').classList.contains('bi-heart-fill');
        if (isFav) {
            await fetchJson(`${API_BASE}/favorites?userId=${CURRENT_USER_ID}&gameId=${gameId}`, { method: 'DELETE' });
            buttonElement.className = 'btn btn-sm btn-outline-warning';
            buttonElement.innerHTML = '<i class="bi bi-heart"></i>';
        } else {
            await fetchJson(`${API_BASE}/favorites?userId=${CURRENT_USER_ID}&gameId=${gameId}`, { method: 'POST' });
            buttonElement.className = 'btn btn-sm btn-danger';
            buttonElement.innerHTML = '<i class="bi bi-heart-fill"></i>';
        }
    } catch (err) {
        // Fallback offline UI toggle
        const isFav = buttonElement.querySelector('i').classList.contains('bi-heart-fill');
        buttonElement.className = isFav ? 'btn btn-sm btn-outline-warning' : 'btn btn-sm btn-danger';
        buttonElement.innerHTML = `<i class="bi bi-heart${isFav ? '' : '-fill'}"></i>`;
    }
}

// ==========================================
// SHOPPING CART SYSTEM
// ==========================================

function getCart() {
    try {
        const stored = localStorage.getItem(CART_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartBadge();
}

function addToCartFromCard(gameObj, qty = 1) {
    const cart = getCart();
    const existing = cart.find(i => i.id === gameObj.id);

    if (existing) {
        existing.quantity += Number(qty);
    } else {
        cart.push({
            id: gameObj.id,
            name: gameObj.name,
            category: gameObj.category || 'Board Game',
            price: Number(gameObj.price) || 499,
            imageUrl: gameObj.imageUrl,
            quantity: Number(qty)
        });
    }

    saveCart(cart);
    showToast(`🛒 "${gameObj.name}" added to cart!`, 'success');
}

function buyNowFromCard(gameObj, qty = 1) {
    addToCartFromCard(gameObj, qty);
    window.location.href = 'checkout.html';
}

function updateCartQuantity(gameId, newQty) {
    let cart = getCart();
    const q = parseInt(newQty, 10);
    const id = Number(gameId);

    if (q <= 0) {
        cart = cart.filter(i => i.id !== id);
        showToast('Item removed from cart', 'info');
    } else {
        const item = cart.find(i => i.id === id);
        if (item) item.quantity = q;
    }

    saveCart(cart);
}

function removeFromCart(gameId) {
    const id = Number(gameId);
    let cart = getCart();
    cart = cart.filter(i => i.id !== id);
    saveCart(cart);
    showToast('Item removed from cart', 'info');
}

function clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    updateCartBadge();
}

function getCartTotals() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = subtotal === 0 || subtotal >= 500 ? 0 : 50;
    const total = subtotal + deliveryFee;

    return { count, subtotal, deliveryFee, total };
}

function updateCartBadge() {
    const totals = getCartTotals();
    const badges = document.querySelectorAll('#cartBadge, .cart-badge-count');
    badges.forEach(b => {
        b.textContent = totals.count;
    });
}

function showToast(message, type = 'success') {
    let toastContainer = document.getElementById('bghToastContainer');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'bghToastContainer';
        toastContainer.style.cssText = 'position:fixed;bottom:25px;right:25px;z-index:99999;display:flex;flex-direction:column;gap:10px;';
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `alert alert-${type === 'error' ? 'danger' : type === 'info' ? 'info' : 'success'} d-flex align-items-center justify-content-between shadow-lg`;
    toast.style.cssText = 'min-width: 280px; margin: 0; border-radius: 8px;';
    toast.innerHTML = `
        <div>${message}</div>
        <a href="cart.html" class="btn btn-sm btn-dark ms-3">Cart →</a>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.4s ease';
        setTimeout(() => toast.remove(), 400);
    }, 3200);
}

// ==========================================
// ORDER TRACKING SYSTEM
// ==========================================

function getSampleOrders() {
    const today = new Date();
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(today.getDate() - 2);

    const estDelivery = new Date(today);
    estDelivery.setDate(today.getDate() + 2);

    return [
        {
            orderId: 'BGH-749201',
            createdAt: twoDaysAgo.toISOString(),
            status: 'shipped',
            statusText: 'Out for Delivery',
            courier: {
                partner: 'BlueDart Express',
                trackingNo: 'BD98274102IN',
                estimatedDelivery: estDelivery.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
            },
            customer: {
                fullName: 'Roshitha Sharma',
                phone: '9876543210',
                email: 'roshitha@example.com',
                address: 'Flat 402, Sunshine Heights, MG Road',
                city: 'Bengaluru',
                state: 'Karnataka',
                pincode: '560001'
            },
            payment: {
                method: 'UPI',
                modeLabel: 'UPI (Google Pay)',
                transactionId: 'UPI-TXN-90284102',
                status: 'Paid Online'
            },
            items: [
                { id: 1, name: 'Catan', category: 'Strategy', price: 44.99, quantity: 1, imageUrl: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80' }
            ],
            subtotal: 44.99,
            deliveryFee: 0,
            total: 44.99,
            timeline: [
                { stage: 'placed', time: twoDaysAgo.toLocaleString('en-IN'), note: 'Order placed via UPI' },
                { stage: 'packed', time: new Date(twoDaysAgo.getTime() + 86400000).toLocaleString('en-IN'), note: 'Packed at Hub Fulfillment Center' },
                { stage: 'shipped', time: today.toLocaleString('en-IN'), note: 'Dispatched with courier partner BlueDart' }
            ]
        }
    ];
}

function getAllOrders() {
    try {
        const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (!stored) {
            const initial = getSampleOrders();
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(initial));
            return initial;
        }
        return JSON.parse(stored);
    } catch (e) {
        return getSampleOrders();
    }
}

function getOrderById(orderId) {
    if (!orderId) return null;
    const cleanId = orderId.toString().trim().toUpperCase();
    const orders = getAllOrders();
    return orders.find(o => o.orderId.toUpperCase() === cleanId) || null;
}

function saveOrder(order) {
    const orders = getAllOrders();
    const idx = orders.findIndex(o => o.orderId === order.orderId);
    if (idx > -1) orders[idx] = order;
    else orders.unshift(order);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    return order;
}

function advanceOrderStage(orderId) {
    const order = getOrderById(orderId);
    if (!order) return null;

    const stageKeys = ORDER_STAGES.map(s => s.key);
    const currIdx = stageKeys.indexOf(order.status);

    if (currIdx < stageKeys.length - 1) {
        const next = stageKeys[currIdx + 1];
        order.status = next;
        order.statusText = ORDER_STAGES[currIdx + 1].title;
        order.timeline.push({
            stage: next,
            time: new Date().toLocaleString('en-IN'),
            note: ORDER_STAGES[currIdx + 1].description
        });
        saveOrder(order);
        return order;
    }
    return order;
}

function cancelOrder(orderId) {
    const order = getOrderById(orderId);
    if (!order) return false;
    order.status = 'cancelled';
    order.statusText = 'Cancelled';
    order.timeline.push({
        stage: 'cancelled',
        time: new Date().toLocaleString('en-IN'),
        note: 'Order was cancelled by customer.'
    });
    saveOrder(order);
    return true;
}

// Auto init cart badge
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});
