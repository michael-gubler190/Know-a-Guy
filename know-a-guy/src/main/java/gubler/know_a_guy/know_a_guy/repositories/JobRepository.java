package gubler.know_a_guy.know_a_guy.repositories;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import gubler.know_a_guy.know_a_guy.entities.JobEntity;

public interface JobRepository extends JpaRepository<JobEntity, UUID> {
    List<JobEntity> findByClientIdOrderByCreatedAtDesc(UUID clientId);
    List<JobEntity> findByProfessionalIdOrderByCreatedAtDesc(UUID professionalId);
}
