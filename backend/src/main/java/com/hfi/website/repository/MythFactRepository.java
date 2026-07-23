package com.hfi.website.repository;

import com.hfi.website.entity.MythFact;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MythFactRepository extends JpaRepository<MythFact, Long> {
    List<MythFact> findByTopicIdOrderByDisplayOrder(Long topicId);
}
