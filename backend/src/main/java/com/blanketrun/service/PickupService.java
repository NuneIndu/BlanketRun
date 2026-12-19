
package com.blanketrun.service;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.blanketrun.model.Donation;
import com.blanketrun.model.Pickup;
import com.blanketrun.model.ShelterRequest;

import com.blanketrun.repository.DonationRepository;
import com.blanketrun.repository.PickupRepository;
import com.blanketrun.repository.ShelterRequestRepository;

@Service
public class PickupService {

    private final DonationRepository donationRepository;
    private final PickupRepository pickupRepository;
    private final ShelterRequestRepository requestRepository;

    public PickupService(
            DonationRepository donationRepository,
            PickupRepository pickupRepository,
            ShelterRequestRepository requestRepository) {

        this.donationRepository = donationRepository;
        this.pickupRepository = pickupRepository;
        this.requestRepository = requestRepository;
    }

    @Transactional
    public synchronized void generatePickups() {

        List<Donation> donations = donationRepository.findAll();
        List<ShelterRequest> requests = requestRepository.findAll();

        for (Donation donation : donations) {

            int allocatedDonation =
                    pickupRepository.getAllocatedDonationQuantity(
                            donation.getId());

            int remainingDonation =
                    donation.getQuantity() - allocatedDonation;

            if (remainingDonation <= 0) {
                continue;
            }

            for (ShelterRequest request : requests) {

                if (!donation.getItemType().equalsIgnoreCase(
                        request.getItemType())) {
                    continue;
                }

                if (!donation.getLocation().equalsIgnoreCase(
                        request.getLocation())) {
                    continue;
                }

                if (pickupRepository
                        .existsByDonationIdAndShelterRequestId(
                                donation.getId(), request.getId())) {
                    continue;
                }

                int allocatedRequest =
                        pickupRepository.getAllocatedRequestQuantity(
                                request.getId());

                int remainingRequest =
                        request.getQuantity() - allocatedRequest;

                if (remainingRequest <= 0) {
                    continue;
                }

                int quantity = Math.min(
                        remainingDonation,
                        remainingRequest);

                if (quantity <= 0) {
                    continue;
                }

                Pickup pickup = new Pickup();

                pickup.setId(UUID.randomUUID().toString());
                pickup.setDonationId(donation.getId());
                pickup.setShelterName(request.getShelterName());
                pickup.setShelterRequestId(request.getId());
                pickup.setVolunteerName(null);
                pickup.setQuantity(quantity);
                pickup.setStatus("AVAILABLE");

                pickupRepository.save(pickup);

                remainingDonation -= quantity;

                if (remainingDonation <= 0) {
                    break;
                }
            }
        }
    }

    @Transactional
    public synchronized Pickup claimPickup(Pickup pickup) {

        Pickup existing = pickupRepository.findById(pickup.getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Pickup not found"));

        if (!"AVAILABLE".equals(existing.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Pickup is not available");
        }

        if (pickup.getVolunteerName() == null
                || pickup.getVolunteerName().isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Volunteer name is required");
        }

        existing.setVolunteerName(pickup.getVolunteerName());
        existing.setStatus("CLAIMED");

        return pickupRepository.save(existing);
    }

    public List<Pickup> getPickups() {
        return pickupRepository.findAll();
    }

    @Transactional
    public Pickup updateStatus(String id, String status) {

        if (!List.of("CLAIMED", "IN_TRANSIT", "DELIVERED")
                .contains(status)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid pickup status");
        }

        Pickup pickup = pickupRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Pickup not found"));

        pickup.setStatus(status);

        return pickupRepository.save(pickup);
    }
}
