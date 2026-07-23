package com.hfi.website.controller;

import com.hfi.website.entity.Resource;
import com.hfi.website.entity.ResourceDownload;
import com.hfi.website.repository.ResourceDownloadRepository;
import com.hfi.website.repository.ResourceRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/resources")
@RequiredArgsConstructor
public class ResourceController {

    private final ResourceRepository resourceRepository;
    private final ResourceDownloadRepository resourceDownloadRepository;

    @GetMapping
    public Page<Resource> list(@RequestParam(required = false) String category,
                                @RequestParam(required = false) String language,
                                @RequestParam(defaultValue = "0") int page,
                                @RequestParam(defaultValue = "20") int size) {
        PageRequest pr = PageRequest.of(page, size);
        if (category != null) return resourceRepository.findByCategory(category, pr);
        if (language != null) return resourceRepository.findByLanguage(language, pr);
        return resourceRepository.findAll(pr);
    }

    @Data
    static class DownloadRequest {
        private String email; // required only when resource.gated == true
    }

    @PostMapping("/{id}/download")
    public ResponseEntity<String> download(@PathVariable Long id, @RequestBody(required = false) DownloadRequest req) {
        Resource resource = resourceRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Resource not found"));

        if (resource.isGated() && (req == null || req.getEmail() == null || req.getEmail().isBlank())) {
            return ResponseEntity.badRequest().body("Email is required to download this resource");
        }

        resource.setDownloadCount(resource.getDownloadCount() + 1);
        resourceRepository.save(resource);

        resourceDownloadRepository.save(ResourceDownload.builder()
                .resource(resource)
                .email(req != null ? req.getEmail() : null)
                .build());

        return ResponseEntity.ok(resource.getFileUrl());
    }
}
