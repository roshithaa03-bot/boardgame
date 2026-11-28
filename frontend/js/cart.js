/**
 * Board Game Hub - Shopping Cart & Notification Manager
 */

const CART_STORAGE_KEY = 'bgh_cart_items';

// Get cart from localStorage
function getCart() {
    try {
        const stored = localStorage.getItem(CART_STORAGE_KEY);
        return stored ? JSON.parse(stored) : [];
    } catch (e) {
        console.error('Error reading cart from localStorage', e);
        return [];
    }
}

// Save cart to localStorage
function saveCart(cart) {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        updateCartBadge();
    } catch (e) {
        console.error('Error saving cart to localStorage', e);
    }
}

// Add item to cart
function addToCart(gameId, quantity = 1, showToastNotification = true) {
    const game = (typeof getGameById === 'function') ? getGameById(gameId) : null;
    if (!game) {
        console.warn('Game not found for id:', gameId);
        return false;
    }

    const cart = getCart();
    const existingIndex = cart.findIndex(item => item.id === game.id);

    if (existingIndex > -1) {
        cart[existingIndex].quantity += Number(quantity);
    } else {
        cart.push({
            id: game.id,
            name: game.name,
            category: game.category,
            price: game.price,
            imageUrl: game.imageUrl,
            quantity: Number(quantity)
        });
    }

    saveCart(cart);

    if (showToastNotification) {
        showToast(`🎉 "${game.name}" added to cart!`, 'success');
    }

    return true;
}

// Buy Now shortcut: adds item and directly redirects to checkout
function buyNow(gameId, quantity = 1) {
    addToCart(gameId, quantity, false);
    window.location.href = 'checkout.html';
}

// Update quantity
function updateCartQuantity(gameId, newQty) {
    let cart = getCart();
    const numQty = parseInt(newQty, 10);
    const numId = Number(gameId);

    if (numQty <= 0) {
        cart = cart.filter(item => item.id !== numId);
        showToast('Item removed from cart', 'info');
    } else {
        const item = cart.find(item => item.id === numId);
        if (item) {
            item.quantity = numQty;
        }
    }

    saveCart(cart);
}

// Remove item from cart
function removeFromCart(gameId) {
    const numId = Number(gameId);
    let cart = getCart();
    const removedItem = cart.find(i => i.id === numId);
    cart = cart.filter(item => item.id !== numId);
    saveCart(cart);
    if (removedItem) {
        showToast(`"${removedItem.name}" removed from cart`, 'info');
    }
}

// Clear cart completely
function clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    updateCartBadge();
}

// Calculate totals
function getCartTotals() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Free delivery on orders above ₹500, otherwise flat ₹50
    const deliveryFee = subtotal === 0 || subtotal >= 500 ? 0 : 50;
    const total = subtotal + deliveryFee;

    return {
        count,
        subtotal,
        deliveryFee,
        total
    };
}

// Update cart counter badge in navigation
function updateCartBadge() {
    const badges = document.querySelectorAll('#cartBadge, .cart-badge-count');
    const totals = getCartTotals();
    badges.forEach(badge => {
        badge.textContent = totals.count;
        if (totals.count > 0) {
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'inline-block';
            badge.textContent = '0';
        }
    });
}

// Toast notification helper
function showToast(message, type = 'success') {
    let container = document.getElementById('bgh-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'bgh-toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast-item toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <span>${message}</span>
            <a href="cart.html" class="toast-action">View Cart →</a>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-fadeout');
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// Initialize badge on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});
