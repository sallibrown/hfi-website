package com.hfi.website.controller;

import com.hfi.website.entity.ToolUsageLog;
import com.hfi.website.repository.ToolUsageLogRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * BMI / water-intake calculations happen client-side in the Next.js frontend (instant, no network round-trip).
 * This endpoint just logs anonymous usage for analytics/impact reporting, matching the PRD's KPI requirements.
 * Nothing here stores personally identifying health data.
 */
@RestController
@RequestMapping("/api/tools")
@RequiredArgsConstructor
public class ToolsController {

    private final ToolUsageLogRepository toolUsageLogRepository;

    @Data
    static class LogUsageRequest {
        private String toolName; // BMI_CALCULATOR, WATER_CALCULATOR, MENTAL_WELLNESS, MYTH_OR_FACT
        private String resultSummary; // e.g. "BMI 22.4 (healthy range)" - no PII
    }

    @PostMapping("/log-usage")
    public Map<String, String> logUsage(@RequestBody LogUsageRequest req) {
        toolUsageLogRepository.save(ToolUsageLog.builder()
                .toolName(req.getToolName())
                .resultSummary(req.getResultSummary())
                .build());
        return Map.of("status", "logged");
    }
}
