package com.boardgamehub.controller;

import com.boardgamehub.model.Category;
import com.boardgamehub.model.Game;
import com.boardgamehub.service.GameService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.Optional;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * GameControllerTest
 * Member 4: API Integration Testing Module
 * Tests REST Endpoints using Spring MockMvc.
 */
@WebMvcTest(GameController.class)
public class GameControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private GameService gameService;

    @Test
    @DisplayName("GET /api/games should return 200 OK and JSON array")
    void testGetAllGamesEndpoint() throws Exception {
        Category category = new Category(1L, "Strategy", "Tactical games", "bi-chess");
        Game game = new Game(1L, "Catan", "Trade and build", category,
                3, 4, 90, "Medium", BigDecimal.valueOf(4.70), BigDecimal.valueOf(44.99), "catan.jpg");

        when(gameService.getAllGames()).thenReturn(Arrays.asList(game));

        mockMvc.perform(get("/api/games")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Catan"))
                .andExpect(jsonPath("$[0].difficulty").value("Medium"))
                .andExpect(jsonPath("$[0].category.categoryName").value("Strategy"));
    }

    @Test
    @DisplayName("GET /api/games/1 should return 200 OK when game exists")
    void testGetGameByIdFound() throws Exception {
        Category category = new Category(1L, "Strategy", "Tactical games", "bi-chess");
        Game game = new Game(1L, "Catan", "Trade and build", category,
                3, 4, 90, "Medium", BigDecimal.valueOf(4.70), BigDecimal.valueOf(44.99), "catan.jpg");

        when(gameService.getGameById(1L)).thenReturn(Optional.of(game));

        mockMvc.perform(get("/api/games/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("Catan"))
                .andExpect(jsonPath("$.rating").value(4.70));
    }

    @Test
    @DisplayName("GET /api/games/999 should return 404 Not Found when game does not exist")
    void testGetGameByIdNotFound() throws Exception {
        when(gameService.getGameById(999L)).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/games/999"))
                .andExpect(status().isNotFound());
    }
}
