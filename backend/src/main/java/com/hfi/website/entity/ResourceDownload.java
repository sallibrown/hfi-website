package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "resource_downloads")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ResourceDownload {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "resource_id", nullable = false)
    private Resource resource;

    private String email;

    @Column(name = "downloaded_at", updatable = false)
    @Builder.Default
    private Instant downloadedAt = Instant.now();
}
