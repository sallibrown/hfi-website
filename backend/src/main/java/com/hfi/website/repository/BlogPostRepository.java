package com.hfi.website.repository;

import com.hfi.website.entity.Article;
import com.hfi.website.entity.BlogPost;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {
    Optional<BlogPost> findBySlug(String slug);
    Page<BlogPost> findByStatus(Article.ContentStatus status, Pageable pageable);
    Page<BlogPost> findByStatusAndCategory(Article.ContentStatus status, String category, Pageable pageable);
}
