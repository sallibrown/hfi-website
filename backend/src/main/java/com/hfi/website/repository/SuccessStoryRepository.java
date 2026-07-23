package com.hfi.website.repository;

import com.hfi.website.entity.SuccessStory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface SuccessStoryRepository extends JpaRepository<SuccessStory, Long> {
    Optional<SuccessStory> findBySlug(String slug);
    Page<SuccessStory> findByPublishedTrue(Pageable pageable);
    Page<SuccessStory> findByPublishedTrueAndProgramArea(String programArea, Pageable pageable);
}
