package com.jobportal.jobportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.jobportal.jobportal.model.Job;

public interface JobRepository extends JpaRepository<Job, Long> {
}
