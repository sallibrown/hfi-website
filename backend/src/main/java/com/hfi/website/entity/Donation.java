package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;

@Entity
@Table(name = "donations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Donation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "donor_name", length = 150)
    private String donorName;

    @Column(name = "donor_email", nullable = false, length = 180)
    private String donorEmail;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal amount;

    @Column(nullable = false, length = 10)
    @Builder.Default
    private String currency = "GMD";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    @Builder.Default
    private Frequency frequency = Frequency.ONE_TIME;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id")
    private DonationProject project;

    @Column(name = "payment_provider", nullable = false, length = 30)
    @Builder.Default
    private String paymentProvider = "FLUTTERWAVE";

    @Column(name = "provider_tx_ref", nullable = false, unique = true, length = 150)
    private String providerTxRef;

    @Column(name = "provider_transaction_id", length = 150)
    private String providerTransactionId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    @Builder.Default
    private Status status = Status.PENDING;

    @Column(name = "receipt_sent", nullable = false)
    @Builder.Default
    private boolean receiptSent = false;

    @Column(name = "created_at", updatable = false)
    @Builder.Default
    private Instant createdAt = Instant.now();

    @Column(name = "updated_at")
    @Builder.Default
    private Instant updatedAt = Instant.now();

    public enum Frequency { ONE_TIME, MONTHLY, ANNUAL }
    public enum Status { PENDING, SUCCESSFUL, FAILED, CANCELLED }

    @PreUpdate
    public void preUpdate() { this.updatedAt = Instant.now(); }
}
