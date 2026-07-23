package com.hfi.website.controller;

import com.hfi.website.entity.NewsletterSubscriber;
import com.hfi.website.repository.NewsletterSubscriberRepository;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/newsletter")
@RequiredArgsConstructor
public class NewsletterController {

    private final NewsletterSubscriberRepository newsletterSubscriberRepository;

    @Data
    static class SubscribeRequest {
        @NotBlank @Email private String email;
    }

    @PostMapping("/subscribe")
    public ResponseEntity<String> subscribe(@jakarta.validation.Valid @RequestBody SubscribeRequest req) {
        if (newsletterSubscriberRepository.existsByEmail(req.getEmail())) {
            return ResponseEntity.ok("Already subscribed");
        }
        newsletterSubscriberRepository.save(NewsletterSubscriber.builder().email(req.getEmail()).build());
        return ResponseEntity.ok("Subscribed");
    }
}
