package com.hfi.website.repository;

import com.hfi.website.entity.Partner;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PartnerRepository extends JpaRepository<Partner, Long> {
    List<Partner> findByCurrentOrderByDisplayOrder(boolean current);
}
