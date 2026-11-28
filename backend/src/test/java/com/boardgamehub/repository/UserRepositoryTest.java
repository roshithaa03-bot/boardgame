package com.boardgamehub.repository;

import com.boardgamehub.model.User;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;
import org.springframework.test.context.ActiveProfiles;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * UserRepositoryTest
 * Member 4: User Table Management & Unit Testing
 */
@DataJpaTest
@ActiveProfiles("h2")
public class UserRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private UserRepository userRepository;

    @Test
    @DisplayName("Should save user and find by username")
    void testSaveAndFindByUsername() {
        User user = new User(null, "johndoe", "john@example.com", "secret123", "John Doe");
        entityManager.persistAndFlush(user);

        Optional<User> found = userRepository.findByUsername("johndoe");
        assertThat(found).isPresent();
        assertThat(found.get().getEmail()).isEqualTo("john@example.com");
        assertThat(found.get().getFullName()).isEqualTo("John Doe");
    }

    @Test
    @DisplayName("Should check existence by email correctly")
    void testExistsByEmail() {
        User user = new User(null, "janedoe", "jane@example.com", "secret123", "Jane Doe");
        entityManager.persistAndFlush(user);

        assertThat(userRepository.existsByEmail("jane@example.com")).isTrue();
        assertThat(userRepository.existsByEmail("nonexistent@example.com")).isFalse();
    }
}
