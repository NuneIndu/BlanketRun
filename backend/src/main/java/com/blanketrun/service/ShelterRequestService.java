
package com.blanketrun.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import com.blanketrun.model.ShelterRequest;
import com.blanketrun.repository.ShelterRequestRepository;

@Service
public class ShelterRequestService {

    private final ShelterRequestRepository repository;

    public ShelterRequestService(ShelterRequestRepository repository) {
        this.repository = repository;
    }

    public ShelterRequest addRequest(ShelterRequest request) {
        request.setId(UUID.randomUUID().toString());
        return repository.save(request);
    }

    public List<ShelterRequest> getRequests() {
        return repository.findAll();
    }

    public ShelterRequest updateRequest(String id, int quantity) {

        ShelterRequest request = repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Shelter request not found"));

        if (quantity < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Quantity must be at least 1");
        }

        request.setQuantity(quantity);

        return repository.save(request);
    }
}
