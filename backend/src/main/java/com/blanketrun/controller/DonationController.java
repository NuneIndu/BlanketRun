
package com.blanketrun.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.blanketrun.model.Donation;
import com.blanketrun.service.DonationService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/donations")
public class DonationController {

    private final DonationService service;

    public DonationController(DonationService service) {
        this.service = service;
    }

    @PostMapping
    public Donation addDonation(@Valid @RequestBody Donation donation) {
        return service.addDonation(donation);
    }

    @GetMapping
    public List<Donation> getDonations() {
        return service.getDonations();
    }
}
