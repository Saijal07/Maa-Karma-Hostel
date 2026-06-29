package com.maakarmahostel.hostel_backend.service;

import com.maakarmahostel.hostel_backend.model.Room;
import com.maakarmahostel.hostel_backend.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public List<Room> getAvailableRooms() {
        return roomRepository.findByIsAvailableTrue();
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Room not found: " + id));
    }

    public Room createRoom(Room room) {
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, Room updatedRoom) {
        Room room = getRoomById(id);
        room.setName(updatedRoom.getName());
        room.setType(updatedRoom.getType());
        room.setCapacity(updatedRoom.getCapacity());
        room.setPricePerMonth(updatedRoom.getPricePerMonth());
        room.setAmenities(updatedRoom.getAmenities());
        room.setIsAvailable(updatedRoom.getIsAvailable());
        room.setDescription(updatedRoom.getDescription());
        if (updatedRoom.getFloor() != null) room.setFloor(updatedRoom.getFloor());
        return roomRepository.save(room);
    }

    public void deleteRoom(Long id) {
        roomRepository.deleteById(id);
    }
}