package gubler.know_a_guy.know_a_guy.mappers;

import org.springframework.stereotype.Component;

import gubler.know_a_guy.know_a_guy.DTOs.job.JobRequestRequest;
import gubler.know_a_guy.know_a_guy.DTOs.job.JobResponse;
import gubler.know_a_guy.know_a_guy.entities.JobEntity;

@Component
public class JobMapper {
    public JobResponse toResponse(JobEntity jobEntity) {
        return new JobResponse(
            jobEntity.getJobId(),
            jobEntity.getClientId(),
            jobEntity.getProfessionalId(),
            jobEntity.getTrade(),
            jobEntity.getStreetAddress(),
            jobEntity.getZip(),
            jobEntity.getRate(),
            jobEntity.getAgreedAmount(),
            jobEntity.getClientBudget(),
            jobEntity.getDescription(),
            jobEntity.getUrgency(),
            jobEntity.getStatus(),
            jobEntity.getProfessionalComment(),
            jobEntity.getCreatedAt(),
            jobEntity.getUpdatedAt()
        );
    }


    public JobEntity toEntity(JobRequestRequest jobRequestRequest) {
        JobEntity jobEntity = new JobEntity();

        jobEntity.setProfessionalId(jobRequestRequest.getProfessionalId());
        jobEntity.setStreetAddress(jobRequestRequest.getStreetAddress());
        jobEntity.setZip(jobRequestRequest.getZip());
        jobEntity.setClientBudget(jobRequestRequest.getClientBudget());
        jobEntity.setRate(jobRequestRequest.getRate());
        jobEntity.setDescription(jobRequestRequest.getDescription());
        jobEntity.setUrgency(jobRequestRequest.getUrgency());

        return jobEntity;
    }
}
