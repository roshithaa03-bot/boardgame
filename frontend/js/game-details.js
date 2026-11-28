/**
 * Board Game Hub - Game Details Page Logic
 */

const params = new URLSearchParams(window.location.search);
const gameId = Number(params.get("id")) || 1;

// Use helper from games-data.js if available, or fallback
const game = (typeof getGameById === 'function') 
    ? getGameById(gameId) 
    : {
        id: 1,
        name: "Chess",
        category: "Strategy",
        price: 499,
        rating: 4.8,
        description: "A classic strategy game where players use different pieces to checkmate the opponent's king.",
        players: "2 Players",
        duration: "30–60 minutes",
        imageUrl: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=600&q=80"
    };

const container = document.getElementById("gameDetails");

if (container) {
    if (game) {
        const formattedPrice = (typeof formatCurrency === 'function') 
            ? formatCurrency(game.price) 
            : '₹' + (game.price || 499);

        const imgUrl = game.imageUrl || "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80";

        container.innerHTML = `
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; align-items: start;">
                <div>
                    <img src="${imgUrl}" alt="${game.name}" style="width: 100%; max-height: 380px; object-fit: cover; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);" onerror="this.src='https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'">
                </div>
                <div>
                    <span class="game-badge">${game.category}</span>
                    <h1 style="color: #1e293b; margin: 8px 0;">${game.name}</h1>
                    <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 12px;">
                        <span style="color: #f5a623; font-size: 18px;">★ ${game.rating || 4.7} / 5.0</span>
                        <span style="color: #10b981; font-weight: 600; font-size: 13px;">In Stock • Express Delivery</span>
                    </div>
                    <div style="font-size: 26px; font-weight: bold; color: #1e293b; margin-bottom: 15px;">
                        ${formattedPrice}
                        <span style="font-size: 13px; color: #64748b; font-weight: normal; margin-left: 6px;">Inclusive of all taxes</span>
                    </div>

                    <p style="color: #475569; line-height: 1.6; margin-bottom: 20px;">${game.description}</p>

                    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin-bottom: 20px;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 14px;">
                            <div><strong>👥 Players:</strong> ${game.players || '2-4 Players'}</div>
                            <div><strong>⏱️ Play Time:</strong> ${game.duration || '30-45 mins'}</div>
                            <div><strong>🧩 Category:</strong> ${game.category}</div>
                            <div><strong>🚚 Shipping:</strong> Free over ₹500</div>
                        </div>
                    </div>

                    <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 20px;">
                        <label for="detailQuantity" style="font-weight: 600;">Quantity:</label>
                        <div class="qty-control">
                            <button type="button" class="qty-btn" onclick="adjustQty(-1)">−</button>
                            <input type="number" id="detailQuantity" value="1" min="1" max="10" style="width: 55px; text-align: center; margin: 0; padding: 5px;">
                            <button type="button" class="qty-btn" onclick="adjustQty(1)">+</button>
                        </div>
                    </div>

                    <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                        <button class="btn" style="flex: 1; min-width: 160px; font-size: 16px; padding: 12px 20px;" onclick="addDetailToCart()">
                            🛒 Add to Cart
                        </button>
                        <button class="btn btn-success" style="flex: 1; min-width: 160px; font-size: 16px; padding: 12px 20px;" onclick="buyNowFromDetail()">
                            ⚡ Buy Now
                        </button>
                    </div>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <h2>Game Not Found</h2>
                <p style="color: #64748b; margin-top: 10px;">The requested board game could not be found.</p>
                <a class="btn" href="games.html" style="margin-top: 20px;">Browse Catalog</a>
            </div>
        `;
    }
}

function adjustQty(delta) {
    const input = document.getElementById("detailQuantity");
    if (input) {
        let val = parseInt(input.value, 10) || 1;
        val = Math.max(1, Math.min(10, val + delta));
        input.value = val;
    }
}

function addDetailToCart() {
    const input = document.getElementById("detailQuantity");
    const qty = input ? parseInt(input.value, 10) || 1 : 1;
    if (typeof addToCart === 'function') {
        addToCart(game.id, qty);
    }
}

function buyNowFromDetail() {
    const input = document.getElementById("detailQuantity");
    const qty = input ? parseInt(input.value, 10) || 1 : 1;
    if (typeof buyNow === 'function') {
        buyNow(game.id, qty);
    } else {
        window.location.href = 'checkout.html';
    }
}
