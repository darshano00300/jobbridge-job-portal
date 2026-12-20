package com.darshan.jobportal.service;

import com.darshan.jobportal.dto.JobApplicationRequest;
import com.darshan.jobportal.entity.Job;
import com.darshan.jobportal.entity.JobApplication;
import com.darshan.jobportal.repository.JobApplicationRepository;
import com.darshan.jobportal.repository.JobRepository;
import org.springframework.stereotype.Service;

@Service
public class JobApplicationService {

    private final JobApplicationRepository applicationRepository;
    private final JobRepository jobRepository;

    public JobApplicationService(
            JobApplicationRepository applicationRepository,
            JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
    }

    public JobApplication applyForJob(JobApplicationRequest request) {

        Job job = jobRepository.findById(request.getJobId())
                .orElseThrow(() -> new RuntimeException("Job not found"));

        JobApplication application = new JobApplication();

        application.setFullName(request.getFullName());
        application.setEmail(request.getEmail());
        application.setPhone(request.getPhone());
        application.setQualification(request.getQualification());
        application.setCoverLetter(request.getCoverLetter());
        application.setJob(job);

        return applicationRepository.save(application);
    }
}
