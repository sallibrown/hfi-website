package com.hfi.website.controller;

import com.hfi.website.entity.Article;
import com.hfi.website.entity.BlogComment;
import com.hfi.website.entity.BlogPost;
import com.hfi.website.repository.BlogCommentRepository;
import com.hfi.website.repository.BlogPostRepository;
import jakarta.persistence.EntityNotFoundException;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/blog")
@RequiredArgsConstructor
public class BlogController {

    private final BlogPostRepository blogPostRepository;
    private final BlogCommentRepository blogCommentRepository;

    @GetMapping
    public Page<BlogPost> list(@RequestParam(required = false) String category,
                                @RequestParam(defaultValue = "0") int page,
                                @RequestParam(defaultValue = "10") int size) {
        PageRequest pr = PageRequest.of(page, size);
        return category != null
                ? blogPostRepository.findByStatusAndCategory(Article.ContentStatus.PUBLISHED, category, pr)
                : blogPostRepository.findByStatus(Article.ContentStatus.PUBLISHED, pr);
    }

    @GetMapping("/{slug}")
    public BlogPost get(@PathVariable String slug) {
        BlogPost post = blogPostRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Blog post not found: " + slug));
        if (post.getStatus() != Article.ContentStatus.PUBLISHED) throw new EntityNotFoundException("Blog post not found: " + slug);
        return post;
    }

    @GetMapping("/{slug}/comments")
    public List<BlogComment> comments(@PathVariable String slug) {
        BlogPost post = blogPostRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Blog post not found: " + slug));
        return blogCommentRepository.findByBlogPostIdAndApprovedTrue(post.getId());
    }

    @Data
    static class CommentRequest {
        @NotBlank private String commenterName;
        private String commenterEmail;
        @NotBlank private String comment;
    }

    @PostMapping("/{slug}/comments")
    public ResponseEntity<BlogComment> addComment(@PathVariable String slug, @jakarta.validation.Valid @RequestBody CommentRequest req) {
        BlogPost post = blogPostRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Blog post not found: " + slug));

        BlogComment comment = BlogComment.builder()
                .blogPost(post)
                .commenterName(req.getCommenterName())
                .commenterEmail(req.getCommenterEmail())
                .comment(req.getComment())
                .approved(false) // held for moderation
                .build();
        blogCommentRepository.save(comment);
        return ResponseEntity.accepted().body(comment);
    }
}
