export const APPLICATION_STATUSES = [
  "applied",
  "phone_screen",
  "interview",
  "offer",
  "rejected",
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  applied: "Applied",
  phone_screen: "Phone Screen",
  interview: "Interview",
  offer: "Offer",
  rejected: "Rejected",
};

export interface ApplicationBase {
  company: string;
  role: string;
  status: ApplicationStatus;
  date_applied: string;
  salary_min?: number | null;
  salary_max?: number | null;
  job_url?: string | null;
  notes?: string | null;
  contact_name?: string | null;
  contact_email?: string | null;
}

export type ApplicationCreate = ApplicationBase;

export type ApplicationUpdate = ApplicationBase;

export interface Application extends ApplicationBase {
  id: number;
  created_at: string;
  updated_at?: string | null;
}

export interface ApplicationListParams {
  status?: string;
  company?: string;
}
