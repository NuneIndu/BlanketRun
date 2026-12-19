
package com.blanketrun.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.blanketrun.model.Pickup;

public interface PickupRepository extends JpaRepository<Pickup, String> {

    boolean existsByDonationIdAndShelterRequestId(
            String donationId,
            String shelterRequestId
    );

    boolean existsByDonationIdAndShelterRequestIdAndStatusIn(
            String donationId,
            String shelterRequestId,
            List<String> statuses
    );

    @Query("""
        SELECT COALESCE(SUM(p.quantity), 0)
        FROM Pickup p
        WHERE p.donationId = :donationId
    """)
    Integer getAllocatedDonationQuantity(
            @Param("donationId") String donationId
    );

    @Query("""
        SELECT COALESCE(SUM(p.quantity), 0)
        FROM Pickup p
        WHERE p.shelterRequestId = :requestId
    """)
    Integer getAllocatedRequestQuantity(
            @Param("requestId") String requestId
    );
}
