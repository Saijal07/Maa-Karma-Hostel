package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.model.Enquiry;
import com.maakarmahostel.hostel_backend.service.EmailService;
import com.maakarmahostel.hostel_backend.service.EnquiryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/enquiries")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class EnquiryController {

    private final EnquiryService enquiryService;
    private final EmailService emailService;

    @GetMapping
    public ResponseEntity<List<Enquiry>> getAllEnquiries() {
        return ResponseEntity.ok(enquiryService.getAllEnquiries());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Enquiry>> getByStatus(@PathVariable String status) {
        return ResponseEntity.ok(enquiryService.getEnquiriesByStatus(status));
    }

    @PostMapping
    public ResponseEntity<Enquiry> submitEnquiry(@RequestBody Enquiry enquiry) {
        Enquiry saved = enquiryService.submitEnquiry(enquiry);
        emailService.notifyManagerNewEnquiry(saved);
        emailService.sendEnquiryConfirmation(saved);
        return ResponseEntity.ok(saved);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<Enquiry> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(enquiryService.updateStatus(id, status));
    }
}
