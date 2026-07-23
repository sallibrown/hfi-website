package com.hfi.website.repository;

import com.hfi.website.entity.Donation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DonationRepository extends JpaRepository<Donation, Long> {
    Optional<Donation> findByProviderTxRef(String txRef);
}
