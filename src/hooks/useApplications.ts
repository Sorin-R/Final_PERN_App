// This file handles useApplications.ts logic.
import { useCallback, useEffect, useState } from 'react';
import { mockApi } from '../services/mockApi';
import type { ApplicationFormValues, ApplicationsFilters, JobApplication } from '../types';

interface UseApplicationsInput {
  userId: string | null;
  filters: ApplicationsFilters;
}

interface UseApplicationsOutput {
  applications: JobApplication[];
  loading: boolean;
  error: string;
  refresh: () => void;
  createApplication: (values: ApplicationFormValues) => Promise<{ ok: boolean; message?: string }>;
  updateApplication: (appId: string, values: ApplicationFormValues) => Promise<{ ok: boolean; message?: string }>;
  deleteApplication: (appId: string) => Promise<{ ok: boolean; message?: string }>;
}

export function useApplications({ userId, filters }: UseApplicationsInput): UseApplicationsOutput {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [version, setVersion] = useState<number>(0);

  const refresh = useCallback(() => {
    setVersion((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!userId) {
      setApplications([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');
      const list = mockApi.listApplications(userId, filters);
      setApplications(list);
    } catch {
      setError('Could not load applications. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filters, userId, version]);

  const createApplication = useCallback(
    async (values: ApplicationFormValues): Promise<{ ok: boolean; message?: string }> => {
      if (!userId) {
        return { ok: false, message: 'You need to be logged in.' };
      }

      try {
        mockApi.createApplication(userId, values);
        refresh();
        return { ok: true };
      } catch {
        return { ok: false, message: 'Could not create application.' };
      }
    },
    [refresh, userId]
  );

  const updateApplication = useCallback(
    async (appId: string, values: ApplicationFormValues): Promise<{ ok: boolean; message?: string }> => {
      if (!userId) {
        return { ok: false, message: 'You need to be logged in.' };
      }

      try {
        const updated = mockApi.updateApplication(userId, appId, values);

        if (!updated) {
          return { ok: false, message: 'Application not found.' };
        }

        refresh();
        return { ok: true };
      } catch {
        return { ok: false, message: 'Could not update application.' };
      }
    },
    [refresh, userId]
  );

  const deleteApplication = useCallback(
    async (appId: string): Promise<{ ok: boolean; message?: string }> => {
      if (!userId) {
        return { ok: false, message: 'You need to be logged in.' };
      }

      try {
        const deleted = mockApi.deleteApplication(userId, appId);

        if (!deleted) {
          return { ok: false, message: 'Application not found.' };
        }

        refresh();
        return { ok: true };
      } catch {
        return { ok: false, message: 'Could not delete application.' };
      }
    },
    [refresh, userId]
  );

  return {
    applications,
    loading,
    error,
    refresh,
    createApplication,
    updateApplication,
    deleteApplication
  };
}
