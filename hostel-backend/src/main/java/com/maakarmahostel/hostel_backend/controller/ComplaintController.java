package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.model.Complaint;
import com.maakarmahostel.hostel_backend.model.User;
import com.maakarmahostel.hostel_backend.repository.UserRepository;
import com.maakarmahostel.hostel_backend.security.JwtUtil;
import com.maakarmahostel.hostel_backend.service.ComplaintService;
import com.maakarmahostel.hostel_backend.service.EmailService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/complaints")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ComplaintController {

    private final ComplaintService complaintService;
    private final JwtUtil jwtUtil;
    private final EmailService emailService;
    private final UserRepository userRepository;

    // RESIDENT — get own complaints
    @GetMapping
    public ResponseEntity<List<Complaint>> getComplaints(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        if (authHeader != null && authHeader.startsWith("Bearer ")) {
            String token = authHeader.substring(7);
            String username = jwtUtil.extractUsername(token);
            String role = jwtUtil.extractRole(token);
            if ("MANAGER".equals(role)) {
                return ResponseEntity.ok(complaintService.getAllComplaints());
            }
            return ResponseEntity.ok(complaintService.getComplaintsByUsername(username));
        }
        return ResponseEntity.ok(List.of());
    }

    // RESIDENT — submit complaint
    @PostMapping
    public ResponseEntity<?> createComplaint(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody Complaint complaint) {
        try {
            if (authHeader != null && authHeader.startsWith("Bearer ")) {
                String token = authHeader.substring(7);
                complaint.setUsername(jwtUtil.extractUsername(token));
            }
            Complaint created = complaintService.createComplaint(complaint);
            emailService.notifyManagerNewComplaint(created);
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // MANAGER — update complaint status
    @PatchMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        try {
            Complaint updated = complaintService.updateStatus(id, body.get("status"));
            userRepository.findByUsername(updated.getUsername()).ifPresent(user ->
                emailService.sendComplaintStatusUpdate(updated, user.getEmail(), user.getFullName())
            );
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // MANAGER — get complaints by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Complaint>> getByStatus(@PathVariable String status) {
        return ResponseEntity.ok(complaintService.getComplaintsByStatus(status));
    }

    // MANAGER — delete complaint
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteComplaint(@PathVariable Long id) {
        try {
            complaintService.deleteComplaint(id);
            return ResponseEntity.ok(Map.of("message", "Complaint deleted"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
