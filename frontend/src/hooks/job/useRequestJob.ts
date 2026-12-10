import { useMutation } from "@tanstack/react-query";
import api from "../../services/api";
import type { JobRequestRequest } from "../../models/jobs/JobRequestRequest";

async function requestJob(jobRequestInput : JobRequestRequest): Promise<void> {
    await api.post("/api/v1/job", jobRequestInput);
}

export function useRequestJob() {
    return useMutation({
        mutationFn: requestJob
    });
}