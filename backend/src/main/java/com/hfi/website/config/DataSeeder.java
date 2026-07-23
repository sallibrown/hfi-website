package com.hfi.website.config;

import com.hfi.website.entity.HealthTopic;
import com.hfi.website.entity.Role;
import com.hfi.website.repository.HealthTopicRepository;
import com.hfi.website.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

/**
 * Seeds Health Learning Hub topics (Section 6 of the PRD) on first boot if they don't already exist.
 * Roles are seeded by the V1 Flyway migration.
 */
@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final HealthTopicRepository healthTopicRepository;
    private final RoleRepository roleRepository;

    private static final List<String[]> TOPICS = List.of(
            new String[]{"mental-health", "Mental Health"},
            new String[]{"sexual-reproductive-health", "Sexual & Reproductive Health"},
            new String[]{"maternal-child-health", "Maternal & Child Health"},
            new String[]{"nutrition", "Nutrition"},
            new String[]{"hygiene-sanitation", "Hygiene & Sanitation"},
            new String[]{"disease-prevention", "Disease Prevention"},
            new String[]{"adolescent-health", "Adolescent Health"},
            new String[]{"ncds", "Non-Communicable Diseases (NCDs)"},
            new String[]{"climate-health", "Climate & Health"},
            new String[]{"substance-abuse-prevention", "Substance Abuse Prevention"},
            new String[]{"first-aid", "First Aid"},
            new String[]{"public-health", "Public Health"}
    );

    @Override
    public void run(String... args) {
        if (healthTopicRepository.count() == 0) {
            int order = 0;
            for (String[] t : TOPICS) {
                healthTopicRepository.save(HealthTopic.builder()
                        .slug(t[0]).name(t[1]).displayOrder(order++).build());
            }
        }
    }
}
