package com.placement.backend.controller;

import com.placement.backend.entity.StudentProfile;
import com.placement.backend.repository.StudentProfileRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

/**
 * Admin / TPO (Training & Placement Officer) REST Controller.
 * Base URL: /api/admin
 *
 * Implements the 3-Tier Hierarchy:
 * 1. GET /api/admin/colleges                       -> List all registered colleges
 * 2. GET /api/admin/colleges/{college}/branches   -> List branches inside a selected college
 * 3. GET /api/admin/students                      -> Filter student roster by college, branch, year
 * 4. GET /api/admin/students/{id}                 -> View complete student dossier
 */
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final StudentProfileRepository studentProfileRepository;

    /**
     * Step 1: Admin views all registered colleges with student counts.
     */
    @GetMapping("/colleges")
    public ResponseEntity<?> getColleges() {
        List<String> colleges = studentProfileRepository.findDistinctColleges();
        
        List<Map<String, Object>> result = new ArrayList<>();
        for (String college : colleges) {
            List<StudentProfile> studentsInCollege = studentProfileRepository.findByCollegeIgnoreCase(college);
            List<String> branches = studentProfileRepository.findDistinctBranchesByCollege(college);
            
            Map<String, Object> colMap = new HashMap<>();
            colMap.put("name", college);
            colMap.put("totalStudents", studentsInCollege.size());
            colMap.put("branchesCount", branches.size());
            colMap.put("branches", branches);
            result.add(colMap);
        }

        return ResponseEntity.ok(result);
    }

    /**
     * Step 2: Admin enters a specific college and gets its departments / branches.
     */
    @GetMapping("/colleges/{college}/branches")
    public ResponseEntity<?> getBranchesForCollege(@PathVariable String college) {
        List<String> branches = studentProfileRepository.findDistinctBranchesByCollege(college);
        return ResponseEntity.ok(branches);
    }

    /**
     * Step 3: Admin filters students by College, Branch, Year, or Search Query.
     */
    @GetMapping("/students")
    public ResponseEntity<?> getStudents(
            @RequestParam(required = false) String college,
            @RequestParam(required = false) String branch,
            @RequestParam(required = false) String year,
            @RequestParam(required = false) String search
    ) {
        List<StudentProfile> all = studentProfileRepository.findAll();

        List<Map<String, Object>> filtered = all.stream()
                .filter(p -> college == null || college.trim().isEmpty() || 
                        (p.getCollege() != null && p.getCollege().equalsIgnoreCase(college.trim())))
                .filter(p -> branch == null || branch.trim().isEmpty() || 
                        (p.getBranch() != null && p.getBranch().equalsIgnoreCase(branch.trim())))
                .filter(p -> year == null || year.trim().isEmpty() || 
                        (p.getYear() != null && p.getYear().equalsIgnoreCase(year.trim())))
                .filter(p -> {
                    if (search == null || search.trim().isEmpty()) return true;
                    String q = search.toLowerCase();
                    boolean nameMatch = p.getFullName() != null && p.getFullName().toLowerCase().contains(q);
                    boolean emailMatch = p.getUser() != null && p.getUser().getEmail().toLowerCase().contains(q);
                    boolean skillMatch = p.getSkills() != null && p.getSkills().toLowerCase().contains(q);
                    return nameMatch || emailMatch || skillMatch;
                })
                .map(this::mapStudentSummary)
                .collect(Collectors.toList());

        return ResponseEntity.ok(filtered);
    }

    /**
     * Step 4: Admin clicks on a student to view their complete dossier.
     */
    @GetMapping("/students/{id}")
    public ResponseEntity<?> getStudentDossier(@PathVariable Long id) {
        StudentProfile p = studentProfileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Student record not found with ID: " + id));

        Map<String, Object> dossier = new HashMap<>();
        dossier.put("id", p.getId());
        dossier.put("fullName", p.getFullName());
        dossier.put("email", p.getUser() != null ? p.getUser().getEmail() : "");
        dossier.put("phone", p.getPhone());
        dossier.put("college", p.getCollege());
        dossier.put("branch", p.getBranch());
        dossier.put("year", p.getYear());
        dossier.put("cgpa", p.getCgpa());
        dossier.put("skills", p.getSkills());
        dossier.put("linkedin", p.getLinkedin());
        dossier.put("github", p.getGithub());
        dossier.put("resumePath", p.getResumePath());
        dossier.put("readinessScore", p.getPlacementReadinessScore() != null ? p.getPlacementReadinessScore() : 78.0);
        dossier.put("registeredAt", p.getCreatedAt());

        return ResponseEntity.ok(dossier);
    }

    private Map<String, Object> mapStudentSummary(StudentProfile p) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", p.getId());
        map.put("fullName", p.getFullName() != null ? p.getFullName() : "Student");
        map.put("email", p.getUser() != null ? p.getUser().getEmail() : "");
        map.put("phone", p.getPhone());
        map.put("college", p.getCollege());
        map.put("branch", p.getBranch());
        map.put("year", p.getYear());
        map.put("cgpa", p.getCgpa() != null ? p.getCgpa() : 8.5);
        map.put("skills", p.getSkills());
        map.put("linkedin", p.getLinkedin());
        map.put("github", p.getGithub());
        map.put("readinessScore", p.getPlacementReadinessScore() != null ? p.getPlacementReadinessScore() : 78.0);
        return map;
    }
}
