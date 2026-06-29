package com.maakarmahostel.hostel_backend.service;

import com.maakarmahostel.hostel_backend.model.MessMenuItem;
import com.maakarmahostel.hostel_backend.model.MessPrice;
import com.maakarmahostel.hostel_backend.repository.MessMenuRepository;
import com.maakarmahostel.hostel_backend.repository.MessPriceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MessService {

    private final MessMenuRepository messMenuRepository;
    private final MessPriceRepository messPriceRepository;

    // Get full weekly menu
    public List<MessMenuItem> getFullMenu() {
        return messMenuRepository.findAll();
    }

    // Get menu for a specific day
    public List<MessMenuItem> getMenuByDay(String day) {
        return messMenuRepository.findByDayOfWeek(day);
    }

    // Add or update a menu item (manager)
    public MessMenuItem saveMenuItem(MessMenuItem item) {
        item.setUpdatedAt(LocalDateTime.now());
        return messMenuRepository.save(item);
    }

    // Delete a menu item (manager)
    public void deleteMenuItem(Long id) {
        messMenuRepository.deleteById(id);
    }

    // Get all active pricing plans
    public List<MessPrice> getAllPrices() {
        return messPriceRepository.findByIsActiveTrue();
    }

    // Add pricing plan (manager)
    public MessPrice savePrice(MessPrice price) {
        return messPriceRepository.save(price);
    }

    // Delete pricing plan (manager)
    public void deletePrice(Long id) {
        messPriceRepository.deleteById(id);
    }
}