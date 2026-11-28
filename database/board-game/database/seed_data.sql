-- =============================================================================
-- Project: Board Game Hub
-- Member: Member 4 (Database Design & Management)
-- Module: Seed Data & Initial Records
-- Engine: MySQL 8.0+
-- =============================================================================

USE board_game_hub;

-- 1. Insert Roles
INSERT INTO roles (role_id, role_name, description) VALUES
(1, 'ROLE_ADMIN', 'System Administrator with full access to manage games and categories'),
(2, 'ROLE_USER', 'Standard registered player who can browse, search, and bookmark favorites')
ON DUPLICATE KEY UPDATE role_name=VALUES(role_name);

-- 2. Insert Users (sample users for Member 3 auth testing)
-- Passwords shown as plain indicators (e.g. $2a$10$... bcrypt strings for Spring Security)
INSERT INTO users (user_id, username, email, password_hash, full_name) VALUES
(1, 'admin', 'admin@boardgamehub.com', '$2a$10$7R9MvL7B8v2H1A7.6m0mquZ07P7E.K7pE2W4K7rKjWfH8M9t1kP4W', 'Hub Administrator'),
(2, 'alice', 'alice@gmail.com', '$2a$10$7R9MvL7B8v2H1A7.6m0mquZ07P7E.K7pE2W4K7rKjWfH8M9t1kP4W', 'Alice Johnson'),
(3, 'bob', 'bob@yahoo.com', '$2a$10$7R9MvL7B8v2H1A7.6m0mquZ07P7E.K7pE2W4K7rKjWfH8M9t1kP4W', 'Bob Martinez')
ON DUPLICATE KEY UPDATE username=VALUES(username);

-- 3. Assign User Roles
INSERT INTO user_roles (user_id, role_id) VALUES
(1, 1), -- admin has ROLE_ADMIN
(1, 2), -- admin also has ROLE_USER
(2, 2), -- alice has ROLE_USER
(3, 2)  -- bob has ROLE_USER
ON DUPLICATE KEY UPDATE assigned_at=CURRENT_TIMESTAMP;

-- 4. Insert Categories (Member 1 frontend & Member 2 category filter)
INSERT INTO categories (category_id, category_name, description, icon_class) VALUES
(1, 'Strategy', 'In-depth tactical planning, economic engine building, and long-term decision making.', 'bi-chess'),
(2, 'Family', 'Accessible, engaging, and enjoyable games designed for players of all ages.', 'bi-people-fill'),
(3, 'Cooperative', 'Players unite as a single team to defeat the game mechanics together.', 'bi-shield-check'),
(4, 'Party', 'Fast-paced, social, high-energy games with simple rules for large groups.', 'bi-balloon-heart-fill'),
(5, 'Adventure', 'Thematic quest-driven experiences featuring storytelling, exploration, and combat.', 'bi-compass-fill')
ON DUPLICATE KEY UPDATE category_name=VALUES(category_name);

-- 5. Insert Board Games (Rich data for Member 2 API & Member 1 UI)
INSERT INTO games (game_id, title, description, category_id, min_players, max_players, play_time_minutes, difficulty, rating, price, image_url) VALUES
(1, 'Catan', 'Collect resources, trade with rivals, and build settlements on the vibrant uncharted island of Catan.', 1, 3, 4, 90, 'Medium', 4.70, 44.99, 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80'),
(2, 'Ticket to Ride', 'Build train routes across North America connecting iconic cities in this beloved cross-country rail adventure.', 2, 2, 5, 60, 'Easy', 4.65, 49.99, 'https://images.unsplash.com/photo-1563941402622-4e7a488bcc57?auto=format&fit=crop&w=600&q=80'),
(3, 'Pandemic', 'You and your team are disease-fighting specialists racing against time to discover cures across the globe.', 3, 2, 4, 45, 'Medium', 4.80, 39.99, 'https://images.unsplash.com/photo-1585504198199-20277593b94f?auto=format&fit=crop&w=600&q=80'),
(4, 'Codenames', 'Two rival spymasters know the secret identities of 25 agents. Their teammates must decipher one-word clues.', 4, 4, 8, 20, 'Easy', 4.75, 19.99, 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80'),
(5, 'Carcassonne', 'Place tiles depicting southern French landscapes to claim roads, cities, monasteries, and fertile fields.', 1, 2, 5, 45, 'Easy', 4.55, 34.99, 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=600&q=80'),
(6, 'Wingspan', 'Attract a magnificent array of birds to your wildlife preserve in this relaxing engine-building masterpiece.', 1, 1, 5, 70, 'Medium', 4.85, 59.99, 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=600&q=80'),
(7, 'Gloomhaven: Jaws of the Lion', 'Embark on tactical cooperative dungeon crawls with card-driven combat and evolving campaign stories.', 5, 1, 4, 120, 'Hard', 4.90, 49.99, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80'),
(8, 'Azul', 'Draft beautiful Moorish-style glazed tiles to decorate the palace walls of King Manuel I of Portugal.', 2, 2, 4, 40, 'Easy', 4.70, 39.99, 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80'),
(9, 'The Mind', 'Play cards in ascending numeric order without speaking or sending secret signals—pure synchrony.', 4, 2, 4, 15, 'Easy', 4.40, 14.99, 'https://images.unsplash.com/photo-1606503153255-59d8b8b82176?auto=format&fit=crop&w=600&q=80'),
(10, 'Spirit Island', 'Powerful spirits defend their island sanctuary from colonizing invaders using elemental magic powers.', 3, 1, 4, 120, 'Hard', 4.92, 79.99, 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80')
ON DUPLICATE KEY UPDATE title=VALUES(title);

-- 6. Insert Favorites (Sample bookmarks for user 2 Alice and user 3 Bob)
INSERT INTO favorites (favorite_id, user_id, game_id) VALUES
(1, 2, 1), -- Alice favorited Catan
(2, 2, 3), -- Alice favorited Pandemic
(3, 2, 6), -- Alice favorited Wingspan
(4, 3, 2), -- Bob favorited Ticket to Ride
(5, 3, 4)  -- Bob favorited Codenames
ON DUPLICATE KEY UPDATE created_at=CURRENT_TIMESTAMP;
