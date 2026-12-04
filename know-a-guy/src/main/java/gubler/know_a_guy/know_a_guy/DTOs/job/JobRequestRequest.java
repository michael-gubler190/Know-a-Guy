package gubler.know_a_guy.know_a_guy.DTOs.job;

import java.util.UUID;

import gubler.know_a_guy.know_a_guy.enums.jobs.Urgency;
import jakarta.validation.constraints.NotBlank;
import lombok.Value;

@Value
public class JobRequestRequest {
    @NotBlank(message = "Professional id is required")
    private UUID professionalId;

    @NotBlank(message = "Please fill out the address")
    private String streetAddress;

    @NotBlank(message = "Please fill out the zip code")
    private String zip;

    @NotBlank(message = "Set a budget you were thinking for the job")
    private Long clientBudget;

    @NotBlank(message = "Set a description of the job you need done")
    private String description;

    @NotBlank(message = "Please set the urgency of your job")
    private Urgency urgency;
}
