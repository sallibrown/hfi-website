package com.hfi.website.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "donation_projects")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class DonationProject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "is_general_fund", nullable = false)
    @Builder.Default
    private boolean generalFund = false;

    @Column(nullable = false)
    @Builder.Default
    private boolean active = true;
}
