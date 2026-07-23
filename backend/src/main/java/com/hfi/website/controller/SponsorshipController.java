package com.hfi.website.controller;

import com.hfi.website.entity.Sponsorship;
import com.hfi.website.repository.SponsorshipRepository;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sponsorships")
@RequiredArgsConstructor
public class SponsorshipController {

    private final SponsorshipRepository sponsorshipRepository;

    @Data
    static class InquiryRequest {
        @NotBlank private String organizationName;
        @NotBlank private String contactName;
        @NotBlank @Email private String contactEmail;
        private String tier;
        private String message;
    }

    @PostMapping("/inquire")
    public ResponseEntity<Sponsorship> inquire(@jakarta.validation.Valid @RequestBody InquiryRequest req) {
        Sponsorship sponsorship = Sponsorship.builder()
                .organizationName(req.getOrganizationName())
                .contactName(req.getContactName())
                .contactEmail(req.getContactEmail())
                .tier(req.getTier())
                .message(req.getMessage())
                .build();
        sponsorshipRepository.save(sponsorship);
        return ResponseEntity.accepted().body(sponsorship);
    }
}
