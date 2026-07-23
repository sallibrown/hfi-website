package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "volunteer_applications")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class VolunteerApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(name = "full_name", nullable = false, length = 150)
    private String fullName;

    @Column(nullable = false, length = 180)
    private String email;

    @Column(length = 40)
    private String phone;

    @Column(name = "areas_of_interest", length = 500)
    private String areasOfInterest;

    @Column(length = 250)
    private String availability;

    @Column(columnDefinition = "TEXT")
    private String skills;

    @Column(name = "cv_file_url")
    private String cvFileUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    @Builder.Default
    private Status status = Status.SUBMITTED;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reviewed_by")
    private User reviewedBy;

    @Column(name = "created_at", updatable = false)
    @Builder.Default
    private Instant createdAt = Instant.now();

    @Column(name = "updated_at")
    @Builder.Default
    private Instant updatedAt = Instant.now();

    public enum Status { SUBMITTED, UNDER_REVIEW, ACCEPTED, ONBOARDING, REJECTED }

    @PreUpdate
    public void preUpdate() { this.updatedAt = Instant.now(); }
}
