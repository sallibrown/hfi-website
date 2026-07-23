package com.hfi.website.controller;

import com.hfi.website.entity.AskQuestion;
import com.hfi.website.repository.AskQuestionRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ask-hfi")
@RequiredArgsConstructor
public class AskHfiController {

    private final AskQuestionRepository askQuestionRepository;

    @Data
    static class SubmitQuestionRequest {
        @NotBlank
        private String question;
        private String contactEmail;
        private Long topicId;
        private boolean consentToPublish;
    }

    @PostMapping("/submit")
    public ResponseEntity<Void> submit(@RequestBody SubmitQuestionRequest request, HttpServletRequest httpReq) {
        AskQuestion question = AskQuestion.builder()
                .question(request.getQuestion())
                .contactEmail(request.getContactEmail())
                .consentToPublish(request.isConsentToPublish())
                .submittedIp(httpReq.getRemoteAddr())
                .build();
        askQuestionRepository.save(question);
        return ResponseEntity.accepted().build();
    }

    // Public archive of anonymized, consented, staff-answered Q&As
    @GetMapping("/published")
    public Page<AskQuestion> published(@RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "20") int size) {
        return askQuestionRepository.findByPublishedTrue(PageRequest.of(page, size));
    }
}
