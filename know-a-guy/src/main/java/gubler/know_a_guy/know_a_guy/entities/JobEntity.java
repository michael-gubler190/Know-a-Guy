package gubler.know_a_guy.know_a_guy.entities;

import java.time.Instant;
import java.util.UUID;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.annotations.UuidGenerator;
import org.hibernate.type.SqlTypes;

import gubler.know_a_guy.know_a_guy.enums.jobs.JobStatus;
import gubler.know_a_guy.know_a_guy.enums.jobs.RateType;
import gubler.know_a_guy.know_a_guy.enums.jobs.Urgency;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "job")
@Data
public class JobEntity {

    @Id
    @UuidGenerator(style = UuidGenerator.Style.VERSION_7)
    @Column(name = "job_id", nullable = false, updatable = false)
    private UUID jobId;

    @Column(name = "client_id", nullable = false, updatable = false)
    private UUID clientId;

    @Column(name = "professional_id", nullable = false, updatable = false)
    private UUID professionalId;

    @Column(name = "trade", nullable = false)
    private String trade;

    @Column(name = "street_address", nullable = false)
    private String streetAddress;

    @Column(name = "zip", nullable = false, length = 5)
    private String zip;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "rate", nullable = false)
    private RateType rate;

    @Column(name = "agreed_amount")
    private Long agreedAmount;

    @Column(name = "client_budget", nullable = false)
    private Long clientBudget;

    @Column(name = "description", nullable = false)
    private String description;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "urgency", nullable = false)
    private Urgency urgency;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "status", nullable = false)
    private JobStatus status;

    @Column(name = "professional_comment", columnDefinition = "text")
    private String professionalComment;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;
}