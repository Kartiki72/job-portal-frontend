
package com.jobportal.jobportal.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import com.jobportal.jobportal.model.JobApplication;
import com.jobportal.jobportal.repository.JobApplicationRepository;

@Service
public class JobApplicationService {

    @Autowired
    private JobApplicationRepository applicationRepository;

    // Apply for Job
    public JobApplication applyForJob(JobApplication application) {
        application.setStatus("Applied");
        return applicationRepository.save(application);
    }

    // Get All Applications
    public List<JobApplication> getAllApplications() {
        return applicationRepository.findAll();
    }

    // Update Application Status
    public JobApplication updateStatus(Long id, String status) {
        JobApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        application.setStatus(status);
        return applicationRepository.save(application);
    }

    // Delete Application
    public void deleteApplication(Long id) {
        if (!applicationRepository.existsById(id)) {
            throw new RuntimeException("Application not found");
        }

        applicationRepository.deleteById(id);
    }
}
