package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.model.User;
import com.maakarmahostel.hostel_backend.service.EmailService;
import com.maakarmahostel.hostel_backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;
    private final EmailService emailService;

    // MANAGER — get all residents
    @GetMapping
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllActiveUsers());
    }

    // MANAGER — create new resident account
    @PostMapping
    public ResponseEntity<?> createUser(
            @RequestBody Map<String, String> body) {
        try {
            User user = new User();
            user.setUsername(body.get("username"));
            user.setFullName(body.get("fullName"));
            user.setPhone(body.get("phone"));
            user.setEmail(body.get("email"));
            user.setRoomNumber(body.get("roomNumber"));
            user.setRoomType(body.get("roomType"));
            user.setMonthlyRent(new BigDecimal(
                body.getOrDefault("monthlyRent", "0")));
            user.setCheckInDate(body.get("checkInDate"));

            String password = body.get("password");
            User created = userService.createUser(user, password);
            emailService.sendWelcomeEmail(created, password);
            created.setPasswordHash("[HIDDEN]");
            return ResponseEntity.ok(created);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }

    // RESIDENT — get own profile
    @GetMapping("/profile/{username}")
    public ResponseEntity<?> getProfile(@PathVariable String username) {
        try {
            User user = userService.getUserByUsername(username);
            user.setPasswordHash("[HIDDEN]");
            return ResponseEntity.ok(user);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }

    // MANAGER — update resident
    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(
            @PathVariable Long id,
            @RequestBody User user) {
        try {
            User updated = userService.updateUser(id, user);
            updated.setPasswordHash("[HIDDEN]");
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }

    // MANAGER — reset password
    @PatchMapping("/{id}/reset-password")
    public ResponseEntity<?> resetPassword(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        try {
            userService.resetPassword(id, body.get("newPassword"));
            return ResponseEntity.ok(Map.of("message", "Password reset successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }

    // MANAGER — toggle fee paid status
    @PatchMapping("/{id}/fee-paid")
    public ResponseEntity<?> toggleFeePaid(@PathVariable Long id) {
        try {
            User user = userService.getUserById(id);
            user.setFeePaid(!Boolean.TRUE.equals(user.getFeePaid()));
            // Save directly via service
            userService.updateUser(id, user);
            return ResponseEntity.ok(Map.of("feePaid", user.getFeePaid()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // MANAGER — deactivate resident (checkout)
    @PatchMapping("/{id}/deactivate")
    public ResponseEntity<?> deactivateUser(@PathVariable Long id) {
        try {
            userService.deactivateUser(id);
            return ResponseEntity.ok(Map.of("message", "User deactivated"));
        } catch (Exception e) {
            return ResponseEntity.badRequest()
                .body(Map.of("error", e.getMessage()));
        }
    }
}
