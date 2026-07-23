package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "newsletter_subscribers")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class NewsletterSubscriber {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 180)
    private String email;

    @Column(name = "subscribed_at", updatable = false)
    @Builder.Default
    private Instant subscribedAt = Instant.now();

    @Column(nullable = false)
    @Builder.Default
    private boolean active = true;
}
