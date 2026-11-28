package com.boardgamehub.repository;

import com.boardgamehub.model.Game;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * GameRepository
 * Spring Data JPA repository for Game entity.
 * Member 2: Search and Filter API Module
 * Member 4: Game Table Management & Database Connectivity
 */
@Repository
public interface GameRepository extends JpaRepository<Game, Long> {

    // 1. Search games by title (Case-insensitive substring search)
    List<Game> findByTitleContainingIgnoreCase(String title);

    // 2. Filter games by Category ID
    List<Game> findByCategoryCategoryId(Long categoryId);

    // 3. Filter games by Category Name
    List<Game> findByCategoryCategoryNameIgnoreCase(String categoryName);

    // 4. Filter games suitable for given player count
    List<Game> findByMinPlayersLessThanEqualAndMaxPlayersGreaterThanEqual(Integer min, Integer max);

    // 5. Filter games by difficulty
    List<Game> findByDifficultyIgnoreCase(String difficulty);

    // 6. Advanced multi-parameter search query using JPQL
    @Query("SELECT g FROM Game g WHERE " +
           "(:query IS NULL OR LOWER(g.title) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(g.description) LIKE LOWER(CONCAT('%', :query, '%'))) AND " +
           "(:categoryId IS NULL OR g.category.categoryId = :categoryId) AND " +
           "(:players IS NULL OR (:players BETWEEN g.minPlayers AND g.maxPlayers))")
    List<Game> searchGames(
            @Param("query") String query,
            @Param("categoryId") Long categoryId,
            @Param("players") Integer players
    );
}
