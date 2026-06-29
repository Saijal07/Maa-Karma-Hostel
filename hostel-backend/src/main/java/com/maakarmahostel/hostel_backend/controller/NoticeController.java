package com.maakarmahostel.hostel_backend.controller;

import com.maakarmahostel.hostel_backend.model.Notice;
import com.maakarmahostel.hostel_backend.service.EmailService;
import com.maakarmahostel.hostel_backend.service.NoticeService;
import com.maakarmahostel.hostel_backend.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notices")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class NoticeController {

    private final NoticeService noticeService;
    private final EmailService emailService;
    private final UserService userService;

    @GetMapping
    public ResponseEntity<List<Notice>> getAllNotices() {
        return ResponseEntity.ok(noticeService.getAllNotices());
    }

    @GetMapping("/pinned")
    public ResponseEntity<List<Notice>> getPinnedNotices() {
        return ResponseEntity.ok(noticeService.getPinnedNotices());
    }

    @PostMapping
    public ResponseEntity<Notice> createNotice(@RequestBody Notice notice) {
        Notice saved = noticeService.createNotice(notice);
        // Email all active residents for alert or pinned notices
        if ("alert".equals(saved.getType()) || Boolean.TRUE.equals(saved.getIsPinned())) {
            userService.getAllActiveUsers().forEach(user ->
                emailService.sendNoticeToResident(user, saved)
            );
        }
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNotice(@PathVariable Long id) {
        noticeService.deleteNotice(id);
        return ResponseEntity.ok().build();
    }
}
