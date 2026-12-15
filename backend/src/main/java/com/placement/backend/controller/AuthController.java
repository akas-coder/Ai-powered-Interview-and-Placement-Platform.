package com.placement.backend.controller;

import com.placement.backend.dto.AuthResponse;
import com.placement.backend.dto.LoginRequest;
import com.placement.backend.dto.RegisterRequest;
import com.placement.backend.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Authentication REST Controller.
 * Base URL: /api/auth
 *
 * Endpoints:
 * POST /api/auth/register  → Register new user (PUBLIC)
 * POST /api/auth/login     → Login with email+password (PUBLIC)
 * GET  /api/auth/test      → Health check (PUBLIC)
 */
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {

    private final AuthService authService;

    /**
     * Register a new student or admin.
     * Request body: { fullName, email, password, role }
     * Response: { success, token, email, role, message }
     */
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        log.info("Register request for email: {}", request.getEmail());
        AuthResponse response = authService.register(request);
        if (response.isSuccess()) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    /**
     * Login with email and password.
     * Request body: { email, password }
     * Response: { success, token, email, role, message }
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        log.info("Login request for email: {}", request.getEmail());
        try {
            AuthResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.warn("Login failed for email: {}", request.getEmail());
            return ResponseEntity.badRequest().body(
                    AuthResponse.builder()
                            .success(false)
                            .message("Invalid email or password. Please try again.")
                            .build()
            );
        }
    }

    /**
     * Simple health check to verify backend is running.
     */
    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("✅ AI Placement Backend is running on port 8080!");
    }
}
