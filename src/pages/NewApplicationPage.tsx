// This file handles NewApplicationPage.tsx logic.
import { useNavigate } from 'react-router-dom';
import ApplicationForm from '../components/forms/ApplicationForm';
import ErrorState from '../components/ui/ErrorState';
import { useAuth } from '../hooks/useAuth';
import { mockApi } from '../services/mockApi';
import type { ApplicationFormValues } from '../types';
import { getTodayIsoDate } from '../utils/date';

const INITIAL_VALUES: ApplicationFormValues = {
  company: '',
  role: '',
  jobLink: '',
  salaryMin: '',
  salaryMax: '',
  status: 'Saved',
  dateApplied: getTodayIsoDate(),
  followUpDate: '',
  notes: ''
};

export default function NewApplicationPage(): JSX.Element {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return <ErrorState message="User not found. Please login again." />;
  }

  const userId = user.id;

  async function handleCreate(values: ApplicationFormValues): Promise<{ ok: boolean; message?: string }> {
    try {
      mockApi.createApplication(userId, values);
      navigate('/applications');
      return { ok: true };
    } catch {
      return { ok: false, message: 'Could not create application.' };
    }
  }

  return (
    <div className="page">
      <h2>Add Application</h2>
      <ApplicationForm
        initialValues={INITIAL_VALUES}
        submitLabel="Save Application"
        onSubmit={handleCreate}
        onCancel={() => navigate('/applications')}
      />
    </div>
  );
}
