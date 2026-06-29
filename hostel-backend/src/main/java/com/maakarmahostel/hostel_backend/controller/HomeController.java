package com.maakarmahostel.hostel_backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class HomeController {

    @GetMapping("/")
    public ResponseEntity<Map<String, Object>> home() {
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Welcome to Maa Karma Hostel Backend");
        response.put("version", "1.0.0");
        response.put("status", "Running");
        response.put("endpoints", new HashMap<String, String>() {{
            put("Auth", "/api/auth/login");
            put("Rooms", "/api/rooms");
            put("Mess Menu", "/api/mess/menu");
            put("Mess Prices", "/api/mess/prices");
            put("Notices", "/api/notices");
            put("Enquiries", "/api/enquiries");
        }});
        return ResponseEntity.ok(response);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        Map<String, String> response = new HashMap<>();
        response.put("status", "UP");
        response.put("service", "Hostel Backend");
        return ResponseEntity.ok(response);
    }
}
