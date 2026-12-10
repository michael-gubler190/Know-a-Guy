import { Box, Chip, Paper, Typography } from "@mui/material"
import type { JobResponse } from "../../models/jobs/JobResponse"
import { formatMoney, STATUS_OPTIONS, URGENCY_LABELS } from "../../utils"

export default function JobCard({ job }: { job: JobResponse }) {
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
    </Paper>
  )
}