package com.hfi.website.repository;

import com.hfi.website.entity.Resource;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResourceRepository extends JpaRepository<Resource, Long> {
    Page<Resource> findByCategory(String category, Pageable pageable);
    Page<Resource> findByLanguage(String language, Pageable pageable);
}
