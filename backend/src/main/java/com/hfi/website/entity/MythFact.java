package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "myth_facts")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class MythFact {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id", nullable = false)
    private HealthTopic topic;

    @Column(nullable = false, length = 500)
    private String statement;

    @Column(name = "is_myth", nullable = false)
    private boolean isMyth;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String explanation;

    @Column(name = "display_order")
    @Builder.Default
    private Integer displayOrder = 0;
}
