package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.repository.ComplaintRepository;
import com.maakarmahostel.hostel_backend.repository.EnquiryRepository;
import com.maakarmahostel.hostel_backend.repository.RoomRepository;
import com.maakarmahostel.hostel_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/stats")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class StatsController {

    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final EnquiryRepository enquiryRepository;
    private final ComplaintRepository complaintRepository;

    @GetMapping
    public ResponseEntity<Map<String, Long>> getStats() {
        long totalRooms      = roomRepository.count();
        long availableRooms  = roomRepository.countByIsAvailableTrue();
        long occupiedRooms   = roomRepository.countByIsAvailableFalse();
        long totalTenants    = userRepository.countByIsActiveTrue();
        long newEnquiries    = enquiryRepository.countByStatus("new");
        long openComplaints  = complaintRepository.countByStatusIn(
                               java.util.List.of("pending", "in_progress"));

        return ResponseEntity.ok(Map.of(
            "totalRooms",     totalRooms,
            "availableRooms", availableRooms,
            "occupiedRooms",  occupiedRooms,
            "totalTenants",   totalTenants,
            "newEnquiries",   newEnquiries,
            "openComplaints", openComplaints
        ));
    }
}
