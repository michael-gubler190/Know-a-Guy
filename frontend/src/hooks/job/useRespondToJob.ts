import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../services/api";

type RespondToJobInput = {
    jobId: string;
    action: "accept" | "reject";
};

async function respondToJob({ jobId, action } : RespondToJobInput): Promise<void> {
    await api.patch(`/api/v1/job/${jobId}/${action}`);
}

export function useRespondToJob() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: respondToJob,
        // Refetch even on failure, in case the job's status changed elsewhere
        onSettled: () => queryClient.invalidateQueries({ queryKey: ["jobs"] })
    });
}