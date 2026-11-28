package com.boardgamehub.repository;

import com.boardgamehub.model.Category;
import com.boardgamehub.model.Game;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.ActiveProfiles;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * GameRepositoryTest
 * Member 4: Backend Unit Testing Module & Database Validation
 * Uses @DataJpaTest for lightweight JPA database testing with an in-memory database.
 */
@DataJpaTest
@ActiveProfiles("h2")
public class GameRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private GameRepository gameRepository;

    private Category strategyCategory;
    private Game catan;
    private Game wingspan;

    @BeforeEach
    void setUp() {
        // Prepare persistent test entities
        strategyCategory = new Category(null, "Strategy Games", "Deep strategy and engine building", "bi-chess");
        entityManager.persist(strategyCategory);

        catan = new Game(null, "Catan", "Trade and build", strategyCategory,
                3, 4, 90, "Medium", BigDecimal.valueOf(4.70), BigDecimal.valueOf(44.99), "catan.jpg");
        entityManager.persist(catan);

        wingspan = new Game(null, "Wingspan", "Engine building bird sanctuary", strategyCategory,
                1, 5, 70, "Medium", BigDecimal.valueOf(4.85), BigDecimal.valueOf(59.99), "wingspan.jpg");
        entityManager.persist(wingspan);

        entityManager.flush();
    }

    @Test
    @DisplayName("Test 1: Find game by ID should return correct entity")
    void testFindById() {
        Optional<Game> found = gameRepository.findById(catan.getGameId());
        assertThat(found).isPresent();
        assertThat(found.get().getTitle()).isEqualTo("Catan");
        assertThat(found.get().getCategory().getCategoryName()).isEqualTo("Strategy Games");
    }

    @Test
    @DisplayName("Test 2: Search games by title substring (case-insensitive)")
    void testFindByTitleContainingIgnoreCase() {
        List<Game> results = gameRepository.findByTitleContainingIgnoreCase("wing");
        assertThat(results).hasSize(1);
        assertThat(results.get(0).getTitle()).isEqualTo("Wingspan");
    }

    @Test
    @DisplayName("Test 3: Filter games by Category ID")
    void testFindByCategoryCategoryId() {
        List<Game> games = gameRepository.findByCategoryCategoryId(strategyCategory.getCategoryId());
        assertThat(games).hasSize(2);
    }

    @Test
    @DisplayName("Test 4: Filter games by player capacity (4 players)")
    void testFindByPlayerCount() {
        List<Game> gamesFor4 = gameRepository.findByMinPlayersLessThanEqualAndMaxPlayersGreaterThanEqual(4, 4);
        assertThat(gamesFor4).hasSize(2);
    }

    @Test
    @DisplayName("Test 5: Save new game should generate primary key")
    void testSaveGame() {
        Game splendor = new Game(null, "Splendor", "Gem drafting game", strategyCategory,
                2, 4, 30, "Easy", BigDecimal.valueOf(4.60), BigDecimal.valueOf(35.00), "splendor.jpg");
        Game saved = gameRepository.save(splendor);

        assertThat(saved.getGameId()).isNotNull();
        assertThat(saved.getTitle()).isEqualTo("Splendor");
    }

    @Test
    @DisplayName("Test 6: Delete game should remove it from database")
    void testDeleteGame() {
        Long id = catan.getGameId();
        gameRepository.deleteById(id);

        Optional<Game> deleted = gameRepository.findById(id);
        assertThat(deleted).isEmpty();
    }
}
