
package com.jobportal.jobportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobportal.jobportal.model.JobApplication;

public interface JobApplicationRepository
        extends JpaRepository<JobApplication, Long> {
}
