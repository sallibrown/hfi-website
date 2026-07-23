package com.hfi.website.repository;

import com.hfi.website.entity.HealthTopic;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface HealthTopicRepository extends JpaRepository<HealthTopic, Long> {
    Optional<HealthTopic> findBySlug(String slug);
}
