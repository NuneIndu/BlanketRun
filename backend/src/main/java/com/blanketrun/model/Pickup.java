
package com.blanketrun.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
public class Pickup {

    @Id
    private String id;

    @NotBlank(message = "Donation ID is required")
    private String donationId;

    @NotBlank(message = "Shelter name is required")
    private String shelterName;

    private String shelterRequestId;

    private String volunteerName;

    @Min(value = 1, message = "Quantity must be at least 1")
    private int quantity;

    private String status;

    public Pickup() {
    }

    public Pickup(String id, String donationId, String shelterName,
                  String volunteerName, int quantity, String status) {
        this.id = id;
        this.donationId = donationId;
        this.shelterName = shelterName;
        this.volunteerName = volunteerName;
        this.quantity = quantity;
        this.status = status;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getDonationId() {
        return donationId;
    }

    public void setDonationId(String donationId) {
        this.donationId = donationId;
    }

    public String getShelterName() {
        return shelterName;
    }

    public void setShelterName(String shelterName) {
        this.shelterName = shelterName;
    }

    public String getShelterRequestId() {
        return shelterRequestId;
    }

    public void setShelterRequestId(String shelterRequestId) {
        this.shelterRequestId = shelterRequestId;
    }

    public String getVolunteerName() {
        return volunteerName;
    }

    public void setVolunteerName(String volunteerName) {
        this.volunteerName = volunteerName;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}
