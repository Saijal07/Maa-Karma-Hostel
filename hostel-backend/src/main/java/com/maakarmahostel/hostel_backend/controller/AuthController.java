package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.dto.ErrorResponse;
import com.maakarmahostel.hostel_backend.dto.LoginRequest;
import com.maakarmahostel.hostel_backend.dto.LoginResponse;
import com.maakarmahostel.hostel_backend.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            LoginResponse response = authService.login(request);
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.status(401)
                    .body(new ErrorResponse("UNAUTHORIZED", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(500)
                    .body(new ErrorResponse("INTERNAL_ERROR", "An error occurred: " + e.getMessage()));
        }
    }
}
