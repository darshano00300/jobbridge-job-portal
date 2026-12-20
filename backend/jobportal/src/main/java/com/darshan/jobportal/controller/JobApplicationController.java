package com.darshan.jobportal.controller;

import com.darshan.jobportal.dto.JobApplicationRequest;
import com.darshan.jobportal.entity.JobApplication;
import com.darshan.jobportal.service.JobApplicationService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class JobApplicationController {

    private final JobApplicationService applicationService;

    public JobApplicationController(JobApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public JobApplication applyForJob(@RequestBody JobApplicationRequest request) {
        return applicationService.applyForJob(request);
    }
}
