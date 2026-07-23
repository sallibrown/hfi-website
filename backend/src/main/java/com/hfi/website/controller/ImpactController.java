package com.hfi.website.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

/**
 * Phase 2 module. Tables (impact_metrics, impact_locations) already exist via V2 migration;
 * wire up repositories/entities here once the Impact Dashboard build begins.
 */
@RestController
@RequestMapping("/api/impact")
@RequiredArgsConstructor
public class ImpactController {

    @GetMapping("/summary")
    public Map<String, Object> summary() {
        // Placeholder MVP response so the homepage stats band has something to render;
        // replace with a real ImpactMetricRepository-backed query in Phase 2.
        return Map.of(
                "youngPeopleReached", 0,
                "outreachPrograms", 0,
                "volunteersEngaged", 0,
                "partnershipsEstablished", 0,
                "projectsCompleted", 0,
                "note", "Phase 2: connect to impact_metrics table for live figures"
        );
    }
}
