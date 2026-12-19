
package com.blanketrun.controller;

import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.*;

import com.blanketrun.model.ShelterRequest;
import com.blanketrun.service.ShelterRequestService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/requests")
public class ShelterRequestController {

    private final ShelterRequestService service;

    public ShelterRequestController(ShelterRequestService service) {
        this.service = service;
    }

    @PostMapping
    public ShelterRequest addRequest(
            @Valid @RequestBody ShelterRequest request) {
        return service.addRequest(request);
    }

    @GetMapping
    public List<ShelterRequest> getRequests() {
        return service.getRequests();
    }

    @PutMapping("/{id}")
    public ShelterRequest updateRequest(
            @PathVariable String id,
            @RequestBody Map<String, Integer> data) {

        return service.updateRequest(id, data.get("quantity"));
    }
}
