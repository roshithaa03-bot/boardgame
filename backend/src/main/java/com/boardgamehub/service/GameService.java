package com.boardgamehub.service;

import com.boardgamehub.dto.GameRequestDto;
import com.boardgamehub.model.Category;
import com.boardgamehub.model.Game;
import com.boardgamehub.repository.CategoryRepository;
import com.boardgamehub.repository.GameRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * GameService
 * Business logic for Board Games CRUD and searching.
 * Member 2: Game Management, Add, Update, Delete, View Details, Search & Filter API
 * Member 4: Database Connectivity and Operations
 */
@Service
@Transactional
public class GameService {

    private final GameRepository gameRepository;
    private final CategoryRepository categoryRepository;

    @Autowired
    public GameService(GameRepository gameRepository, CategoryRepository categoryRepository) {
        this.gameRepository = gameRepository;
        this.categoryRepository = categoryRepository;
    }

    @Transactional(readOnly = true)
    public List<Game> getAllGames() {
        return gameRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<Game> getGameById(Long id) {
        return gameRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public List<Game> searchGamesByTitle(String query) {
        return gameRepository.findByTitleContainingIgnoreCase(query);
    }

    @Transactional(readOnly = true)
    public List<Game> getGamesByCategory(Long categoryId) {
        return gameRepository.findByCategoryCategoryId(categoryId);
    }

    @Transactional(readOnly = true)
    public List<Game> filterGames(String query, Long categoryId, Integer players) {
        return gameRepository.searchGames(query, categoryId, players);
    }

    public Game createGame(GameRequestDto dto) {
        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new IllegalArgumentException("Category not found with ID: " + dto.getCategoryId()));

        Game game = new Game();
        game.setTitle(dto.getTitle());
        game.setDescription(dto.getDescription());
        game.setCategory(category);
        game.setMinPlayers(dto.getMinPlayers());
        game.setMaxPlayers(dto.getMaxPlayers());
        game.setPlayTimeMinutes(dto.getPlayTimeMinutes());
        game.setDifficulty(dto.getDifficulty());
        game.setRating(dto.getRating());
        game.setPrice(dto.getPrice());
        game.setImageUrl(dto.getImageUrl());

        return gameRepository.save(game);
    }

    public Game updateGame(Long id, GameRequestDto dto) {
        Game game = gameRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Game not found with ID: " + id));

        Category category = categoryRepository.findById(dto.getCategoryId())
                .orElseThrow(() -> new IllegalArgumentException("Category not found with ID: " + dto.getCategoryId()));

        game.setTitle(dto.getTitle());
        game.setDescription(dto.getDescription());
        game.setCategory(category);
        game.setMinPlayers(dto.getMinPlayers());
        game.setMaxPlayers(dto.getMaxPlayers());
        game.setPlayTimeMinutes(dto.getPlayTimeMinutes());
        game.setDifficulty(dto.getDifficulty());
        game.setRating(dto.getRating());
        game.setPrice(dto.getPrice());
        if (dto.getImageUrl() != null && !dto.getImageUrl().isBlank()) {
            game.setImageUrl(dto.getImageUrl());
        }

        return gameRepository.save(game);
    }

    public void deleteGame(Long id) {
        if (!gameRepository.existsById(id)) {
            throw new IllegalArgumentException("Cannot delete: Game not found with ID: " + id);
        }
        gameRepository.deleteById(id);
    }
}
