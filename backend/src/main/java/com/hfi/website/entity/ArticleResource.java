package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "article_resources")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ArticleResource {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "article_id", nullable = false)
    private Article article;

    @Column(nullable = false, length = 250)
    private String title;

    @Column(name = "file_url", nullable = false)
    private String fileUrl;

    @Column(name = "file_type", length = 30)
    private String fileType;
}
