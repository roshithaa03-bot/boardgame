/**
 * Board Game Hub - Master Games Catalog
 * Shared dataset for catalog, details, cart, and orders
 */

const GAMES_DATA = [
    {
        id: 1,
        name: "Chess",
        category: "Strategy",
        price: 499,
        rating: 4.8,
        players: "2 Players",
        duration: "30–60 minutes",
        description: "A timeless strategy game where two minds battle with tactical maneuvers to checkmate the opponent's king.",
        imageUrl: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Ludo",
        category: "Family",
        price: 299,
        rating: 4.5,
        players: "2–4 Players",
        duration: "30–45 minutes",
        description: "A fun and classic board game where players race their tokens from start to finish according to dice rolls.",
        imageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Catan",
        category: "Adventure",
        price: 1899,
        rating: 4.9,
        players: "3–4 Players",
        duration: "60–90 minutes",
        description: "Collect resources, trade with rivals, build roads, settlements, and cities to become the dominant master of Catan.",
        imageUrl: "https://images.unsplash.com/photo-1611195974226-a6a9be9dd763?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Sudoku",
        category: "Puzzle",
        price: 249,
        rating: 4.4,
        players: "1 Player",
        duration: "10–30 minutes",
        description: "A stimulating number-placement puzzle that sharpens your memory, logic, and deductive reasoning skills.",
        imageUrl: "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Monopoly Deluxe",
        category: "Family",
        price: 899,
        rating: 4.7,
        players: "2–6 Players",
        duration: "60–120 minutes",
        description: "The fast-dealing property trading game! Buy, sell, dream, and scheme your way to riches.",
        imageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Scrabble Word Game",
        category: "Puzzle",
        price: 699,
        rating: 4.6,
        players: "2–4 Players",
        duration: "45–60 minutes",
        description: "Every word counts! Challenge your friends with vocabulary, strategy, and high-scoring letter combinations.",
        imageUrl: "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Tournament Carrom Board",
        category: "Family",
        price: 1399,
        rating: 4.8,
        players: "2–4 Players",
        duration: "20–40 minutes",
        description: "Full-sized smooth plywood board with coins, striker, and powder. The beloved Indian tabletop sport.",
        imageUrl: "https://images.unsplash.com/photo-1563941402622-4e7a488bcc57?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Ticket to Ride",
        category: "Adventure",
        price: 2199,
        rating: 4.9,
        players: "2–5 Players",
        duration: "45–60 minutes",
        description: "A cross-country train adventure in which players collect cards of various types of train cars to claim railway routes.",
        imageUrl: "https://images.unsplash.com/photo-1585504198199-20277593b94f?auto=format&fit=crop&w=600&q=80"
    }
];

// Helper to find game by id
function getGameById(id) {
    const numId = Number(id);
    return GAMES_DATA.find(g => g.id === numId) || null;
}

// Format price with Indian Rupee symbol
function formatCurrency(amount) {
    return '₹' + Number(amount).toLocaleString('en-IN');
}
