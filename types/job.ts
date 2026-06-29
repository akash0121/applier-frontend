export interface Job {
  _id: string;
  job_id: string;
  job_url: string;
  apply_url: string;
  job_title: string;
  company_name: string;
  company_url: string;
  company_logo_url: string;
  location: string;
  time_posted: string;
  num_applicants: string;
  salary_range: string;
  job_description: string;
  seniority_level: string;
  employment_type: string;
  job_function: string;
  industries: string;
  easy_apply: boolean;
  createdAt: string;
}

export interface Application {
  _id: string;
  job: Job;
  status:
    | 'Applied'
    | 'Manual Apply Required'
    | 'Interview'
    | 'Rejected'
    | 'Offer'
    | 'Accepted'
    | 'Withdrawn';
  manualApplyRequired: boolean;
  applyUrl: string;
  appliedAt: string;
  notes: string;
  timeline: { status: string; note: string; at: string }[];
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Resume {
  _id: string;
  originalName: string;
  fileUrl: string;
  sizeBytes: number;
  createdAt: string;
}
