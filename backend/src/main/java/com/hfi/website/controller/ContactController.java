package com.hfi.website.controller;

import com.hfi.website.entity.ContactMessage;
import com.hfi.website.repository.ContactMessageRepository;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/contact")
@RequiredArgsConstructor
public class ContactController {

    private final ContactMessageRepository contactMessageRepository;

    @Data
    static class ContactRequest {
        @NotBlank private String fullName;
        @NotBlank @Email private String email;
        private String subjectCategory; // GENERAL, PARTNERSHIP, MEDIA, VOLUNTEER, DONOR
        @NotBlank private String message;
    }

    @PostMapping
    public ResponseEntity<ContactMessage> submit(@jakarta.validation.Valid @RequestBody ContactRequest req) {
        ContactMessage message = ContactMessage.builder()
                .fullName(req.getFullName())
                .email(req.getEmail())
                .subjectCategory(req.getSubjectCategory())
                .message(req.getMessage())
                .build();
        contactMessageRepository.save(message);
        return ResponseEntity.accepted().body(message);
    }
}
