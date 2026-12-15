package com.placement.backend.repository;

import com.placement.backend.entity.StudentProfile;
import com.placement.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for StudentProfile entity.
 * Provides hierarchical queries for Admin / TPO (College -> Branch -> Student Roster).
 */
@Repository
public interface StudentProfileRepository extends JpaRepository<StudentProfile, Long> {

    Optional<StudentProfile> findByUser(User user);

    Optional<StudentProfile> findByUserId(Long userId);

    List<StudentProfile> findByCollegeIgnoreCase(String college);

    List<StudentProfile> findByCollegeIgnoreCaseAndBranchIgnoreCase(String college, String branch);

    List<StudentProfile> findByBranchIgnoreCase(String branch);

    @Query("SELECT DISTINCT p.college FROM StudentProfile p WHERE p.college IS NOT NULL AND p.college != ''")
    List<String> findDistinctColleges();

    @Query("SELECT DISTINCT p.branch FROM StudentProfile p WHERE LOWER(p.college) = LOWER(:college) AND p.branch IS NOT NULL AND p.branch != ''")
    List<String> findDistinctBranchesByCollege(@Param("college") String college);
}
