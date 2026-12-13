
package com.jobportal.jobportal.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.jobportal.jobportal.model.JobApplication;
import com.jobportal.jobportal.service.JobApplicationService;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class JobApplicationController {

    @Autowired
    private JobApplicationService applicationService;

    // Apply for Job
    @PostMapping
    public JobApplication applyForJob(@RequestBody JobApplication application) {
        return applicationService.applyForJob(application);
    }

    // Get All Applications
    @GetMapping
    public List<JobApplication> getAllApplications() {
        return applicationService.getAllApplications();
    }

    // Update Application Status
    @PutMapping("/{id}")
    public JobApplication updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return applicationService.updateStatus(id, status);
    }

    // Delete Application
    @DeleteMapping("/{id}")
    public String deleteApplication(@PathVariable Long id) {
        applicationService.deleteApplication(id);
        return "Application Deleted Successfully";
    }
}
 
