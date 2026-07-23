package com.hfi.website.controller;

import com.hfi.website.entity.Partner;
import com.hfi.website.entity.PartnershipInquiry;
import com.hfi.website.repository.PartnerRepository;
import com.hfi.website.repository.PartnershipInquiryRepository;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
public class PartnershipController {

    private final PartnerRepository partnerRepository;
    private final PartnershipInquiryRepository inquiryRepository;

    @GetMapping("/api/partners")
    public List<Partner> currentPartners() {
        return partnerRepository.findByCurrentOrderByDisplayOrder(true);
    }

    @Data
    static class InquiryRequest {
        @NotBlank private String organizationName;
        @NotBlank private String contactName;
        @NotBlank @Email private String contactEmail;
        private String partnershipModel;
        private String message;
    }

    @PostMapping("/api/partnerships/inquire")
    public ResponseEntity<PartnershipInquiry> inquire(@jakarta.validation.Valid @RequestBody InquiryRequest req) {
        PartnershipInquiry inquiry = PartnershipInquiry.builder()
                .organizationName(req.getOrganizationName())
                .contactName(req.getContactName())
                .contactEmail(req.getContactEmail())
                .partnershipModel(req.getPartnershipModel())
                .message(req.getMessage())
                .build();
        inquiryRepository.save(inquiry);
        return ResponseEntity.accepted().body(inquiry);
    }
}
