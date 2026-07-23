package com.hfi.website.controller;

import com.hfi.website.entity.VolunteerApplication;
import com.hfi.website.repository.VolunteerApplicationRepository;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/volunteer")
@RequiredArgsConstructor
public class VolunteerController {

    private final VolunteerApplicationRepository volunteerApplicationRepository;

    @Data
    static class ApplyRequest {
        @NotBlank private String fullName;
        @NotBlank @Email private String email;
        private String phone;
        private String areasOfInterest; // comma separated
        private String availability;
        private String skills;
        private String cvFileUrl; // uploaded via separate file-upload endpoint/service (e.g. S3-compatible)
    }

    @PostMapping("/apply")
    public ResponseEntity<VolunteerApplication> apply(@jakarta.validation.Valid @RequestBody ApplyRequest req) {
        VolunteerApplication application = VolunteerApplication.builder()
                .fullName(req.getFullName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .areasOfInterest(req.getAreasOfInterest())
                .availability(req.getAvailability())
                .skills(req.getSkills())
                .cvFileUrl(req.getCvFileUrl())
                .build();
        volunteerApplicationRepository.save(application);
        return ResponseEntity.accepted().body(application);
        // TODO: send automated confirmation email
    }
}
