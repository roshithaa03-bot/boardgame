package com.boardgamehub.controller;

import com.boardgamehub.dto.GameRequestDto;
import com.boardgamehub.model.Game;
import com.boardgamehub.service.GameService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * GameController
 * Member 2: Game Backend Development
 * Modules: Game Management, Add Game, Update Game, Delete Game, View Game Details, Search & Filter API
 */
@RestController
@RequestMapping("/api/games")
@CrossOrigin(origins = "*")
public class GameController {

    private final GameService gameService;

    @Autowired
    public GameController(GameService gameService) {
        this.gameService = gameService;
    }

    // 1. Get all games
    @GetMapping
    public ResponseEntity<List<Game>> getAllGames() {
        return ResponseEntity.ok(gameService.getAllGames());
    }

    // 2. View Game Details by ID
    @GetMapping("/{id}")
    public ResponseEntity<Game> getGameById(@PathVariable Long id) {
        return gameService.getGameById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 3. Search games by title
    @GetMapping("/search")
    public ResponseEntity<List<Game>> searchGames(@RequestParam("query") String query) {
        return ResponseEntity.ok(gameService.searchGamesByTitle(query));
    }

    // 4. Filter games by category ID
    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Game>> getGamesByCategory(@PathVariable Long categoryId) {
        return ResponseEntity.ok(gameService.getGamesByCategory(categoryId));
    }

    // 5. Advanced filter (query, category, player count)
    @GetMapping("/filter")
    public ResponseEntity<List<Game>> filterGames(
            @RequestParam(value = "query", required = false) String query,
            @RequestParam(value = "categoryId", required = false) Long categoryId,
            @RequestParam(value = "players", required = false) Integer players) {
        return ResponseEntity.ok(gameService.filterGames(query, categoryId, players));
    }

    // 6. Add Game Module
    @PostMapping
    public ResponseEntity<?> createGame(@Valid @RequestBody GameRequestDto dto) {
        try {
            Game created = gameService.createGame(dto);
            return new ResponseEntity<>(created, HttpStatus.CREATED);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // 7. Update Game Module
    @PutMapping("/{id}")
    public ResponseEntity<?> updateGame(@PathVariable Long id, @Valid @RequestBody GameRequestDto dto) {
        try {
            Game updated = gameService.updateGame(id, dto);
            return ResponseEntity.ok(updated);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    // 8. Delete Game Module
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGame(@PathVariable Long id) {
        try {
            gameService.deleteGame(id);
            return ResponseEntity.noContent().build();
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }
}
