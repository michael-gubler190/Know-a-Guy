import { useQuery } from "@tanstack/react-query";
import api from "../../services/api";
import type { JobResponse } from "../../models/jobs/JobResponse";

export type JobView = "client" | "professional";

async function getJobs(view: JobView): Promise<JobResponse[]> {
    const response = await api.get<{ data: JobResponse[] }>(`/api/v1/job/${view}/all`);
    return response.data.data;
}

export function useJobs(view: JobView) {
    return useQuery({
        queryKey: ["jobs", view],
        queryFn: () => getJobs(view)
    });
}