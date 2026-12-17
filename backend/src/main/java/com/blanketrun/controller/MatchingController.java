
package com.blanketrun.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.blanketrun.model.Donation;
import com.blanketrun.model.ShelterRequest;
import com.blanketrun.service.DonationService;
import com.blanketrun.service.ShelterRequestService;

@RestController
@RequestMapping("/api/matches")
public class MatchingController {

    private final DonationService donationService;
    private final ShelterRequestService requestService;

    public MatchingController(DonationService donationService,
                              ShelterRequestService requestService) {
        this.donationService = donationService;
        this.requestService = requestService;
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

                    int available = donation.getQuantity();
                    int needed = request.getQuantity();

                    int matchQuantity = Math.min(available, needed);

                    matches.add(
                        matchQuantity + " " +
                        donation.getItemType() +
                        " matched for " + request.getShelterName()
                    );
                }
            }
        }

        return matches;
    }
}
