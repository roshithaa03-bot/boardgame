-- =============================================================================
-- Project: Board Game Hub
-- Member: Member 4 (Database Design & Management)
-- Module: Complete CRUD Operations & SQL Query Reference
-- Description: Demonstrates Create, Read, Update, Delete and Analytical Queries
-- =============================================================================

USE board_game_hub;

-- =============================================================================
-- SECTION 1: CREATE OPERATIONS (INSERT Statements)
-- =============================================================================

-- 1.1 Insert a new Category
INSERT INTO categories (category_name, description, icon_class)
VALUES ('Puzzle', 'Spatial deduction and pattern-matching games that exercise your mind.', 'bi-puzzle-fill');

-- 1.2 Insert a new Board Game
INSERT INTO games (title, description, category_id, min_players, max_players, play_time_minutes, difficulty, rating, price, image_url)
VALUES (
    'Cascadia', 
    'Create the most harmonious Pacific Northwest ecosystem by drafting habitat tiles and wildlife tokens.', 
    1, -- Strategy category
    1, 4, 45, 'Easy', 4.80, 39.99, 
    'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'
);

-- 1.3 Insert a new User
INSERT INTO users (username, email, password_hash, full_name)
VALUES ('charlie', 'charlie@outlook.com', '$2a$10$7R9MvL7B8v2H1A7.6m0mquZ07P7E.K7pE2W4K7rKjWfH8M9t1kP4W', 'Charlie Brown');

-- 1.4 Add a Game to a User's Favorites (Bookmark)
INSERT INTO favorites (user_id, game_id)
VALUES (2, 5); -- User ID 2 (Alice) favorites Game ID 5 (Carcassonne)


-- =============================================================================
-- SECTION 2: READ OPERATIONS (SELECT Queries)
-- =============================================================================

-- 2.1 Read all board games with category information (INNER JOIN)
-- Used by Member 1 (Frontend Game Listing) and Member 2 (GET /api/games)
SELECT 
    g.game_id,
    g.title,
    g.difficulty,
    g.min_players,
    g.max_players,
    g.play_time_minutes,
    g.rating,
    g.price,
    c.category_name
FROM games g
INNER JOIN categories c ON g.category_id = c.category_id
ORDER BY g.rating DESC;

-- 2.2 Search games by title keyword (Case-insensitive LIKE search)
-- Used by Member 2 (GET /api/games/search?query=cat)
SELECT 
    g.game_id,
    g.title,
    g.description,
    c.category_name,
    g.rating
FROM games g
JOIN categories c ON g.category_id = c.category_id
WHERE LOWER(g.title) LIKE LOWER('%cat%');

-- 2.3 Filter games by Category Name or ID
-- Used by Member 1 Category Filter tabs
SELECT 
    g.game_id,
    g.title,
    g.difficulty,
    g.play_time_minutes,
    c.category_name
FROM games g
JOIN categories c ON g.category_id = c.category_id
WHERE c.category_name = 'Strategy';

-- 2.4 Filter games by player count (e.g., games that can be played with exactly 4 players)
SELECT 
    title, min_players, max_players, difficulty, rating
FROM games
WHERE 4 BETWEEN min_players AND max_players;

-- 2.5 View specific Game Details by ID with Category info
-- Used by Member 1 Game Details Page and Member 2 (GET /api/games/{id})
SELECT 
    g.game_id,
    g.title,
    g.description,
    g.min_players,
    g.max_players,
    g.play_time_minutes,
    g.difficulty,
    g.rating,
    g.price,
    g.image_url,
    c.category_id,
    c.category_name,
    c.description AS category_description
FROM games g
JOIN categories c ON g.category_id = c.category_id
WHERE g.game_id = 1;

-- 2.6 View all Favorite Games bookmarked by a specific User (Multi-table JOIN)
-- Used by Member 4 Favorites Module & Member 3 User Profile
SELECT 
    u.user_id,
    u.username,
    u.full_name,
    g.game_id,
    g.title,
    c.category_name,
    g.rating,
    f.created_at AS bookmarked_on
FROM favorites f
JOIN users u ON f.user_id = u.user_id
JOIN games g ON f.game_id = g.game_id
JOIN categories c ON g.category_id = c.category_id
WHERE u.username = 'alice'
ORDER BY f.created_at DESC;

-- 2.7 Aggregation Query: Count games and average price per category (GROUP BY)
SELECT 
    c.category_name,
    COUNT(g.game_id) AS total_games,
    ROUND(AVG(g.rating), 2) AS average_rating,
    ROUND(AVG(g.price), 2) AS average_price
FROM categories c
LEFT JOIN games g ON c.category_id = g.category_id
GROUP BY c.category_id, c.category_name
HAVING total_games > 0
ORDER BY total_games DESC;


-- =============================================================================
-- SECTION 3: UPDATE OPERATIONS (UPDATE Statements)
-- =============================================================================

-- 3.1 Update game price and rating (Member 2 - Update Game Module)
UPDATE games
SET 
    price = 42.50,
    rating = 4.85
WHERE game_id = 1;

-- 3.2 Update category description
UPDATE categories
SET description = 'Tactical and strategic games focusing on long-range vision and planning.'
WHERE category_name = 'Strategy';

-- 3.3 Update user profile information (Member 3 - User Profile Module)
UPDATE users
SET 
    full_name = 'Alice Marie Johnson',
    email = 'alice.johnson@gmail.com'
WHERE user_id = 2;


-- =============================================================================
-- SECTION 4: DELETE OPERATIONS (DELETE Statements)
-- =============================================================================

-- 4.1 Remove a game from a user's favorites
DELETE FROM favorites
WHERE user_id = 2 AND game_id = 5;

-- 4.2 Delete a board game by ID (Will cascade delete associated favorites due to ON DELETE CASCADE)
-- Member 2 - Delete Game Module
DELETE FROM games
WHERE game_id = 10;

-- 4.3 Safe Deletion check (Verify record removed)
SELECT * FROM games WHERE game_id = 10;
