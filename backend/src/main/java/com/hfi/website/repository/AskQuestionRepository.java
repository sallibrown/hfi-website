package com.hfi.website.repository;

import com.hfi.website.entity.AskQuestion;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AskQuestionRepository extends JpaRepository<AskQuestion, Long> {
    Page<AskQuestion> findByStatus(AskQuestion.Status status, Pageable pageable);
    Page<AskQuestion> findByPublishedTrue(Pageable pageable);
}
