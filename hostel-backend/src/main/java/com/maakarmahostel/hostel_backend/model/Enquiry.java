package com.maakarmahostel.hostel_backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "enquiries")
public class Enquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String phone;

    private String email;

    @Column(nullable = false)
    private String message;

    @Column(name = "room_type")
    private String roomType;

    private String status = "new";

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();
}
