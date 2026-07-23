package com.hfi.website.repository;

import com.hfi.website.entity.BlogComment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BlogCommentRepository extends JpaRepository<BlogComment, Long> {
    List<BlogComment> findByBlogPostIdAndApprovedTrue(Long blogPostId);
}
