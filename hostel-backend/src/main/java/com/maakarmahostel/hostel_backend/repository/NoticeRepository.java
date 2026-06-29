package com.maakarmahostel.hostel_backend.repository;

import com.maakarmahostel.hostel_backend.model.Notice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NoticeRepository extends JpaRepository<Notice, Long> {
    List<Notice> findByIsPinnedTrueOrderByCreatedAtDesc();
    List<Notice> findAllByOrderByCreatedAtDesc();
}
