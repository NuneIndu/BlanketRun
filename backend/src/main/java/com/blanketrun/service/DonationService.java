
package com.blanketrun.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.blanketrun.model.Donation;
import com.blanketrun.repository.DonationRepository;

@Service
public class DonationService {

    private final DonationRepository repository;

    public DonationService(DonationRepository repository) {
        this.repository = repository;
    }

    public Donation addDonation(Donation donation) {
        donation.setId(UUID.randomUUID().toString());
        return repository.save(donation);
    }

    public List<Donation> getDonations() {
        return repository.findAll();
    }
}
