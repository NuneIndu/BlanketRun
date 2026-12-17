
package com.blanketrun.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.blanketrun.model.Pickup;
import com.blanketrun.service.PickupService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/pickups")
public class PickupController {

    private final PickupService service;

    public PickupController(PickupService service) {
        this.service = service;
    }

    // Claim pickup
    @PostMapping
    public Pickup claimPickup(@Valid @RequestBody Pickup pickup) {
        return service.claimPickup(pickup);
    }

    // View pickups
    @GetMapping
    public List<Pickup> getPickups() {
        return service.getPickups();
    }

    // Update status
    @PutMapping("/{id}/status")
    public Pickup updateStatus(
            @PathVariable String id,
            @RequestParam String status) {

        return service.updateStatus(id, status);
    }
}
