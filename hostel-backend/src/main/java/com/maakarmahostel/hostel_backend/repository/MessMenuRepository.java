package com.maakarmahostel.hostel_backend.repository;

import com.maakarmahostel.hostel_backend.model.MessMenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessMenuRepository extends JpaRepository<MessMenuItem, Long> {
    List<MessMenuItem> findByDayOfWeek(String dayOfWeek);
    List<MessMenuItem> findByMealType(String mealType);
}
