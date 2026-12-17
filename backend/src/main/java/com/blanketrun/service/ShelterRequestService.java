
package com.blanketrun.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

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
}
