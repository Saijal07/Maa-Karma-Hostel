package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.model.Manager;
import com.maakarmahostel.hostel_backend.repository.ManagerRepository;
import com.maakarmahostel.hostel_backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/managers")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ManagerController {

    private final ManagerRepository managerRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @GetMapping("/me")
    public ResponseEntity<?> getMe(
            @RequestHeader(value = "Authorization", required = false) String authHeader) {
        String username = extractUsername(authHeader);
        if (username == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));

        return managerRepository.findByUsername(username)
            .map(m -> {
                m.setPasswordHash("[HIDDEN]");
                return ResponseEntity.ok(m);
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @PatchMapping("/me")
    public ResponseEntity<?> updateMe(
            @RequestHeader(value = "Authorization", required = false) String authHeader,
            @RequestBody Map<String, String> body) {
        String username = extractUsername(authHeader);
        if (username == null) return ResponseEntity.status(401).body(Map.of("error", "Unauthorized"));

        return managerRepository.findByUsername(username).map(manager -> {
            if (body.containsKey("name") && !body.get("name").isBlank()) {
                manager.setName(body.get("name"));
            }
            if (body.containsKey("newPassword") && !body.get("newPassword").isBlank()) {
                manager.setPasswordHash(passwordEncoder.encode(body.get("newPassword")));
            }
            managerRepository.save(manager);
            manager.setPasswordHash("[HIDDEN]");
            return ResponseEntity.ok(manager);
        }).orElse(ResponseEntity.notFound().build());
    }

    private String extractUsername(String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) return null;
        return jwtUtil.extractUsername(authHeader.substring(7));
    }
}
