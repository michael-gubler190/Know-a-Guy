import { indigo, teal, deepPurple, pink, orange, green, blue, red } from "@mui/material/colors";
import type { JobResponse } from "./models/jobs/JobResponse";

const HEADER_COLORS: string[] = [
  indigo[600],
  teal[700],
  deepPurple[500],
  pink[600],
  orange[800],
  green[700],
  blue[700],
  red[600],
];

export function colorFromId(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return HEADER_COLORS[hash % HEADER_COLORS.length];
}

export const STATUS_OPTIONS = [
  { value: "requested", label: "Requested", color: "warning" },
  { value: "accepted", label: "Accepted", color: "primary" },
  { value: "rejected", label: "Rejected", color: "error" },
  { value: "completed", label: "Completed", color: "success" },
  { value: "cancelled", label: "Cancelled", color: "default" },
] as const

export const URGENCY_LABELS = { asap: "As soon as possible", soon: "Soon", none: "No rush" }

export const FILTERS = [
  {
    name: "status",
    label: "Status",
    options: STATUS_OPTIONS.map(({ value, label }) => ({ value, label })),
  },
  {
    name: "urgency",
    label: "Urgency",
    options: Object.entries(URGENCY_LABELS).map(([value, label]) => ({ value, label })),
  },
  {
    name: "rate",
    label: "Rate Type",
    options: [
      { value: "hourly", label: "Hourly" },
      { value: "project", label: "Per project" },
    ],
  },
  {
    name: "sort",
    label: "Sort By",
    options: [
      { value: "newest", label: "Newest first" },
      { value: "oldest", label: "Oldest first" },
      { value: "budgetHigh", label: "Budget: high to low" },
      { value: "budgetLow", label: "Budget: low to high" },
    ],
  },
]

export function formatMoney(amount: number, rate: JobResponse["rate"]) {
  return `$${amount.toLocaleString()}${rate === "hourly" ? "/hr" : ""}`
}