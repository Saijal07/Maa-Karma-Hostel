package com.maakarmahostel.hostel_backend.repository;

import com.maakarmahostel.hostel_backend.model.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByUsernameOrderByCreatedAtDesc(String username);
    List<Complaint> findByStatusOrderByCreatedAtDesc(String status);
    List<Complaint> findAllByOrderByCreatedAtDesc();
    long countByStatusIn(java.util.List<String> statuses);
}
