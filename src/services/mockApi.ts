// This file handles mockApi.ts logic.
import {
  type ApplicationFormValues,
  type ApplicationsFilters,
  type DashboardData,
  type JobApplication,
  type StoredUser,
  type User
} from '../types';

const USERS_KEY = 'cs_users';
const APPS_KEY = 'cs_apps';
const SESSION_KEY = 'cs_session';

function readJson<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key);
  if (!raw) {
    return fallback;
  }

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function toPublicUser(user: StoredUser): User {
  const { password, ...publicUser } = user;
  return publicUser;
}

function createId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}

export const mockApi = {
  getSessionUser(): User | null {
    const session = readJson<{ userId: string } | null>(SESSION_KEY, null);
    if (!session?.userId) {
      return null;
    }

    const users = readJson<StoredUser[]>(USERS_KEY, []);
    const user = users.find((item) => item.id === session.userId);
    return user ? toPublicUser(user) : null;
  },

  register(name: string, email: string, password: string): { ok: boolean; message?: string; user?: User } {
    const users = readJson<StoredUser[]>(USERS_KEY, []);
    const existing = users.find((item) => normalizeText(item.email) === normalizeText(email));

    if (existing) {
      return { ok: false, message: 'Email already exists. Please use another email.' };
    }

    const user: StoredUser = {
      id: createId('usr'),
      name: name.trim(),
      email: email.trim(),
      password
    };

    users.push(user);
    writeJson(USERS_KEY, users);
    writeJson(SESSION_KEY, { userId: user.id });

    return { ok: true, user: toPublicUser(user) };
  },

  login(email: string, password: string): { ok: boolean; message?: string; user?: User } {
    const users = readJson<StoredUser[]>(USERS_KEY, []);
    const user = users.find(
      (item) => normalizeText(item.email) === normalizeText(email) && item.password === password
    );

    if (!user) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    writeJson(SESSION_KEY, { userId: user.id });
    return { ok: true, user: toPublicUser(user) };
  },

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
  },

  listApplications(userId: string, filters: ApplicationsFilters): JobApplication[] {
    const allApps = readJson<JobApplication[]>(APPS_KEY, []);

    return allApps
      .filter((app) => app.userId === userId)
      .filter((app) => {
        if (filters.status === 'All') {
          return true;
        }
        return app.status === filters.status;
      })
      .filter((app) => {
        const search = filters.search.trim().toLowerCase();
        if (!search) {
          return true;
        }

        return (
          app.company.toLowerCase().includes(search) ||
          app.role.toLowerCase().includes(search)
        );
      })
      .filter((app) => {
        if (!filters.date) {
          return true;
        }
        return app.dateApplied === filters.date;
      })
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  },

  getApplicationById(userId: string, appId: string): JobApplication | null {
    const allApps = readJson<JobApplication[]>(APPS_KEY, []);
    return allApps.find((app) => app.userId === userId && app.id === appId) ?? null;
  },

  createApplication(userId: string, values: ApplicationFormValues): JobApplication {
    const allApps = readJson<JobApplication[]>(APPS_KEY, []);
    const timestamp = new Date().toISOString();

    const newApp: JobApplication = {
      id: createId('app'),
      userId,
      company: values.company.trim(),
      role: values.role.trim(),
      jobLink: values.jobLink.trim(),
      salaryMin: values.salaryMin ? Number(values.salaryMin) : null,
      salaryMax: values.salaryMax ? Number(values.salaryMax) : null,
      status: values.status,
      dateApplied: values.dateApplied,
      followUpDate: values.followUpDate,
      notes: values.notes.trim(),
      createdAt: timestamp,
      updatedAt: timestamp
    };

    allApps.push(newApp);
    writeJson(APPS_KEY, allApps);
    return newApp;
  },

  updateApplication(userId: string, appId: string, values: ApplicationFormValues): JobApplication | null {
    const allApps = readJson<JobApplication[]>(APPS_KEY, []);
    const index = allApps.findIndex((app) => app.userId === userId && app.id === appId);

    if (index === -1) {
      return null;
    }

    const previous = allApps[index];
    const updated: JobApplication = {
      ...previous,
      company: values.company.trim(),
      role: values.role.trim(),
      jobLink: values.jobLink.trim(),
      salaryMin: values.salaryMin ? Number(values.salaryMin) : null,
      salaryMax: values.salaryMax ? Number(values.salaryMax) : null,
      status: values.status,
      dateApplied: values.dateApplied,
      followUpDate: values.followUpDate,
      notes: values.notes.trim(),
      updatedAt: new Date().toISOString()
    };

    allApps[index] = updated;
    writeJson(APPS_KEY, allApps);
    return updated;
  },

  deleteApplication(userId: string, appId: string): boolean {
    const allApps = readJson<JobApplication[]>(APPS_KEY, []);
    const nextApps = allApps.filter((app) => !(app.userId === userId && app.id === appId));

    if (nextApps.length === allApps.length) {
      return false;
    }

    writeJson(APPS_KEY, nextApps);
    return true;
  },

  getDashboardData(userId: string): DashboardData {
    const allApps = readJson<JobApplication[]>(APPS_KEY, []).filter((app) => app.userId === userId);

    const sortedByFollowUp = [...allApps]
      .filter((app) => Boolean(app.followUpDate))
      .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));

    const sortedByUpdated = [...allApps].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

    return {
      total: allApps.length,
      interviews: allApps.filter((app) => app.status === 'Interview').length,
      offers: allApps.filter((app) => app.status === 'Offer').length,
      rejections: allApps.filter((app) => app.status === 'Rejected').length,
      upcomingFollowUps: sortedByFollowUp.slice(0, 5),
      recentApplications: sortedByUpdated.slice(0, 5)
    };
  }
};
