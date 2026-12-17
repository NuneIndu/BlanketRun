
package com.blanketrun.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
public class ShelterRequest {

    @Id
    private String id;

    @NotBlank(message = "Shelter name is required")
    private String shelterName;

    @NotBlank(message = "Item type is required")
    private String itemType;

    @Min(value = 1, message = "Quantity must be at least 1")
    private int quantity;

    @NotBlank(message = "Location is required")
    private String location;

    public ShelterRequest() {
    }

    public ShelterRequest(String id, String shelterName,
                          String itemType, int quantity,
                          String location) {
        this.id = id;
        this.shelterName = shelterName;
        this.itemType = itemType;
        this.quantity = quantity;
        this.location = location;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getShelterName() {
        return shelterName;
    }

    public void setShelterName(String shelterName) {
        this.shelterName = shelterName;
    }

    public String getItemType() {
        return itemType;
    }

    public void setItemType(String itemType) {
        this.itemType = itemType;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}
