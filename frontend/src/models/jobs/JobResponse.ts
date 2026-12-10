export type JobResponse = {
    jobId: string;
    clientId: string;
    professionalId: string;
    trade: string | null;
    streetAddress: string;
    zip: string;
    rate: "hourly" | "project";
    agreedAmount: number | null;
    clientBudget: number;
    description: string;
    urgency: "asap" | "soon" | "none";
    status: string;
    professionalComment: string | null;
    createdAt: string;
    updatedAt: string;
};