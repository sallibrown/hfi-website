package com.hfi.website.controller;

import com.hfi.website.entity.SuccessStory;
import com.hfi.website.repository.SuccessStoryRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/success-stories")
@RequiredArgsConstructor
public class SuccessStoryController {

    private final SuccessStoryRepository successStoryRepository;

    @GetMapping
    public Page<SuccessStory> list(@RequestParam(required = false) String programArea,
                                    @RequestParam(defaultValue = "0") int page,
                                    @RequestParam(defaultValue = "12") int size) {
        PageRequest pr = PageRequest.of(page, size);
        return programArea != null
                ? successStoryRepository.findByPublishedTrueAndProgramArea(programArea, pr)
                : successStoryRepository.findByPublishedTrue(pr);
    }

    @GetMapping("/{slug}")
    public SuccessStory get(@PathVariable String slug) {
        SuccessStory story = successStoryRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Success story not found: " + slug));
        if (!story.isPublished()) throw new EntityNotFoundException("Success story not found: " + slug);
        return story;
    }
}
