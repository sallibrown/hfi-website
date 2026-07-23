package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "article_faqs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ArticleFaq {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "article_id", nullable = false)
    private Article article;

    @Column(nullable = false, length = 500)
    private String question;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String answer;

    @Column(name = "display_order")
    @Builder.Default
    private Integer displayOrder = 0;
}
