package com.boardgamehub.repository;

import com.boardgamehub.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * CategoryRepository
 * Provides CRUD operations and custom finder methods for Category entities.
 * Member 4: Database Connectivity Module
 */
@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {
    
    Optional<Category> findByCategoryNameIgnoreCase(String categoryName);
    
    boolean existsByCategoryNameIgnoreCase(String categoryName);
}
