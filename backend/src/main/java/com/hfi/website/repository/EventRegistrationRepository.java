package com.hfi.website.repository;

import com.hfi.website.entity.EventRegistration;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EventRegistrationRepository extends JpaRepository<EventRegistration, Long> {
    List<EventRegistration> findByEventId(Long eventId);
    long countByEventIdAndStatus(Long eventId, EventRegistration.Status status);
}
