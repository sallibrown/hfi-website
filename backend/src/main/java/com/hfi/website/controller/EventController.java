package com.hfi.website.controller;

import com.hfi.website.entity.Event;
import com.hfi.website.entity.EventRegistration;
import com.hfi.website.repository.EventRegistrationRepository;
import com.hfi.website.repository.EventRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;

@RestController
@RequestMapping("/api/events")
@RequiredArgsConstructor
public class EventController {

    private final EventRepository eventRepository;
    private final EventRegistrationRepository registrationRepository;

    @GetMapping
    public Page<Event> listEvents(@RequestParam(defaultValue = "upcoming") String when,
                                   @RequestParam(defaultValue = "0") int page,
                                   @RequestParam(defaultValue = "12") int size) {
        PageRequest pr = PageRequest.of(page, size);
        Instant now = Instant.now();
        return "past".equalsIgnoreCase(when)
                ? eventRepository.findByStartDatetimeLessThanOrderByStartDatetimeDesc(now, pr)
                : eventRepository.findByStartDatetimeGreaterThanEqualOrderByStartDatetimeAsc(now, pr);
    }

    @GetMapping("/{slug}")
    public Event getEvent(@PathVariable String slug) {
        return eventRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Event not found: " + slug));
    }

    @Data
    static class RegisterRequest {
        @NotBlank private String fullName;
        @NotBlank @Email private String email;
        private String phone;
    }

    @PostMapping("/{slug}/register")
    public ResponseEntity<EventRegistration> register(@PathVariable String slug, @jakarta.validation.Valid @RequestBody RegisterRequest req) {
        Event event = eventRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Event not found: " + slug));

        EventRegistration.Status status = EventRegistration.Status.CONFIRMED;
        if (event.getCapacity() != null) {
            long confirmed = registrationRepository.countByEventIdAndStatus(event.getId(), EventRegistration.Status.CONFIRMED);
            if (confirmed >= event.getCapacity()) {
                status = EventRegistration.Status.WAITLISTED;
            }
        }

        EventRegistration registration = EventRegistration.builder()
                .event(event)
                .fullName(req.getFullName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .status(status)
                .build();

        registrationRepository.save(registration);
        return ResponseEntity.ok(registration);
        // TODO: send automated confirmation email + "add to calendar" links via EmailService
    }
}
