package gubler.know_a_guy.know_a_guy.controllers;

import java.util.List;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import gubler.know_a_guy.know_a_guy.DTOs.api.ApiResponse;
import gubler.know_a_guy.know_a_guy.DTOs.job.JobRequestRequest;
import gubler.know_a_guy.know_a_guy.DTOs.job.JobResponse;
import gubler.know_a_guy.know_a_guy.enums.jobs.JobStatus;
import gubler.know_a_guy.know_a_guy.security.UserPrincipal;
import gubler.know_a_guy.know_a_guy.services.JobService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/v1/job")
@RequiredArgsConstructor
public class JobController {
    private final JobService jobService;

    // Create a job request
    @PostMapping
    public ResponseEntity<ApiResponse<JobResponse>> requestJob(@AuthenticationPrincipal UserPrincipal currentUser, @RequestBody @Valid JobRequestRequest jobRequestRequest) {
        UUID currentUserId = currentUser.getUserId();
        JobResponse response = jobService.requestJob(jobRequestRequest, currentUserId);

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(ApiResponse.success("Job request sent", response));
    }


    @GetMapping("/client/all")
    public ResponseEntity<ApiResponse<List<JobResponse>>> getClientJobs(@AuthenticationPrincipal UserPrincipal currentUser) {
        List<JobResponse> response = jobService.getClientJobs(currentUser.getUserId());

        return ResponseEntity
            .status(HttpStatus.OK)
            .body(ApiResponse.success("Jobs retrieved", response));
    }

    
    @GetMapping("/professional/all")
    public ResponseEntity<ApiResponse<List<JobResponse>>> getProfessionalJobs(@AuthenticationPrincipal UserPrincipal currentUser) {
        List<JobResponse> response = jobService.getProfessionalJobs(currentUser.getUserId());

        return ResponseEntity
            .status(HttpStatus.OK)
            .body(ApiResponse.success("Jobs retrieved", response));
    }


    // Endpoint for professional to accept a job
    @PatchMapping("/{jobId}/accept")
    public ResponseEntity<ApiResponse<JobResponse>> acceptJob(@AuthenticationPrincipal UserPrincipal currentUser, @PathVariable UUID jobId) {
        JobResponse response = jobService.respondToJob(jobId, currentUser.getUserId(), JobStatus.accepted);

        return ResponseEntity
            .status(HttpStatus.OK)
            .body(ApiResponse.success("Job accepted", response));
    }


    // Endpoint for professional to reject a job
    @PatchMapping("/{jobId}/reject")
    public ResponseEntity<ApiResponse<JobResponse>> rejectJob(@AuthenticationPrincipal UserPrincipal currentUser, @PathVariable UUID jobId) {
        JobResponse response = jobService.respondToJob(jobId, currentUser.getUserId(), JobStatus.rejected);

        return ResponseEntity
            .status(HttpStatus.OK)
            .body(ApiResponse.success("Job rejected", response));
    }
}
