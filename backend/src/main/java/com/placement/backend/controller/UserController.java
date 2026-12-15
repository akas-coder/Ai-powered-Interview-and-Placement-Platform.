package com.placement.backend.controller;

import com.placement.backend.entity.StudentProfile;
import com.placement.backend.entity.User;
import com.placement.backend.repository.StudentProfileRepository;
import com.placement.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

/**
 * User REST Controller.
 * Base URL: /api/user
 * All endpoints here require JWT authentication.
 *
 * Endpoints:
 * GET  /api/user/me      → Get current logged-in user & profile info
 * PUT  /api/user/profile → Update/save current user profile
 */
@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final StudentProfileRepository studentProfileRepository;

    /**
     * Get the current logged-in user's information.
     */
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Map<String, Object> response = new HashMap<>();
        response.put("id", user.getId());
        response.put("email", user.getEmail());
        response.put("role", user.getRole().name());
        response.put("createdAt", user.getCreatedAt());

        Optional<StudentProfile> profileOpt = studentProfileRepository.findByUser(user);
        if (profileOpt.isPresent()) {
            StudentProfile profile = profileOpt.get();
            response.put("fullName", profile.getFullName());
            response.put("phone", profile.getPhone());
            response.put("college", profile.getCollege());
            response.put("branch", profile.getBranch());
            response.put("year", profile.getYear());
            response.put("graduationYear", profile.getGraduationYear());
            response.put("linkedin", profile.getLinkedin());
            response.put("github", profile.getGithub());
            response.put("cgpa", profile.getCgpa());
            response.put("skills", profile.getSkills());
            response.put("resumePath", profile.getResumePath());
            response.put("placementReadinessScore", profile.getPlacementReadinessScore());
        }

        return ResponseEntity.ok(response);
    }

    /**
     * Update or save student profile details.
     */
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(Authentication authentication, @RequestBody Map<String, Object> body) {
        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        StudentProfile profile = studentProfileRepository.findByUser(user)
                .orElseGet(() -> StudentProfile.builder().user(user).build());

        if (body.containsKey("fullName")) {
            profile.setFullName((String) body.get("fullName"));
        }
        if (body.containsKey("phone")) {
            profile.setPhone((String) body.get("phone"));
        }
        if (body.containsKey("college")) {
            profile.setCollege((String) body.get("college"));
        }
        if (body.containsKey("branch")) {
            profile.setBranch((String) body.get("branch"));
        }
        if (body.containsKey("year")) {
            profile.setYear((String) body.get("year"));
        }
        if (body.containsKey("linkedin")) {
            profile.setLinkedin((String) body.get("linkedin"));
        }
        if (body.containsKey("github")) {
            profile.setGithub((String) body.get("github"));
        }
        if (body.containsKey("skills")) {
            profile.setSkills((String) body.get("skills"));
        }
        if (body.containsKey("cgpa") && body.get("cgpa") != null) {
            try {
                profile.setCgpa(Double.valueOf(body.get("cgpa").toString()));
            } catch (Exception ignored) {}
        }

        StudentProfile saved = studentProfileRepository.save(profile);

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("message", "Profile updated successfully");
        response.put("fullName", saved.getFullName());
        response.put("phone", saved.getPhone());
        response.put("college", saved.getCollege());
        response.put("branch", saved.getBranch());
        response.put("year", saved.getYear());
        response.put("linkedin", saved.getLinkedin());
        response.put("github", saved.getGithub());

        return ResponseEntity.ok(response);
    }
}
