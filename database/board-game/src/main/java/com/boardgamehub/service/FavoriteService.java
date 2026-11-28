package com.boardgamehub.service;

import com.boardgamehub.model.Favorite;
import com.boardgamehub.model.Game;
import com.boardgamehub.model.User;
import com.boardgamehub.repository.FavoriteRepository;
import com.boardgamehub.repository.GameRepository;
import com.boardgamehub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * FavoriteService
 * Business logic for user bookmarks / favorites.
 * Member 4: Favorites Table Management
 */
@Service
@Transactional
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final GameRepository gameRepository;

    @Autowired
    public FavoriteService(FavoriteRepository favoriteRepository,
                           UserRepository userRepository,
                           GameRepository gameRepository) {
        this.favoriteRepository = favoriteRepository;
        this.userRepository = userRepository;
        this.gameRepository = gameRepository;
    }

    @Transactional(readOnly = true)
    public List<Favorite> getUserFavorites(Long userId) {
        return favoriteRepository.findByUserUserId(userId);
    }

    public Favorite addFavorite(Long userId, Long gameId) {
        if (favoriteRepository.existsByUserUserIdAndGameGameId(userId, gameId)) {
            throw new IllegalArgumentException("Game is already in your favorites list.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found with ID: " + userId));
        Game game = gameRepository.findById(gameId)
                .orElseThrow(() -> new IllegalArgumentException("Game not found with ID: " + gameId));

        Favorite favorite = new Favorite();
        favorite.setUser(user);
        favorite.setGame(game);

        return favoriteRepository.save(favorite);
    }

    public void removeFavorite(Long userId, Long gameId) {
        favoriteRepository.deleteByUserUserIdAndGameGameId(userId, gameId);
    }

    @Transactional(readOnly = true)
    public boolean isFavorited(Long userId, Long gameId) {
        return favoriteRepository.existsByUserUserIdAndGameGameId(userId, gameId);
    }
}
