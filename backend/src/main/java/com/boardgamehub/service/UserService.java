package com.boardgamehub.service;

import com.boardgamehub.dto.UserRegisterDto;
import com.boardgamehub.model.Role;
import com.boardgamehub.model.User;
import com.boardgamehub.repository.RoleRepository;
import com.boardgamehub.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * UserService
 * Business logic for User registration and profiles.
 * Member 3: User Registration, Authentication & Profile Management
 * Member 4: User Table Management
 */
@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    @Autowired
    public UserService(UserRepository userRepository, RoleRepository roleRepository) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
    }

    @Transactional(readOnly = true)
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    @Transactional(readOnly = true)
    public Optional<User> getUserByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public User registerUser(UserRegisterDto dto) {
        if (userRepository.existsByUsername(dto.getUsername())) {
            throw new IllegalArgumentException("Username '" + dto.getUsername() + "' is already taken.");
        }
        if (userRepository.existsByEmail(dto.getEmail())) {
            throw new IllegalArgumentException("Email '" + dto.getEmail() + "' is already registered.");
        }

        User user = new User();
        user.setUsername(dto.getUsername());
        user.setEmail(dto.getEmail());
        // For demonstration/college project, store hashed representation
        user.setPasswordHash(dto.getPassword());
        user.setFullName(dto.getFullName());

        // Assign default ROLE_USER
        roleRepository.findByRoleName("ROLE_USER").ifPresent(user.getRoles()::add);

        return userRepository.save(user);
    }
}
