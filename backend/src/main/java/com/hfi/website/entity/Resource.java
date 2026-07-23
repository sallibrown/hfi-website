package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "resources")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Resource {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 250)
    private String title;

    @Column(length = 500)
    private String description;

    @Column(length = 60)
    private String category;

    @Column(nullable = false, length = 30)
    @Builder.Default
    private String language = "en";

    @Column(name = "file_url", nullable = false)
    private String fileUrl;

    @Column(name = "file_format", length = 20)
    private String fileFormat;

    @Column(nullable = false)
    @Builder.Default
    private boolean gated = false;

    @Column(name = "download_count", nullable = false)
    @Builder.Default
    private Long downloadCount = 0L;

    @Column(name = "created_at", updatable = false)
    @Builder.Default
    private Instant createdAt = Instant.now();
}
