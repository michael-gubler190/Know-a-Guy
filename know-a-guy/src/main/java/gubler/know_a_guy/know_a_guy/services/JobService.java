package gubler.know_a_guy.know_a_guy.services;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import gubler.know_a_guy.know_a_guy.DTOs.job.JobRequestRequest;
import gubler.know_a_guy.know_a_guy.DTOs.job.JobResponse;
import gubler.know_a_guy.know_a_guy.entities.JobEntity;
import gubler.know_a_guy.know_a_guy.enums.jobs.JobStatus;
import gubler.know_a_guy.know_a_guy.mappers.JobMapper;
import gubler.know_a_guy.know_a_guy.repositories.JobRepository;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JobService {
    private final JobRepository jobRepository;
    private final JobMapper jobMapper;

    // Create job request
    public JobResponse requestJob(JobRequestRequest jobRequestRequest, UUID userId) {
        JobEntity jobEntity = jobMapper.toEntity(jobRequestRequest);

        jobEntity.setClientId(userId);
        jobEntity.setStatus(JobStatus.requested);

        JobEntity result = jobRepository.save(jobEntity);

        return jobMapper.toResponse(result);
    }


    // Get jobs the user has requested
    public List<JobResponse> getClientJobs(UUID userId) {
        return jobRepository
            .findByClientIdOrderByCreatedAtDesc(userId)
            .stream()
            .map(jobMapper::toResponse)
            .toList();
    }

    
    // Get jobs requested of the professional
    public List<JobResponse> getProfessionalJobs(UUID userId) {
        return jobRepository
            .findByProfessionalIdOrderByCreatedAtDesc(userId)
            .stream()
            .map(jobMapper::toResponse)
            .toList();
    }
}
