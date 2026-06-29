package com.maakarmahostel.hostel_backend.repository;

import com.maakarmahostel.hostel_backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
    List<User> findByIsActiveTrue();
    Optional<User> findByPhone(String phone);
    boolean existsByUsername(String username);
    long countByIsActiveTrue();
}
