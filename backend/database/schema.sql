-- =============================================================================
-- Project: Board Game Hub
-- Member: Member 4 (Database Design & Management)
-- Module: Database Design, Schema & Table Management
-- Engine: MySQL 8.0+
-- Description: Complete DDL script for Board Game Hub database.
-- =============================================================================

-- Step 1: Create Database if it does not already exist
CREATE DATABASE IF NOT EXISTS board_game_hub
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

-- Step 2: Switch to the board_game_hub database
USE board_game_hub;

-- Step 3: Drop existing tables in reverse dependency order (safeguard for clean runs)
DROP TABLE IF EXISTS favorites;
DROP TABLE IF EXISTS games;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS user_roles;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS roles;

-- =============================================================================
-- Table 1: roles
-- Description: Stores security roles (ROLE_ADMIN, ROLE_USER) for Member 3 (Auth)
-- =============================================================================
CREATE TABLE roles (
    role_id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================================
-- Table 2: users
-- Description: Stores user account details (Member 3 - User Authentication)
-- =============================================================================
CREATE TABLE users (
    user_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT chk_email_format CHECK (email LIKE '%_@__%.__%')
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================================
-- Table 3: user_roles (Junction Table: Many-to-Many between Users and Roles)
-- Description: Links users to their assigned roles
-- =============================================================================
CREATE TABLE user_roles (
    user_id BIGINT NOT NULL,
    role_id INT NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, role_id),
    CONSTRAINT fk_user_roles_user FOREIGN KEY (user_id) 
        REFERENCES users (user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_user_roles_role FOREIGN KEY (role_id) 
        REFERENCES roles (role_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================================
-- Table 4: categories
-- Description: Stores game genres/categories (Strategy, Party, Cooperative, etc.)
-- =============================================================================
CREATE TABLE categories (
    category_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    category_name VARCHAR(60) NOT NULL UNIQUE,
    description TEXT,
    icon_class VARCHAR(50) DEFAULT 'bi-dice-5'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================================
-- Table 5: games
-- Description: Core table storing all board game details (Member 2 - Game Backend)
-- Relationship: Many-to-One with categories (Each game belongs to one category)
-- =============================================================================
CREATE TABLE games (
    game_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(120) NOT NULL,
    description TEXT NOT NULL,
    category_id BIGINT NOT NULL,
    min_players INT NOT NULL DEFAULT 1,
    max_players INT NOT NULL DEFAULT 4,
    play_time_minutes INT NOT NULL DEFAULT 30,
    difficulty VARCHAR(20) NOT NULL DEFAULT 'Medium', -- 'Easy', 'Medium', 'Hard'
    rating DECIMAL(3, 2) NOT NULL DEFAULT 0.00,       -- 0.00 to 5.00
    price DECIMAL(7, 2) NOT NULL DEFAULT 0.00,
    image_url VARCHAR(500) DEFAULT 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=600&q=80',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_games_category FOREIGN KEY (category_id)
        REFERENCES categories (category_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT chk_player_count CHECK (min_players > 0 AND max_players >= min_players),
    CONSTRAINT chk_rating_range CHECK (rating >= 0.00 AND rating <= 5.00)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================================
-- Table 6: favorites (Junction Table: Users <-> Games)
-- Description: Allows users to bookmark favorite board games
-- Relationship: Many-to-Many resolved through this table
-- =============================================================================
CREATE TABLE favorites (
    favorite_id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    game_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_user_game UNIQUE (user_id, game_id),
    CONSTRAINT fk_favorites_user FOREIGN KEY (user_id)
        REFERENCES users (user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_favorites_game FOREIGN KEY (game_id)
        REFERENCES games (game_id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================================================
-- Step 4: Performance Indexes
-- Description: Speeds up frequent searches, filtering, and foreign key lookups
-- =============================================================================
CREATE INDEX idx_games_title ON games(title);
CREATE INDEX idx_games_category ON games(category_id);
CREATE INDEX idx_games_players ON games(min_players, max_players);
CREATE INDEX idx_favorites_user ON favorites(user_id);
CREATE INDEX idx_favorites_game ON favorites(game_id);
