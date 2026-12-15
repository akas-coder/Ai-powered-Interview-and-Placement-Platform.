package com.placement.backend.security;

import com.placement.backend.entity.User;
import com.placement.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Custom implementation of Spring Security's UserDetailsService.
 * Spring Security calls this to load user details from DB during authentication.
 *
 * We use email as the "username" field.
 * The authority is set as "ROLE_STUDENT" or "ROLE_ADMIN".
 */
@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    private final UserRepository userRepository;

    /**
     * Called by Spring Security during login.
     * Also called by JwtAuthFilter on every request.
     *
     * @param email the user's email (used as username)
     * @return UserDetails object Spring Security needs for auth
     */
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // Find user in database by email
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));

        // Convert our User entity to Spring Security's UserDetails
        return new org.springframework.security.core.userdetails.User(
                user.getEmail(),
                user.getPassword(),
                List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
                // e.g., "ROLE_STUDENT" or "ROLE_ADMIN"
        );
    }
}
