// This file handles types.ts logic.
export type ApplicationStatus = 'Saved' | 'Applied' | 'Interview' | 'Offer' | 'Rejected';

export type StatusFilterValue = ApplicationStatus | 'All';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface StoredUser extends User {
  password: string;
}

export interface AppSession {
  userId: string;
}

export interface JobApplication {
  id: string;
  userId: string;
  company: string;
  role: string;
  jobLink: string;
  salaryMin: number | null;
  salaryMax: number | null;
  status: ApplicationStatus;
  dateApplied: string;
  followUpDate: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplicationFormValues {
  company: string;
  role: string;
  jobLink: string;
  salaryMin: string;
  salaryMax: string;
  status: ApplicationStatus;
  dateApplied: string;
  followUpDate: string;
  notes: string;
}

export interface ApplicationsFilters {
  status: StatusFilterValue;
  search: string;
  date: string;
}

export interface DashboardData {
  total: number;
  interviews: number;
  offers: number;
  rejections: number;
  upcomingFollowUps: JobApplication[];
  recentApplications: JobApplication[];
}

export interface AuthResult {
  ok: boolean;
  message?: string;
}
