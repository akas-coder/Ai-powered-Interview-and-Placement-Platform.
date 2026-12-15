package com.placement.backend.repository;

import com.placement.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for User entity.
 * Spring Data JPA auto-implements all CRUD operations.
 * We only need to declare custom query methods here.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /** Find user by email (used for login) */
    Optional<User> findByEmail(String email);

    /** Check if email is already registered (used during signup) */
    boolean existsByEmail(String email);
}
