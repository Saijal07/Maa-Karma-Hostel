package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.model.MessMenuItem;
import com.maakarmahostel.hostel_backend.model.MessPrice;
import com.maakarmahostel.hostel_backend.service.MessService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/mess")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MessController {

    private final MessService messService;

    @GetMapping("/menu")
    public ResponseEntity<List<MessMenuItem>> getFullMenu() {
        return ResponseEntity.ok(messService.getFullMenu());
    }

    @GetMapping("/menu/{day}")
    public ResponseEntity<List<MessMenuItem>> getMenuByDay(@PathVariable String day) {
        return ResponseEntity.ok(messService.getMenuByDay(day));
    }

    @PostMapping("/menu")
    public ResponseEntity<MessMenuItem> saveMenuItem(@RequestBody MessMenuItem item) {
        return ResponseEntity.ok(messService.saveMenuItem(item));
    }

    @DeleteMapping("/menu/{id}")
    public ResponseEntity<Void> deleteMenuItem(@PathVariable Long id) {
        messService.deleteMenuItem(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/prices")
    public ResponseEntity<List<MessPrice>> getAllPrices() {
        return ResponseEntity.ok(messService.getAllPrices());
    }

    @PostMapping("/prices")
    public ResponseEntity<MessPrice> savePrice(@RequestBody MessPrice price) {
        return ResponseEntity.ok(messService.savePrice(price));
    }

    @DeleteMapping("/prices/{id}")
    public ResponseEntity<Void> deletePrice(@PathVariable Long id) {
        messService.deletePrice(id);
        return ResponseEntity.ok().build();
    }
}
