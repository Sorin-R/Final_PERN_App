// This file handles ApplicationsPage.tsx logic.
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ApplicationCardList from '../components/applications/ApplicationCardList';
import ApplicationsHeader from '../components/applications/ApplicationsHeader';
import ApplicationsTable from '../components/applications/ApplicationsTable';
import FilterBar from '../components/applications/FilterBar';
import EmptyState from '../components/ui/EmptyState';
import ErrorState from '../components/ui/ErrorState';
import LoadingState from '../components/ui/LoadingState';
import ModalConfirm from '../components/ui/ModalConfirm';
import { useApplicationFilters } from '../hooks/useApplicationFilters';
import { useApplications } from '../hooks/useApplications';
import { useAuth } from '../hooks/useAuth';

export default function ApplicationsPage(): JSX.Element {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { filters, updateFilters, clearFilters } = useApplicationFilters();

  const { applications, loading, error, refresh, deleteApplication } = useApplications({
    userId: user?.id ?? null,
    filters
  });

  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string>('');

  const selectedCompany = useMemo(() => {
    return applications.find((app) => app.id === confirmId)?.company ?? 'this application';
  }, [applications, confirmId]);

  async function handleConfirmDelete(): Promise<void> {
    if (!confirmId) {
      return;
    }

    const result = await deleteApplication(confirmId);

    if (!result.ok) {
      setDeleteError(result.message ?? 'Could not delete application.');
      setConfirmId(null);
      return;
    }

    setDeleteError('');
    setConfirmId(null);
  }

  return (
    <div className="page">
      <ApplicationsHeader onAdd={() => navigate('/applications/new')} />

      <FilterBar filters={filters} onChange={updateFilters} onClear={clearFilters} />

      {deleteError ? <p className="inline-error">{deleteError}</p> : null}

      {loading ? <LoadingState message="Loading applications..." /> : null}
      {!loading && error ? <ErrorState message={error} onRetry={refresh} /> : null}

      {!loading && !error && !applications.length ? (
        <EmptyState message="No applications found. Try changing filters or add a new one." />
      ) : null}

      {!loading && !error && applications.length ? (
        <>
          <ApplicationsTable
            applications={applications}
            onEdit={(id) => navigate(`/applications/${id}/edit`)}
            onDelete={(id) => setConfirmId(id)}
          />

          <ApplicationCardList
            applications={applications}
            onEdit={(id) => navigate(`/applications/${id}/edit`)}
            onDelete={(id) => setConfirmId(id)}
          />
        </>
      ) : null}

      <ModalConfirm
        isOpen={Boolean(confirmId)}
        title="Delete Application"
        message={`Are you sure you want to delete ${selectedCompany}? This action cannot be undone.`}
        onCancel={() => setConfirmId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
