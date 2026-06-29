package com.maakarmahostel.hostel_backend.service;

import com.maakarmahostel.hostel_backend.model.User;
import com.maakarmahostel.hostel_backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // Manager creates a new resident account
    public User createUser(User user, String rawPassword) {
        if (userRepository.existsByUsername(user.getUsername())) {
            throw new RuntimeException("Username already exists: " + user.getUsername());
        }
        user.setPasswordHash(passwordEncoder.encode(rawPassword));
        user.setRole("USER");
        user.setIsActive(true);
        return userRepository.save(user);
    }

    // Get all active residents
    public List<User> getAllActiveUsers() {
        return userRepository.findByIsActiveTrue();
    }

    // Get single user
    public User getUserById(Long id) {
        return userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found: " + id));
    }

    // Get user by username (for profile page)
    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username)
            .orElseThrow(() -> new RuntimeException("User not found: " + username));
    }

    // Manager updates resident details
    public User updateUser(Long id, User updated) {
        User user = getUserById(id);
        if (updated.getFullName() != null) user.setFullName(updated.getFullName());
        if (updated.getPhone()    != null) user.setPhone(updated.getPhone());
        if (updated.getEmail()    != null) user.setEmail(updated.getEmail());
        if (updated.getRoomNumber()  != null) user.setRoomNumber(updated.getRoomNumber());
        if (updated.getRoomType()    != null) user.setRoomType(updated.getRoomType());
        if (updated.getMonthlyRent() != null) user.setMonthlyRent(updated.getMonthlyRent());
        if (updated.getCheckInDate() != null) user.setCheckInDate(updated.getCheckInDate());
        if (updated.getFeePaid()     != null) user.setFeePaid(updated.getFeePaid());
        return userRepository.save(user);
    }

    // Manager resets resident password
    public void resetPassword(Long id, String newPassword) {
        User user = getUserById(id);
        user.setPasswordHash(passwordEncoder.encode(newPassword));
        userRepository.save(user);
    }

    // Manager deactivates resident (checkout)
    public void deactivateUser(Long id) {
        User user = getUserById(id);
        user.setIsActive(false);
        userRepository.save(user);
    }
}
