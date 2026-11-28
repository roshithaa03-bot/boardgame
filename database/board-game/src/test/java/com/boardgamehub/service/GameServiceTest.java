package com.boardgamehub.service;

import com.boardgamehub.dto.GameRequestDto;
import com.boardgamehub.model.Category;
import com.boardgamehub.model.Game;
import com.boardgamehub.repository.CategoryRepository;
import com.boardgamehub.repository.GameRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * GameServiceTest
 * Member 4: Backend Unit Testing Module using Mockito and JUnit 5
 * Demonstrates test isolation via mocking dependencies (repositories).
 */
@ExtendWith(MockitoExtension.class)
public class GameServiceTest {

    @Mock
    private GameRepository gameRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private GameService gameService;

    private Category testCategory;
    private Game testGame;

    @BeforeEach
    void setUp() {
        testCategory = new Category(1L, "Strategy", "Strategy games", "bi-chess");
        testGame = new Game(1L, "Catan", "Trade & Build", testCategory,
                3, 4, 90, "Medium", BigDecimal.valueOf(4.70), BigDecimal.valueOf(44.99), "catan.jpg");
    }

    @Test
    @DisplayName("Should return all games from repository")
    void testGetAllGames() {
        when(gameRepository.findAll()).thenReturn(Arrays.asList(testGame));

        List<Game> games = gameService.getAllGames();

        assertThat(games).hasSize(1);
        assertThat(games.get(0).getTitle()).isEqualTo("Catan");
        verify(gameRepository, times(1)).findAll();
    }

    @Test
    @DisplayName("Should find game by ID when exists")
    void testGetGameByIdSuccess() {
        when(gameRepository.findById(1L)).thenReturn(Optional.of(testGame));

        Optional<Game> result = gameService.getGameById(1L);

        assertThat(result).isPresent();
        assertThat(result.get().getTitle()).isEqualTo("Catan");
        verify(gameRepository, times(1)).findById(1L);
    }

    @Test
    @DisplayName("Should create game successfully with valid category")
    void testCreateGameSuccess() {
        GameRequestDto dto = new GameRequestDto();
        dto.setTitle("Ticket to Ride");
        dto.setDescription("Train game");
        dto.setCategoryId(1L);
        dto.setMinPlayers(2);
        dto.setMaxPlayers(5);
        dto.setPlayTimeMinutes(60);
        dto.setDifficulty("Easy");
        dto.setRating(BigDecimal.valueOf(4.60));
        dto.setPrice(BigDecimal.valueOf(49.99));

        when(categoryRepository.findById(1L)).thenReturn(Optional.of(testCategory));
        when(gameRepository.save(any(Game.class))).thenAnswer(invocation -> {
            Game savedGame = invocation.getArgument(0);
            savedGame.setGameId(2L);
            return savedGame;
        });

        Game created = gameService.createGame(dto);

        assertThat(created).isNotNull();
        assertThat(created.getGameId()).isEqualTo(2L);
        assertThat(created.getTitle()).isEqualTo("Ticket to Ride");
        verify(gameRepository, times(1)).save(any(Game.class));
    }

    @Test
    @DisplayName("Should throw exception when creating game with non-existent category")
    void testCreateGameCategoryNotFound() {
        GameRequestDto dto = new GameRequestDto();
        dto.setTitle("Unknown");
        dto.setCategoryId(999L);

        when(categoryRepository.findById(999L)).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class, () -> gameService.createGame(dto));
        verify(gameRepository, never()).save(any(Game.class));
    }

    @Test
    @DisplayName("Should delete game when it exists")
    void testDeleteGameSuccess() {
        when(gameRepository.existsById(1L)).thenReturn(true);
        doNothing().when(gameRepository).deleteById(1L);

        gameService.deleteGame(1L);

        verify(gameRepository, times(1)).deleteById(1L);
    }
}
