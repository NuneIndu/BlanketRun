
package com.blanketrun.service;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.blanketrun.model.Donation;
import com.blanketrun.model.Pickup;
import com.blanketrun.repository.DonationRepository;
import com.blanketrun.repository.PickupRepository;

@Service
public class PickupService {

    private final DonationRepository donationRepository;
    private final PickupRepository pickupRepository;

    public PickupService(DonationRepository donationRepository,
                         PickupRepository pickupRepository) {
        this.donationRepository = donationRepository;
        this.pickupRepository = pickupRepository;
    }

    // Claim a donation
    @Transactional
    public synchronized Pickup claimPickup(Pickup pickup) {

        Donation donation = donationRepository
                .findById(pickup.getDonationId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Donation not found"));

        if (pickup.getQuantity() <= 0 ||
            pickup.getQuantity() > donation.getQuantity()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid quantity or insufficient stock");
        }

        donation.setQuantity(
                donation.getQuantity() - pickup.getQuantity());

        donationRepository.save(donation);

        pickup.setId(UUID.randomUUID().toString());
        pickup.setStatus("CLAIMED");

        return pickupRepository.save(pickup);
    }

    // View all pickups
    public List<Pickup> getPickups() {
        return pickupRepository.findAll();
    }

    // Update pickup status
    @Transactional
    public Pickup updateStatus(String id, String status) {

        Pickup pickup = pickupRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Pickup not found"));

        pickup.setStatus(status);

        return pickupRepository.save(pickup);
    }
}
