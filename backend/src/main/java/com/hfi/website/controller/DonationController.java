package com.hfi.website.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.hfi.website.entity.Donation;
import com.hfi.website.entity.DonationProject;
import com.hfi.website.repository.DonationProjectRepository;
import com.hfi.website.repository.DonationRepository;
import com.hfi.website.service.FlutterwaveService;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/donations")
@RequiredArgsConstructor
public class DonationController {

    private final DonationRepository donationRepository;
    private final DonationProjectRepository donationProjectRepository;
    private final FlutterwaveService flutterwaveService;

    @Value("${app.payments.flutterwave.webhook-hash}")
    private String webhookHash;

    @GetMapping("/projects")
    public List<DonationProject> listProjects() {
        return donationProjectRepository.findByActiveTrue();
    }

    @Data
    static class InitiateRequest {
        private String donorName;
        @NotBlank @Email private String donorEmail;
        @NotNull @Positive private BigDecimal amount;
        @NotBlank private String currency; // e.g. GMD, USD
        private String frequency; // ONE_TIME, MONTHLY, ANNUAL
        private Long projectId;
    }

    /** Step 1: create a pending Donation record + hosted Flutterwave payment link. */
    @PostMapping("/initiate")
    public ResponseEntity<Map<String, String>> initiate(@jakarta.validation.Valid @RequestBody InitiateRequest req) {
        String txRef = "HFI-" + UUID.randomUUID();

        DonationProject project = null;
        if (req.getProjectId() != null) {
            project = donationProjectRepository.findById(req.getProjectId())
                    .orElseThrow(() -> new EntityNotFoundException("Donation project not found"));
        }

        Donation donation = Donation.builder()
                .donorName(req.getDonorName())
                .donorEmail(req.getDonorEmail())
                .amount(req.getAmount())
                .currency(req.getCurrency())
                .frequency(req.getFrequency() != null
                        ? Donation.Frequency.valueOf(req.getFrequency())
                        : Donation.Frequency.ONE_TIME)
                .project(project)
                .providerTxRef(txRef)
                .status(Donation.Status.PENDING)
                .build();
        donationRepository.save(donation);

        String paymentLink = flutterwaveService.createPaymentLink(
                txRef, req.getAmount(), req.getCurrency(), req.getDonorEmail(),
                req.getDonorName() != null ? req.getDonorName() : "Anonymous Donor");

        return ResponseEntity.ok(Map.of("txRef", txRef, "paymentLink", paymentLink));
    }

    /** Step 2 (client-triggered, best-effort): verify after redirect back from Flutterwave. */
    @GetMapping("/verify/{txRef}")
    public ResponseEntity<Donation> verify(@PathVariable String txRef) {
        Donation donation = donationRepository.findByProviderTxRef(txRef)
                .orElseThrow(() -> new EntityNotFoundException("Donation not found for reference: " + txRef));

        if (donation.getStatus() == Donation.Status.PENDING) {
            applyVerification(donation);
        }
        return ResponseEntity.ok(donation);
    }

    /** Step 2 (authoritative): Flutterwave webhook — always re-verify server-side, never trust the payload alone. */
    @PostMapping("/webhook")
    public ResponseEntity<Void> webhook(@RequestHeader(value = "verif-hash", required = false) String signature,
                                         @RequestBody JsonNode payload) {
        if (webhookHash == null || webhookHash.isBlank() || !webhookHash.equals(signature)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        String txRef = payload.path("data").path("tx_ref").asText(null);
        if (txRef == null) {
            return ResponseEntity.badRequest().build();
        }

        donationRepository.findByProviderTxRef(txRef).ifPresent(this::applyVerification);
        return ResponseEntity.ok().build();
    }

    private void applyVerification(Donation donation) {
        JsonNode verification = flutterwaveService.verifyTransactionByTxRef(donation.getProviderTxRef());
        JsonNode data = verification.path("data");

        boolean success = "successful".equalsIgnoreCase(data.path("status").asText())
                && data.path("amount").decimalValue().compareTo(donation.getAmount()) >= 0
                && data.path("currency").asText().equalsIgnoreCase(donation.getCurrency());

        donation.setStatus(success ? Donation.Status.SUCCESSFUL : Donation.Status.FAILED);
        donation.setProviderTransactionId(data.path("id").asText(null));
        donationRepository.save(donation);
        // TODO: on success and !receiptSent -> send donation receipt email, then set receiptSent = true
    }
}
