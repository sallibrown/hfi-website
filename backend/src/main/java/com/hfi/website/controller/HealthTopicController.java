package com.hfi.website.controller;

import com.hfi.website.entity.HealthTopic;
import com.hfi.website.entity.MythFact;
import com.hfi.website.repository.HealthTopicRepository;
import com.hfi.website.repository.MythFactRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/health-topics")
@RequiredArgsConstructor
public class HealthTopicController {

    private final HealthTopicRepository healthTopicRepository;
    private final MythFactRepository mythFactRepository;

    @GetMapping
    public List<HealthTopic> listTopics() {
        return healthTopicRepository.findAll().stream()
                .sorted(Comparator.comparing(HealthTopic::getDisplayOrder))
                .toList();
    }

    @GetMapping("/{slug}")
    public HealthTopic getTopic(@PathVariable String slug) {
        return healthTopicRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Health topic not found: " + slug));
    }

    @GetMapping("/{slug}/myth-vs-fact")
    public List<MythFact> getMythFacts(@PathVariable String slug) {
        HealthTopic topic = healthTopicRepository.findBySlug(slug)
                .orElseThrow(() -> new EntityNotFoundException("Health topic not found: " + slug));
        return mythFactRepository.findByTopicIdOrderByDisplayOrder(topic.getId());
    }
}
