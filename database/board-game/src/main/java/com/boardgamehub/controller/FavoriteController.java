package com.boardgamehub.controller;

import com.boardgamehub.model.Favorite;
import com.boardgamehub.service.FavoriteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * FavoriteController
 * Member 4: Favorites Table Management & Operations
 */
@RestController
@RequestMapping("/api/favorites")
@CrossOrigin(origins = "*")
public class FavoriteController {

    private final FavoriteService favoriteService;

    @Autowired
    public FavoriteController(FavoriteService favoriteService) {
        this.favoriteService = favoriteService;
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Favorite>> getUserFavorites(@PathVariable Long userId) {
        return ResponseEntity.ok(favoriteService.getUserFavorites(userId));
    }

    @GetMapping("/check")
    public ResponseEntity<Boolean> isFavorited(
            @RequestParam("userId") Long userId,
            @RequestParam("gameId") Long gameId) {
        return ResponseEntity.ok(favoriteService.isFavorited(userId, gameId));
    }

    @PostMapping
    public ResponseEntity<?> addFavorite(
            @RequestParam("userId") Long userId,
            @RequestParam("gameId") Long gameId) {
        try {
            Favorite favorite = favoriteService.addFavorite(userId, gameId);
            return new ResponseEntity<>(favorite, HttpStatus.CREATED);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @DeleteMapping
    public ResponseEntity<?> removeFavorite(
            @RequestParam("userId") Long userId,
            @RequestParam("gameId") Long gameId) {
        favoriteService.removeFavorite(userId, gameId);
        return ResponseEntity.noContent().build();
    }
}
