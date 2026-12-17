
package com.blanketrun.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

@Entity
public class Donation {

	@Id
	private String id;

	@NotBlank(message = "Donor name is required")
	private String donorName;

	@NotBlank(message = "Item type is required")
	private String itemType;

	@Min(value = 1, message = "Quantity must be at least 1")
	private int quantity;

	@NotBlank(message = "Location is required")
	private String location;

    public Donation() {
    }

    public Donation(String id, String donorName, String itemType,
                    int quantity, String location) {
        this.id = id;
        this.donorName = donorName;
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

    public String getDonorName() {
        return donorName;
    }

    public void setDonorName(String donorName) {
        this.donorName = donorName;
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
