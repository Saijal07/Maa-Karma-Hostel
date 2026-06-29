package com.maakarmahostel.hostel_backend.repository;

import com.maakarmahostel.hostel_backend.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface RoomRepository extends JpaRepository<Room, Long> {
    List<Room> findByIsAvailableTrue();
    List<Room> findByType(String type);
    long countByIsAvailableTrue();
    long countByIsAvailableFalse();
}
