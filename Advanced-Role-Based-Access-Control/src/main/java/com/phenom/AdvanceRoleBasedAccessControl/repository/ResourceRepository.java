package com.phenom.AdvanceRoleBasedAccessControl.repository;

import com.phenom.AdvanceRoleBasedAccessControl.model.Resource;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ResourceRepository extends JpaRepository<Resource, Long> {
    // Additional custom queries can be added here if needed
}
