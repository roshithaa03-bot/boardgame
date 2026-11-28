/**
 * Board Game Hub - Games Catalog Page Logic
 */

// Use global GAMES_DATA if available, otherwise fallback
const games = (typeof GAMES_DATA !== 'undefined') ? GAMES_DATA : [
    {
        id: 1,
        name: "Chess",
        category: "Strategy",
        price: 499,
        description: "A classic strategy game of planning and skill.",
        imageUrl: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Ludo",
        category: "Family",
        price: 299,
        description: "A fun board game for friends and family.",
        imageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Catan",
        category: "Adventure",
        price: 1899,
        description: "Collect resources and build settlements.",
        imageUrl: "https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Sudoku",
        category: "Puzzle",
        price: 249,
        description: "A number puzzle that tests your logic.",
        imageUrl: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?auto=format&fit=crop&w=600&q=80"
    }
];

const gamesContainer = document.getElementById("gamesContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function displayGames(gameList) {
    if (!gamesContainer) return;
    gamesContainer.innerHTML = "";

    if (gameList.length === 0) {
        gamesContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: white; border-radius: 10px;">
                <p style="font-size: 18px; color: #64748b;">No board games found matching your search.</p>
                <button class="btn btn-secondary" onclick="clearFilters()">Reset Filters</button>
            </div>
        `;
        return;
    }

    gameList.forEach(game => {
        const card = document.createElement("div");
        card.className = "game-card";

        const formattedPrice = (typeof formatCurrency === 'function') 
            ? formatCurrency(game.price) 
            : '₹' + (game.price || 499);

        const imgUrl = game.imageUrl || "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80";

        card.innerHTML = `
            <div>
                <img src="${imgUrl}" alt="${game.name}" onerror="this.src='https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'">
                <span class="game-badge">${game.category}</span>
                <h3>${game.name}</h3>
                <p style="color: #64748b; font-size: 14px; margin-bottom: 8px;">${game.description}</p>
            </div>
            <div>
                <div class="game-price">${formattedPrice}</div>
                <div class="actions" style="display: flex; gap: 6px; flex-wrap: wrap;">
                    <a class="btn btn-outline" style="flex: 1; min-width: 70px; padding: 8px 6px; font-size: 13px;" href="game-details.html?id=${game.id}">
                        Details
                    </a>
                    <button class="btn" style="flex: 1.2; min-width: 95px; padding: 8px 6px; font-size: 13px;" onclick="addToCart(${game.id})">
                        🛒 Add to Cart
                    </button>
                    <button class="btn btn-success" style="flex: 1; min-width: 85px; padding: 8px 6px; font-size: 13px;" onclick="buyNow(${game.id})">
                        ⚡ Buy Now
                    </button>
                </div>
            </div>
        `;

        gamesContainer.appendChild(card);
    });
}

function filterGames() {
    const searchText = searchInput ? searchInput.value.toLowerCase().trim() : "";
    const selectedCategory = categoryFilter ? categoryFilter.value : "all";

    const filteredGames = games.filter(game => {
        const matchesSearch =
            game.name.toLowerCase().includes(searchText) ||
            game.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            game.category.toLowerCase() === selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    displayGames(filteredGames);
}

function clearFilters() {
    if (searchInput) searchInput.value = "";
    if (categoryFilter) categoryFilter.value = "all";
    displayGames(games);
}

if (searchInput) {
    searchInput.addEventListener("input", filterGames);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterGames);
}

// Initial render
displayGames(games);
