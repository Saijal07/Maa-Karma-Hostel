package com.maakarmahostel.hostel_backend.repository;

import com.maakarmahostel.hostel_backend.model.MessPrice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessPriceRepository extends JpaRepository<MessPrice, Long> {
    List<MessPrice> findByIsActiveTrue();
}