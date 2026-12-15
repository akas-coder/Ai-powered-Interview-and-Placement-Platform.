package com.placement.backend.service;

import com.placement.backend.dto.AuthResponse;
import com.placement.backend.dto.LoginRequest;
import com.placement.backend.dto.RegisterRequest;
import com.placement.backend.entity.Role;
import com.placement.backend.entity.StudentProfile;
import com.placement.backend.entity.User;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.repository.UserRepository;
import com.placement.backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Authentication Service - business logic for register and login.
 *
 * Register flow:
 * 1. Check if email already exists
 * 2. Hash the password with BCrypt
 * 3. Save User to DB
 * 4. If STUDENT, also create a StudentProfile
 * 5. Generate JWT and return it
 *
 * Login flow:
 * 1. AuthenticationManager verifies email + password
 * 2. If valid, generate JWT
 * 3. Return JWT + user info
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Check if email is already taken
        if (userRepository.existsByEmail(request.getEmail())) {
            log.warn("Registration attempt with existing email: {}", request.getEmail());
            return AuthResponse.builder()
                    .success(false)
                    .message("This email is already registered. Please login instead.")
                    .build();
        }

        // Determine role (default to STUDENT)
        Role role = "ADMIN".equalsIgnoreCase(request.getRole()) ? Role.ADMIN : Role.STUDENT;

        // Create and save User entity
        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword())) // BCrypt hash
                .role(role)
                .build();
        userRepository.save(user);
        log.info("New user registered: {} as {}", user.getEmail(), role);

        // If STUDENT, create their profile automatically
        if (role == Role.STUDENT) {
            StudentProfile profile = StudentProfile.builder()
                    .user(user)
                    .fullName(request.getFullName())
                    .college(request.getCollege())
                    .branch(request.getBranch())
                    .placementReadinessScore(75.0)
                    .build();
            studentProfileRepository.save(profile);
            log.info("Student profile created for: {} (College: {}, Branch: {})", user.getEmail(), request.getCollege(), request.getBranch());
        }

        // Generate JWT token
        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        return AuthResponse.builder()
                .success(true)
                .message("Registration successful! Welcome to AI Placement Hub.")
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }

    public AuthResponse login(LoginRequest request) {
        // AuthenticationManager checks email + password against DB
        // Throws BadCredentialsException if invalid
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        // If we reach here, credentials are valid
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Generate JWT token
        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        log.info("User logged in: {}", user.getEmail());

        return AuthResponse.builder()
                .success(true)
                .message("Login successful!")
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().name())
                .build();
    }
}
