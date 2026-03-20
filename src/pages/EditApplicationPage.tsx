// This file handles EditApplicationPage.tsx logic.
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ApplicationForm from '../components/forms/ApplicationForm';
import ErrorState from '../components/ui/ErrorState';
import LoadingState from '../components/ui/LoadingState';
import { useAuth } from '../hooks/useAuth';
import { mockApi } from '../services/mockApi';
import type { ApplicationFormValues, JobApplication } from '../types';

function toFormValues(app: JobApplication): ApplicationFormValues {
  return {
    company: app.company,
    role: app.role,
    jobLink: app.jobLink,
    salaryMin: app.salaryMin !== null ? String(app.salaryMin) : '',
    salaryMax: app.salaryMax !== null ? String(app.salaryMax) : '',
    status: app.status,
    dateApplied: app.dateApplied,
    followUpDate: app.followUpDate,
    notes: app.notes
  };
}

export default function EditApplicationPage(): JSX.Element {
  const { user } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [initialValues, setInitialValues] = useState<ApplicationFormValues | null>(null);

  useEffect(() => {
    if (!user || !id) {
      setError('Application not found.');
      setLoading(false);
      return;
    }

    try {
      // We load one record and convert it to form shape.
      const app = mockApi.getApplicationById(user.id, id);

      if (!app) {
        setError('Application not found.');
        setLoading(false);
        return;
      }

      setInitialValues(toFormValues(app));
      setLoading(false);
    } catch {
      setError('Could not load application.');
      setLoading(false);
    }
  }, [id, user]);

  async function handleUpdate(values: ApplicationFormValues): Promise<{ ok: boolean; message?: string }> {
    if (!user || !id) {
      return { ok: false, message: 'Application not found.' };
    }

    try {
      const updated = mockApi.updateApplication(user.id, id, values);

      if (!updated) {
        return { ok: false, message: 'Application not found.' };
      }

      navigate('/applications');
      return { ok: true };
    } catch {
      return { ok: false, message: 'Could not update application.' };
    }
  }

  if (loading) {
    return <LoadingState message="Loading application..." />;
  }

  if (error || !initialValues) {
    return <ErrorState message={error || 'Application not found.'} />;
  }

  return (
    <div className="page">
      <h2>Edit Application</h2>
      <ApplicationForm
        initialValues={initialValues}
        submitLabel="Update Application"
        onSubmit={handleUpdate}
        onCancel={() => navigate('/applications')}
      />
    </div>
  );
}
