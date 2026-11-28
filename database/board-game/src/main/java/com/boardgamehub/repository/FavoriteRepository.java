package com.boardgamehub.repository;

import com.boardgamehub.model.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * FavoriteRepository
 * Handles persistence for user favorites.
 * Member 4: Favorites Table Management
 */
@Repository
public interface FavoriteRepository extends JpaRepository<Favorite, Long> {

    List<Favorite> findByUserUserId(Long userId);

    Optional<Favorite> findByUserUserIdAndGameGameId(Long userId, Long gameId);

    boolean existsByUserUserIdAndGameGameId(Long userId, Long gameId);

    void deleteByUserUserIdAndGameGameId(Long userId, Long gameId);
}
