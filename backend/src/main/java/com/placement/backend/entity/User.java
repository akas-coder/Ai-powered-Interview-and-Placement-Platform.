package com.placement.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * User entity - maps to the "users" table in MySQL.
 * Stores authentication info (email + hashed password + role).
 */
@Entity
@Table(name = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Email is the unique login identifier */
    @Column(unique = true, nullable = false)
    private String email;

    /** BCrypt-hashed password (never store plain text!) */
    @Column(nullable = false)
    private String password;

    /** STUDENT or ADMIN */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    /** Automatically set timestamp before first save */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
