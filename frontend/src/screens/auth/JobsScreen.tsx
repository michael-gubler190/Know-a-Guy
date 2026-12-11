import { useState } from "react"
import { Alert, Box, Button, CircularProgress, Container, MenuItem, Tab, Tabs, TextField, Typography } from "@mui/material"
import { useAppSelector } from "../../redux/hooks"
import { useJobs, type JobView } from "../../hooks/job/useJobs"
import Navbar from "../../components/Global/Navbar"
import type { JobResponse } from "../../models/jobs/JobResponse"
import { FILTERS } from "../../utils"
import JobCard from "../../components/Jobs/JobCard"

const DEFAULT_FILTERS = {
  search: "",
  from: "",
  to: "",
  status: "all",
  urgency: "all",
  rate: "all",
  sort: "newest",
}

type Filters = typeof DEFAULT_FILTERS

function filterJobs(jobs: JobResponse[], filters: Filters) {
  const search = filters.search.trim().toLowerCase()

  const matches = jobs.filter((job) => {
    // Local date as YYYY-MM-DD
    const created = new Date(job.createdAt).toLocaleDateString("en-CA")
    const text = `${job.description} ${job.streetAddress} ${job.zip}`.toLowerCase()

    return (
      text.includes(search) &&
      (!filters.from || created >= filters.from) &&
      (!filters.to || created <= filters.to) &&
      (filters.status === "all" || job.status === filters.status) &&
      (filters.urgency === "all" || job.urgency === filters.urgency) &&
      (filters.rate === "all" || job.rate === filters.rate)
    )
  })

  return matches.sort((a, b) => {
    switch (filters.sort) {
      case "oldest":
        return Date.parse(a.createdAt) - Date.parse(b.createdAt)
      case "budgetHigh":
        return b.clientBudget - a.clientBudget
      case "budgetLow":
        return a.clientBudget - b.clientBudget
      default:
        return Date.parse(b.createdAt) - Date.parse(a.createdAt)
    }
  })
}


function JobsScreen() {
  const { user } = useAppSelector((state) => state.auth)
  const isProfessional = user?.role === "professional"

  const [view, setView] = useState<JobView>("client")
  const { data: jobs = [], isPending, isError, error } = useJobs(view)

  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const visibleJobs = filterJobs(jobs, filters)

  function handleFilterChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFilters({ ...filters, [e.target.name]: e.target.value })
  }

  return (
    <div>
        <Navbar position="static"/>

        <Container maxWidth="md" sx={{ py: 4 }}>
            <Typography variant="h4" component="h1" sx={{ fontWeight: "bold", mb: 2 }}>
                Jobs
            </Typography>

            {isProfessional && (
                <Tabs value={view} onChange={(_, value) => setView(value)} sx={{ mb: 3, borderBottom: 1, borderColor: "divider" }}>
                    <Tab value="client" label="My requests" />
                    <Tab value="professional" label="Requested of me" />
                </Tabs>
            )}

            <Box
                component="form"
                onSubmit={(e) => e.preventDefault()}
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr 1fr", md: "repeat(4, 1fr)" },
                    gap: 2,
                    mb: 3,
                }}
            >
                <TextField
                    name="search" value={filters.search} onChange={handleFilterChange}
                    label="Search description, address or zip"
                    size="small"
                    sx={{ gridColumn: { xs: "1 / -1", md: "span 2" } }}
                />

                <TextField name="from" value={filters.from} onChange={handleFilterChange} label="From" type="date" size="small" slotProps={{ inputLabel: { shrink: true } }} />
                <TextField name="to" value={filters.to} onChange={handleFilterChange} label="To" type="date" size="small" slotProps={{ inputLabel: { shrink: true } }} />

                {FILTERS.map((filter) => (
                <TextField
                    key={filter.name}
                    name={filter.name}
                    label={filter.label}
                    select
                    size="small"
                    value={filters[filter.name as keyof Filters]}
                    onChange={handleFilterChange}
                >
                    {filter.name !== "sort" && <MenuItem value="all">All</MenuItem>}
                    {filter.options.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                            {option.label}
                        </MenuItem>
                    ))}
                </TextField>
                ))}

                <Button type="button" onClick={() => setFilters(DEFAULT_FILTERS)} sx={{ gridColumn: "1 / -1", justifySelf: "end" }}>
                Clear filters
                </Button>
            </Box>

            {isPending ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                    <CircularProgress />
                </Box>
            ) : isError ? (
                <Alert severity="error">{error.message ?? "Couldn't load your jobs. Please try again."}</Alert>
            ) : visibleJobs.length > 0 ? (
                <Box sx={{ display: "grid", gap: 2 }}>
                {visibleJobs.map((job) => (
                    <JobCard key={job.jobId} job={job} canRespond={view === "professional"} />
                ))}
                </Box>
            ) : (
                <Typography color="text.secondary" sx={{ textAlign: "center", py: 6 }}>
                    {jobs.length === 0 ? "No jobs yet." : "No jobs match these filters."}
                </Typography>
            )}
            </Container>
    </div>
  )
}

export default JobsScreen