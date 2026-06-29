package com.maakarmahostel.hostel_backend.service;

import com.maakarmahostel.hostel_backend.dto.LoginRequest;
import com.maakarmahostel.hostel_backend.dto.LoginResponse;
import com.maakarmahostel.hostel_backend.model.Manager;
import com.maakarmahostel.hostel_backend.model.User;
import com.maakarmahostel.hostel_backend.repository.ManagerRepository;
import com.maakarmahostel.hostel_backend.repository.UserRepository;
import com.maakarmahostel.hostel_backend.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final ManagerRepository managerRepository;
    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public LoginResponse login(LoginRequest request) {
        return managerRepository
                .findByUsername(request.getUsername())
                .map(manager -> loginManager(request, manager))
                .orElseGet(() -> loginUser(request));
    }

    private LoginResponse loginManager(LoginRequest request, Manager manager) {
        if (!passwordEncoder.matches(request.getPassword(), manager.getPasswordHash())) {
            throw new RuntimeException("Invalid username or password");
        }

        String token = jwtUtil.generateToken(
                manager.getUsername(),
                manager.getRole(),
                manager.getName()
        );

        return new LoginResponse(token, manager.getRole(), manager.getName(), manager.getUsername());
    }

    private LoginResponse loginUser(LoginRequest request) {
        User user = userRepository
                .findByUsername(request.getUsername())
                .filter(User::getIsActive)
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid username or password");
        }

        String token = jwtUtil.generateToken(
                user.getUsername(),
                user.getRole(),
                user.getFullName()
        );

        return new LoginResponse(token, user.getRole(), user.getFullName(), user.getUsername());
    }
}
