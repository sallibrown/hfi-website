package com.hfi.website.controller;

import com.hfi.website.entity.Article;
import com.hfi.website.entity.HealthTopic;
import com.hfi.website.repository.ArticleRepository;
import com.hfi.website.repository.HealthTopicRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/articles")
@RequiredArgsConstructor
public class ArticleController {

    private final ArticleRepository articleRepository;
    private final HealthTopicRepository healthTopicRepository;

    @GetMapping
    public Page<Article> listArticles(
            @RequestParam(required = false) String topicSlug,
            @RequestParam(required = false) String search,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {

        PageRequest pageRequest = PageRequest.of(page, size);

        if (topicSlug != null) {
            HealthTopic topic = healthTopicRepository.findBySlug(topicSlug)
                    .orElseThrow(() -> new EntityNotFoundException("Health topic not found: " + topicSlug));
            return articleRepository.findByStatusAndTopicId(Article.ContentStatus.PUBLISHED, topic.getId(), pageRequest);
        }

        if (search != null && !search.isBlank()) {
            return articleRepository.findByStatusAndTitleContainingIgnoreCase(Article.ContentStatus.PUBLISHED, search, pageRequest);
        }

        return articleRepository.findByStatus(Article.ContentStatus.PUBLISHED, pageRequest);
    }

    @GetMapping("/{slug}")
    public Article getArticle(@PathVariable String slug) {
        Article article = articleRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Article not found: " + slug));
        if (article.getStatus() != Article.ContentStatus.PUBLISHED) {
            throw new EntityNotFoundException("Article not found: " + slug);
        }
        return article;
    }
}
