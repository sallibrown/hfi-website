package com.hfi.website.repository;

import com.hfi.website.entity.DonationProject;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DonationProjectRepository extends JpaRepository<DonationProject, Long> {
    List<DonationProject> findByActiveTrue();
}
