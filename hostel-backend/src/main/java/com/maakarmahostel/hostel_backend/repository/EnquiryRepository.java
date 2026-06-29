package com.maakarmahostel.hostel_backend.repository;

import com.maakarmahostel.hostel_backend.model.Enquiry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface EnquiryRepository extends JpaRepository<Enquiry, Long> {
    List<Enquiry> findByStatus(String status);
    long countByStatus(String status);
    List<Enquiry> findAllByOrderByCreatedAtDesc();
}
