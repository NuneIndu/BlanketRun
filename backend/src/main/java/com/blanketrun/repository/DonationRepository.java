
package com.blanketrun.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.blanketrun.model.Donation;

public interface DonationRepository
        extends JpaRepository<Donation, String> {

}
