package com.placement.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO for authentication responses (login and register).
 * The backend sends this JSON back to the frontend.
 */
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {

    /** true = success, false = failure */
    private boolean success;

    /** Human-readable message (shown to user) */
    private String message;

    /** JWT token (stored in localStorage by React) */
    private String token;

    /** User's email address */
    private String email;

    /** "STUDENT" or "ADMIN" */
    private String role;
}
