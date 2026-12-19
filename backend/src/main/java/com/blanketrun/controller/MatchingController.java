
package com.blanketrun.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.blanketrun.model.Donation;
import com.blanketrun.model.ShelterRequest;
import com.blanketrun.service.DonationService;
import com.blanketrun.service.ShelterRequestService;
import com.blanketrun.service.PickupService;

@RestController
@RequestMapping("/api/matches")
public class MatchingController {

    private final DonationService donationService;
    private final ShelterRequestService requestService;
    private final PickupService pickupService;

    public MatchingController(DonationService donationService,
                              ShelterRequestService requestService,
                              PickupService pickupService) {
        this.donationService = donationService;
        this.requestService = requestService;
        this.pickupService = pickupService;
    }

    @GetMapping
    public List<String> getMatches() {

        List<String> matches = new ArrayList<>();

        for (Donation donation : donationService.getDonations()) {
            for (ShelterRequest request : requestService.getRequests()) {

                if (donation.getItemType().equalsIgnoreCase(request.getItemType())
                        && donation.getLocation().equalsIgnoreCase(request.getLocation())
                        && donation.getQuantity() > 0
                        && request.getQuantity() > 0) {

                    int quantity = Math.min(
                            donation.getQuantity(),
                            request.getQuantity());

                    matches.add(quantity + " " +
                            donation.getItemType() +
                            " matched for " + request.getShelterName());
                }
            }
        }

        return matches;
    }

    @PostMapping("/generate")
    public String generatePickups() {

        pickupService.generatePickups();

        return "Available pickups generated successfully!";
    }
}
