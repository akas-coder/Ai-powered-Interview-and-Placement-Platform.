package com.placement.backend.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * DTO for registration requests.
 * The frontend sends this JSON body to POST /api/auth/register
 */
@Data
public class RegisterRequest {

    @NotBlank(message = "Full name is required")
    private String fullName;

    @Email(message = "Please provide a valid email address")
    @NotBlank(message = "Email is required")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters long")
    private String password;

    private String college;

    private String branch;

    /**
     * Role: "STUDENT" or "ADMIN"
     * Defaults to STUDENT if not provided.
     */
    private String role;
}
