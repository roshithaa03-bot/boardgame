-- Pre-populate categories if table is empty
MERGE INTO categories (category_id, category_name, description, icon_class) KEY(category_id) VALUES
(1, 'Strategy', 'In-depth tactical planning, economic engine building, and long-term decision making.', 'bi-chess'),
(2, 'Family', 'Accessible, engaging, and enjoyable games designed for players of all ages.', 'bi-people-fill'),
(3, 'Cooperative', 'Players unite as a single team to defeat the game mechanics together.', 'bi-shield-check'),
(4, 'Party', 'Fast-paced, social, high-energy games with simple rules for large groups.', 'bi-balloon-heart-fill'),
(5, 'Adventure', 'Thematic quest-driven experiences featuring storytelling, exploration, and combat.', 'bi-compass-fill');

-- Pre-populate roles
MERGE INTO roles (role_id, role_name, description) KEY(role_id) VALUES
(1, 'ROLE_ADMIN', 'Administrator with full CRUD permissions'),
(2, 'ROLE_USER', 'Standard registered player');

-- Pre-populate users
MERGE INTO users (user_id, username, email, password_hash, full_name, created_at, updated_at) KEY(user_id) VALUES
(1, 'admin', 'admin@boardgamehub.com', '$2a$10$7R9MvL7B8v2H1A7.6m0mquZ07P7E.K7pE2W4K7rKjWfH8M9t1kP4W', 'Hub Administrator', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(2, 'alice', 'alice@gmail.com', '$2a$10$7R9MvL7B8v2H1A7.6m0mquZ07P7E.K7pE2W4K7rKjWfH8M9t1kP4W', 'Alice Johnson', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(3, 'bob', 'bob@yahoo.com', '$2a$10$7R9MvL7B8v2H1A7.6m0mquZ07P7E.K7pE2W4K7rKjWfH8M9t1kP4W', 'Bob Martinez', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Pre-populate user_roles
MERGE INTO user_roles (user_id, role_id, assigned_at) KEY(user_id, role_id) VALUES
(1, 1, CURRENT_TIMESTAMP),
(1, 2, CURRENT_TIMESTAMP),
(2, 2, CURRENT_TIMESTAMP),
(3, 2, CURRENT_TIMESTAMP);

-- Pre-populate board games
MERGE INTO games (game_id, title, description, category_id, min_players, max_players, play_time_minutes, difficulty, rating, price, image_url, created_at, updated_at) KEY(game_id) VALUES
(1, 'Catan', 'Collect resources, trade with rivals, and build settlements on the vibrant uncharted island of Catan.', 1, 3, 4, 90, 'Medium', 4.70, 44.99, 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(2, 'Ticket to Ride', 'Build train routes across North America connecting iconic cities in this beloved cross-country rail adventure.', 2, 2, 5, 60, 'Easy', 4.65, 49.99, 'https://images.unsplash.com/photo-1563941402622-4e7a488bcc57?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(3, 'Pandemic', 'You and your team are disease-fighting specialists racing against time to discover cures across the globe.', 3, 2, 4, 45, 'Medium', 4.80, 39.99, 'https://images.unsplash.com/photo-1585504198199-20277593b94f?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(4, 'Codenames', 'Two rival spymasters know the secret identities of 25 agents. Their teammates must decipher one-word clues.', 4, 4, 8, 20, 'Easy', 4.75, 19.99, 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(5, 'Carcassonne', 'Place tiles depicting southern French landscapes to claim roads, cities, monasteries, and fertile fields.', 1, 2, 5, 45, 'Easy', 4.55, 34.99, 'https://images.unsplash.com/photo-1606167668584-78701c57f13d?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(6, 'Wingspan', 'Attract a magnificent array of birds to your wildlife preserve in this relaxing engine-building masterpiece.', 1, 1, 5, 70, 'Medium', 4.85, 59.99, 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(7, 'Gloomhaven: Jaws of the Lion', 'Embark on tactical cooperative dungeon crawls with card-driven combat and evolving campaign stories.', 5, 1, 4, 120, 'Hard', 4.90, 49.99, 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(8, 'Azul', 'Draft beautiful Moorish-style glazed tiles to decorate the palace walls of King Manuel I of Portugal.', 2, 2, 4, 40, 'Easy', 4.70, 39.99, 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Pre-populate favorites
MERGE INTO favorites (favorite_id, user_id, game_id, created_at) KEY(favorite_id) VALUES
(1, 2, 1, CURRENT_TIMESTAMP),
(2, 2, 3, CURRENT_TIMESTAMP),
(3, 3, 2, CURRENT_TIMESTAMP);
