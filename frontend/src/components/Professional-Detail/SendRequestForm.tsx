import { useState } from "react"
import { Box, Button, InputAdornment, MenuItem, TextField, Typography } from "@mui/material"
import { useRequestJob } from "../../hooks/job/useRequestJob"
import type { JobRequestRequest } from "../../models/jobs/JobRequestRequest"

type FieldKey = Exclude<keyof JobRequestRequest, "professionalId">

const EMPTY_VALUES: Record<FieldKey, string> = {
  description: "",
  streetAddress: "",
  zip: "",
  clientBudget: "",
  rate: "",
  urgency: "",
}


const URGENCY_OPTIONS = [
  { value: "asap", label: "As soon as possible" },
  { value: "soon", label: "Soon" },
  { value: "none", label: "No rush" },
]


const RATE_OPTIONS = [
  { value: "hourly", label: "Hourly" },
  { value: "project", label: "Per project" },
]

const FULL_ROW = { gridColumn: { xs: "auto", sm: "1 / -1" } }

interface SendRequestFormProps {
  professionalId: string
  setModal: React.Dispatch<React.SetStateAction<boolean>>
}

function SendRequestForm({ professionalId, setModal } : SendRequestFormProps) {
  const [values, setValues] = useState(EMPTY_VALUES)

  const {mutate: requestJob, isPending, isError, error} = useRequestJob();

  const allFilled = Object.values(values).every((value) => value.trim())

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setValues({ ...values, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const request: JobRequestRequest = {
      professionalId,
      description: values.description.trim(),
      streetAddress: values.streetAddress.trim(),
      zip: values.zip.trim(),
      clientBudget: Number(values.clientBudget),
      rate: values.rate as JobRequestRequest["rate"],
      urgency: values.urgency as JobRequestRequest["urgency"],
    }

    requestJob(request, {
      onSuccess: () => setModal(false),
    });
  }

  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="h5" component="h1" sx={{ fontWeight: "bold", mb: 1 }}>
        Request a job
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Tell the professional what you need done, where, and what you'd like to spend.
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          columnGap: 2,
          rowGap: 2.5,
        }}
      >
        <TextField
          name="description"
          value={values.description}
          onChange={handleChange}
          label="Job Description"
          placeholder="e.g. The kitchen sink is leaking under the cabinet"
          multiline
          minRows={4}
          maxRows={8}
          fullWidth
          required
          sx={FULL_ROW}
        />

        <TextField
          name="streetAddress"
          value={values.streetAddress}
          onChange={handleChange}
          label="Street Address"
          autoComplete="street-address"
          fullWidth
          required
          sx={FULL_ROW}
        />

        <TextField
          name="zip"
          value={values.zip}
          onChange={handleChange}
          label="Zip"
          autoComplete="postal-code"
          fullWidth
          required
        />

        <TextField
          name="clientBudget"
          value={values.clientBudget}
          onChange={handleChange}
          label="Budget"
          type="number"
          fullWidth
          required
          slotProps={{
            input: { startAdornment: <InputAdornment position="start">$</InputAdornment> },
            htmlInput: { min: 0, step: 1 },
          }}
        />

        <TextField
          name="rate"
          label="Rate Type"
          select
          value={values.rate}
          onChange={handleChange}
          fullWidth
          required
          sx={FULL_ROW}
        >
          {RATE_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          name="urgency"
          label="Urgency"
          select
          value={values.urgency}
          onChange={handleChange}
          fullWidth
          required
          sx={FULL_ROW}
        >
          {URGENCY_OPTIONS.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>

        <Button
          type="submit"
          variant="contained"
          size="large"
          fullWidth
          disabled={!allFilled || isPending}
          sx={{ mt: 1, py: 1.5, ...FULL_ROW }}
        >
          Send Request
        </Button>
      </Box>

      {isError && (
        <p role='alert'>
          {error.message ?? "Something went wrong. Please try again."}
        </p>
      )}
    </Box>
  )
}

export default SendRequestForm