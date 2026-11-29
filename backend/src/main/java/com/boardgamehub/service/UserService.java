```java
package com.boardgamehub.service;

import com.boardgamehub.dto.UserRegisterDto;
import com.boardgamehub.model.Role;
import com.boardgamehub.model.User;
import com.boardgamehub.repository.RoleRepository;
import com.boardgamehub.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    @Autowired
    public UserService(UserRepository userRepository,
                      RoleRepository roleRepository) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
    }

    // Get all users
    @Transactional(readOnly = true)
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get user by ID
    @Transactional(readOnly = true)
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    // Get user by username
    @Transactional(readOnly = true)
    public Optional<User> getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    // Register a new user
    public User registerUser(UserRegisterDto dto) {

        if (userRepository.existsByUsername(dto.getUsername())) {
            throw new IllegalArgumentException(
                    "Username '" + dto.getUsername() + "' is already taken."
            );
        }

        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException(
                    "Email '" + dto.getEmail() + "' is already registered."
            );
        }

        User user = new User();

        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        user.setFullName(dto.getFullName());

        // Encrypt password using BCrypt
        user.setPasswordHash(
                passwordEncoder.encode(dto.getPassword())
        );

        // Assign default role
        roleRepository.findByRoleName("ROLE_USER")
                .ifPresent(user.getRoles()::add);

        return userRepository.save(user);
    }

    // Login user
    @Transactional(readOnly = true)
    public Optional<User> loginUser(String username, String password) {

        Optional<User> userOptional =
                userRepository.findByUsername(username);

        if (userOptional.isEmpty()) {
            return Optional.empty();
        }

        User user = userOptional.get();

        // Verify entered password against encrypted password
        if (passwordEncoder.matches(
                password, user.getPasswordHash())) {
            return Optional.of(user);
        }

        return Optional.empty();
    }
}
```
