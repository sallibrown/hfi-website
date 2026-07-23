package com.hfi.website.repository;

import com.hfi.website.entity.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.Instant;
import java.util.Optional;

public interface EventRepository extends JpaRepository<Event, Long> {
    Optional<Event> findBySlug(String slug);
    Page<Event> findByStartDatetimeGreaterThanEqualOrderByStartDatetimeAsc(Instant now, Pageable pageable);
    Page<Event> findByStartDatetimeLessThanOrderByStartDatetimeDesc(Instant now, Pageable pageable);
    Page<Event> findByEventType(String eventType, Pageable pageable);
}
