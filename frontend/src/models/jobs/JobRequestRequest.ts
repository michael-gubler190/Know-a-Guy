export interface JobRequestRequest {
    professionalId: string;
    streetAddress: string;
    zip: string;
    clientBudget: number;
    description: string;
    rate: "hourly" | "project";
    urgency: "asap" | "soon" | "none";
}