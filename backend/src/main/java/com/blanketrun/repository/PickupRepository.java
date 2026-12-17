
package com.blanketrun.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.blanketrun.model.Pickup;

public interface PickupRepository
        extends JpaRepository<Pickup, String> {

}
