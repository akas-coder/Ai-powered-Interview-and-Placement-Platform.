package com.placement.backend.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * StudentProfile entity - maps to "student_profiles" table.
 * Contains all student information beyond basic auth.
 * Linked 1-to-1 with the User entity.
 */
@Entity
@Table(name = "student_profiles")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StudentProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** One student profile per user account */
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    @Column(name = "full_name")
    private String fullName;

    private String phone;

    private String college;

    private String branch;

    private String year;

    @Column(name = "graduation_year")
    private Integer graduationYear;

    private String linkedin;

    private String github;

    /** Comma-separated skills, e.g. "Java,Python,SQL" */
    @Column(columnDefinition = "TEXT")
    private String skills;

    private Double cgpa;

    /** Path to uploaded resume PDF file (Phase 2) */
    @Column(name = "resume_path")
    private String resumePath;

    /** AI-extracted text from PDF resume (Phase 2) */
    @Column(name = "resume_text", columnDefinition = "TEXT")
    private String resumeText;

    /** Overall placement readiness score 0-100 (Phase 6) */
    @Column(name = "placement_readiness_score")
    private Double placementReadinessScore;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
