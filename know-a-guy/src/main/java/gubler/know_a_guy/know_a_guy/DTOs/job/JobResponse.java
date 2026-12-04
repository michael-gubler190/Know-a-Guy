package gubler.know_a_guy.know_a_guy.DTOs.job;

import java.time.Instant;
import java.util.UUID;

import gubler.know_a_guy.know_a_guy.enums.jobs.JobStatus;
import gubler.know_a_guy.know_a_guy.enums.jobs.RateType;
import gubler.know_a_guy.know_a_guy.enums.jobs.Urgency;
import lombok.Value;

@Value
public class JobResponse {
    private UUID jobId;
    private UUID clientId;
    private UUID professionalId;
    private String trade;
    private String streetAddress;
    private String zip;
    private RateType rate;
    private Long agreedAmount;
    private Long clientBudget;
    private String description;
    private Urgency urgency;
    private JobStatus status;
    private String professionalComment;
    private Instant createdAt;
    private Instant updatedAt;
}
