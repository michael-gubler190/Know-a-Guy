import { Alert, Box, Button, Chip, Paper, Typography } from "@mui/material"
import type { JobResponse } from "../../models/jobs/JobResponse"
import { formatMoney, STATUS_OPTIONS, URGENCY_LABELS } from "../../utils"
import { useRespondToJob } from "../../hooks/job/useRespondToJob"

export default function JobCard({ job, canRespond }: { job: JobResponse, canRespond: boolean }) {
  const { mutate: respond, isPending, isError, error } = useRespondToJob()

  const status = STATUS_OPTIONS.find((option) => option.value === job.status)

  return (
    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 2 }}>
        <Typography variant="subtitle1" component="h2" sx={{ fontWeight: "bold" }}>
          {job.description}
        </Typography>
        <Chip size="small" label={status?.label ?? job.status} color={status?.color ?? "default"} />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {job.streetAddress}, {job.zip}
      </Typography>

      <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 4, rowGap: 1, mt: 2 }}>
        <Typography variant="body2">
          Budget: <strong>{formatMoney(job.clientBudget, job.rate)}</strong>
        </Typography>
        {job.agreedAmount !== null && (
          <Typography variant="body2">
            Agreed: <strong>{formatMoney(job.agreedAmount, job.rate)}</strong>
          </Typography>
        )}
        <Typography variant="body2">Urgency: {URGENCY_LABELS[job.urgency]}</Typography>
        <Typography variant="body2">
          Requested {new Date(job.createdAt).toLocaleDateString()}
        </Typography>
      </Box>

      {job.professionalComment && (
        <Box sx={{ mt: 2, p: 1.5, bgcolor: "action.hover", borderRadius: 1 }}>
          <Typography variant="body2">Pro's comment: {job.professionalComment}</Typography>
        </Box>
      )}

      {canRespond && job.status === "requested" && (
        <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, mt: 2 }}>
          <Button
            variant="outlined"
            color="error"
            disabled={isPending}
            onClick={() => respond({ jobId: job.jobId, action: "reject" })}
          >
            Reject
          </Button>
          <Button
            variant="contained"
            disabled={isPending}
            onClick={() => respond({ jobId: job.jobId, action: "accept" })}
          >
            Accept
          </Button>
        </Box>
      )}

      {isError && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error.message ?? "Couldn't update this job. Please try again."}
        </Alert>
      )}
    </Paper>
  )
}