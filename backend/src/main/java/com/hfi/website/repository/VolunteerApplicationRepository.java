package com.hfi.website.repository;

import com.hfi.website.entity.VolunteerApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface VolunteerApplicationRepository extends JpaRepository<VolunteerApplication, Long> {
    Page<VolunteerApplication> findByStatus(VolunteerApplication.Status status, Pageable pageable);
    Page<VolunteerApplication> findByEmail(String email, Pageable pageable);
}
