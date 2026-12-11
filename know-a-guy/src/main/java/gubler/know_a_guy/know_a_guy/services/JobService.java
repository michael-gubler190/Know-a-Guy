package gubler.know_a_guy.know_a_guy.services;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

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


    // Accept or reject a job requested of the professional
    public JobResponse respondToJob(UUID jobId, UUID userId, JobStatus newStatus) {
        JobEntity job = jobRepository.findById(jobId)
            .filter(found -> found.getProfessionalId().equals(userId))
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Job not found"));

        if (job.getStatus() != JobStatus.requested) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This job has already been responded to");
        }

        job.setStatus(newStatus);
        job.setAgreedAmount(job.getClientBudget());

        return jobMapper.toResponse(jobRepository.save(job));
    }
}
