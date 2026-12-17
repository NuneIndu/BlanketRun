
package com.blanketrun.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.blanketrun.model.ShelterRequest;

public interface ShelterRequestRepository
        extends JpaRepository<ShelterRequest, String> {

}
