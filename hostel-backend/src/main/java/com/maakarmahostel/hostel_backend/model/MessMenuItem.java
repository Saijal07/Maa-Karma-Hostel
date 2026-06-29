package com.maakarmahostel.hostel_backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "mess_menu_items")
public class MessMenuItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "day_of_week", nullable = false)
    private String dayOfWeek;

    @Column(name = "meal_type", nullable = false)
    private String mealType;

    @Column(nullable = false)
    private String items;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();
}