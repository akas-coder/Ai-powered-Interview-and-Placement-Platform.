package com.placement.backend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

/**
 * JWT Authentication Filter.
 * Runs ONCE for every incoming HTTP request.
 *
 * HOW IT WORKS (for viva):
 * 1. Read the "Authorization" header from the request
 * 2. Extract the JWT token (strip "Bearer " prefix)
 * 3. Extract email from the token
 * 4. Load user from DB
 * 5. Validate token
 * 6. If valid → set authentication in SecurityContext
 * 7. Pass request to the next filter
 */
@Component
@RequiredArgsConstructor
public class JwtAuthFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final UserDetailsServiceImpl userDetailsService;

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain
    ) throws ServletException, IOException {

        // Step 1: Get the Authorization header
        final String authHeader = request.getHeader("Authorization");

        // Step 2: If header is missing or doesn't start with "Bearer ", skip this filter
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        // Step 3: Extract token (remove "Bearer " prefix)
        String jwt = authHeader.substring(7);

        try {
            // Step 4: Extract email from token
            String email = jwtUtil.extractUsername(jwt);

            // Step 5: If email is valid and user is not yet authenticated
            if (email != null && SecurityContextHolder.getContext().getAuthentication() == null) {

                // Step 6: Load user from database
                UserDetails userDetails = userDetailsService.loadUserByUsername(email);

                // Step 7: Validate the token
                if (jwtUtil.isTokenValid(jwt, userDetails)) {
                    // Step 8: Create authentication token and set it in SecurityContext
                    UsernamePasswordAuthenticationToken authToken =
                            new UsernamePasswordAuthenticationToken(
                                    userDetails,
                                    null,
                                    userDetails.getAuthorities()
                            );
                    authToken.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                    SecurityContextHolder.getContext().setAuthentication(authToken);
                }
            }
        } catch (io.jsonwebtoken.ExpiredJwtException e) {
            logger.warn("JWT token has expired: " + e.getMessage());
        } catch (io.jsonwebtoken.JwtException | IllegalArgumentException e) {
            logger.warn("Invalid JWT token: " + e.getMessage());
        }

        // Step 9: Pass the request to the next filter in the chain
        filterChain.doFilter(request, response);
    }
}
