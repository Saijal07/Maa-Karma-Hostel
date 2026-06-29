package com.maakarmahostel.hostel_backend.service;

import com.maakarmahostel.hostel_backend.model.Enquiry;
import com.maakarmahostel.hostel_backend.repository.EnquiryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EnquiryService {

    private final EnquiryRepository enquiryRepository;

    public List<Enquiry> getAllEnquiries() {
        return enquiryRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<Enquiry> getEnquiriesByStatus(String status) {
        return enquiryRepository.findByStatus(status);
    }

    public Enquiry submitEnquiry(Enquiry enquiry) {
        enquiry.setStatus("new");
        return enquiryRepository.save(enquiry);
    }

    public Enquiry updateStatus(Long id, String status) {
        Enquiry enquiry = enquiryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Enquiry not found: " + id));
        enquiry.setStatus(status);
        return enquiryRepository.save(enquiry);
    }
}
