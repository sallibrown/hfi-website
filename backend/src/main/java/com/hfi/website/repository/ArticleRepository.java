package com.hfi.website.repository;

import com.hfi.website.entity.Article;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ArticleRepository extends JpaRepository<Article, Long> {
    Optional<Article> findBySlug(String slug);
    Page<Article> findByStatusAndTopicId(Article.ContentStatus status, Long topicId, Pageable pageable);
    Page<Article> findByStatus(Article.ContentStatus status, Pageable pageable);
    Page<Article> findByStatusAndTitleContainingIgnoreCase(Article.ContentStatus status, String title, Pageable pageable);
}
